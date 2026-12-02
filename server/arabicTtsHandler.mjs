/**
 * Server-side TTS via Microsoft Edge neural voice (Arabic),
 * OpenAI TTS / macOS say (English lessons).
 * Used by Vite dev middleware — avoids browser WebSocket/CORS issues.
 */
import WebSocket from "ws";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const execFileAsync = promisify(execFile);

const EDGE_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const EDGE_VOICE = "ar-SA-HamedNeural";
const EDGE_WSS =
  "wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1";
const EDGE_GEC_VERSION = "1-143.0.3650.75";
const WIN_EPOCH_OFFSET = 11644473600;
const CHROMIUM_MAJOR = "143";

const ALLOWED_VOICES = new Map([
  ["ar-SA-HamedNeural", "ar-SA"],
  ["en-GB-SoniaNeural", "en-GB"],
  ["en-US-JennyNeural", "en-US"],
  ["en-US-AriaNeural", "en-US"],
]);

/** Map lesson voices → OpenAI TTS voice names (more natural English). */
const OPENAI_VOICE_BY_EDGE = {
  "en-GB-SoniaNeural": "nova",
  "en-US-JennyNeural": "coral",
  "en-US-AriaNeural": "sage",
};

function generateConnectId() {
  return crypto.randomBytes(16).toString("hex");
}

function generateMuid() {
  return crypto.randomBytes(16).toString("hex").toUpperCase();
}

async function generateSecMsGec() {
  let ticks = Math.floor(Date.now() / 1000) + WIN_EPOCH_OFFSET;
  ticks -= ticks % 300;
  ticks *= 10_000_000;
  return crypto
    .createHash("sha256")
    .update(`${ticks}${EDGE_TOKEN}`)
    .digest("hex")
    .toUpperCase();
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildMessage(headers, body) {
  const headerLines = Object.entries(headers)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\r\n");
  return `${headerLines}\r\n\r\n${body}`;
}

function createSSML(text, voice = EDGE_VOICE, lang = "ar-SA", rate = "-8%") {
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}">
    <voice name="${voice}">
      <prosody rate="${rate}" pitch="+0Hz">${escapeXml(text)}</prosody>
    </voice>
  </speak>`;
}

function resolveVoice(requested) {
  const voice = String(requested || EDGE_VOICE).trim();
  if (ALLOWED_VOICES.has(voice)) {
    return { voice, lang: ALLOWED_VOICES.get(voice) };
  }
  return { voice: EDGE_VOICE, lang: "ar-SA" };
}

async function synthesizeOpenAiMp3(text, edgeVoice) {
  const key = String(process.env.OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY || "").trim();
  if (!key) throw new Error("OPENAI_API_KEY missing");

  const openaiVoice = OPENAI_VOICE_BY_EDGE[edgeVoice] || "nova";
  const response = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "tts-1-hd",
      voice: openaiVoice,
      input: text,
      response_format: "mp3",
      speed: 0.95,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`OpenAI TTS failed (${response.status})${detail ? `: ${detail.slice(0, 180)}` : ""}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  return { buffer: Buffer.from(arrayBuffer), contentType: "audio/mpeg" };
}

/** Local macOS voice — clearer than default browser TTS when cloud voices are unavailable. */
async function synthesizeMacSayWav(text) {
  if (process.platform !== "darwin") throw new Error("macOS say unavailable");

  const voice = "Daniel"; // en-GB, clear for study narration
  const wavPath = path.join(os.tmpdir(), `lesson-tts-${crypto.randomBytes(8).toString("hex")}.wav`);
  try {
    await execFileAsync(
      "say",
      ["-v", voice, "-r", "168", "-o", wavPath, "--data-format=LEF32@22050", text],
      { timeout: 60000, maxBuffer: 10 * 1024 * 1024 },
    );
    const buffer = await fs.readFile(wavPath);
    if (!buffer.length) throw new Error("macOS say produced empty audio");
    return { buffer, contentType: "audio/wav" };
  } finally {
    await fs.unlink(wavPath).catch(() => {});
  }
}

async function synthesizeEnglishAudio(text, edgeVoice) {
  try {
    return await synthesizeOpenAiMp3(text, edgeVoice);
  } catch {
    // no credits / offline — try local macOS voice next
  }
  try {
    return await synthesizeMacSayWav(text);
  } catch {
    // fall through to Edge neural English
  }
  return null;
}

export async function synthesizeArabicMp3(text, options = {}) {
  const trimmed = String(text ?? "").trim();
  if (!trimmed) throw new Error("Missing text");

  const { voice, lang } = resolveVoice(options.voice);
  const rate = lang.startsWith("en") ? "-4%" : "-8%";

  const connectId = generateConnectId();
  const secMsGEC = await generateSecMsGec();
  const params = new URLSearchParams({
    ConnectionId: connectId,
    TrustedClientToken: EDGE_TOKEN,
    "Sec-MS-GEC": secMsGEC,
    "Sec-MS-GEC-Version": EDGE_GEC_VERSION,
  });
  const url = `${EDGE_WSS}?${params.toString()}`;
  const timestamp = new Date().toString();

  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
      `(KHTML, like Gecko) Chrome/${CHROMIUM_MAJOR}.0.0.0 Safari/537.36 ` +
      `Edg/${CHROMIUM_MAJOR}.0.0.0`,
    "Accept-Encoding": "gzip, deflate, br",
    "Accept-Language": "en-US,en;q=0.9",
    Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
    Cookie: `muid=${generateMuid()};`,
  };

  const configMsg = buildMessage(
    {
      "Content-Type": "application/json; charset=utf-8",
      Path: "speech.config",
      "X-Timestamp": timestamp,
    },
    JSON.stringify({
      context: {
        synthesis: {
          audio: {
            metadataoptions: {
              sentenceBoundaryEnabled: false,
              wordBoundaryEnabled: false,
            },
            outputFormat: "audio-24khz-48kbitrate-mono-mp3",
          },
        },
      },
    }),
  );

  const ssmlMsg = buildMessage(
    {
      "Content-Type": "application/ssml+xml",
      Path: "ssml",
      "X-RequestId": connectId,
      "X-Timestamp": timestamp,
    },
    createSSML(trimmed, voice, lang, rate),
  );

  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url, { headers });
    let audioBuffer = Buffer.alloc(0);
    let settled = false;

    const finish = (buf) => {
      if (settled) return;
      settled = true;
      resolve(buf);
    };

    const fail = (error) => {
      if (settled) return;
      settled = true;
      reject(error);
    };

    const timeout = setTimeout(() => {
      ws.close();
      fail(new Error("Speech synthesis timed out"));
    }, 30000);

    ws.on("open", () => {
      ws.send(configMsg);
      ws.send(ssmlMsg);
    });

    ws.on("message", (data, isBinary) => {
      if (!isBinary) {
        const raw = data.toString();
        if (raw.includes("Path:turn.end")) {
          clearTimeout(timeout);
          ws.close();
          if (!audioBuffer.length) {
            fail(new Error("No audio received"));
            return;
          }
          finish(audioBuffer);
        }
        return;
      }

      const buf = Buffer.from(data);
      if (buf.length < 2) return;
      const headerLength = buf.readInt16BE(0);
      if (buf.length > headerLength + 2) {
        audioBuffer = Buffer.concat([audioBuffer, buf.subarray(2 + headerLength)]);
      }
    });

    ws.on("error", (err) => {
      clearTimeout(timeout);
      fail(err);
    });

    ws.on("close", () => {
      clearTimeout(timeout);
      if (!settled && !audioBuffer.length) {
        fail(new Error("Speech synthesis closed"));
      }
    });
  });
}

export async function handleArabicTtsRequest(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    const text = String(body.text ?? "").trim();
    if (!text) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Missing text" }));
      return;
    }

    const requested = resolveVoice(body.voice);
    if (requested.lang.startsWith("en")) {
      const english = await synthesizeEnglishAudio(text, requested.voice);
      if (english?.buffer?.length) {
        res.statusCode = 200;
        res.setHeader("Content-Type", english.contentType || "audio/mpeg");
        res.setHeader("Cache-Control", "public, max-age=86400");
        res.end(english.buffer);
        return;
      }
    }

    const mp3 = await synthesizeArabicMp3(text, { voice: body.voice });
    res.statusCode = 200;
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.end(mp3);
  } catch (err) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: err?.message || "TTS failed" }));
  }
}
