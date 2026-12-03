import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CourseLayout, {
  CourseLessonNav,
  CourseSidebar,
  CourseSidebarProgress,
  CourseSidebarUnit,
} from "../components/CourseLayout.jsx";
import { useCourseProgress } from "../hooks/useCourseProgress.js";
import {
  FIQH2_FLASHCARDS,
  FIQH2_META,
  FIQH2_QUIZ,
  FIQH2_STUDY_LESSONS,
  FIQH2_TOPICS,
  FIQH2_UNITS,
  fiqh2CoursePath,
} from "../data/fiqh2Course.js";
import { LEARN_ISLAM } from "../data/platform.js";
import "../styles/aqeedah.css";
import "../styles/fiqh2.css";

const DEFAULT_LESSON_ID = FIQH2_STUDY_LESSONS[0]?.id ?? "semester";

const FIQH2_LESSONS_OR_TOOLS = new Set([
  ...FIQH2_STUDY_LESSONS.map((lesson) => lesson.id),
  "flashcards",
  "quiz",
]);

const RULE_LABEL = {
  sunnah: "Sunnah",
  mustahabb: "Mustahabb",
  makruh: "Makruh",
  plain: "Ruling",
};

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function PrayerRing({ items, onOpen }) {
  return (
    <div className="f2-ring">
      <div className="f2-ring-center">
        <p>Completion of the</p>
        <strong>Book of Prayer</strong>
      </div>
      <ul>
        {items.map((item, index) => (
          <li key={item.id} style={{ "--i": index }}>
            <button
              type="button"
              className={`f2-disc f2-disc--${item.tone}${item.label.length > 48 ? " is-long" : ""}`}
              onClick={() => onOpen(item.id)}
            >
              {item.label}
              {item.draft && <small>Soon</small>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function markedParts(text, keys) {
  if (!text) return [];
  if (!keys?.length) return [{ text, hit: false }];
  const ranges = [];
  const sorted = [...keys].sort((a, b) => b.length - a.length);
  for (const key of sorted) {
    if (!key) continue;
    let from = 0;
    while (from < text.length) {
      const at = text.indexOf(key, from);
      if (at < 0) break;
      const end = at + key.length;
      const overlaps = ranges.some((range) => at < range.end && end > range.start);
      if (!overlaps) ranges.push({ start: at, end });
      from = end;
    }
  }
  ranges.sort((a, b) => a.start - b.start);
  const parts = [];
  let cursor = 0;
  for (const range of ranges) {
    if (range.start > cursor) parts.push({ text: text.slice(cursor, range.start), hit: false });
    parts.push({ text: text.slice(range.start, range.end), hit: true });
    cursor = range.end;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), hit: false });
  return parts;
}

function Marked({ text, keys }) {
  return markedParts(text, keys).map((part, index) =>
    part.hit ? (
      <mark key={index} className="f2-mark">
        {part.text}
      </mark>
    ) : (
      <span key={index}>{part.text}</span>
    ),
  );
}

function KeyLine({ keys }) {
  if (!keys?.length) return null;
  return (
    <ul className="f2-keys" aria-label="Key points">
      {keys.map((key) => (
        <li key={key}>{key}</li>
      ))}
    </ul>
  );
}

function FiqhSection({ section, onOpen }) {
  if (section.type === "band") {
    return <h3 className={`f2-band f2-band--${section.tone ?? "clay"}`}>{section.title}</h3>;
  }

  if (section.type === "prose") {
    return (
      <div className={section.keys?.length ? "f2-block" : undefined}>
        <KeyLine keys={section.keys} />
        <p className={section.keys?.length ? "f2-support" : undefined}>
          <Marked text={section.text} keys={section.keys} />
        </p>
      </div>
    );
  }

  if (section.type === "niche") {
    return (
      <div className={section.keys?.length ? "f2-block" : undefined}>
        <KeyLine keys={section.keys} />
        <blockquote className="f2-niche">
          <p className={section.keys?.length ? "f2-support" : undefined}>
            <Marked text={section.text} keys={section.keys} />
          </p>
        </blockquote>
      </div>
    );
  }

  if (section.type === "rule") {
    const tone = section.tone ?? "plain";
    return (
      <aside className={`f2-rule f2-rule--${tone}`}>
        <span className="f2-rule-mark">{RULE_LABEL[tone] ?? "Ruling"}</span>
        <div>
          <KeyLine keys={section.keys} />
          <p className={section.keys?.length ? "f2-support" : undefined}>
            <Marked text={section.text} keys={section.keys} />
          </p>
        </div>
      </aside>
    );
  }

  if (section.type === "thread") {
    return (
      <ol className="f2-thread">
        {section.items.map((item) => (
          <li key={item.n}>
            <span className={`f2-bead f2-bead--${item.tone ?? "navy"}`}>{item.n}</span>
            <div>
              <KeyLine keys={item.keys} />
              <p className={item.keys?.length ? "f2-support" : undefined}>
                <Marked text={item.text} keys={item.keys} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (section.type === "halves") {
    return (
      <div className="f2-halves">
        {section.items.map((item, index) => (
          <article key={item.n} className={`f2-half f2-half--${index === 0 ? "a" : "b"}`}>
            <span>{item.n}</span>
            {item.keys?.[0] && <strong className="f2-half-key">{item.keys[0]}</strong>}
            <p>
              <Marked text={item.text} keys={item.keys} />
            </p>
          </article>
        ))}
      </div>
    );
  }

  if (section.type === "strip") {
    return (
      <ul className="f2-strip">
        {section.items.map((item) => (
          <li key={item.prayer}>
            <strong>{item.prayer}</strong>
            <span>{item.count}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (section.type === "ring") {
    return <PrayerRing items={section.items} onOpen={onOpen} />;
  }

  if (section.type === "soon") {
    return (
      <div className="f2-soon">
        <p className="f2-soon-kicker">Notes coming</p>
        <h3>{section.title}</h3>
        <p>{section.body}</p>
      </div>
    );
  }

  return null;
}

function LessonPanel({ lesson, onPrev, onNext, hasPrev, hasNext, isDone, onToggleComplete, onOpen }) {
  const studyCount = FIQH2_STUDY_LESSONS.length;
  const lessonNum = FIQH2_STUDY_LESSONS.findIndex((item) => item.id === lesson.id) + 1;

  return (
    <article className="f2-sheet">
      <header className="f2-arch">
        <p className="f2-arch-kicker">
          Lesson {lessonNum} of {studyCount}
        </p>
        {lesson.unitTitleAr && (
          <span className="f2-arch-ar" dir="rtl" lang="ar">
            {lesson.unitTitleAr}
          </span>
        )}
        <h2>{lesson.heading || lesson.title}</h2>
        {lesson.unitTitle && <p className="f2-arch-sub">{lesson.unitTitle}</p>}
      </header>
      <div className="f2-body">
        {lesson.sections?.map((section, index) => (
          <FiqhSection key={`${lesson.id}-${index}`} section={section} onOpen={onOpen} />
        ))}
      </div>
      <CourseLessonNav hasPrev={hasPrev} hasNext={hasNext} onPrev={onPrev} onNext={onNext}>
        <button
          type="button"
          className={`course-btn ghost${isDone ? " done" : ""}`}
          onClick={onToggleComplete}
        >
          {isDone ? "✓ Completed" : "Mark as complete"}
        </button>
      </CourseLessonNav>
    </article>
  );
}

function FlashcardsPanel() {
  const [topic, setTopic] = useState("all");
  const [cards, setCards] = useState(FIQH2_FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filterCards = useCallback((nextTopic) => {
    const filtered =
      nextTopic === "all"
        ? [...FIQH2_FLASHCARDS]
        : FIQH2_FLASHCARDS.filter((card) => card.t === nextTopic);
    setCards(filtered);
    setIndex(0);
    setFlipped(false);
  }, []);

  const card = cards[index];

  const goNext = () => {
    setIndex((i) => (i + 1) % cards.length);
    setFlipped(false);
  };

  const goPrev = () => {
    setIndex((i) => (i - 1 + cards.length) % cards.length);
    setFlipped(false);
  };

  const shuffle = () => {
    setCards(shuffleArray(cards));
    setIndex(0);
    setFlipped(false);
  };

  if (!card) {
    return <p>No flashcards for this topic yet.</p>;
  }

  return (
    <div className="aq-practice">
      <header className="aq-practice-head">
        <h2>Flashcards</h2>
        <p>Click the card to reveal the answer.</p>
      </header>

      <div className="aq-practice-controls">
        <select
          className="aq-select"
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value);
            filterCards(event.target.value);
          }}
        >
          {FIQH2_TOPICS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
        <span className="aq-practice-counter">
          Card {index + 1} of {cards.length}
        </span>
      </div>

      <div
        className="aq-flip-scene"
        onClick={() => setFlipped((value) => !value)}
        onKeyDown={(event) => event.key === "Enter" && setFlipped((value) => !value)}
        role="button"
        tabIndex={0}
        aria-label="Flip flashcard"
      >
        <div className={`aq-flip-inner${flipped ? " is-flipped" : ""}`}>
          <div className="aq-flip-face aq-flip-front">
            <span className="aq-flip-tag">Question</span>
            <p>{card.q}</p>
          </div>
          <div className="aq-flip-face aq-flip-back">
            <span className="aq-flip-tag">Answer</span>
            <p style={{ whiteSpace: "pre-line" }}>{card.a}</p>
          </div>
        </div>
      </div>

      <p className="aq-flip-hint">Click card to flip</p>

      <div className="aq-practice-btns">
        <button type="button" className="course-btn secondary" onClick={goPrev}>
          ← Previous
        </button>
        <button type="button" className="course-btn ghost" onClick={shuffle}>
          Shuffle
        </button>
        <button type="button" className="course-btn primary" onClick={goNext}>
          Next →
        </button>
      </div>
    </div>
  );
}

function QuizPanel({ onReviewLesson }) {
  const [phase, setPhase] = useState("setup");
  const [topic, setTopic] = useState("all");
  const [count, setCount] = useState("10");
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);

  const question = questions[index];
  const letters = ["A", "B", "C", "D"];

  const startQuiz = () => {
    const pool =
      topic === "all"
        ? shuffleArray(FIQH2_QUIZ)
        : shuffleArray(FIQH2_QUIZ.filter((item) => item.t === topic));
    const n = count === "all" ? pool.length : Math.min(parseInt(count, 10), pool.length);
    setQuestions(pool.slice(0, n));
    setIndex(0);
    setScore(0);
    setAnswered(false);
    setSelected(null);
    setPhase("quiz");
  };

  const selectOption = (optionIndex) => {
    if (answered || !question) return;
    setAnswered(true);
    setSelected(optionIndex);
    if (optionIndex === question.ans) setScore((value) => value + 1);
  };

  const nextQuestion = () => {
    if (index + 1 >= questions.length) {
      setPhase("results");
      return;
    }
    setIndex((value) => value + 1);
    setAnswered(false);
    setSelected(null);
  };

  const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;

  const resultsMsg = useMemo(() => {
    if (pct >= 90) return `Excellent — ${score} of ${questions.length}.`;
    if (pct >= 70) return `Good work — ${score} of ${questions.length}. Review the missed points and try again.`;
    return `You scored ${score} of ${questions.length}. Return to the notes, then retake the quiz.`;
  }, [pct, score, questions.length]);

  if (phase === "setup") {
    return (
      <div className="aq-practice">
        <header className="aq-practice-head">
          <h2>Knowledge Quiz</h2>
          <p>Questions from the notes added so far.</p>
        </header>
        <div className="aq-quiz-setup">
          <select className="aq-select" value={topic} onChange={(event) => setTopic(event.target.value)}>
            {FIQH2_TOPICS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          <select className="aq-select" value={count} onChange={(event) => setCount(event.target.value)}>
            <option value="5">5 Questions</option>
            <option value="10">10 Questions</option>
            <option value="all">All Questions</option>
          </select>
          <button type="button" className="course-btn primary" onClick={startQuiz}>
            Start Quiz →
          </button>
        </div>
      </div>
    );
  }

  if (phase === "results") {
    return (
      <div className="aq-practice">
        <div className="aq-quiz-results">
          <h2>Quiz complete</h2>
          <div className="aq-score-ring">{pct}%</div>
          <p>{resultsMsg}</p>
          <div className="course-lesson-nav">
            <button type="button" className="course-btn secondary" onClick={() => setPhase("setup")}>
              Try again
            </button>
            <button type="button" className="course-btn primary" onClick={onReviewLesson}>
              Review notes
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="aq-practice">
      <div className="aq-progress-bar">
        <div className="aq-progress-fill" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <div className="aq-quiz-body">
        <p className="aq-q-meta">
          Question {index + 1} of {questions.length}
        </p>
        <h2 className="aq-q-text">{question.q}</h2>
        <div className="aq-options">
          {question.opts.map((opt, optionIndex) => {
            let cls = "aq-opt";
            if (answered) {
              cls += " is-locked";
              if (optionIndex === question.ans) cls += " is-correct";
              else if (optionIndex === selected) cls += " is-wrong";
            }
            return (
              <button key={opt} type="button" className={cls} onClick={() => selectOption(optionIndex)}>
                <span className="aq-opt-ltr">{letters[optionIndex]}</span>
                {opt}
              </button>
            );
          })}
        </div>
        {answered && (
          <div className={`aq-feedback ${selected === question.ans ? "is-correct" : "is-wrong"}`}>
            {selected === question.ans ? (
              <>
                <strong>✓ Correct.</strong> {question.fb}
              </>
            ) : (
              <>
                <strong>✗ Not quite.</strong> {question.fb}
              </>
            )}
          </div>
        )}
        {answered && (
          <button type="button" className="course-btn primary" onClick={nextQuestion}>
            {index === questions.length - 1 ? "See results" : "Next question →"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Fiqh2Page() {
  const { isDone, toggle } = useCourseProgress(FIQH2_META.id);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("lesson");
  const initialId =
    requestedId && FIQH2_LESSONS_OR_TOOLS.has(requestedId) ? requestedId : DEFAULT_LESSON_ID;
  const [activeId, setActiveId] = useState(initialId);

  const lessonIndex = FIQH2_STUDY_LESSONS.findIndex((lesson) => lesson.id === activeId);
  const activeLesson = lessonIndex >= 0 ? FIQH2_STUDY_LESSONS[lessonIndex] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector(".course-main")?.scrollTo(0, 0);
  }, [activeId]);

  const selectLesson = (lessonId) => {
    setActiveId(lessonId);
    setSearchParams({ lesson: lessonId }, { replace: true });
  };

  const goLesson = (delta) => {
    const next = lessonIndex + delta;
    if (next >= 0 && next < FIQH2_STUDY_LESSONS.length) {
      selectLesson(FIQH2_STUDY_LESSONS[next].id);
    }
  };

  const progressPct = Math.round(
    (FIQH2_STUDY_LESSONS.filter((lesson) => isDone(lesson.id)).length / FIQH2_STUDY_LESSONS.length) *
      100,
  );

  const sidebar = (
    <CourseSidebar title="Course outline">
      <CourseSidebarProgress pct={progressPct} label={`${progressPct}% complete`} />
      {FIQH2_UNITS.map((unit) => (
        <CourseSidebarUnit key={unit.id} title={unit.title}>
          {unit.lessons.map((lesson) => (
            <li key={lesson.id}>
              <button
                type="button"
                className={[activeId === lesson.id ? "active" : "", isDone(lesson.id) ? "done" : ""]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => selectLesson(lesson.id)}
              >
                <span className="course-sidebar-lesson-num">{lesson.icon}</span>
                <span>{lesson.title}</span>
                {lesson.draft && <span className="f2-draft">Soon</span>}
                {lesson.badge && <span className="f2-draft">{lesson.badge}</span>}
              </button>
            </li>
          ))}
        </CourseSidebarUnit>
      ))}
    </CourseSidebar>
  );

  const breadcrumbLabel =
    activeLesson?.title ??
    (activeId === "flashcards" ? "Flashcards" : activeId === "quiz" ? "Knowledge Quiz" : "Study");

  return (
    <CourseLayout
      wide
      courseId={FIQH2_META.id}
      breadcrumbs={[
        { label: LEARN_ISLAM.name, to: "/" },
        { label: FIQH2_META.name, to: fiqh2CoursePath() },
        { label: breadcrumbLabel },
      ]}
      sidebar={sidebar}
    >
      {activeLesson && (
        <LessonPanel
          lesson={activeLesson}
          hasPrev={lessonIndex > 0}
          hasNext={lessonIndex < FIQH2_STUDY_LESSONS.length - 1}
          onPrev={() => goLesson(-1)}
          onNext={() => goLesson(1)}
          isDone={isDone(activeLesson.id)}
          onToggleComplete={() => toggle(activeLesson.id)}
          onOpen={selectLesson}
        />
      )}
      {activeId === "flashcards" && <FlashcardsPanel />}
      {activeId === "quiz" && <QuizPanel onReviewLesson={() => selectLesson("voluntary")} />}
    </CourseLayout>
  );
}
