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
  SEERAH2_FLASHCARDS,
  SEERAH2_META,
  SEERAH2_QUIZ,
  SEERAH2_STUDY_LESSONS,
  SEERAH2_TOPICS,
  SEERAH2_UNITS,
  seerah2CoursePath,
} from "../data/seerah2Course.js";
import SeerahPortraitExplorer from "../components/seerah/SeerahPortraitExplorer.jsx";
import { LEARN_ISLAM } from "../data/platform.js";
import {
  buildLessonSpeechChunks,
  speakLessonChunks,
  stopLessonSpeech,
} from "../utils/lessonReadAloud.js";
import "../styles/aqeedah.css";
import "../styles/seerah.css";
import "../styles/seerah-portrait.css";

const DEFAULT_LESSON_ID = SEERAH2_STUDY_LESSONS[0]?.id ?? "contents";

const SEERAH2_LESSONS_OR_TOOLS = new Set([
  ...SEERAH2_STUDY_LESSONS.map((lesson) => lesson.id),
  "portrait",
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

const NOTE_TONE_LABEL = {
  info: "Remember",
  benefit: "Benefit",
  warning: "Watch",
  highlight: "Key",
};

const KEYWORD_PATTERN =
  /\b(mustahabb|recommended|prohibited|not permissible|permissible|haram|makruh|Sunnah|obligatory|wudu|siwak|qurfasa|iqaa|ittika|isbal|right hand|left hand|right side|stomach|vinegar|olive oil|perfume|smiling|joking|three draughts|one third|Bismillah|Alhamdu Lillah|Tasbeeh|tahmeed|takbeer|adhkar|Surat al-Mulk|Surat al-Kafirun|Aal Imran|Shaytan|izar)\b/gi;

/** Highlight quotes «...» and study keywords — wording unchanged. */
function formatStudyText(text, extraKeys = []) {
  if (!text) return null;

  const escapeRe = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const extra = (extraKeys || [])
    .map((key) => String(key).trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  const keywordRe =
    extra.length > 0
      ? new RegExp(`\\b(?:${extra.map(escapeRe).join("|")})\\b|${KEYWORD_PATTERN.source}`, "gi")
      : KEYWORD_PATTERN;

  const markKeywords = (chunk, keyPrefix) => {
    const source = String(chunk);
    if (!source) return [];

    const out = [];
    let last = 0;
    let n = 0;
    for (const match of source.matchAll(new RegExp(keywordRe.source, "gi"))) {
      const start = match.index ?? 0;
      if (start > last) {
        out.push(<span key={`${keyPrefix}-t-${n++}`}>{source.slice(last, start)}</span>);
      }
      out.push(
        <mark key={`${keyPrefix}-k-${n++}`} className="sr-key">
          {match[0]}
        </mark>,
      );
      last = start + match[0].length;
    }
    if (last < source.length) {
      out.push(<span key={`${keyPrefix}-t-${n}`}>{source.slice(last)}</span>);
    }
    return out;
  };

  return String(text)
    .split(/(«[^»]+»)/g)
    .flatMap((part, index) => {
      if (part.startsWith("«") && part.endsWith("»")) {
        const inner = part.slice(1, -1);
        const isBlock = inner.length > 55;
        return [
          <q key={`q-${index}`} className={isBlock ? "sr-hadith sr-hadith--block" : "sr-hadith"}>
            {inner}
          </q>,
        ];
      }
      return markKeywords(part, `p${index}`);
    });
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
      <header className="aq-heading sr-section-head">
        {section.kicker && <p className="aq-kicker sr-section-kicker">{section.kicker}</p>}
        <h3>{section.title}</h3>
      </header>
    );
  }

  if (section.type === "intro") {
    return <p className="aq-intro">{section.text}</p>;
  }

  if (section.type === "figure") {
    const src = `${import.meta.env.BASE_URL}images/seerah/${section.src}`;
    return (
      <figure className={`sr-figure${section.wide ? " sr-figure--wide" : ""}`}>
        <img src={src} alt={section.alt ?? ""} />
        {(section.caption || section.title) && (
          <figcaption>
            {section.title && <strong>{section.title}</strong>}
            {section.caption && <span>{section.caption}</span>}
          </figcaption>
        )}
      </figure>
    );
  }

  if (section.type === "figureRow") {
    return (
      <div className="sr-figure-row">
        {section.items.map((item) => {
          const src = `${import.meta.env.BASE_URL}images/seerah/${item.src}`;
          return (
            <figure key={item.src} className="sr-figure sr-figure--card">
              <img src={src} alt={item.alt ?? ""} />
              {(item.caption || item.title) && (
                <figcaption>
                  {item.title && <strong>{item.title}</strong>}
                  {item.caption && <span>{item.caption}</span>}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>
    );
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
    const tone = section.tone ?? "info";
    return (
      <aside className={`sr-note sr-note--${tone}`}>
        <div className="sr-note-mark" aria-hidden="true" />
        <div className="sr-note-content">
          <div className="sr-note-head">
            <span className="sr-note-badge">{NOTE_TONE_LABEL[tone] ?? "Note"}</span>
            {section.title && <strong className="sr-note-title">{section.title}</strong>}
          </div>
          <div className="sr-note-body">{formatStudyText(section.body)}</div>
        </div>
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
    const structured = section.items.some((item) => typeof item === "object" && item?.title);
    if (!structured) {
      return (
        <ListTag className={`aq-list${section.ordered ? " aq-list--ordered" : ""}`}>
          {section.items.map((item) => (
            <li key={item}>{formatStudyText(item)}</li>
          ))}
        </ListTag>
      );
    }
    return (
      <ListTag className={`sr-folio-list${section.ordered ? " sr-folio-list--ordered" : ""}`}>
        {section.items.map((item, index) => {
          const tone = (index % 5) + 1;
          if (typeof item === "string") {
            return (
              <li key={item} className={`sr-folio sr-folio--${tone}`} style={{ "--sr-i": index }}>
                <div className="sr-folio-rail" aria-hidden="true">
                  <span className="sr-folio-seal">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="sr-folio-main">
                  <div className="sr-folio-body">{formatStudyText(item)}</div>
                </div>
              </li>
            );
          }
          return (
            <li
              key={`${item.title}-${index}`}
              className={`sr-folio sr-folio--${tone}`}
              style={{ "--sr-i": index }}
            >
              <div className="sr-folio-rail" aria-hidden="true">
                <span className="sr-folio-seal">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="sr-folio-main">
                <h4 className="sr-folio-title">{item.title}</h4>
                {item.source && <p className="sr-folio-source">{item.source}</p>}
                {item.keys?.length > 0 && (
                  <ul className="sr-folio-keys">
                    {item.keys.map((key) => (
                      <li key={key}>{key}</li>
                    ))}
                  </ul>
                )}
                {item.body && (
                  <div className="sr-folio-body">{formatStudyText(item.body, item.keys)}</div>
                )}
              </div>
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

  if (section.type === "spine") {
    return (
      <ol className="sr-spine">
        {section.items.map((item, index) => {
          const leftClick =
            item.leftId && onSelectLesson ? () => onSelectLesson(item.leftId) : undefined;
          const rightClick =
            item.rightId && onSelectLesson ? () => onSelectLesson(item.rightId) : undefined;
          const LeftTag = leftClick ? "button" : "div";
          const RightTag = rightClick ? "button" : "div";
          return (
            <li key={`${item.left}-${item.right}`} className={`sr-spine-row sr-spine-row--${item.tone ?? (index % 6) + 1}`}>
              <LeftTag
                type={leftClick ? "button" : undefined}
                className={`sr-spine-bubble sr-spine-bubble--left${leftClick ? " is-link" : ""}`}
                onClick={leftClick}
              >
                {item.left}
              </LeftTag>
              <span className="sr-spine-node" aria-hidden="true">
                {index + 1}
              </span>
              <RightTag
                type={rightClick ? "button" : undefined}
                className={`sr-spine-bubble sr-spine-bubble--right${rightClick ? " is-link" : ""}`}
                onClick={rightClick}
              >
                {item.right}
              </RightTag>
            </li>
          );
        })}
      </ol>
    );
  }

  if (section.type === "quotes") {
    return (
      <div className="sr-quotes">
        {section.items.map((item, index) => (
          <blockquote key={`${item.author}-${index}`} className={`sr-quote sr-quote--${(index % 5) + 1}`}>
            <p>{item.text}</p>
            <footer>
              <cite>{item.author}</cite>
              {item.source && <span>{item.source}</span>}
            </footer>
          </blockquote>
        ))}
      </div>
    );
  }

  if (section.type === "glossary") {
    return (
      <section className="sr-glossary">
        {section.title && <h4 className="sr-glossary-title">{section.title}</h4>}
        <dl>
          {section.items.map((item) => (
            <div key={item.term} className="sr-glossary-item">
              <dt>{item.term}</dt>
              <dd>{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>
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
      <aside className="sr-qa">
        <p className="sr-qa-q">
          <span className="sr-qa-label">Ask</span>
          {section.question}
        </p>
        <p className="sr-qa-a">
          <span className="sr-qa-label sr-qa-label--a">Answer</span>
          {formatStudyText(section.answer)}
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

function LessonListenBar({ lesson }) {
  const [speaking, setSpeaking] = useState(false);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");

  const chunks = useMemo(() => buildLessonSpeechChunks(lesson), [lesson]);
  useEffect(() => {
    stopLessonSpeech();
    setSpeaking(false);
    setProgress(null);
    setError("");
    return () => stopLessonSpeech();
  }, [lesson?.id]);

  const toggle = async () => {
    if (!chunks.length) return;
    if (speaking) {
      stopLessonSpeech();
      setSpeaking(false);
      setProgress(null);
      return;
    }

    setError("");
    setSpeaking(true);
    try {
      await speakLessonChunks(chunks, {
        onStatus: ({ speaking: isSpeaking, index, total }) => {
          setSpeaking(isSpeaking);
          setProgress(isSpeaking ? { index: index + 1, total } : null);
        },
      });
    } catch (err) {
      setError(err?.message || "Could not read this lesson aloud.");
      setSpeaking(false);
      setProgress(null);
    }
  };

  if (!chunks.length) return null;

  return (
    <div className="sr-listen">
      <button
        type="button"
        className={`sr-listen-btn${speaking ? " is-playing" : ""}`}
        onClick={toggle}
        aria-pressed={speaking}
      >
        <span className="sr-listen-icon" aria-hidden="true">
          {speaking ? "■" : "▶"}
        </span>
        <span className="sr-listen-copy">
          <strong>{speaking ? "Stop reading" : "Listen to lesson"}</strong>
          <small>
            {speaking && progress
              ? `Reading ${progress.index} of ${progress.total}`
              : "Natural voice · reads this lesson aloud"}
          </small>
        </span>
      </button>
      {error ? <p className="sr-listen-error">{error}</p> : null}
    </div>
  );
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
  const notesLessons = SEERAH2_STUDY_LESSONS.filter((item) => item.id !== "contents");
  const isContents = lesson.id === "contents";
  const studyCount = notesLessons.length;
  const lessonNum = notesLessons.findIndex((item) => item.id === lesson.id) + 1;
  const canListen = lesson.id === "sleeping";

  return (
    <article className={`aq-lesson sr-lesson${isContents ? " aq-lesson--toc" : ""}`}>
      <CourseLessonKicker
        label={isContents ? "Zad Academy · Seerah (2)" : `Lesson ${lessonNum} of ${studyCount}`}
        titleAr={lesson.unitTitleAr}
        title={lesson.title}
        subtitle={
          isContents
            ? undefined
            : lesson.unitNum
              ? `Unit ${lesson.unitNum} · ${lesson.unitTitle}`
              : lesson.unitTitle
        }
      >
        {canListen ? <LessonListenBar lesson={lesson} /> : null}
      </CourseLessonKicker>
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
  const [cards, setCards] = useState(SEERAH2_FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filterCards = useCallback((nextTopic) => {
    const filtered =
      nextTopic === "all"
        ? [...SEERAH2_FLASHCARDS]
        : SEERAH2_FLASHCARDS.filter((card) => card.t === nextTopic);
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
          {SEERAH2_TOPICS.map((item) => (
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
        ? shuffleArray(SEERAH2_QUIZ)
        : shuffleArray(SEERAH2_QUIZ.filter((item) => item.t === topic));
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
      return `Excellent — ${score} of ${questions.length}. A strong grasp of the shama’il of the Prophet ﷺ.`;
    }
    if (pct >= 70) {
      return `Good work — ${score} of ${questions.length}. Review the missed points and try again.`;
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
              {SEERAH2_TOPICS.map((item) => (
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

export default function Seerah2Page() {
  const { isDone, toggle } = useCourseProgress(SEERAH2_META.id);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("lesson");
  const initialId =
    requestedId && SEERAH2_LESSONS_OR_TOOLS.has(requestedId) ? requestedId : DEFAULT_LESSON_ID;
  const [activeId, setActiveId] = useState(initialId);

  const lessonIndex = SEERAH2_STUDY_LESSONS.findIndex((lesson) => lesson.id === activeId);
  const activeLesson = lessonIndex >= 0 ? SEERAH2_STUDY_LESSONS[lessonIndex] : null;

  const selectLesson = (lessonId) => {
    setActiveId(lessonId);
    setSearchParams({ lesson: lessonId }, { replace: true });
  };

  const goLesson = (delta) => {
    const next = lessonIndex + delta;
    if (next >= 0 && next < SEERAH2_STUDY_LESSONS.length) {
      selectLesson(SEERAH2_STUDY_LESSONS[next].id);
    }
  };

  const progressPct = Math.round(
    (SEERAH2_STUDY_LESSONS.filter((lesson) => isDone(lesson.id)).length /
      SEERAH2_STUDY_LESSONS.length) *
      100,
  );

  const sidebar = (
    <CourseSidebar title="Course outline">
      <CourseSidebarProgress pct={progressPct} label={`${progressPct}% complete`} />
      {SEERAH2_UNITS.map((unit) => (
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
    (activeId === "portrait"
      ? "Portrait Map"
      : activeId === "flashcards"
        ? "Flashcards"
        : activeId === "quiz"
          ? "Knowledge Quiz"
          : "Study");

  return (
    <CourseLayout
      wide
      courseId={SEERAH2_META.id}
      breadcrumbs={[
        { label: LEARN_ISLAM.name, to: "/" },
        { label: SEERAH2_META.name, to: seerah2CoursePath() },
        { label: breadcrumbLabel },
      ]}
      sidebar={sidebar}
    >
      {activeLesson && (
        <LessonPanel
          lesson={activeLesson}
          hasPrev={lessonIndex > 0}
          hasNext={lessonIndex < SEERAH2_STUDY_LESSONS.length - 1}
          onPrev={() => goLesson(-1)}
          onNext={() => goLesson(1)}
          isDone={isDone(activeLesson.id)}
          onToggleComplete={() => toggle(activeLesson.id)}
          onSelectLesson={selectLesson}
        />
      )}
      {activeId === "portrait" && (
        <SeerahPortraitExplorer onOpenLesson={selectLesson} />
      )}
      {activeId === "flashcards" && <FlashcardsPanel />}
      {activeId === "quiz" && (
        <QuizPanel onReviewLesson={() => selectLesson(SEERAH2_STUDY_LESSONS[0].id)} />
      )}
    </CourseLayout>
  );
}
