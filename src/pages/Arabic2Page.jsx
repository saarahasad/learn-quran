import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CourseLayout, {
  CourseLessonKicker,
  CourseLessonNav,
  CourseSidebar,
  CourseSidebarProgress,
  CourseSidebarUnit,
} from "../components/CourseLayout.jsx";
import { ExerciseList, LessonReading, Rich } from "../components/Arabic2Reading.jsx";
import { useCourseProgress } from "../hooks/useCourseProgress.js";
import {
  ARABIC2_EXAM,
  ARABIC2_LESSONS,
  ARABIC2_META,
  ARABIC2_PAPER,
  ARABIC2_STUDY_LESSONS,
  ARABIC2_UNITS,
  arabic2RunningHead,
  getArabic2Lesson,
} from "../data/arabic2Course.js";
import { LEARN_ISLAM } from "../data/platform.js";
import "../styles/arabic2.css";

const IDS = new Set(ARABIC2_LESSONS.map((lesson) => lesson.id));

function lessonLabel(lesson) {
  if (lesson.id === "start") return "Introduction";
  if (lesson.id === "cram") return "Summary";
  return `Lesson ${lesson.n}`;
}

function LessonBody({ lesson, onPrev, onNext, hasPrev, hasNext, done, onToggle }) {
  const [picked, setPicked] = useState({});

  return (
    <article className="ar2-course">
      <CourseLessonKicker
        label={lessonLabel(lesson)}
        titleAr={lesson.titleAr}
        title={lesson.title}
        subtitle={arabic2RunningHead(lesson.id)}
      >
        <p className="ar2-course-links">
          <Link to="/arabic-2/book">Printable book</Link>
        </p>
      </CourseLessonKicker>
      <LessonReading lesson={lesson} variant="course" />
      <ExerciseList
        card
        items={lesson.checks}
        picked={picked}
        reveal
        cue="Choose an answer. The reason is given once you have chosen."
        onPick={(index, choice) => setPicked((current) => ({ ...current, [index]: choice }))}
      />
      <CourseLessonNav hasPrev={hasPrev} hasNext={hasNext} onPrev={onPrev} onNext={onNext}>
        <button type="button" className={`course-btn ghost${done ? " done" : ""}`} onClick={onToggle}>
          {done ? "✓ Completed" : "Mark as complete"}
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
      <article className="ar2-course">
        <CourseLessonKicker label="Paper" title="Your result" titleAr="النتيجة" />
        <div className="ar2-result">
          <h3>
            {score} of {total}
          </h3>
          <p>
            {score === total
              ? "Every question matched the rule. Sit it once more tomorrow, from a cold start."
              : "Open each missed lesson, read the rule you missed, and do that lesson’s exercises before you retake."}
          </p>
        </div>
        {misses.map((miss) => (
          <div key={miss.lessonId + miss.q} className="ar2-miss">
            <button type="button" className="ar2-opt" onClick={() => onOpenLesson(miss.lessonId)}>
              Lesson {miss.n} · {miss.lessonTitle}
            </button>
            <p className="ar2-gloss">{miss.q}</p>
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
    <article className="ar2-course">
      <CourseLessonKicker
        label={`Question ${step + 1} of ${total}`}
        title="Full paper"
        titleAr="الاختبار"
        subtitle="One question from every lesson. The lessons stay in order, so a miss tells you exactly which lesson to open."
      />
      <div className="ar2-exam-top">
        <p className="ar2-section">Lesson {item.n}</p>
        <p className="ar2-section">{answered} answered</p>
      </div>
      <div className="ar2-bar" aria-hidden>
        <span style={{ width: `${(answered / total) * 100}%` }} />
      </div>
      <ExerciseList
        card
        items={[item]}
        picked={{ 0: answers[step] }}
        reveal={false}
        heading=""
        numbered={false}
        onPick={(_index, choice) =>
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
