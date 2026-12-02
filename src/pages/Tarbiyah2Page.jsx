import { useCallback, useEffect, useMemo, useState } from "react";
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
  TARBIYAH2_FLASHCARDS,
  TARBIYAH2_META,
  TARBIYAH2_QUIZ,
  TARBIYAH2_STUDY_LESSONS,
  TARBIYAH2_TOPICS,
  TARBIYAH2_UNITS,
  tarbiyah2CoursePath,
} from "../data/tarbiyah2Course.js";
import { TARBIYAH2_BOARDS, TARBIYAH2_BOARD_TILES } from "../data/tarbiyah2Boards.js";
import { LEARN_ISLAM } from "../data/platform.js";
import "../styles/aqeedah.css";

const DEFAULT_LESSON_ID = TARBIYAH2_STUDY_LESSONS[0]?.id ?? "contents";

const TARBIYAH2_LESSONS_OR_TOOLS = new Set([
  ...TARBIYAH2_STUDY_LESSONS.map((lesson) => lesson.id),
  "memorize",
  "boards",
  "flashcards",
  "quiz",
]);

const MEMO_STORAGE_KEY = "tarbiyah2_memo_known_v1";

const MEMO_TONES = {
  heart: "slate",
  ikhlas: "rose",
  niyyah: "rose",
  riya: "rose",
  taqwa: "amber",
  khawf: "sky",
  raja: "teal",
  mahabbah: "violet",
  sabr: "orange",
  shukr: "green",
  wara: "cyan",
  rida: "pink",
  tafakkur: "indigo",
  muhasabah: "lime",
  tawakkul: "slate",
};

function memoKey(card) {
  return `${card.t}::${card.q}`;
}

function readMemoKnown() {
  if (typeof window === "undefined") return new Set();
  try {
    const parsed = JSON.parse(window.localStorage.getItem(MEMO_STORAGE_KEY) || "[]");
    return new Set(Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

function writeMemoKnown(ids) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MEMO_STORAGE_KEY, JSON.stringify([...ids]));
}

const BOARD_STORAGE_KEY = "tarbiyah2_boards_known_v1";

function readBoardKnown() {
  if (typeof window === "undefined") return new Set();
  try {
    const parsed = JSON.parse(window.localStorage.getItem(BOARD_STORAGE_KEY) || "[]");
    return new Set(Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

function writeBoardKnown(ids) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify([...ids]));
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function TocRow({ entry, onSelectLesson }) {
  const clickable = Boolean(entry.lessonId && onSelectLesson);
  const Tag = clickable ? "button" : "div";
  return (
    <Tag
      type={clickable ? "button" : undefined}
      className={`aq-toc-row${clickable ? " is-link" : ""}`}
      onClick={clickable ? () => onSelectLesson(entry.lessonId) : undefined}
    >
      <span className="aq-toc-row-title">{entry.title}</span>
      <span className="aq-toc-leader" aria-hidden="true" />
      <span className="aq-toc-row-page">{entry.page}</span>
    </Tag>
  );
}

function AqeedahSection({ section, onSelectLesson }) {
  if (section.type === "bookToc") {
    return (
      <section className="aq-toc">
        <header className="aq-toc-banner">
          {section.kicker && <p className="aq-toc-kicker">{section.kicker}</p>}
          <h3>{section.title}</h3>
        </header>
        <div className="aq-toc-grid">
          {section.chapters.map((chapter) => {
            const openChapter =
              chapter.lessonId && onSelectLesson
                ? () => onSelectLesson(chapter.lessonId)
                : undefined;
            return (
              <article
                key={chapter.title}
                className={`aq-toc-chapter aq-toc-chapter--${chapter.tone ?? "teal"}`}
              >
                <header className="aq-toc-chapter-head">
                  <span className="aq-toc-page">{chapter.page}</span>
                  {openChapter ? (
                    <button type="button" className="aq-toc-chapter-open" onClick={openChapter}>
                      <span className="aq-toc-chapter-title">{chapter.title}</span>
                      {chapter.titleAr && (
                        <span className="aq-toc-ar" dir="rtl" lang="ar">
                          {chapter.titleAr}
                        </span>
                      )}
                    </button>
                  ) : (
                    <div className="aq-toc-chapter-open">
                      <span className="aq-toc-chapter-title">{chapter.title}</span>
                      {chapter.titleAr && (
                        <span className="aq-toc-ar" dir="rtl" lang="ar">
                          {chapter.titleAr}
                        </span>
                      )}
                    </div>
                  )}
                </header>
                {chapter.entries?.length > 0 && (
                  <div className="aq-toc-entries">
                    {chapter.entries.map((entry) => (
                      <TocRow
                        key={`${chapter.title}-${entry.title}`}
                        entry={entry}
                        onSelectLesson={onSelectLesson}
                      />
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  if (section.type === "heading") {
    return (
      <header className="aq-heading">
        {section.kicker && <p className="aq-kicker">{section.kicker}</p>}
        <h3>{section.title}</h3>
      </header>
    );
  }

  if (section.type === "intro") {
    return <p className="aq-intro">{section.text}</p>;
  }

  if (section.type === "definition") {
    return (
      <div className="aq-definition">
        {section.label && <p className="aq-definition-label">{section.label}</p>}
        {section.title && <h4>{section.title}</h4>}
        <p>{section.body}</p>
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
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    );
  }

  if (section.type === "ayah") {
    return (
      <blockquote className="aq-ayah">
        <p>{section.text}</p>
        {section.ref && <cite>{section.ref}</cite>}
      </blockquote>
    );
  }

  if (section.type === "note") {
    return (
      <aside className={`aq-note aq-note--${section.tone ?? "info"}`}>
        {section.title && <strong>{section.title}</strong>}
        <p>{section.body}</p>
      </aside>
    );
  }

  if (section.type === "cards") {
    return (
      <div className="aq-cards">
        {section.items.map((item) => (
          <article key={item.title} className="aq-card">
            <h4>{item.title}</h4>
            <p>{item.body}</p>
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
              <p>{item.body}</p>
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
              {item.lead && <p className="aq-evidence-lead">{item.lead}</p>}
              {item.body && <p className="aq-evidence-body">{item.body}</p>}
              {item.text && <p className="aq-evidence-text">{item.text}</p>}
              {item.ref && <cite>{item.ref}</cite>}
              {item.blocks?.map((block) => (
                <div
                  key={`${item.n}-${block.ref ?? block.text}`}
                  className={`aq-quote aq-quote--${block.kind ?? "ayah"}`}
                >
                  <p>{block.text}</p>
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
            return <li key={item}>{item}</li>;
          }
          return (
            <li key={item.title}>
              <strong>{item.title}</strong>
              {item.body ? ` — ${item.body}` : null}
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
            <p>{item.body}</p>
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
              <p>{item.body}</p>
              {item.blocks?.map((block) => (
                <div
                  key={`${item.n}-${block.ref ?? block.text}`}
                  className={`aq-quote aq-quote--${block.kind ?? "ayah"}`}
                >
                  <p>{block.text}</p>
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
              {item}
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
        <p>{section.body}</p>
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
                <p>{item}</p>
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
          {section.question}
        </p>
        <p className="aq-qa-a">
          <strong>The answer is: </strong>
          {section.answer}
        </p>
      </aside>
    );
  }

  if (section.type === "trueFalse") {
    return (
      <section className="aq-tf">
        <div className="aq-tf-head">
          {section.n && <span className="aq-activities-n">{section.n}</span>}
          <p>{section.prompt}</p>
        </div>
        <ol className="aq-tf-list">
          {section.items.map((item) => (
            <li key={item.letter}>
              <span className="aq-tf-ltr">{item.letter}</span>
              <p>{item.text}</p>
              <span className="aq-tf-mark">( )</span>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return null;
}

function LessonPanel({
  lesson,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  isDone,
  onToggleComplete,
  onSelectLesson,
}) {
  const notesLessons = TARBIYAH2_STUDY_LESSONS.filter((item) => item.id !== "contents");
  const isContents = lesson.id === "contents";
  const studyCount = notesLessons.length;
  const lessonNum = notesLessons.findIndex((item) => item.id === lesson.id) + 1;

  return (
    <article className={`aq-lesson${isContents ? " aq-lesson--toc" : ""}`}>
      <CourseLessonKicker
        label={isContents ? "Book of Islamic Education (2)" : `Lesson ${lessonNum} of ${studyCount}`}
        titleAr={lesson.unitTitleAr}
        title={lesson.title}
        subtitle={
          isContents
            ? undefined
            : lesson.unitNum
              ? `Unit ${lesson.unitNum} · ${lesson.unitTitle}`
              : lesson.unitTitle
        }
      />
      <div className="aq-body">
        {lesson.sections?.map((section, index) => (
          <AqeedahSection
            key={`${lesson.id}-${index}`}
            section={section}
            onSelectLesson={onSelectLesson}
          />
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
  const [cards, setCards] = useState(TARBIYAH2_FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filterCards = useCallback((nextTopic) => {
    const filtered =
      nextTopic === "all"
        ? [...TARBIYAH2_FLASHCARDS]
        : TARBIYAH2_FLASHCARDS.filter((card) => card.t === nextTopic);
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
          {TARBIYAH2_TOPICS.map((item) => (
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

function MemoPeek({ hidden, open, text, label, onToggle }) {
  if (!hidden) {
    return <span className="aq-memo-text">{text}</span>;
  }
  return (
    <button
      type="button"
      className={`aq-memo-peek${open ? " is-open" : ""}`}
      onClick={onToggle}
      aria-pressed={open}
      aria-label={open ? `Hide ${label}` : `Reveal ${label}`}
    >
      {open ? text : "Tap to reveal"}
    </button>
  );
}

function MemorizePanel() {
  const topics = useMemo(() => TARBIYAH2_TOPICS.filter((item) => item.id !== "all"), []);
  const [topic, setTopic] = useState("all");
  const [mode, setMode] = useState("cover");
  const [known, setKnown] = useState(readMemoKnown);
  const [peeked, setPeeked] = useState(() => new Set());
  const [hideKnown, setHideKnown] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [order, setOrder] = useState([]);

  useEffect(() => {
    writeMemoKnown(known);
  }, [known]);

  const topicCards = useMemo(
    () =>
      topic === "all"
        ? TARBIYAH2_FLASHCARDS
        : TARBIYAH2_FLASHCARDS.filter((card) => card.t === topic),
    [topic],
  );

  const visibleCards = useMemo(() => {
    const filtered = hideKnown
      ? topicCards.filter((card) => !known.has(memoKey(card)))
      : topicCards;
    if (!shuffled || order.length === 0) return filtered;
    const byKey = new Map(filtered.map((card) => [memoKey(card), card]));
    const fromOrder = order.map((key) => byKey.get(key)).filter(Boolean);
    const leftover = filtered.filter((card) => !order.includes(memoKey(card)));
    return [...fromOrder, ...leftover];
  }, [hideKnown, known, order, shuffled, topicCards]);

  const groups = useMemo(() => {
    if (shuffled) {
      return visibleCards.length
        ? [{ id: "mixed", label: "Shuffled points", cards: visibleCards }]
        : [];
    }
    const byTopic = new Map();
    for (const card of visibleCards) {
      if (!byTopic.has(card.t)) byTopic.set(card.t, []);
      byTopic.get(card.t).push(card);
    }
    const ordered = topic === "all" ? topics : topics.filter((item) => item.id === topic);
    return ordered
      .map((item) => ({
        id: item.id,
        label: item.label,
        cards: byTopic.get(item.id) ?? [],
      }))
      .filter((group) => group.cards.length > 0);
  }, [shuffled, topic, topics, visibleCards]);

  const knownTotal = TARBIYAH2_FLASHCARDS.filter((card) => known.has(memoKey(card))).length;
  const knownInView = topicCards.filter((card) => known.has(memoKey(card))).length;

  const togglePeek = (key) => {
    setPeeked((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleKnown = (key) => {
    setKnown((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const changeTopic = (nextTopic) => {
    setTopic(nextTopic);
    setPeeked(new Set());
    setShuffled(false);
    setOrder([]);
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setPeeked(new Set());
  };

  const shuffleRows = () => {
    setShuffled(true);
    setOrder(shuffleArray(visibleCards.map(memoKey)));
    setPeeked(new Set());
  };

  const resetOrder = () => {
    setShuffled(false);
    setOrder([]);
    setPeeked(new Set());
  };

  const revealGroup = (cards) => {
    setPeeked((current) => {
      const next = new Set(current);
      for (const card of cards) next.add(memoKey(card));
      return next;
    });
  };

  const coverGroup = (cards) => {
    setPeeked((current) => {
      const next = new Set(current);
      for (const card of cards) next.delete(memoKey(card));
      return next;
    });
  };

  const resetKnownInView = () => {
    setKnown((current) => {
      const next = new Set(current);
      for (const card of topicCards) next.delete(memoKey(card));
      return next;
    });
  };

  const hidePrompts = mode === "reverse";
  const hideAnswers = mode === "cover";

  return (
    <div className="aq-practice aq-memo">
      <header className="aq-practice-head">
        <h2>Memorize</h2>
        <p>
          All {TARBIYAH2_FLASHCARDS.length} points from the notes, in one sheet. Cover a column, tap
          to peek, then mark a point once you can say it without looking.
        </p>
      </header>

      <div className="aq-memo-toolbar">
        <div className="aq-memo-modes" role="group" aria-label="Memorize mode">
          {[
            { id: "show", label: "Show all" },
            { id: "cover", label: "Cover answers" },
            { id: "reverse", label: "Cover prompts" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`aq-memo-mode${mode === item.id ? " is-active" : ""}`}
              aria-pressed={mode === item.id}
              onClick={() => changeMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="aq-memo-stats">
          {knownTotal} of {TARBIYAH2_FLASHCARDS.length} known
          {topic !== "all" ? ` · ${knownInView} of ${topicCards.length} in this topic` : ""}
        </p>
      </div>

      <div className="aq-memo-progress" aria-hidden="true">
        <span style={{ width: `${Math.round((knownTotal / TARBIYAH2_FLASHCARDS.length) * 100)}%` }} />
      </div>

      <div className="aq-memo-chips" role="tablist" aria-label="Topics">
        <button
          type="button"
          className={`aq-memo-chip${topic === "all" ? " is-active" : ""}`}
          onClick={() => changeTopic("all")}
        >
          All {TARBIYAH2_FLASHCARDS.length}
        </button>
        {topics.map((item) => {
          const count = TARBIYAH2_FLASHCARDS.filter((card) => card.t === item.id).length;
          const done = TARBIYAH2_FLASHCARDS.filter(
            (card) => card.t === item.id && known.has(memoKey(card)),
          ).length;
          return (
            <button
              key={item.id}
              type="button"
              className={`aq-memo-chip aq-toc-chapter--${MEMO_TONES[item.id] ?? "teal"}${
                topic === item.id ? " is-active" : ""
              }`}
              onClick={() => changeTopic(item.id)}
            >
              {item.label}
              <span>
                {done}/{count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="aq-practice-btns">
        <button type="button" className="course-btn ghost" onClick={() => setHideKnown((value) => !value)}>
          {hideKnown ? "Show known" : "Hide known"}
        </button>
        <button type="button" className="course-btn ghost" onClick={shuffled ? resetOrder : shuffleRows}>
          {shuffled ? "Unshuffle" : "Shuffle"}
        </button>
        {knownInView > 0 && (
          <button type="button" className="course-btn ghost" onClick={resetKnownInView}>
            Reset known{topic === "all" ? "" : " in topic"}
          </button>
        )}
      </div>

      {groups.length === 0 ? (
        <p className="aq-intro">Every point in this view is marked known. Show known to see them again.</p>
      ) : (
        groups.map((group) => (
          <section
            key={group.id}
            className={`aq-memo-group aq-toc-chapter--${MEMO_TONES[group.id] ?? "teal"}`}
          >
            <header className="aq-memo-group-head">
              <div>
                <h3>{group.label}</h3>
                <p>{group.cards.length} points</p>
              </div>
              {mode !== "show" && (
                <div className="aq-memo-group-actions">
                  <button type="button" className="course-btn ghost" onClick={() => revealGroup(group.cards)}>
                    Reveal
                  </button>
                  <button type="button" className="course-btn ghost" onClick={() => coverGroup(group.cards)}>
                    Cover
                  </button>
                </div>
              )}
            </header>
            <div className="aq-memo-table-wrap">
              <table className="aq-memo-table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Point</th>
                    <th scope="col">Answer</th>
                    <th scope="col">Know</th>
                  </tr>
                </thead>
                <tbody>
                  {group.cards.map((card, index) => {
                    const key = memoKey(card);
                    const isKnown = known.has(key);
                    const isPeeked = peeked.has(key);
                    return (
                      <tr key={key} className={isKnown ? "is-known" : undefined}>
                        <td className="aq-memo-n">{index + 1}</td>
                        <td>
                          <MemoPeek
                            hidden={hidePrompts}
                            open={isPeeked}
                            text={card.q}
                            label="prompt"
                            onToggle={() => togglePeek(key)}
                          />
                        </td>
                        <td>
                          <MemoPeek
                            hidden={hideAnswers}
                            open={isPeeked}
                            text={card.a}
                            label="answer"
                            onToggle={() => togglePeek(key)}
                          />
                        </td>
                        <td>
                          <button
                            type="button"
                            className={`aq-memo-know${isKnown ? " is-on" : ""}`}
                            aria-pressed={isKnown}
                            aria-label={isKnown ? "Mark as still learning" : "Mark as known"}
                            onClick={() => toggleKnown(key)}
                          >
                            {isKnown ? "✓" : "○"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))
      )}
    </div>
  );
}

function BoardsPanel() {
  const [chapterId, setChapterId] = useState(null);
  const [mode, setMode] = useState("flip");
  const [flipped, setFlipped] = useState(() => new Set());
  const [known, setKnown] = useState(readBoardKnown);
  const [frontOrder, setFrontOrder] = useState([]);
  const [backOrder, setBackOrder] = useState([]);
  const [pick, setPick] = useState(null);
  const [matched, setMatched] = useState(() => new Set());
  const [miss, setMiss] = useState(null);

  const chapter = TARBIYAH2_BOARDS.find((item) => item.id === chapterId) ?? null;
  const knownTotal = TARBIYAH2_BOARD_TILES.filter((tile) => known.has(tile.id)).length;

  useEffect(() => {
    writeBoardKnown(known);
  }, [known]);

  const openChapter = (id) => {
    const next = TARBIYAH2_BOARDS.find((item) => item.id === id);
    const ids = next?.tiles.map((tile) => tile.id) ?? [];
    setChapterId(id);
    setMode("flip");
    setFlipped(new Set());
    setMatched(new Set());
    setPick(null);
    setMiss(null);
    setFrontOrder(shuffleArray(ids));
    setBackOrder(shuffleArray(ids));
  };

  const startMatch = () => {
    if (!chapter) return;
    const ids = chapter.tiles.map((tile) => tile.id);
    setMode("match");
    setMatched(new Set());
    setPick(null);
    setMiss(null);
    setFrontOrder(shuffleArray(ids));
    setBackOrder(shuffleArray(ids));
  };

  const toggleFlip = (id) => {
    setFlipped((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleKnown = (id) => {
    setKnown((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const chooseMatch = (side, id) => {
    if (matched.has(id) || miss) return;
    if (!pick || pick.side === side) {
      setPick({ side, id });
      return;
    }
    if (pick.id === id) {
      setMatched((current) => new Set(current).add(id));
      setPick(null);
      return;
    }
    setMiss({ sideA: pick.side, idA: pick.id, sideB: side, idB: id });
    window.setTimeout(() => {
      setMiss(null);
      setPick(null);
    }, 650);
  };

  if (!chapter) {
    return (
      <div className="aq-practice aq-boards">
        <header className="aq-practice-head">
          <h2>Chapter boards</h2>
          <p>
            Important points from each chapter, as tiles you can flip — or match prompt to answer.
            {knownTotal > 0 ? ` ${knownTotal} of ${TARBIYAH2_BOARD_TILES.length} marked known.` : ""}
          </p>
        </header>
        <div className="aq-board-wall">
          {TARBIYAH2_BOARDS.map((item) => {
            const done = item.tiles.filter((tile) => known.has(tile.id)).length;
            return (
              <button
                key={item.id}
                type="button"
                className={`aq-board-door aq-toc-chapter--${item.tone}`}
                onClick={() => openChapter(item.id)}
              >
                <span className="aq-board-door-ar" dir="rtl" lang="ar">
                  {item.titleAr}
                </span>
                <span className="aq-board-door-en">{item.title}</span>
                <span className="aq-board-door-meta">
                  {item.kicker} · {done}/{item.tiles.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const allMatched = matched.size === chapter.tiles.length;

  return (
    <div className={`aq-practice aq-boards aq-toc-chapter--${chapter.tone}`}>
      <header className="aq-practice-head">
        <p className="aq-kicker">{chapter.kicker}</p>
        <h2>
          {chapter.title}{" "}
          <span className="aq-board-title-ar" dir="rtl" lang="ar">
            {chapter.titleAr}
          </span>
        </h2>
        <p>
          {mode === "flip"
            ? "Tap a tile to flip it. Mark it once you can say the point without looking."
            : "Tap a prompt, then tap the matching point."}
        </p>
      </header>

      <div className="aq-memo-toolbar">
        <div className="aq-memo-modes" role="group" aria-label="Board mode">
          <button
            type="button"
            className={`aq-memo-mode${mode === "flip" ? " is-active" : ""}`}
            onClick={() => setMode("flip")}
          >
            Flip tiles
          </button>
          <button
            type="button"
            className={`aq-memo-mode${mode === "match" ? " is-active" : ""}`}
            onClick={startMatch}
          >
            Match pairs
          </button>
        </div>
        <div className="aq-practice-btns">
          <button type="button" className="course-btn ghost" onClick={() => setChapterId(null)}>
            All chapters
          </button>
          {mode === "flip" && (
            <>
              <button
                type="button"
                className="course-btn ghost"
                onClick={() => setFlipped(new Set(chapter.tiles.map((tile) => tile.id)))}
              >
                Flip all
              </button>
              <button type="button" className="course-btn ghost" onClick={() => setFlipped(new Set())}>
                Cover all
              </button>
            </>
          )}
        </div>
      </div>

      {mode === "flip" && (
        <div className="aq-board-grid">
          {chapter.tiles.map((tile) => {
            const isOpen = flipped.has(tile.id);
            const isKnown = known.has(tile.id);
            return (
              <article
                key={tile.id}
                className={`aq-board-tile${isOpen ? " is-flipped" : ""}${isKnown ? " is-known" : ""}`}
              >
                <button
                  type="button"
                  className="aq-board-tile-face"
                  onClick={() => toggleFlip(tile.id)}
                  aria-pressed={isOpen}
                >
                  <span className="aq-board-tile-front">
                    <span className="aq-flip-tag">Point</span>
                    <p>{tile.front}</p>
                  </span>
                  <span className="aq-board-tile-back">
                    <span className="aq-flip-tag">Remember</span>
                    <p>{tile.back}</p>
                  </span>
                </button>
                <button
                  type="button"
                  className={`aq-memo-know${isKnown ? " is-on" : ""}`}
                  aria-pressed={isKnown}
                  aria-label={isKnown ? "Mark as still learning" : "Mark as known"}
                  onClick={() => toggleKnown(tile.id)}
                >
                  {isKnown ? "✓" : "○"}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {mode === "match" && (
        <div className="aq-board-match">
          {allMatched ? (
            <p className="aq-board-match-done">All pairs matched. Open another chapter, or flip the tiles.</p>
          ) : (
            <p className="aq-memo-stats">
              {matched.size} of {chapter.tiles.length} matched
            </p>
          )}
          <div className="aq-board-match-cols">
            <div>
              {frontOrder.map((id) => {
                const tile = chapter.tiles.find((item) => item.id === id);
                const done = matched.has(id);
                const active = pick?.side === "front" && pick.id === id;
                const wrong =
                  miss &&
                  ((miss.sideA === "front" && miss.idA === id) ||
                    (miss.sideB === "front" && miss.idB === id));
                return (
                  <button
                    key={`f-${id}`}
                    type="button"
                    className={`aq-board-pair${done ? " is-done" : ""}${active ? " is-active" : ""}${
                      wrong ? " is-wrong" : ""
                    }`}
                    disabled={done}
                    onClick={() => chooseMatch("front", id)}
                  >
                    {tile.front}
                  </button>
                );
              })}
            </div>
            <div>
              {backOrder.map((id) => {
                const tile = chapter.tiles.find((item) => item.id === id);
                const done = matched.has(id);
                const active = pick?.side === "back" && pick.id === id;
                const wrong =
                  miss &&
                  ((miss.sideA === "back" && miss.idA === id) ||
                    (miss.sideB === "back" && miss.idB === id));
                return (
                  <button
                    key={`b-${id}`}
                    type="button"
                    className={`aq-board-pair aq-board-pair--back${done ? " is-done" : ""}${
                      active ? " is-active" : ""
                    }${wrong ? " is-wrong" : ""}`}
                    disabled={done}
                    onClick={() => chooseMatch("back", id)}
                  >
                    {tile.back}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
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
        ? shuffleArray(TARBIYAH2_QUIZ)
        : shuffleArray(TARBIYAH2_QUIZ.filter((item) => item.t === topic));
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
      return `Excellent — ${score} of ${questions.length}. A strong grasp of the deeds of the heart.`;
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
              {TARBIYAH2_TOPICS.map((item) => (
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

export default function Tarbiyah2Page() {
  const { isDone, toggle } = useCourseProgress(TARBIYAH2_META.id);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("lesson");
  const initialId =
    requestedId && TARBIYAH2_LESSONS_OR_TOOLS.has(requestedId) ? requestedId : DEFAULT_LESSON_ID;
  const [activeId, setActiveId] = useState(initialId);

  const lessonIndex = TARBIYAH2_STUDY_LESSONS.findIndex((lesson) => lesson.id === activeId);
  const activeLesson = lessonIndex >= 0 ? TARBIYAH2_STUDY_LESSONS[lessonIndex] : null;

  const selectLesson = (lessonId) => {
    setActiveId(lessonId);
    setSearchParams({ lesson: lessonId }, { replace: true });
  };

  const goLesson = (delta) => {
    const next = lessonIndex + delta;
    if (next >= 0 && next < TARBIYAH2_STUDY_LESSONS.length) {
      selectLesson(TARBIYAH2_STUDY_LESSONS[next].id);
    }
  };

  const progressPct = Math.round(
    (TARBIYAH2_STUDY_LESSONS.filter((lesson) => isDone(lesson.id)).length /
      TARBIYAH2_STUDY_LESSONS.length) *
      100,
  );

  const sidebar = (
    <CourseSidebar title="Course outline">
      <CourseSidebarProgress pct={progressPct} label={`${progressPct}% complete`} />
      {TARBIYAH2_UNITS.map((unit) => (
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
    (activeId === "memorize"
      ? "Memorize"
      : activeId === "boards"
        ? "Chapter boards"
        : activeId === "flashcards"
          ? "Flashcards"
          : activeId === "quiz"
            ? "Knowledge Quiz"
            : "Study");

  return (
    <CourseLayout
      wide
      courseId={TARBIYAH2_META.id}
      breadcrumbs={[
        { label: LEARN_ISLAM.name, to: "/" },
        { label: TARBIYAH2_META.name, to: tarbiyah2CoursePath() },
        { label: breadcrumbLabel },
      ]}
      sidebar={sidebar}
    >
      {activeLesson && (
        <LessonPanel
          lesson={activeLesson}
          hasPrev={lessonIndex > 0}
          hasNext={lessonIndex < TARBIYAH2_STUDY_LESSONS.length - 1}
          onPrev={() => goLesson(-1)}
          onNext={() => goLesson(1)}
          isDone={isDone(activeLesson.id)}
          onToggleComplete={() => toggle(activeLesson.id)}
          onSelectLesson={selectLesson}
        />
      )}
      {activeId === "memorize" && <MemorizePanel />}
      {activeId === "boards" && <BoardsPanel />}
      {activeId === "flashcards" && <FlashcardsPanel />}
      {activeId === "quiz" && (
        <QuizPanel onReviewLesson={() => selectLesson(TARBIYAH2_STUDY_LESSONS[0].id)} />
      )}
    </CourseLayout>
  );
}
