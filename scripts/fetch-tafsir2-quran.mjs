/**
 * Download Uthmani text + Saheeh International for Tafsir 2 citations.
 * Source: Quran.com API (api.quran.com), translation resource 20.
 * Arabic is copied from the API response and is not generated.
 */
import { readFileSync, writeFileSync } from "node:fs";

const API = "https://api.quran.com/api/v4";
const HEADERS = {
  Accept: "application/json",
  "User-Agent": "learn-quran/tafsir2 (verse text fetch)",
};

function cleanEnglish(text) {
  return String(text || "")
    .replace(/<sup[^>]*>.*?<\/sup>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function fetchChapter(chapter) {
  const data = await fetchJson(
    `${API}/verses/by_chapter/${chapter}?translations=20&fields=text_uthmani&per_page=300`,
  );
  return data.verses.map((verse) => ({
    key: verse.verse_key,
    ar: String(verse.text_uthmani || "").trim(),
    en: cleanEnglish(verse.translations?.[0]?.text || ""),
  }));
}

const course = readFileSync(new URL("../src/data/tafsir2Course.js", import.meta.url), "utf8");
const extra = new Set();
for (const match of course.matchAll(/(\d{1,3})\s*:\s*(\d{1,3})(?:\s*[–—-]\s*(\d{1,3}))?/g)) {
  const chapter = Number(match[1]);
  const start = Number(match[2]);
  const end = match[3] ? Number(match[3]) : start;
  if (chapter < 1 || chapter > 114 || start < 1 || end < start || end - start > 20) continue;
  if (chapter >= 78 && chapter <= 83) continue;
  for (let ayah = start; ayah <= end; ayah += 1) extra.add(`${chapter}:${ayah}`);
}
// Opening of al-Inshiqaq is quoted by name, without a verse number.
extra.add("84:1");

const verses = {};
for (const chapter of [78, 79, 80, 81, 82, 83]) {
  const rows = await fetchChapter(chapter);
  if (!rows.length) throw new Error(`No verses for chapter ${chapter}`);
  for (const row of rows) {
    if (!row.ar || !row.en) throw new Error(`Missing text for ${row.key}`);
    verses[row.key] = { ar: row.ar, en: row.en };
  }
  console.log(`chapter ${chapter}: ${rows.length}`);
}

const byChapter = new Map();
for (const key of extra) {
  const chapter = key.slice(0, key.indexOf(":"));
  if (!byChapter.has(chapter)) byChapter.set(chapter, []);
  byChapter.get(chapter).push(key);
}
for (const [chapter, keys] of byChapter) {
  const rows = await fetchChapter(Number(chapter));
  const wanted = new Set(keys);
  let found = 0;
  for (const row of rows) {
    if (!wanted.has(row.key)) continue;
    if (!row.ar || !row.en) throw new Error(`Missing text for ${row.key}`);
    verses[row.key] = { ar: row.ar, en: row.en };
    found += 1;
  }
  if (found !== wanted.size) {
    throw new Error(`Chapter ${chapter}: wanted ${[...wanted].join(", ")}, found ${found}`);
  }
  console.log(`cited ${chapter}: ${found}`);
}

const payload = {
  source: "https://api.quran.com/api/v4",
  script: "text_uthmani",
  translationId: 20,
  translation: "Saheeh International",
  fetched: "2026-12-01",
  verses,
};

writeFileSync(
  new URL("../src/data/quranComText.json", import.meta.url),
  `${JSON.stringify(payload)}\n`,
);
console.log("verses", Object.keys(verses).length);
