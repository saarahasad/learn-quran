/**
 * Quran.com text for Tafsir 2.
 * Arabic is the Uthmani script from https://api.quran.com/api/v4
 * (field text_uthmani). It is copied from that response, not generated.
 * Saheeh International (translation 20) is used only to recognise which
 * ayah an English quotation is referring to.
 */
import quran from "../data/quranComText.json" with { type: "json" };

const STOP = new Set(
  "a an the and or of to in on for from by with as at is are was were be been being it its this that these those he she they them his her their you your we our but if who whom which what when where there here all will would can may has have had did do does nor yet only also just into over after before about than per not".split(
    " ",
  ),
);

const SURAH_NAMES = [
  ["inshiqaq", 84],
  ["infitar", 82],
  ["takwir", 81],
  ["takweer", 81],
  ["mutaffif", 83],
  ["naziat", 79],
  ["nazi", 79],
  ["abasa", 80],
  ["naba", 78],
];

const INDIC = "٠١٢٣٤٥٦٧٨٩";

export const TAFSIR2_CHAPTER = {
  naba: 78,
  naziat: 79,
  abasa: 80,
  takweer: 81,
  infitar: 82,
  mutaffifeen: 83,
  news: 78,
  signs: 78,
  judgement: 78,
  righteous: 78,
  "true-day": 78,
};

const ALL = Object.entries(quran.verses)
  .map(([key, row]) => {
    const [chapter, ayah] = key.split(":").map(Number);
    return {
      key,
      chapter,
      n: ayah,
      ar: row.ar,
      en: row.en,
      words: wordsOf(row.en),
    };
  })
  .sort((a, b) => a.chapter - b.chapter || a.n - b.n);

const BY_KEY = new Map(ALL.map((verse) => [verse.key, verse]));

export function toIndic(number) {
  return String(number).replace(/\d/g, (digit) => INDIC[digit]);
}

export function blankScope(chapter = null) {
  return { chapter: chapter ?? null, start: 1, end: 300, cursor: 0 };
}

export function applyRange(scope, text) {
  const range = parseRange(text);
  if (!range || !scope) return false;
  scope.chapter = range.chapter;
  scope.start = range.start;
  scope.end = range.end;
  scope.cursor = range.start - 1;
  return true;
}

export function passageArabic(ref, fallback = []) {
  const parsed = ref ? chapterFromRef(ref) : null;
  if (!parsed?.keys?.length || parsed.keys.some((key) => !BY_KEY.has(key))) {
    return fallback;
  }
  return parsed.keys.map((key) => ({
    n: toIndic(key.split(":")[1]),
    ar: BY_KEY.get(key).ar,
  }));
}

export function splitAyahText(text, scope, explicitRef) {
  const source = String(text ?? "");
  const active = scope ?? blankScope();
  const re = /\{([^{}]+)\}(\s*(\[[^\]]+\]))?/g;
  const matches = [...source.matchAll(re)];
  if (!matches.length) return [{ type: "text", text: source }];

  const parts = [];
  let cursor = 0;
  for (const match of matches) {
    if (match.index > cursor) {
      parts.push({ type: "text", text: source.slice(cursor, match.index) });
    }
    const english = match[1].trim();
    const inlineRef = match[3] || null;
    const ref = inlineRef || (matches.length === 1 && explicitRef ? explicitRef : null);
    const keys = keysForQuote(english, ref, active) || loneKey(source, english);
    if (keys?.length && keys.every((key) => BY_KEY.has(key))) {
      parts.push({
        type: "ayah",
        en: english,
        ref: inlineRef,
        verses: keys.map((key) => ({
          key,
          ar: BY_KEY.get(key).ar,
          n: toIndic(key.split(":")[1]),
        })),
      });
      active.cursor = Number(keys[keys.length - 1].split(":")[1]);
    } else {
      parts.push({ type: "text", text: match[0] });
    }
    cursor = match.index + match[0].length;
  }
  if (cursor < source.length) parts.push({ type: "text", text: source.slice(cursor) });
  return parts;
}

function loneKey(source, english) {
  if (wordsOf(english).length > 2) return null;
  const found = new Set();
  for (const match of String(source).matchAll(/(\d{1,3})\s*:\s*(\d{1,3})(?!\s*[–—-]\s*\d)/g)) {
    const key = `${match[1]}:${match[2]}`;
    if (BY_KEY.has(key)) found.add(key);
  }
  return found.size === 1 ? [...found] : null;
}

function keysForQuote(english, ref, scope) {
  if (ref) {
    const parsed = chapterFromRef(ref);
    if (parsed?.keys?.every((key) => BY_KEY.has(key))) return parsed.keys;
    if (parsed?.chapter) {
      const named = searchQuotes(english, versesIn(parsed.chapter, 1, 300), scope, true);
      if (named) return named;
    }
  }
  const range = scope.chapter ? versesIn(scope.chapter, scope.start, scope.end) : [];
  const narrow = Boolean(scope.chapter) && range.length > 0 && range.length <= 40;
  if (narrow) {
    const hit = searchQuotes(english, range, scope, true);
    if (hit) return hit;
  }
  const words = wordsOf(english);
  const strong = words.length >= 3 || words.some((word) => word.length >= 6);
  if (!strong) return null;
  if (scope.chapter) {
    const hit = searchQuotes(english, versesIn(scope.chapter, 1, 300), scope, false);
    if (hit) return hit;
  }
  return searchQuotes(english, ALL, scope, false);
}

function searchQuotes(english, list, scope, allowShort) {
  const wanted = wordsOf(english);
  if (!wanted.length || !list.length) return null;
  const hits = [];
  const maxLen = Math.min(4, list.length);
  for (let index = 0; index < list.length; index += 1) {
    for (let length = 1; length <= maxLen && index + length <= list.length; length += 1) {
      const slice = list.slice(index, index + length);
      if (!isSpan(slice)) continue;
      const bag = slice.flatMap((verse) => verse.words);
      const matched = covered(wanted, bag);
      const score = matched / wanted.length;
      const tightness = matched / Math.max(bag.length, 1);
      const single = wanted.length === 1 && score === 1;
      if (score >= 0.75 || single) {
        hits.push({
          keys: slice.map((verse) => verse.key),
          score,
          tightness,
          n: slice[0].n,
          len: length,
        });
      }
    }
  }
  if (!hits.length) return null;
  if (wanted.length === 1) {
    const exact = hits.filter((hit) => hit.score >= 0.99 && hit.len === 1);
    if (exact.length) {
      const cursor = scope?.cursor || 0;
      const onCursor = exact.find((hit) => hit.n === cursor);
      if (onCursor) return onCursor.keys;
      const before = exact.filter((hit) => hit.n <= cursor).sort((a, b) => b.n - a.n);
      if (before.length) return before[0].keys;
      exact.sort((a, b) => a.n - b.n);
      return exact[0].keys;
    }
  }
  hits.sort(
    (a, b) => b.score - a.score || b.tightness - a.tightness || a.len - b.len || a.n - b.n,
  );
  const best = hits[0];
  const peers = [];
  const seen = new Set();
  for (const hit of hits) {
    if (best.score - hit.score > 0.02) break;
    if (best.tightness - hit.tightness > 0.05) continue;
    const id = hit.keys.join(",");
    if (seen.has(id)) continue;
    seen.add(id);
    peers.push(hit);
  }
  if (peers.length === 1) {
    if (wanted.length === 1 && !allowShort && wanted[0].length < 6) return null;
    return peers[0].keys;
  }
  if (!allowShort && wanted.length < 3) return null;
  const cursor = scope?.cursor || 0;
  const ahead = peers.filter((hit) => hit.n >= cursor);
  const pool = ahead.length ? ahead : peers;
  pool.sort((a, b) => a.n - b.n);
  return pool[0].keys;
}

function versesIn(chapter, start, end) {
  return ALL.filter((verse) => verse.chapter === chapter && verse.n >= start && verse.n <= end);
}

function isSpan(slice) {
  return slice.every(
    (verse, index) => verse.chapter === slice[0].chapter && verse.n === slice[0].n + index,
  );
}

function covered(wanted, bag) {
  let from = 0;
  let matched = 0;
  for (const word of wanted) {
    let found = -1;
    let best = 0;
    for (let index = from; index < bag.length; index += 1) {
      const score = wordMatch(word, bag[index]);
      if (score > best) {
        best = score;
        found = index;
        if (score === 1) break;
      }
    }
    if (found >= 0) {
      matched += best;
      from = found + 1;
    }
  }
  return matched;
}

function wordMatch(left, right) {
  if (left === right) return 1;
  if ((ALIAS.get(left) || left) === (ALIAS.get(right) || right)) return 1;
  if (left + "s" === right || right + "s" === left || left + "es" === right || right + "es" === left) {
    return 0.92;
  }
  return 0;
}

function wordsOf(text) {
  return canon(text)
    .replace(/\[[^\]]*\]/g, (bracket) => ` ${bracket.slice(1, -1).replace(/i\.e\.,?/gi, " ")} `)
    .split(/[^a-z0-9]+/)
    .filter((word) => word && word.length > 1 && !STOP.has(word));
}

function canon(text) {
  return fold(text)
    .replace(/full[-\s]?term/g, "pregnant")
    .replace(/heavily\s+pregnant/g, "pregnant")
    .replace(/\bstakes\b/g, "pegs")
    .replace(/\bscattered\b/g, "overturned")
    .replace(/\bcause loss\b/g, "less due")
    .replace(/those who committed crimes/g, "evildoers")
    .replace(/ordained his development/g, "destined");
}

const ALIAS = new Map([
  ["illiyyeen", "illiyyun"],
  ["illiyyin", "illiyyun"],
  ["sijjin", "sijjeen"],
]);

function fold(text) {
  return String(text)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[ʿʾʻ‘’']/g, "")
    .toLowerCase();
}

function parseRange(text) {
  const match = String(text ?? "").match(/(\d{1,3})\s*:\s*(\d{1,3})\s*[–—-]\s*(\d{1,3})/);
  if (!match) return null;
  const chapter = Number(match[1]);
  const start = Number(match[2]);
  const end = Number(match[3]);
  if (chapter < 1 || chapter > 114 || end < start || end - start > 50) return null;
  return { chapter, start, end };
}

function chapterFromRef(ref) {
  const match = String(ref).match(/(\d{1,3})\s*:\s*(\d{1,3})(?:\s*[–—-]\s*(\d{1,3}))?/);
  if (match) {
    const chapter = Number(match[1]);
    const start = Number(match[2]);
    const end = match[3] ? Number(match[3]) : start;
    if (chapter >= 1 && chapter <= 114 && end >= start && end - start <= 20) {
      const keys = [];
      for (let ayah = start; ayah <= end; ayah += 1) keys.push(`${chapter}:${ayah}`);
      return { keys, chapter };
    }
  }
  const name = fold(ref);
  for (const [needle, chapter] of SURAH_NAMES) {
    if (name.includes(needle)) return { chapter };
  }
  return null;
}
