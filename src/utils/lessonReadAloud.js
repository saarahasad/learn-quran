/** Natural English lesson read-aloud (neural TTS + browser fallback). */

const ENGLISH_VOICE = "en-GB-SoniaNeural";
const audioCache = new Map();

const HONORIFIC_REPLACEMENTS = [
  [/ﷺ/g, " peace be upon him "],
  [/ﷻ/g, " Glorified and Exalted be He "],
  [/رضي الله عنهما/g, " may Allah be pleased with them both "],
  [/رضي الله عنهم/g, " may Allah be pleased with them "],
  [/رضي الله عنها/g, " may Allah be pleased with her "],
  [/رضي الله عنه/g, " may Allah be pleased with him "],
  [/رحمه الله/g, " may Allah have mercy on him "],
  [/سبحانه وتعالى/g, " Glorified and Exalted be He "],
];

function normalizeSpeechText(raw) {
  let text = String(raw ?? "");
  for (const [pattern, replacement] of HONORIFIC_REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }
  return text
    .replace(/[«»]/g, "")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pickEnglishVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  const ranked = [
    (v) => /daniel/i.test(v.name),
    (v) => /en-GB/i.test(v.lang) && /enhanced|premium|natural|neural/i.test(v.name),
    (v) => /samantha|moira|karen/i.test(v.name),
    (v) => /en-US/i.test(v.lang) && /enhanced|premium|natural|neural/i.test(v.name),
    (v) => /en-GB/i.test(v.lang),
    (v) => /en-US/i.test(v.lang),
    (v) => /^en\b/i.test(v.lang),
  ];
  for (const test of ranked) {
    const match = voices.find(test);
    if (match) return match;
  }
  return null;
}

/** Build short readable chunks from a Seerah/Aqeedah-style lesson. */
export function buildLessonSpeechChunks(lesson) {
  if (!lesson) return [];
  const chunks = [];

  if (lesson.title) {
    chunks.push(normalizeSpeechText(`Lesson: ${lesson.title}`));
  }

  for (const section of lesson.sections || []) {
    if (section.type === "heading") {
      const title = normalizeSpeechText(
        [section.kicker, section.title].filter(Boolean).join(". "),
      );
      if (title) chunks.push(title);
      continue;
    }

    if (section.type === "intro" && section.text) {
      chunks.push(normalizeSpeechText(section.text));
      continue;
    }

    if (section.type === "note") {
      const title = normalizeSpeechText(section.title);
      const body = normalizeSpeechText(section.body);
      chunks.push([title, body].filter(Boolean).join(". "));
      continue;
    }

    if (section.type === "list" && Array.isArray(section.items)) {
      for (const item of section.items) {
        const title = normalizeSpeechText(item.title);
        const source = item.source ? normalizeSpeechText(`Source: ${item.source}`) : "";
        const body = normalizeSpeechText(item.body);
        chunks.push([title, source, body].filter(Boolean).join(". "));
      }
      continue;
    }

    if (section.type === "qa") {
      const q = normalizeSpeechText(section.question);
      const a = normalizeSpeechText(section.answer);
      if (q) chunks.push(`Question. ${q}`);
      if (a) chunks.push(`Answer. ${a}`);
      continue;
    }

    if (section.type === "definition") {
      const term = normalizeSpeechText(section.term || section.title);
      const body = normalizeSpeechText(section.body || section.text);
      chunks.push([term, body].filter(Boolean).join(". "));
    }
  }

  return chunks.filter(Boolean);
}

let activeRunId = 0;
let activeAudio = null;

export function stopLessonSpeech() {
  activeRunId += 1;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

async function fetchNeuralAudio(text) {
  const key = `${ENGLISH_VOICE}::${text}`;
  const cached = audioCache.get(key);
  if (cached) return cached;

  const response = await fetch("/api/arabic-tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, voice: ENGLISH_VOICE }),
  });
  if (!response.ok) throw new Error("Neural TTS unavailable");

  const blob = await response.blob();
  if (!blob.size) throw new Error("Empty audio");
  const objectUrl = URL.createObjectURL(blob);
  audioCache.set(key, objectUrl);
  return objectUrl;
}

function playAudioUrl(url, runId) {
  return new Promise((resolve, reject) => {
    if (runId !== activeRunId) {
      resolve();
      return;
    }
    const audio = new Audio(url);
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      resolve();
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      reject(new Error("Playback failed"));
    };
    audio.play().catch(reject);
  });
}

async function speakWithBrowser(text, runId) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    throw new Error("Speech synthesis is not available in this browser.");
  }

  await new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length) {
      resolve();
      return;
    }
    const done = () => {
      window.speechSynthesis.onvoiceschanged = null;
      resolve();
    };
    window.speechSynthesis.onvoiceschanged = done;
    setTimeout(done, 400);
  });

  if (runId !== activeRunId) return;

  const voice = pickEnglishVoice();
  await new Promise((resolve, reject) => {
    if (runId !== activeRunId) {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice?.lang || "en-GB";
    utterance.rate = 0.92;
    utterance.pitch = 1;
    if (voice) utterance.voice = voice;
    utterance.onend = () => resolve();
    utterance.onerror = (event) => {
      if (event?.error === "interrupted" || event?.error === "canceled") {
        resolve();
        return;
      }
      reject(new Error(event?.error || "Speech failed"));
    };
    window.speechSynthesis.speak(utterance);
  });
}

async function speakChunk(text, runId) {
  try {
    const url = await fetchNeuralAudio(text);
    if (runId !== activeRunId) return;
    await playAudioUrl(url, runId);
  } catch {
    await speakWithBrowser(text, runId);
  }
}

/**
 * Speak chunks in order with a natural neural English voice when available.
 * onStatus({ speaking, index, total })
 */
export async function speakLessonChunks(chunks, { onStatus } = {}) {
  if (typeof window === "undefined") {
    throw new Error("Speech is only available in the browser.");
  }

  const runId = ++activeRunId;
  const list = (chunks || []).map(normalizeSpeechText).filter(Boolean);
  if (!list.length) return;

  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  window.speechSynthesis?.cancel();

  for (let index = 0; index < list.length; index += 1) {
    if (runId !== activeRunId) return;
    onStatus?.({ speaking: true, index, total: list.length });
    await speakChunk(list[index], runId);
  }

  if (runId === activeRunId) {
    onStatus?.({ speaking: false, index: list.length, total: list.length });
  }
}
