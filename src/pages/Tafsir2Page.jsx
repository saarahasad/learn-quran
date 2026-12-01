import { useCallback, useMemo, useState } from "react";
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
  TAFSIR2_FLASHCARDS,
  TAFSIR2_META,
  TAFSIR2_QUIZ,
  TAFSIR2_STUDY_LESSONS,
  TAFSIR2_TOPICS,
  TAFSIR2_UNITS,
  tafsir2CoursePath,
} from "../data/tafsir2Course.js";
import AyahText from "../components/tafsir/AyahText.jsx";
import { LEARN_ISLAM } from "../data/platform.js";
import { applyRange, blankScope, passageArabic, TAFSIR2_CHAPTER } from "../utils/quranCite.js";
import "../styles/aqeedah.css";
import "../styles/tafsir.css";

const DEFAULT_LESSON_ID = TAFSIR2_STUDY_LESSONS[0]?.id ?? "unit-map";

const TAFSIR2_LESSONS_OR_TOOLS = new Set([
  ...TAFSIR2_STUDY_LESSONS.map((lesson) => lesson.id),
  "flashcards",
  "quiz",
]);

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function AqeedahSection({ section, scope }) {
  if (scope && section.type === "heading") applyRange(scope, section.kicker);
  if (scope && section.type === "passage") applyRange(scope, section.ref);

  if (section.type === "surahBanner") {
    return (
      <header className="tf-surah-banner">
        <h3>{section.title}</h3>
        {section.lines?.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </header>
    );
  }

  if (section.type === "passage") {
    const arabicVerses = passageArabic(section.ref, section.verses);
    return (
      <figure className="tf-passage">
        {section.lead && <p className="tf-passage-lead">{section.lead}</p>}
        <div className="tf-passage-frame">
          <div className="tf-passage-ar" dir="rtl" lang="ar">
            {arabicVerses.map((verse) => (
              <span key={verse.n} className="tf-ayah-ar">
                {verse.ar}
                <span className="tf-ayah-n">{verse.n}</span>
              </span>
            ))}
          </div>
        </div>
        <figcaption>
          {section.translation && <p>{section.translation}</p>}
          {section.ref && <cite>{section.ref}</cite>}
        </figcaption>
      </figure>
    );
  }

  if (section.type === "ribbon") {
    return (
      <aside className={`tf-ribbon tf-ribbon--${section.tone ?? "teal"}`}>
        {section.title && <strong>{section.title}</strong>}
        <p>
          <AyahText text={section.body} scope={scope} />
        </p>
      </aside>
    );
  }

  if (section.type === "verse") {
    return (
      <article className="tf-verse">
        {section.ayah && <AyahText text={section.ayah} scope={scope} />}
        {section.paras?.map((para) => (
          <p key={para}>
            <AyahText text={para} scope={scope} />
          </p>
        ))}
        {section.quote && (
          <blockquote className="tf-verse-quote">
            <AyahText text={section.quote.text} scope={scope} citeRef={section.quote.ref} />
            {section.quote.ref && <cite>{section.quote.ref}</cite>}
          </blockquote>
        )}
      </article>
    );
  }

  if (section.type === "terms") {
    return (
      <div className="tf-terms">
        {section.items.map((item) => (
          <article key={item.word} className="tf-term">
            <p className="tf-term-word">{item.word}</p>
            {item.gloss && <p className="tf-term-gloss">{item.gloss}</p>}
            <p>
              <AyahText text={item.body} scope={scope} />
            </p>
          </article>
        ))}
      </div>
    );
  }

  if (section.type === "views") {
    return (
      <section className="tf-views">
        {section.title && <h4>{section.title}</h4>}
        <ol>
          {section.items.map((item, index) => (
            <li key={item} className={index === 0 ? "is-preferred" : ""}>
              <span>{index + 1}</span>
              <p>
                <AyahText text={item} scope={scope} />
              </p>
            </li>
          ))}
        </ol>
        {section.note && (
          <p className="tf-views-note">
            <AyahText text={section.note} scope={scope} />
          </p>
        )}
      </section>
    );
  }

  if (section.type === "bars") {
    return (
      <div className="tf-bars">
        {section.items.map((item) => (
          <article key={item.title} className={`tf-bar tf-bar--${item.tone}`}>
            <h4>{item.title}</h4>
            <p>
              <AyahText text={item.body} scope={scope} />
            </p>
          </article>
        ))}
      </div>
    );
  }

  if (section.type === "index") {
    return (
      <section className={`tf-index tf-index--${section.tone ?? "gold"}`}>
        <h3>{section.title}</h3>
        <ol>
          {section.items.map((item) => (
            <li key={item}>
              <AyahText text={item} scope={scope} />
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (section.type === "benefits") {
    return (
      <section className="tf-benefits">
        {section.title && <h3>{section.title}</h3>}
        <ol>
          {section.items.map((item) => (
            <li key={item.n} className={`tf-benefit tf-benefit--${item.tone ?? "green"}`}>
              <span className="tf-benefit-n">{item.n}</span>
              <div className="tf-benefit-body">
                {(Array.isArray(item.body) ? item.body : [item.body]).map((para) => (
                  <p key={para}>
                    <AyahText text={para} scope={scope} />
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (section.type === "worksheet") {
    return (
      <section className="tf-reflect">
        <header className="tf-reflect-head">
          <span className="tf-reflect-mark" aria-hidden>
            ✓
          </span>
          <h3>{section.title ?? "Activities"}</h3>
        </header>
        <div className="tf-reflect-body">
          {section.lead && (
            <p className="tf-reflect-lead">
              <AyahText text={section.lead} scope={scope} />
            </p>
          )}
          <ol className="tf-sheet">
            {section.items.map((item) => (
              <li key={item.n}>
                <p className="tf-reflect-q">
                  <span className="tf-reflect-n">{item.n}</span>
                  <span>
                    <AyahText text={item.prompt} scope={scope} />
                  </span>
                </p>
                {item.table ? (
                  <table className="tf-sheet-table">
                    <thead>
                      <tr>
                        {item.table.columns.map((column) => (
                          <th key={column}>{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {item.table.rows.map((row) => {
                        const cells = Array.isArray(row) ? row : [row, ""];
                        return (
                          <tr key={cells.join("|")}>
                            {cells.map((cell, index) => (
                              <td key={index} {...(cell ? {} : { "aria-label": "Write here" })}>
                                {cell ? <AyahText text={cell} scope={scope} /> : cell}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : item.parts ? (
                  <ol className="tf-sheet-parts">
                    {item.parts.map((part) => (
                      <li key={part.text}>
                        <p className="tf-sheet-ayah">
                          <AyahText text={part.text} scope={scope} />
                        </p>
                        <div className="aq-write-lines" aria-hidden>
                          <span />
                          <span />
                          <span />
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="aq-write-lines" aria-hidden>
                    <span />
                    <span />
                    <span />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  if (section.type === "reflect") {
    return (
      <section className="tf-reflect">
        <header className="tf-reflect-head">
          <span className="tf-reflect-mark" aria-hidden>
            ✓
          </span>
          <h3>{section.title ?? "Activities"}</h3>
        </header>
        <div className="tf-reflect-body">
          <p className="tf-reflect-q">
            {section.n && <span className="tf-reflect-n">{section.n}</span>}
            <span>
              <AyahText text={section.prompt} scope={scope} />
            </span>
          </p>
          <ol>
            {section.parts.map((part) => (
              <li key={part.letter}>
                <p>
                  <strong>{part.letter}.</strong> <AyahText text={part.text} scope={scope} />
                </p>
                <div className="aq-write-lines" aria-hidden>
                  <span />
                  <span />
                  <span />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  if (section.type === "heading") {
    return (
      <header className="aq-heading">
        {section.kicker && <p className="aq-kicker">{section.kicker}</p>}
        {section.title && <h3>{section.title}</h3>}
      </header>
    );
  }

  if (section.type === "intro") {
    return (
      <p className="aq-intro">
        <AyahText text={section.text} scope={scope} />
      </p>
    );
  }

  if (section.type === "definition") {
    return (
      <div className="aq-definition">
        {section.label && <p className="aq-definition-label">{section.label}</p>}
        {section.title && <h4>{section.title}</h4>}
        <p>
          <AyahText text={section.body} scope={scope} />
        </p>
      </div>
    );
  }

  if (section.type === "split") {
    return (
      <div className={`aq-split aq-split--${section.items.length}`}>
        {section.items.map((item) => (
          <div key={item.label ?? item.title} className="aq-split-card">
            {item.label && <p className="aq-split-label">{item.label}</p>}
            {item.title && <h4>{item.title}</h4>}
            <p>
              <AyahText text={item.body} scope={scope} />
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (section.type === "ayah") {
    return (
      <blockquote className="aq-ayah">
        <p>
          <AyahText text={section.text} scope={scope} citeRef={section.ref} />
        </p>
        {section.ref && <cite>{section.ref}</cite>}
      </blockquote>
    );
  }

  if (section.type === "note") {
    return (
      <aside className={`aq-note aq-note--${section.tone ?? "info"}`}>
        {section.title && <strong>{section.title}</strong>}
        <p>
          <AyahText text={section.body} scope={scope} />
        </p>
      </aside>
    );
  }

  if (section.type === "cards") {
    return (
      <div className="aq-cards">
        {section.items.map((item) => (
          <article key={item.title} className="aq-card">
            <h4>{item.title}</h4>
            <p>
              <AyahText text={item.body} scope={scope} />
            </p>
          </article>
        ))}
      </div>
    );
  }

  if (section.type === "pillars") {
    return (
      <div className="aq-pillars">
        {section.title && <h4 className="aq-pillars-title">{section.title}</h4>}
        <ol className="aq-pillars-grid">
          {section.items.map((item) => (
            <li key={item.n} className={`aq-pillar aq-pillar--${item.n}`}>
              <span className="aq-pillar-n">{item.n}</span>
              <h4>{item.title}</h4>
              <p>
              <AyahText text={item.body} scope={scope} />
            </p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (section.type === "evidence") {
    return (
      <ol className="aq-evidence">
        {section.items.map((item) => (
          <li key={item.n} className={`aq-evidence-item aq-evidence-item--${((item.n - 1) % 6) + 1}`}>
            <span className="aq-evidence-n">{item.n}</span>
            <div>
              {item.lead && (
                <p className="aq-evidence-lead">
                  <AyahText text={item.lead} scope={scope} />
                </p>
              )}
              {item.body && (
                <p className="aq-evidence-body">
                  <AyahText text={item.body} scope={scope} />
                </p>
              )}
              {item.text && (
                <p className="aq-evidence-text">
                  <AyahText text={item.text} scope={scope} citeRef={item.ref} />
                </p>
              )}
              {item.ref && <cite>{item.ref}</cite>}
              {item.blocks?.map((block) => (
                <div
                  key={`${item.n}-${block.ref ?? block.text}`}
                  className={`aq-quote aq-quote--${block.kind ?? "ayah"}`}
                >
                  <p>
                    <AyahText text={block.text} scope={scope} citeRef={block.ref} />
                  </p>
                  {block.ref && <cite>{block.ref}</cite>}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (section.type === "list") {
    const ListTag = section.ordered ? "ol" : "ul";
    return (
      <ListTag className={`aq-list${section.ordered ? " aq-list--ordered" : ""}`}>
        {section.items.map((item) => {
          if (typeof item === "string") {
            return (
              <li key={item}>
                <AyahText text={item} scope={scope} />
              </li>
            );
          }
          return (
            <li key={item.title}>
              <strong>{item.title}</strong>
              {item.body ? (
                <>
                  {" — "}
                  <AyahText text={item.body} scope={scope} />
                </>
              ) : null}
            </li>
          );
        })}
      </ListTag>
    );
  }

  if (section.type === "roadmap") {
    return (
      <ol className="aq-roadmap">
        {section.items.map((item, index) => (
          <li key={item.title} className={`aq-roadmap-item aq-roadmap-item--${(index % 6) + 1}`}>
            <span className="aq-roadmap-n">{index + 1}</span>
            <div>
              <h4>{item.title}</h4>
              {item.subtitle && <p>{item.subtitle}</p>}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (section.type === "pair") {
    return (
      <div className="aq-pair">
        {section.items.map((item) => (
          <article key={item.title} className={`aq-pair-card aq-pair-card--${item.tone ?? "a"}`}>
            <h4>{item.title}</h4>
            <p>
              <AyahText text={item.body} scope={scope} />
            </p>
          </article>
        ))}
      </div>
    );
  }

  if (section.type === "conditions") {
    return (
      <ol className="aq-conditions">
        {section.items.map((item) => (
          <li key={item.n} className={`aq-condition aq-condition--${item.n}`}>
            <span className="aq-condition-n">{item.n}</span>
            <div>
              <h4>{item.title}</h4>
              <p>
              <AyahText text={item.body} scope={scope} />
            </p>
              {item.blocks?.map((block) => (
                <div
                  key={`${item.n}-${block.ref ?? block.text}`}
                  className={`aq-quote aq-quote--${block.kind ?? "ayah"}`}
                >
                  <p>
                    <AyahText text={block.text} scope={scope} citeRef={block.ref} />
                  </p>
                  {block.ref && <cite>{block.ref}</cite>}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (section.type === "conditionMap") {
    return (
      <section className="aq-cmap">
        {section.title && <h3>{section.title}</h3>}
        <ul className="aq-cmap-grid">
          {section.items.map((item, index) => (
            <li key={item} className={`aq-cmap-node aq-cmap-node--${index + 1}`}>
              <AyahText text={item} scope={scope} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (section.type === "comingSoon") {
    return (
      <div className="aq-coming">
        <p className="aq-coming-kicker">Notes coming</p>
        {section.title && <h3>{section.title}</h3>}
        <p>
          <AyahText text={section.body} scope={scope} />
        </p>
      </div>
    );
  }

  if (section.type === "activities") {
    return (
      <section className="aq-activities">
        <h3>{section.title ?? "Activities"}</h3>
        <ol>
          {section.items.map((item, index) => (
            <li key={item}>
              <span className="aq-activities-n">{index + 1}</span>
              <div>
                <p>
                  <AyahText text={item} scope={scope} />
                </p>
                <div className="aq-write-lines" aria-hidden>
                  <span />
                  <span />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (section.type === "qa") {
    return (
      <aside className="aq-qa">
        <p className="aq-qa-q">
          <strong>If someone were to ask: </strong>
          <AyahText text={section.question} scope={scope} />
        </p>
        <p className="aq-qa-a">
          <strong>The answer is: </strong>
          <AyahText text={section.answer} scope={scope} />
        </p>
      </aside>
    );
  }

  if (section.type === "trueFalse") {
    return (
      <section className="aq-tf">
        <div className="aq-tf-head">
          {section.n && <span className="aq-activities-n">{section.n}</span>}
          <p>
            <AyahText text={section.prompt} scope={scope} />
          </p>
        </div>
        <ol className="aq-tf-list">
          {section.items.map((item) => (
            <li key={item.letter}>
              <span className="aq-tf-ltr">{item.letter}</span>
              <p>
                <AyahText text={item.text} scope={scope} />
              </p>
              <span className="aq-tf-mark">( )</span>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return null;
}

function LessonPanel({ lesson, onPrev, onNext, hasPrev, hasNext, isDone, onToggleComplete }) {
  const studyCount = TAFSIR2_STUDY_LESSONS.length;
  const lessonNum = TAFSIR2_STUDY_LESSONS.findIndex((item) => item.id === lesson.id) + 1;
  const scope = blankScope(TAFSIR2_CHAPTER[lesson.unitId] ?? null);
  applyRange(scope, lesson.title);

  return (
    <article className="aq-lesson">
      <CourseLessonKicker
        label={`Lesson ${lessonNum} of ${studyCount}`}
        titleAr={lesson.unitTitleAr}
        title={lesson.title}
        subtitle={
          lesson.unitNum ? `Unit ${lesson.unitNum} · ${lesson.unitTitle}` : lesson.unitTitle
        }
      />
      <div className="aq-body">
        {lesson.sections?.map((section, index) => (
          <AqeedahSection key={`${lesson.id}-${index}`} section={section} scope={scope} />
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
  const [cards, setCards] = useState(TAFSIR2_FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filterCards = useCallback((nextTopic) => {
    const filtered =
      nextTopic === "all"
        ? [...TAFSIR2_FLASHCARDS]
        : TAFSIR2_FLASHCARDS.filter((card) => card.t === nextTopic);
    setCards(filtered);
    setIndex(0);
    setFlipped(false);
  }, []);

  const card = cards[index];
  const cardScope = blankScope(card ? TAFSIR2_CHAPTER[card.t] : null);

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
    return <p className="aq-intro">No flashcards for this topic yet.</p>;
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
          {TAFSIR2_TOPICS.map((item) => (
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
            <p>
              <AyahText text={card.q} scope={cardScope} />
            </p>
          </div>
          <div className="aq-flip-face aq-flip-back">
            <span className="aq-flip-tag">Answer</span>
            <p style={{ whiteSpace: "pre-line" }}>
              <AyahText text={card.a} scope={cardScope} />
            </p>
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
  const quizScope = blankScope(question ? TAFSIR2_CHAPTER[question.t] : null);

  const startQuiz = () => {
    const pool =
      topic === "all"
        ? shuffleArray(TAFSIR2_QUIZ)
        : shuffleArray(TAFSIR2_QUIZ.filter((item) => item.t === topic));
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
    if (pct >= 90) {
      return `Excellent — ${score} of ${questions.length}. A strong grasp of these verses from Juz ‘Amma.`;
    }
    if (pct >= 70) {
      return `Good work — ${score} of ${questions.length}. Review the missed verses and try again.`;
    }
    return `You scored ${score} of ${questions.length}. Return to the notes, then retake the quiz.`;
  }, [pct, score, questions.length]);

  if (phase === "setup") {
    return (
      <div className="aq-practice">
        <header className="aq-practice-head">
          <h2>Knowledge Quiz</h2>
          <p>Test what you have studied so far. More questions will be added with each unit.</p>
        </header>
        <div className="aq-quiz-setup">
            <select className="aq-select" value={topic} onChange={(event) => setTopic(event.target.value)}>
              {TAFSIR2_TOPICS.map((item) => (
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
        <h2 className="aq-q-text">
          <AyahText text={question.q} scope={quizScope} />
        </h2>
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
                <AyahText text={opt} scope={quizScope} />
              </button>
            );
          })}
        </div>
        {answered && (
          <div className={`aq-feedback ${selected === question.ans ? "is-correct" : "is-wrong"}`}>
            {selected === question.ans ? (
              <>
                <strong>✓ Correct.</strong> <AyahText text={question.fb} scope={quizScope} />
              </>
            ) : (
              <>
                <strong>✗ Not quite.</strong> <AyahText text={question.fb} scope={quizScope} />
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

export default function Tafsir2Page() {
  const { isDone, toggle } = useCourseProgress(TAFSIR2_META.id);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("lesson");
  const initialId =
    requestedId && TAFSIR2_LESSONS_OR_TOOLS.has(requestedId) ? requestedId : DEFAULT_LESSON_ID;
  const [activeId, setActiveId] = useState(initialId);

  const lessonIndex = TAFSIR2_STUDY_LESSONS.findIndex((lesson) => lesson.id === activeId);
  const activeLesson = lessonIndex >= 0 ? TAFSIR2_STUDY_LESSONS[lessonIndex] : null;

  const selectLesson = (lessonId) => {
    setActiveId(lessonId);
    setSearchParams({ lesson: lessonId }, { replace: true });
  };

  const goLesson = (delta) => {
    const next = lessonIndex + delta;
    if (next >= 0 && next < TAFSIR2_STUDY_LESSONS.length) {
      selectLesson(TAFSIR2_STUDY_LESSONS[next].id);
    }
  };

  const progressPct = Math.round(
    (TAFSIR2_STUDY_LESSONS.filter((lesson) => isDone(lesson.id)).length /
      TAFSIR2_STUDY_LESSONS.length) *
      100,
  );

  const sidebar = (
    <CourseSidebar title="Course outline">
      <CourseSidebarProgress pct={progressPct} label={`${progressPct}% complete`} />
      {TAFSIR2_UNITS.map((unit) => (
        <CourseSidebarUnit
          key={unit.id}
          title={unit.title}
          titleAr={unit.titleAr}
          kicker={unit.num ? `Unit ${unit.num}` : undefined}
        >
          {unit.lessons.map((lesson) => (
            <li key={lesson.id}>
              <button
                type="button"
                className={[
                  activeId === lesson.id ? "active" : "",
                  isDone(lesson.id) ? "done" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => selectLesson(lesson.id)}
              >
                <span className="course-sidebar-lesson-num">{lesson.icon}</span>
                <span>{lesson.title}</span>
                {lesson.draft && <span className="aq-draft-chip">Soon</span>}
                {lesson.badge && <span className="aq-draft-chip">{lesson.badge}</span>}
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
      courseId={TAFSIR2_META.id}
      breadcrumbs={[
        { label: LEARN_ISLAM.name, to: "/" },
        { label: TAFSIR2_META.name, to: tafsir2CoursePath() },
        { label: breadcrumbLabel },
      ]}
      sidebar={sidebar}
    >
      {activeLesson && (
        <LessonPanel
          lesson={activeLesson}
          hasPrev={lessonIndex > 0}
          hasNext={lessonIndex < TAFSIR2_STUDY_LESSONS.length - 1}
          onPrev={() => goLesson(-1)}
          onNext={() => goLesson(1)}
          isDone={isDone(activeLesson.id)}
          onToggleComplete={() => toggle(activeLesson.id)}
        />
      )}
      {activeId === "flashcards" && <FlashcardsPanel />}
      {activeId === "quiz" && (
        <QuizPanel onReviewLesson={() => selectLesson(TAFSIR2_STUDY_LESSONS[0].id)} />
      )}
    </CourseLayout>
  );
}
