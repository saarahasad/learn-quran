import { ARABIC2_PART1 } from "./arabic2/part1.js";
import { ARABIC2_PART2 } from "./arabic2/part2.js";
import { ARABIC2_PART3 } from "./arabic2/part3.js";
import { ARABIC2_PART3B } from "./arabic2/part3b.js";
import { ARABIC2_PART4 } from "./arabic2/part4.js";

const LESSONS = [
  ...ARABIC2_PART1,
  ...ARABIC2_PART2,
  ...ARABIC2_PART3,
  ...ARABIC2_PART3B,
  ...ARABIC2_PART4,
];

const byId = Object.fromEntries(LESSONS.map((lesson) => [lesson.id, lesson]));

function take(ids) {
  return ids.map((id) => byId[id]);
}

export const ARABIC2_META = {
  id: "arabic-2",
  name: "Arabic Language 2",
  nameAr: "اللغة العربية",
  tagline: "Numbers, the verb, and the endings — semester 2, lesson by lesson.",
  description:
    "Arabic Language, semester 2, taught from the first lesson: كم and the dual, the numbers through 1000, diptotes, إن and كان, the past, present and command, the three states of the present, weak verbs, and the adjective. Each lesson teaches the rule, shows examples, and checks you. The paper at the end covers every lesson.",
  path: "/arabic-2",
  category: "Arabic Language",
  meta: "36 lessons · Checks and a full paper",
  accent: "blue",
  topics: ["Numbers", "The verb", "Case endings"],
  units: 7,
};

export const ARABIC2_EXAM = {
  id: "exam",
  n: "✎",
  title: "Full paper",
  titleAr: "الاختبار",
  kind: "exam",
};

export const ARABIC2_UNITS = [
  {
    id: "u0",
    title: "Start here",
    lessons: take(["start"]),
  },
  {
    id: "u1",
    title: "1 · How many, and the dual",
    lessons: take(["l01", "l02", "l03", "l04"]),
  },
  {
    id: "u2",
    title: "2 · Diptotes, إنّ, and comparison",
    lessons: take(["l05", "l06", "l07", "l08", "l09"]),
  },
  {
    id: "u3",
    title: "3 · The past tense and the sentence",
    lessons: take(["l10", "l11", "l12", "l13", "l14"]),
  },
  {
    id: "u4",
    title: "4 · Present, command, and prohibition",
    lessons: take(["l15", "l16", "l17", "l18", "l19", "l20"]),
  },
  {
    id: "u5",
    title: "5 · The three states, and the whole number",
    lessons: take(["l21", "l22", "l23", "l24", "l25", "l26", "l27", "l28", "l29"]),
  },
  {
    id: "u6",
    title: "6 · كان and the weak verb",
    lessons: take(["l30", "l31", "l32", "l33", "l34", "l35", "l36", "cram"]),
  },
  {
    id: "u7",
    title: "The paper",
    lessons: [ARABIC2_EXAM],
  },
];

export const ARABIC2_LESSONS = ARABIC2_UNITS.flatMap((unit) => unit.lessons);

export const ARABIC2_STUDY_LESSONS = ARABIC2_LESSONS.filter((lesson) => lesson.kind !== "exam");

export const ARABIC2_PAPER = ARABIC2_STUDY_LESSONS.filter((lesson) => lesson.id !== "start").map(
  (lesson) => ({
    ...lesson.paper,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    n: lesson.n,
  }),
);

export function arabic2StudyPath(lessonId) {
  const base = `${ARABIC2_META.path}/study`;
  return lessonId ? `${base}?lesson=${encodeURIComponent(lessonId)}` : base;
}

export function arabic2Banner() {
  return {
    code: "Arabic · Semester 2",
    title: ARABIC2_META.name,
    subtitle: ARABIC2_META.tagline,
    meta: [
      { label: "Lessons", value: "36" },
      { label: "Checks", value: "On every lesson" },
      { label: "Paper", value: `${ARABIC2_PAPER.length} questions` },
    ],
  };
}

export function getArabic2Lesson(id) {
  return ARABIC2_LESSONS.find((lesson) => lesson.id === id) ?? null;
}

export function arabic2RunningHead(lessonId) {
  const unit = ARABIC2_UNITS.find((item) => item.lessons.some((lesson) => lesson.id === lessonId));
  if (!unit || unit.id === "u0" || unit.id === "u7") return "Arabic Language · Semester 2";
  const [num, name] = unit.title.split("·").map((part) => part.trim());
  return `Chapter ${num} · ${name}`;
}

export function arabic2Chapter(unit) {
  if (unit.id === "u0") return { kicker: "Introduction", title: "Before the lessons" };
  const [num, name] = unit.title.split("·").map((part) => part.trim());
  return { kicker: `Chapter ${num}`, title: name };
}
