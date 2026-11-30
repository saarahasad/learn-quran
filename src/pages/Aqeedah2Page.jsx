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
  AQEEDAH2_FLASHCARDS,
  AQEEDAH2_META,
  AQEEDAH2_QUIZ,
  AQEEDAH2_STUDY_LESSONS,
  AQEEDAH2_TOPICS,
  AQEEDAH2_UNITS,
  aqeedah2CoursePath,
} from "../data/aqeedah2Course.js";
import { LEARN_ISLAM } from "../data/platform.js";
import "../styles/aqeedah.css";
import "../styles/aqeedah2.css";

const DEFAULT_LESSON_ID = AQEEDAH2_STUDY_LESSONS[0]?.id ?? "unit-map";

const AQEEDAH2_LESSONS_OR_TOOLS = new Set([
  ...AQEEDAH2_STUDY_LESSONS.map((lesson) => lesson.id),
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

function RichLine({ text }) {
  const parts = String(text)
    .split(/(\{[^}]*\}|«[^»]*»)/g)
    .filter((part) => part !== "");
  return parts.map((part, index) => {
    if (part.startsWith("{")) {
      return (
        <em key={index} className="aq2-ayah-inline">
          {part}
        </em>
      );
    }
    if (part.startsWith("«")) {
      return (
        <em key={index} className="aq2-hadith-inline">
          {part}
        </em>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

function PointText({ text }) {
  const source = String(text);
  let depth = 0;
  let splitAt = -1;
  let commaAt = -1;
  for (let i = 0; i < source.length && i < 180; i += 1) {
    const ch = source[i];
    if (ch === "{" || ch === "«") depth += 1;
    else if (ch === "}" || ch === "»") depth = Math.max(0, depth - 1);
    else if (depth === 0 && ch === "." && source[i + 1] === " " && i >= 12 && i < 140) {
      splitAt = i;
      break;
    } else if (commaAt === -1 && depth === 0 && ch === "," && source[i + 1] === " " && i >= 40) {
      commaAt = i;
    }
  }
  if (splitAt === -1 && source.length > 150) splitAt = commaAt;
  if (splitAt !== -1) {
    return (
      <>
        <strong className="aq2-point">
          <RichLine text={source.slice(0, splitAt + 1)} />
        </strong>{" "}
        <RichLine text={source.slice(splitAt + 2)} />
      </>
    );
  }
  if (source.length <= 150) {
    return (
      <strong className="aq2-point">
        <RichLine text={source} />
      </strong>
    );
  }
  return <RichLine text={source} />;
}

function StudyCopy({ text }) {
  const bits = String(text).split(/(\{[^}]*\}|«[^»]*»)/g).filter((part) => part !== "");
  const blocks = [];
  let inline = "";
  const pushInline = () => {
    if (inline.trim()) {
      blocks.push({ kind: "text", text: inline });
    }
    inline = "";
  };
  for (let i = 0; i < bits.length; i += 1) {
    const part = bits[i];
    const isQuote = part.startsWith("{") || part.startsWith("«");
    if (isQuote && part.length > 80) {
      pushInline();
      let cite = "";
      const next = bits[i + 1] ?? "";
      const citeMatch = next.match(/^\s*(\[[^\]]+\])/);
      if (citeMatch) {
        cite = citeMatch[1];
        let rest = next.slice(citeMatch[0].length);
        const punct = rest.match(/^([.,;:]+)\s*/);
        if (punct) {
          cite += punct[1];
          rest = rest.slice(punct[0].length);
        }
        bits[i + 1] = rest;
      }
      blocks.push({
        kind: part.startsWith("{") ? "ayah" : "hadith",
        text: part,
        cite,
      });
    } else {
      inline += part;
    }
  }
  pushInline();
  const claimIndex = blocks.findIndex((block) => block.kind === "text");
  return blocks.map((block, index) => {
    if (block.kind === "text") {
      return index === claimIndex
        ? <PointText key={index} text={block.text} />
        : <RichLine key={index} text={block.text} />;
    }
    return (
      <span key={index} className={`aq2-quote aq2-quote--${block.kind}`}>
        {block.text}
        {block.cite ? <cite>{block.cite}</cite> : null}
      </span>
    );
  });
}

function SheetParts({ parts }) {
  return parts.map((part, index) => {
    if (typeof part === "string") return <span key={index}>{part}</span>;
    if (part.em) {
      return (
        <strong key={index} className="aq2-em">
          {part.em}
        </strong>
      );
    }
    return <span key={index}>{part.text}</span>;
  });
}

function AqeedahSection({ section, onOpenLesson }) {
  if (section.type === "creedMap") {
    return (
      <div className="aq2-map">
        <div className="aq2-flag">
          <span>{section.title}</span>
        </div>
        {section.stacks.map((stack, stackIndex) => (
          <div key={stack.id}>
            {stackIndex > 0 && <div className="aq2-link" aria-hidden />}
            <div className={`aq2-stack aq2-stack--${stack.align}`}>
              {stack.items.map((item) => (
                <button
                  key={item.text}
                  type="button"
                  className={`aq2-chevron aq2-chevron--${item.tone}`}
                  onClick={() => item.lessonId && onOpenLesson?.(item.lessonId)}
                >
                  {item.text}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="aq2-branches">
          {section.branches.map((item) => (
            <button
              key={item.text}
              type="button"
              className={`aq2-branch aq2-branch--${item.tone} aq2-branch--${item.dir}${
                item.impact ? " aq2-branch--impact" : ""
              }`}
              onClick={() => item.lessonId && onOpenLesson?.(item.lessonId)}
            >
              {item.text}
            </button>
          ))}
        </div>
        {section.foot && <p className="aq2-creed-mark">{section.foot}</p>}
      </div>
    );
  }

  if (section.type === "chapterPlate") {
    return (
      <header className="aq2-plate">
        <p className="aq2-plate-n">{section.n}</p>
        <h3>{section.title}</h3>
        {section.subtitle && <p>{section.subtitle}</p>}
      </header>
    );
  }

  if (section.type === "studyIndex") {
    return (
      <section className="aq2-index">
        <h3 className="aq2-index-label">{section.label}</h3>
        <ol>
          {section.items.map((item) => (
            <li key={item.title} className={`aq2-index-item aq2-index-item--${item.tone}`}>
              <div>
                <strong>{item.title}</strong>
                {item.detail && <span>{item.detail}</span>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (section.type === "lessonSheet") {
    return (
      <article className="aq2-sheet">
        {section.badge && (
          <p className="aq2-badge">
            <span>
              <strong>{section.badge}</strong>
              {section.badgeNote}
            </span>
            <i aria-hidden />
          </p>
        )}
        {section.blocks.map((block, index) => {
          if (block.kind === "mark") {
            return (
              <h3 key={index} className="aq2-mark">
                {block.text}
              </h3>
            );
          }
          return (
            <p key={index}>
              {block.lead && <strong className="aq2-lead">{block.lead}</strong>}
              {block.parts ? <SheetParts parts={block.parts} /> : <StudyCopy text={block.text} />}
            </p>
          );
        })}
      </article>
    );
  }

  if (section.type === "mark") {
    return <h3 className="aq2-mark">{section.text}</h3>;
  }

  if (section.type === "prose") {
    return (
      <div className={`aq2-prose${section.tone ? ` aq2-prose--${section.tone}` : ""}`}>
        {section.paras.map((para) => (
          <p key={para}>
            <StudyCopy text={para} />
          </p>
        ))}
      </div>
    );
  }

  if (section.type === "bases") {
    return (
      <section className="aq2-bases">
        <h3 className="aq2-bases-title">{section.title}</h3>
        <div className="aq2-prism">
          {section.items.map((item) => (
            <div key={item.n} className="aq2-prism-row">
              <span className={`aq2-prism-n aq2-reason--${item.tone}`}>{item.n}</span>
              <p className={`aq2-face aq2-face--${item.n}`}>
                <StudyCopy text={item.text} />
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "bands") {
    return (
      <ol className="aq2-bands">
        {section.items.map((item) => (
          <li key={item.n} className={`aq2-band aq2-band--${item.tone} aq2-band--${item.side}`}>
            <span className="aq2-band-n">{item.n}</span>
            <p>
              <StudyCopy text={item.text} />
            </p>
          </li>
        ))}
      </ol>
    );
  }

  if (section.type === "notch") {
    return (
      <aside className="aq2-notch">
        {section.paras.map((para) => (
          <p key={para}>
            <StudyCopy text={para} />
          </p>
        ))}
      </aside>
    );
  }

  if (section.type === "reasons") {
    return (
      <section className="aq2-reason-panel">
        {section.title && <h3 className="aq2-mark">{section.title}</h3>}
        {section.lead && <p className="aq2-reason-lead">{section.lead}</p>}
        <ol className="aq2-reasons">
          {section.items.map((item) => (
            <li key={item.n} className={`aq2-reason aq2-reason--${item.tone}`}>
              <span className="aq2-moon">{item.n}</span>
              <div>
                {item.paras.map((para) => (
                  <p key={para}>
                    <StudyCopy text={para} />
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (section.type === "scroll") {
    return (
      <aside className="aq2-scroll">
        {section.paras.map((para) => (
          <p key={para}>
            <StudyCopy text={para} />
          </p>
        ))}
      </aside>
    );
  }

  if (section.type === "bubbles") {
    return (
      <div className="aq2-bubbles">
        {section.items.map((item) => (
          <p key={item.text} className={`aq2-bubble aq2-bubble--${item.tone}`}>
            <StudyCopy text={item.text} />
          </p>
        ))}
      </div>
    );
  }

  if (section.type === "ribbon") {
    return (
      <aside className={`aq2-ribbon aq2-ribbon--${section.tone ?? "green"}`}>
        {section.label && <strong className="aq2-ribbon-label">{section.label}</strong>}
        <div>
          {section.paras.map((para) => (
            <p key={para}>
              <StudyCopy text={para} />
            </p>
          ))}
        </div>
      </aside>
    );
  }

  if (section.type === "pills") {
    return (
      <ol className="aq2-pills">
        {section.items.map((item) => (
          <li key={item.n} className={`aq2-pill aq2-pill--${item.tone} aq2-pill--${item.side}`}>
            <span className="aq2-pill-n">{item.n}</span>
            <div>
              {item.paras.map((para) => (
                <p key={para}>
                  <StudyCopy text={para} />
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (section.type === "ask") {
    return (
      <aside className="aq2-ask">
        {section.paras.map((para) => (
          <p key={para}>
            <StudyCopy text={para} />
          </p>
        ))}
      </aside>
    );
  }

  if (section.type === "worshipWeb") {
    return (
      <section className="aq2-web">
        <p className="aq2-web-core">{section.core}</p>
        <div className="aq2-web-cols">
          {section.groups.map((group) => (
            <div key={group.title} className={`aq2-web-col aq2-web-col--${group.tone}`}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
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
      <section className="aq-cmap aq2-cmap">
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

function LessonPanel({ lesson, onPrev, onNext, hasPrev, hasNext, isDone, onToggleComplete, onOpenLesson }) {
  const studyCount = AQEEDAH2_STUDY_LESSONS.length;
  const lessonNum = AQEEDAH2_STUDY_LESSONS.findIndex((item) => item.id === lesson.id) + 1;

  return (
    <article className="aq-lesson aq2">
      <CourseLessonKicker
        label={`Lesson ${lessonNum} of ${studyCount}`}
        titleAr={lesson.unitTitleAr}
        title={lesson.title}
        subtitle={lesson.unitTitle}
      />
      <div className="aq-body">
        {lesson.sections?.map((section, index) => (
          <AqeedahSection
            key={`${lesson.id}-${index}`}
            section={section}
            onOpenLesson={onOpenLesson}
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
  const [cards, setCards] = useState(AQEEDAH2_FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filterCards = useCallback((nextTopic) => {
    const filtered =
      nextTopic === "all"
        ? [...AQEEDAH2_FLASHCARDS]
        : AQEEDAH2_FLASHCARDS.filter((card) => card.t === nextTopic);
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
          {AQEEDAH2_TOPICS.map((item) => (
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
        ? shuffleArray(AQEEDAH2_QUIZ)
        : shuffleArray(AQEEDAH2_QUIZ.filter((item) => item.t === topic));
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
      return `Excellent — ${score} of ${questions.length}. A strong grasp of Tawhid al-uluhiyah.`;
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
              {AQEEDAH2_TOPICS.map((item) => (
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

export default function Aqeedah2Page() {
  const { isDone, toggle } = useCourseProgress(AQEEDAH2_META.id);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("lesson");
  const initialId =
    requestedId && AQEEDAH2_LESSONS_OR_TOOLS.has(requestedId) ? requestedId : DEFAULT_LESSON_ID;
  const [activeId, setActiveId] = useState(initialId);

  const lessonIndex = AQEEDAH2_STUDY_LESSONS.findIndex((lesson) => lesson.id === activeId);
  const activeLesson = lessonIndex >= 0 ? AQEEDAH2_STUDY_LESSONS[lessonIndex] : null;

  const selectLesson = (lessonId) => {
    setActiveId(lessonId);
    setSearchParams({ lesson: lessonId }, { replace: true });
  };

  const goLesson = (delta) => {
    const next = lessonIndex + delta;
    if (next >= 0 && next < AQEEDAH2_STUDY_LESSONS.length) {
      selectLesson(AQEEDAH2_STUDY_LESSONS[next].id);
    }
  };

  const progressPct = Math.round(
    (AQEEDAH2_STUDY_LESSONS.filter((lesson) => isDone(lesson.id)).length /
      AQEEDAH2_STUDY_LESSONS.length) *
      100,
  );

  const sidebar = (
    <CourseSidebar title="Course outline" className="aq2-outline">
      <CourseSidebarProgress pct={progressPct} label={`${progressPct}% complete`} />
      {AQEEDAH2_UNITS.map((unit) => (
        <CourseSidebarUnit key={unit.id} title={unit.title}>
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
      courseId={AQEEDAH2_META.id}
      breadcrumbs={[
        { label: LEARN_ISLAM.name, to: "/" },
        { label: AQEEDAH2_META.name, to: aqeedah2CoursePath() },
        { label: breadcrumbLabel },
      ]}
      sidebar={sidebar}
    >
      {activeLesson && (
        <LessonPanel
          lesson={activeLesson}
          hasPrev={lessonIndex > 0}
          hasNext={lessonIndex < AQEEDAH2_STUDY_LESSONS.length - 1}
          onPrev={() => goLesson(-1)}
          onNext={() => goLesson(1)}
          isDone={isDone(activeLesson.id)}
          onToggleComplete={() => toggle(activeLesson.id)}
          onOpenLesson={selectLesson}
        />
      )}
      {activeId === "flashcards" && <FlashcardsPanel />}
      {activeId === "quiz" && (
        <QuizPanel onReviewLesson={() => selectLesson(AQEEDAH2_STUDY_LESSONS[0].id)} />
      )}
    </CourseLayout>
  );
}
