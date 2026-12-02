const FATHATAN = "\u064B";
const DAMMATAN = "\u064C";
const KASRATAN = "\u064D";
const FATHA = "\u064E";
const DAMMA = "\u064F";
const KASRA = "\u0650";
const SUKUN = "\u0652";
function isMark(ch) {
  const code = ch.codePointAt(0);
  return code === 0x0670 || (code >= 0x064b && code <= 0x065f);
}

function has(marks, mark) {
  return marks.includes(mark);
}

function tanween(marks) {
  if (has(marks, DAMMATAN)) return "marfoo";
  if (has(marks, FATHATAN)) return "mansoob";
  if (has(marks, KASRATAN)) return "majroor";
  return "";
}

function shortVowel(marks) {
  if (tanween(marks)) return "";
  if (has(marks, DAMMA)) return "marfoo";
  if (has(marks, FATHA)) return "mansoob";
  if (has(marks, KASRA)) return "majroor";
  if (has(marks, SUKUN)) return "sukoon";
  return "";
}

function scan(word) {
  let skel = "";
  let last = "";
  let lastMarks = "";
  let prev = "";
  let prevMarks = "";
  let before = "";
  let beforeMarks = "";
  for (const ch of word) {
    if (ch === "\u0640") continue;
    if (isMark(ch)) {
      lastMarks += ch;
      continue;
    }
    before = prev;
    beforeMarks = prevMarks;
    prev = last;
    prevMarks = lastMarks;
    last = ch;
    lastMarks = "";
    skel += ch;
  }
  return { skel, last, lastMarks, prev, prevMarks, before, beforeMarks };
}

function caseName(skel) {
  if (skel === "مرفوع" || skel === "رفع" || skel === "ضمة") return "marfoo";
  if (skel === "منصوب" || skel === "نصب" || skel === "فتحة") return "mansoob";
  if (skel === "مجرور" || skel === "جر" || skel === "كسرة") return "majroor";
  if (skel === "مجزوم" || skel === "جزم" || skel === "سكون") return "sukoon";
  return "";
}

/** Color only an ending that visibly is the case or the mood. Leave the rest in ink. */
export function iraab(token) {
  const word = String(token).replace(/[^\u0600-\u06FF]/g, "");
  if (!word) return "";
  const { skel, last, lastMarks, prev, prevMarks, beforeMarks } = scan(word);
  const named = caseName(skel);
  if (named) return named;

  let mark = tanween(lastMarks);
  if (!mark && (last === "ا" || last === "ى" || last === "آ")) mark = tanween(prevMarks);
  if (mark) {
    if (mark === "majroor" && skel.endsWith("ات")) return "oblique";
    return mark;
  }

  const noonFatha = last === "ن" && has(lastMarks, FATHA) && !has(lastMarks, FATHATAN);
  const noonKasra = last === "ن" && has(lastMarks, KASRA) && !has(lastMarks, KASRATAN);
  if (noonFatha && prev === "و" && has(beforeMarks, DAMMA)) return "marfoo";
  if (noonKasra && prev === "ا") return "marfoo";
  if (noonFatha && prev === "ي" && has(beforeMarks, KASRA)) return "oblique";
  if (noonKasra && prev === "ي" && has(prevMarks, SUKUN)) return "oblique";

  if (skel.endsWith("ات")) {
    const vow = shortVowel(lastMarks);
    if (vow === "marfoo") return "marfoo";
    if (vow === "majroor") return "oblique";
  }

  if (skel.startsWith("ال") && skel.length > 3) {
    const vow = shortVowel(lastMarks);
    if (vow === "marfoo" || vow === "mansoob" || vow === "majroor") return vow;
  }

  if (last === "ه") {
    if (prev && prev !== "ت") {
      const vow = shortVowel(prevMarks);
      if (vow === "marfoo" || vow === "mansoob" || vow === "majroor") return vow;
    }
    return "";
  }

  if (skel.length >= 3 && skel !== "نحن" && !skel.endsWith("ت") && !skel.endsWith("وا")) {
    if (has(lastMarks, DAMMA) && !has(lastMarks, DAMMATAN)) return "marfoo";
    if (has(lastMarks, KASRA) && !has(lastMarks, KASRATAN)) return "majroor";
  }

  const head = skel[0];
  const verbLike =
    !skel.endsWith("ن") &&
    ((head === "ي" && skel.length >= 3) || ((head === "ت" || head === "ن") && skel.length >= 4));
  if (verbLike && has(lastMarks, SUKUN)) return "sukoon";
  if (verbLike && skel.length >= 4 && has(lastMarks, FATHA) && !has(lastMarks, FATHATAN)) return "mansoob";
  return "";
}
