import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CourseLayout, {
  CourseLessonKicker,
  CourseLessonNav,
  CourseSidebar,
  CourseSidebarProgress,
  CourseSidebarUnit,
} from "../components/CourseLayout.jsx";
import { useCourseProgress } from "../hooks/useCourseProgress.js";
import {
  ARABIC2_EXAM,
  ARABIC2_LESSONS,
  ARABIC2_META,
  ARABIC2_PAPER,
  ARABIC2_STUDY_LESSONS,
  ARABIC2_UNITS,
  getArabic2Lesson,
} from "../data/arabic2Course.js";
import { LEARN_ISLAM } from "../data/platform.js";
import "../styles/arabic2.css";

const IDS = new Set(ARABIC2_LESSONS.map((lesson) => lesson.id));

function hasArabic(text) {
  return /[\u0600-\u06FF]/.test(text);
}

const PHRASE = /[\u0600-\u06FF\u0750-\u077F]+(?:\s+[\u0600-\u06FF\u0750-\u077F]+)*/g;

const NEEDS_THE_WORD = /\b(of|in|on|with|for|to|from|by|as|than|into|after|before|between|about|the|a|an|is|are|was|and|or)\s*$/i;

function liftPhrase(sentence, phrase, offset) {
  const before = sentence.slice(0, offset).trim();
  const after = sentence.slice(offset + phrase.length).trim();
  if (/:\s*$/.test(sentence.slice(0, offset))) return true;
  if (before === "" || before === "“" || before === '"') return true;
  if (/^[.!?»"”]*$/.test(after) && !NEEDS_THE_WORD.test(before)) return true;
  return false;
}

function beats(text) {
  return String(text)
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => {
      const plates = [];
      let gloss = "";
      let cursor = 0;
      for (const match of sentence.matchAll(PHRASE)) {
        const phrase = match[0];
        const words = phrase.trim().split(/\s+/).filter(Boolean);
        if (words.length < 2 || !liftPhrase(sentence, phrase, match.index)) continue;
        const before = sentence.slice(cursor, match.index).replace(/:\s*$/, "");
        gloss += before;
        plates.push(phrase.trim());
        cursor = match.index + phrase.length;
      }
      gloss += sentence.slice(cursor);
      gloss = gloss
        .replace(/\s+([,.;:!?])/g, "$1")
        .replace(/\(\s*\)/g, "")
        .replace(/\s{2,}/g, " ")
        .replace(/\s+([.!?])/g, "$1")
        .trim();
      if (/^[.!?،,;:\s]*$/.test(gloss)) gloss = "";
      return { plates, gloss };
    })
    .filter((beat) => beat.plates.length || beat.gloss);
}

function Rich({ text }) {
  const parts = String(text).split(
    /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)/,
  );
  return parts.map((part, index) =>
    hasArabic(part) ? (
      <span key={index} className="ar2-inline" lang="ar">
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

function Beats({ text }) {
  return beats(text).map((beat) => (
    <div key={`${beat.plates.join("|")}|${beat.gloss}`} className="ar2-beat">
      {beat.plates.map((plate) => (
        <p key={plate} className="ar2-plate" lang="ar">
          {plate}
        </p>
      ))}
      {beat.gloss ? (
        <p className="ar2-gloss">
          <Rich text={beat.gloss} />
        </p>
      ) : null}
    </div>
  ));
}

function Choice({ item, picked, onPick, reveal = true }) {
  const show = reveal && picked != null;
  return (
    <fieldset className="ar2-check">
      <div className="ar2-ask">
        <Beats text={item.q} />
      </div>
      <div className={["ar2-options", item.options.every((option) => hasArabic(option) && !/[A-Za-z]/.test(option)) ? "is-arabic" : ""].filter(Boolean).join(" ")}>
        {item.options.map((option, index) => {
          const arabic = hasArabic(option);
          const latin = /[A-Za-z]/.test(option);
          let tone = "";
          if (show && index === item.answer) tone = "is-right";
          else if (show && index === picked) tone = "is-wrong";
          else if (!show && index === picked) tone = "is-picked";
          return (
            <button
              key={option}
              type="button"
              className={["ar2-opt", arabic && !latin ? "ar2-opt-ar" : "", tone].filter(Boolean).join(" ")}
              lang={arabic && !latin ? "ar" : undefined}
              dir={arabic && !latin ? "rtl" : undefined}
              disabled={show}
              onClick={() => onPick(index)}
            >
              {arabic && !latin ? option : <Rich text={option} />}
            </button>
          );
        })}
      </div>
      {show && (
        <p className="ar2-why">
          <Rich text={item.why} />
        </p>
      )}
    </fieldset>
  );
}

function LessonBody({ lesson, onPrev, onNext, hasPrev, hasNext, done, onToggle }) {
  const [picked, setPicked] = useState({});
  const answered = lesson.checks.filter((_, index) => picked[index] != null).length;

  return (
    <article className="ar2-lesson" key={lesson.id}>
      <CourseLessonKicker
        label={`Lesson ${lesson.n}`}
        title={lesson.title}
        titleAr={lesson.titleAr}
      />
      <div className="ar2-focus">
        <p className="ar2-kicker">Look for this</p>
        <Beats text={lesson.focus} />
      </div>
      {lesson.table && (
        <div className="ar2-table-wrap">
          <table className="ar2-table">
            <thead>
              <tr>
                {lesson.table.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lesson.table.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell) => (
                    <td key={cell} lang={hasArabic(cell) ? "ar" : undefined}>
                      {hasArabic(cell) ? cell : <Rich text={cell} />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {lesson.examples?.length > 0 && (
        <section className="ar2-examples">
          <p className="ar2-kicker">See it</p>
          {lesson.examples.map((example) => (
            <figure key={example.ar} className="ar2-ex">
              <p className="ar2-plate" lang="ar">
                {example.ar}
              </p>
              <figcaption className="ar2-gloss">
                <Rich text={example.en} />
              </figcaption>
            </figure>
          ))}
        </section>
      )}
      {lesson.rules.map((rule) => (
        <section key={rule.title} className="ar2-rule">
          <h3>{rule.title}</h3>
          <Beats text={rule.body} />
        </section>
      ))}
      {lesson.traps?.length > 0 && (
        <section className="ar2-trap">
          <p className="ar2-kicker">The usual mistake</p>
          {lesson.traps.map((trap) => (
            <Beats key={trap} text={trap} />
          ))}
        </section>
      )}
      <div className="ar2-stack">
        <p className="ar2-kicker">
          Check yourself · {answered} of {lesson.checks.length}
        </p>
        {lesson.checks.map((item, index) => (
          <Choice
            key={item.q}
            item={item}
            picked={picked[index]}
            onPick={(choice) => setPicked((current) => ({ ...current, [index]: choice }))}
          />
        ))}
      </div>
      <CourseLessonNav hasPrev={hasPrev} hasNext={hasNext} onPrev={onPrev} onNext={onNext}>
        <button type="button" className="course-btn secondary" onClick={onToggle}>
          {done ? "Studied" : "Mark studied"}
        </button>
      </CourseLessonNav>
    </article>
  );
}

function ExamBody({ onOpenLesson, onFinish }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() => ARABIC2_PAPER.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const total = ARABIC2_PAPER.length;
  const item = ARABIC2_PAPER[step];
  const answered = answers.filter((answer) => answer != null).length;

  const misses = useMemo(() => {
    if (!submitted) return [];
    return ARABIC2_PAPER.flatMap((question, index) =>
      answers[index] === question.answer
        ? []
        : [{ ...question, picked: answers[index], index }],
    );
  }, [answers, submitted]);

  if (submitted) {
    const score = total - misses.length;
    return (
      <article className="ar2-lesson">
        <CourseLessonKicker label="Paper" title="Your result" titleAr="النتيجة" />
        <div className="ar2-result">
          <h3>
            {score} of {total}
          </h3>
          <p>
            {score === total
              ? "Every question matched the rule. Sit it once more tomorrow, from a cold start."
              : "Open each missed lesson, read only the rule you missed, and do that lesson’s checks before you retake."}
          </p>
        </div>
        {misses.map((miss) => (
          <div key={miss.lessonId + miss.q} className="ar2-miss">
            <button type="button" className="ar2-opt" onClick={() => onOpenLesson(miss.lessonId)}>
              Lesson {miss.n} · {miss.lessonTitle}
            </button>
            <p>{miss.q}</p>
            <p className="ar2-why">
              <Rich
                text={`${
                  miss.picked == null ? "Not answered. " : `You chose: ${miss.options[miss.picked]}. `
                }${miss.why}`}
              />
            </p>
          </div>
        ))}
        <CourseLessonNav
          hasPrev
          hasNext
          prevLabel="Summary"
          nextLabel="Retake"
          onPrev={() => onOpenLesson("cram")}
          onNext={() => {
            setAnswers(ARABIC2_PAPER.map(() => null));
            setStep(0);
            setSubmitted(false);
          }}
        />
      </article>
    );
  }

  return (
    <article className="ar2-lesson">
      <CourseLessonKicker
        label={`Question ${step + 1} of ${total}`}
        title="Full paper"
        titleAr="الاختبار"
        subtitle="One question from every lesson. The lessons stay in order, so a miss tells you exactly which lesson to open and learn again."
      />
      <div className="ar2-exam-top">
        <p className="ar2-kicker">Lesson {item.n}</p>
        <p className="ar2-kicker">{answered} answered</p>
      </div>
      <div className="ar2-bar" aria-hidden>
        <span style={{ width: `${(answered / total) * 100}%` }} />
      </div>
      <Choice
        item={item}
        reveal={false}
        picked={answers[step]}
        onPick={(choice) =>
          setAnswers((current) => current.map((value, index) => (index === step ? choice : value)))
        }
      />
      <CourseLessonNav
        hasPrev={step > 0}
        hasNext
        prevLabel="← Previous"
        nextLabel={step === total - 1 ? "Submit paper" : "Next →"}
        onPrev={() => setStep((current) => Math.max(0, current - 1))}
        onNext={() => {
          if (step < total - 1) {
            setStep((current) => current + 1);
            return;
          }
          const missing = answers.findIndex((answer) => answer == null);
          if (missing !== -1) {
            setStep(missing);
            return;
          }
          setSubmitted(true);
          onFinish();
        }}
      />
    </article>
  );
}

export default function Arabic2Page() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("lesson");
  const activeId = IDS.has(requested) ? requested : ARABIC2_STUDY_LESSONS[0].id;
  const active = getArabic2Lesson(activeId) ?? ARABIC2_STUDY_LESSONS[0];
  const studyIndex = ARABIC2_STUDY_LESSONS.findIndex((lesson) => lesson.id === active.id);
  const { isDone, toggle, markDone } = useCourseProgress(ARABIC2_META.id);
  const doneCount = ARABIC2_STUDY_LESSONS.filter((lesson) => isDone(lesson.id)).length;
  const progressPct = Math.round((doneCount / ARABIC2_STUDY_LESSONS.length) * 100);

  const select = (id) => {
    const next = new URLSearchParams(params);
    next.set("lesson", id);
    setParams(next, { replace: false });
  };

  const sidebar = (
    <CourseSidebar title="Lessons">
      <CourseSidebarProgress pct={progressPct} label={`${progressPct}% studied`} />
      {ARABIC2_UNITS.map((unit) => (
        <CourseSidebarUnit key={unit.id} title={unit.title}>
          {unit.lessons.map((lesson) => (
            <li key={lesson.id}>
              <button
                type="button"
                className={[activeId === lesson.id ? "active" : "", isDone(lesson.id) ? "done" : ""]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => select(lesson.id)}
              >
                <span className="course-sidebar-lesson-num">{lesson.n}</span>
                <span>{lesson.title}</span>
              </button>
            </li>
          ))}
        </CourseSidebarUnit>
      ))}
    </CourseSidebar>
  );

  return (
    <CourseLayout
      wide
      courseId={ARABIC2_META.id}
      breadcrumbs={[
        { label: LEARN_ISLAM.name, to: "/" },
        { label: ARABIC2_META.name, to: ARABIC2_META.path },
        { label: active.title },
      ]}
      sidebar={sidebar}
    >
      {active.kind === "exam" ? (
        <ExamBody
          key="exam"
          onOpenLesson={select}
          onFinish={() => markDone(ARABIC2_EXAM.id)}
        />
      ) : (
        <LessonBody
          key={active.id}
          lesson={active}
          done={isDone(active.id)}
          onToggle={() => toggle(active.id)}
          hasPrev={studyIndex > 0}
          hasNext={studyIndex < ARABIC2_STUDY_LESSONS.length - 1}
          onPrev={() => select(ARABIC2_STUDY_LESSONS[studyIndex - 1].id)}
          onNext={() => select(ARABIC2_STUDY_LESSONS[studyIndex + 1].id)}
        />
      )}
    </CourseLayout>
  );
}
