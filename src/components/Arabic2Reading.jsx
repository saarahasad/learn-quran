import { iraab } from "../utils/arabic2Iraab.js";

const LETTERS = ["a", "b", "c", "d", "e", "f"];

export function ColoredArabic({ text }) {
  const pieces = String(text).split(/(\s+)/);
  return pieces.map((piece, index) => {
    if (!piece || /^\s+$/.test(piece) || !hasArabic(piece)) {
      return <span key={index}>{piece}</span>;
    }
    const role = iraab(piece);
    return (
      <span key={index} className={role ? `ar2-i-${role}` : undefined}>
        {piece}
      </span>
    );
  });
}

function CaseKey() {
  return (
    <p className="ar2-case-key">
      <span className="ar2-pill is-marfoo">مرفوع</span>
      <span className="ar2-pill is-mansoob">منصوب</span>
      <span className="ar2-pill is-majroor">مجرور</span>
      <span className="ar2-pill is-oblique">ين</span>
      <span className="ar2-pill is-sukoon">سُكُون</span>
    </p>
  );
}

export function hasArabic(text) {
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

function formWords(n, ar) {
  const words = String(ar).trim().split(/\s+/);
  const nounFirst = n === "1" || n === "2";
  return words.map((word, index) => ({
    word,
    role: (nounFirst ? index === 0 : index === words.length - 1) ? "noun" : "num",
  }));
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
        const words = arabicWords(phrase);
        if (words.length < 2 || isLetterList(words) || !liftPhrase(sentence, phrase, match.index)) continue;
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

const ARABIC_RUN =
  /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/;

function arabicWords(text) {
  return String(text).trim().split(/\s+/).filter(Boolean);
}

function isLetterList(words) {
  return words.every((word) => word.replace(/[^\u0621-\u064A]/g, "").length <= 1);
}

function InlineArabic({ text }) {
  return (
    <span className="ar2-inline" lang="ar" dir="rtl">
      <ColoredArabic text={text} />
    </span>
  );
}

export function Rich({ text }) {
  const parts = String(text).split(ARABIC_RUN);
  const nodes = [];
  for (let index = 0; index < parts.length; index += 1) {
    const part = parts[index];
    if (!hasArabic(part)) {
      nodes.push(<span key={index}>{part}</span>);
      continue;
    }
    const words = arabicWords(part);
    const next = parts[index + 1] ?? "";
    const list = /،/.test(part);
    const englishAfter = /[A-Za-z]/.test(next);
    const phrase = words.length >= 2 && !isLetterList(words) && !list && !englishAfter;
    const moreAfter = parts.slice(index + 2).some((part) => part.trim());
    if (phrase && /^[.!?،,\s]*$/.test(next) && !moreAfter) index += 1;
    if (list) {
      nodes.push(
        <span key={index}>
          {words.map((word, wordIndex) => (
            <span key={wordIndex}>
              {wordIndex > 0 ? " " : ""}
              <InlineArabic text={word} />
            </span>
          ))}
        </span>,
      );
      continue;
    }
    nodes.push(
      phrase ? (
        <span key={index} className="ar2-phrase" lang="ar" dir="rtl">
          <ColoredArabic text={part.trim()} />
        </span>
      ) : (
        <InlineArabic key={index} text={part} />
      ),
    );
  }
  return nodes;
}

function GlossLines({ text }) {
  const lines = String(text)
    .split(/(?<=[.!?])\s+/)
    .map((line) => line.trim())
    .filter(Boolean);
  return lines.map((line, index) => (
    <p key={index} className="ar2-gloss">
      <Rich text={line} />
    </p>
  ));
}

export function Beats({ text }) {
  return beats(text).map((beat) => (
    <div key={`${beat.plates.join("|")}|${beat.gloss}`} className="ar2-beat">
      {beat.plates.map((plate) => (
        <p key={plate} className="ar2-plate" lang="ar" dir="rtl">
          <ColoredArabic text={plate} />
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

function ruleLines(body) {
  const text = String(body).trim();
  if (text.includes("\n")) {
    return text
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return text
    .split(/(?<=[.!?])\s+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function isArabicLine(line) {
  return hasArabic(line) && !/[A-Za-z]/.test(line);
}

function rowTone(row) {
  const label = String(row[0] || "");
  const blob = row.join(" ");
  if (label.includes("الرَّفْع") || label.includes("Indicative")) return "marfoo";
  if (label.includes("النَّصْب") || label.includes("Subjunctive")) return "mansoob";
  if (label.includes("الجَزْم") || label.includes("Jussive") || label.includes("الأَمْر") || label.includes("أَمْرُ")) return "sukoon";
  if (label.includes("النِّسْوَة") || label.includes("Feminine plural")) return "oblique";
  if (label.includes("الخَمْسَة")) return "noon";
  if (blob.includes("مجرور") && blob.includes("فَتْحَة") && !blob.includes("كَسْرَة") && (blob.includes("تَنْوِين") || blob.includes("one فَتْحَة"))) {
    return "diptote";
  }
  const flags = {
    marfoo: blob.includes("مرفوع") || (blob.includes("ضَمَّة") && !blob.includes("not have a ضَمَّة")),
    mansoob: blob.includes("منصوب") || blob.includes("فَتْحَة") || blob.includes("النَّصْب"),
    majroor: blob.includes("مجرور") || (blob.includes("كَسْرَة") && !blob.includes("pronunciation")),
    sukoon: (blob.includes("سُكُون") && !blob.includes("not a سُكُون") && !blob.includes("middle سُكُون")) || blob.includes("مجزوم") || blob.includes("الجَزْم") || /\bJussive\b/.test(blob),
  };
  const hits = Object.entries(flags).filter(([, on]) => on);
  return hits.length === 1 ? hits[0][0] : "";
}

function isExampleHeader(header) {
  return /Example|مِثَال/.test(String(header || ""));
}

function ChartHeading({ title }) {
  const match = String(title || "Table").match(/^(\d+)\.\s*(.*)$/);
  if (!match) return title || "Table";
  return (
    <>
      <span className="ar2-chart-n">{match[1]}</span>
      {match[2]}
    </>
  );
}

function RuleLine({ line }) {
  if (isArabicLine(line)) {
    return (
      <span className="ar2-plate" lang="ar" dir="rtl">
        <ColoredArabic text={line} />
      </span>
    );
  }
  return (
    <span className="ar2-gloss">
      <Rich text={line} />
    </span>
  );
}

function lessonMark(lesson) {
  if (lesson.id === "start") return "Introduction";
  if (lesson.id === "cram") return "Summary";
  return `Lesson ${lesson.n}`;
}

function Frame({ course, className, children }) {
  return <section className={[course ? "course-card" : "", className].filter(Boolean).join(" ")}>{children}</section>;
}

export function LessonReading({ lesson, running, variant = "book" }) {
  const course = variant === "course";
  return (
    <div className={course ? "ar2-read ar2-read-course" : "ar2-read"} id={lesson.id}>
      {course ? (
        <Frame course className="ar2-focus-card">
          <CaseKey />
          <div className="ar2-lead">
            <Beats text={lesson.focus} />
          </div>
        </Frame>
      ) : (
        <header className="ar2-opener">
          <p className="ar2-running">
            <span>{running}</span>
            <span>{lessonMark(lesson)}</span>
          </p>
          {lesson.titleAr ? (
            <p className="ar2-title-ar" lang="ar" dir="rtl">
              {lesson.titleAr}
            </p>
          ) : null}
          <h2 className="ar2-title-en">{lesson.title}</h2>
          <CaseKey />
          <div className="ar2-lead">
            <Beats text={lesson.focus} />
          </div>
        </header>
      )}
      {lesson.rules.map((rule, index) => {
        const lines = ruleLines(rule.body);
        const [say, ...points] = lines;
        return (
          <Frame key={rule.title} course={course} className={`ar2-rule ar2-tone-${index % 5}`}>
            <h3>
              <span className="ar2-num">Rule {index + 1}.</span>{" "}
              {hasArabic(rule.title) ? <Rich text={rule.title} /> : rule.title}
            </h3>
            {rule.nameAr ? (
              <p className="ar2-formal">
                <span className="ar2-formal-label">The name</span>
                <span className="ar2-formal-ar" lang="ar" dir="rtl">{rule.nameAr}</span>
              </p>
            ) : null}
            {say ? (
              <p className="ar2-say">
                <span className="ar2-say-label">Remember</span>
                <RuleLine line={say} />
              </p>
            ) : null}
            {points.length > 0 ? (
              <ul className="ar2-lines">
                <li className="ar2-explain-label">How it works</li>
                {points.map((line, pointIndex) => (
                  <li key={`${pointIndex}-${line}`} className="ar2-step">
                    <span className="ar2-step-n" aria-hidden="true">{pointIndex + 1}</span>
                    <RuleLine line={line} />
                  </li>
                ))}
              </ul>
            ) : null}
          </Frame>
        );
      })}
      {lesson.forms?.groups?.length > 0 && (
        <Frame course={course} className="ar2-forms">
          <p className="ar2-section">{lesson.forms.title || "How each number looks"}</p>
          <p className="ar2-form-key">
            <span className="ar2-swatch is-count">Blue tint</span> is the number.{" "}
            <span className="ar2-swatch is-counted">Green tint</span> is the thing you count.
          </p>
          {lesson.forms.groups.map((group) => (
            <div key={group.label} className="ar2-form-group">
              {group.label ? (
                <p className="ar2-form-label">
                  <Rich text={group.label} />
                </p>
              ) : null}
              <ol className="ar2-form-list">
                {group.rows.map((row, index) => (
                  <li key={`${group.label}-${row.n}-${index}`} className="ar2-form">
                    <p className="ar2-form-line">
                      <span className="ar2-form-n">{row.n}</span>
                      <span className="ar2-form-ar" lang="ar" dir="rtl">
                        {formWords(row.n, row.ar).map((part, partIndex) => {
                          const role = iraab(part.word);
                          const className = [
                            "ar2-role",
                            part.role === "noun" ? "is-counted" : "is-count",
                            role ? `ar2-i-${role}` : "",
                          ]
                            .filter(Boolean)
                            .join(" ");
                          return (
                            <span key={partIndex}>
                              {partIndex > 0 ? " " : ""}
                              <span className={className}>{part.word}</span>
                            </span>
                          );
                        })}
                      </span>
                    </p>
                    {row.en ? (
                      <p className="ar2-form-en">
                        <Rich text={row.en} />
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </Frame>
      )}
      {[...(lesson.tables || []), ...(lesson.table ? [lesson.table] : [])].map((table, tableIndex, tables) => {
        const prose = table.align === "start";
        const firstProse = prose && tables.findIndex((item) => item.align === "start") === tableIndex;
        const showBab = table.babAr && tables[tableIndex - 1]?.babAr !== table.babAr;
        return (
        <div key={table.title || table.headers.join("|")} className="ar2-chart">
        {showBab ? (
          <header className="ar2-bab">
            <p className="ar2-bab-kicker">{table.bab}</p>
            <p className="ar2-bab-ar" lang="ar" dir="rtl">{table.babAr}</p>
          </header>
        ) : null}
        <Frame course={course} className="ar2-table-wrap">
          {firstProse ? (
            <p className="ar2-chart-key">
              <span className="ar2-pill is-marfoo">مرفوع</span>
              <span className="ar2-pill is-mansoob">منصوب</span>
              <span className="ar2-pill is-majroor">مجرور</span>
              <span className="ar2-pill is-sukoon">سُكُون</span>
              <span className="ar2-pill is-oblique">ين</span>
              <span>The shaded word is the example to keep.</span>
            </p>
          ) : null}
          <p className="ar2-section">{prose ? <ChartHeading title={table.title} /> : table.title || "Table"}</p>
          {table.titleAr ? (
            <p className="ar2-table-title-ar" lang="ar" dir="rtl">
              <ColoredArabic text={table.titleAr} />
            </p>
          ) : null}
          <div className="ar2-table-scroll">
            <table className={table.align === "start" ? "ar2-table is-prose" : "ar2-table"}>
              <thead>
                <tr>
                  {table.headers.map((header) => (
                    <th key={header} scope="col" lang={hasArabic(header) && !/[A-Za-z]/.test(header) ? "ar" : undefined}>
                      {hasArabic(header) && !/[A-Za-z]/.test(header) ? (
                        <ColoredArabic text={header} />
                      ) : hasArabic(header) ? (
                        <Rich text={header} />
                      ) : (
                        header
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIndex) => {
                  const tone = prose ? rowTone(row) : "";
                  return (
                  <tr key={`${rowIndex}-${row.join("|")}`} className={tone ? `is-${tone}` : undefined}>
                    {row.map((cell, cellIndex) => (
                      <td
                        key={`${cellIndex}-${cell}`}
                        className={prose && isExampleHeader(table.headers[cellIndex]) ? "is-example" : undefined}
                        data-label={table.headers[cellIndex]}
                        lang={hasArabic(cell) && !/[A-Za-z]/.test(cell) ? "ar" : undefined}
                        dir={hasArabic(cell) && !/[A-Za-z]/.test(cell) ? "rtl" : undefined}
                      >
                        {hasArabic(cell) && !/[A-Za-z]/.test(cell) ? <ColoredArabic text={cell} /> : <Rich text={cell} />}
                      </td>
                    ))}
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Frame>
        </div>
        );
      })}
      {lesson.examples?.length > 0 && (
        <Frame course={course} className="ar2-examples">
          <p className="ar2-section">Examples</p>
          <ol>
            {lesson.examples.map((example) => (
              <li key={example.ar} className="ar2-ex">
                <p className="ar2-plate" lang="ar" dir="rtl">
                  <ColoredArabic text={example.ar} />
                </p>
                <GlossLines text={example.en} />
              </li>
            ))}
          </ol>
        </Frame>
      )}
      {lesson.traps?.length > 0 && (
        <Frame course={course} className="ar2-note">
          <p className="ar2-section">A mistake to avoid</p>
          {lesson.traps.map((trap) => (
            <Beats key={trap} text={trap} />
          ))}
        </Frame>
      )}
    </div>
  );
}

export function ExerciseList({
  items,
  picked = {},
  onPick,
  reveal = false,
  heading = "Exercises",
  cue = "",
  numbered = true,
  card = false,
}) {
  if (!items?.length) return null;
  const interactive = typeof onPick === "function";
  return (
    <section className={card ? "course-card ar2-exercises" : "ar2-exercises"}>
      {heading ? <p className="ar2-section">{heading}</p> : null}
      {cue ? <p className="ar2-cue">{cue}</p> : null}
      <ol className="ar2-questions">
        {items.map((item, index) => {
          const show = reveal && picked[index] != null;
          const arabicOptions = item.options.every((option) => hasArabic(option) && !/[A-Za-z]/.test(option));
          return (
            <li key={index}>
              <div className="ar2-qhead">
                {numbered ? <span className="ar2-qnum">{index + 1}.</span> : <span />}
                <div className="ar2-ask">
                  <Beats text={item.q} />
                </div>
              </div>
              <div className={["ar2-options", arabicOptions ? "is-arabic" : ""].filter(Boolean).join(" ")}>
                {item.options.map((option, optionIndex) => {
                  const arabic = hasArabic(option);
                  const latin = /[A-Za-z]/.test(option);
                  let tone = "";
                  if (show && optionIndex === item.answer) tone = "is-right";
                  else if (show && optionIndex === picked[index]) tone = "is-wrong";
                  else if (!show && optionIndex === picked[index]) tone = "is-picked";
                  const className = ["ar2-opt", arabic && !latin ? "ar2-opt-ar" : "", tone].filter(Boolean).join(" ");
                  const inner = (
                    <>
                      <span className="ar2-letter">{LETTERS[optionIndex]}</span>
                      <span className="ar2-opt-text" lang={arabic && !latin ? "ar" : undefined} dir={arabic && !latin ? "rtl" : undefined}>
                        {arabic && !latin ? <ColoredArabic text={option} /> : <Rich text={option} />}
                      </span>
                    </>
                  );
                  if (!interactive) {
                    return (
                      <div key={optionIndex} className={className}>
                        {inner}
                      </div>
                    );
                  }
                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      className={className}
                      disabled={show}
                      onClick={() => onPick(index, optionIndex)}
                    >
                      {inner}
                    </button>
                  );
                })}
              </div>
              {show ? (
                <p className="ar2-why">
                  <Rich text={item.why} />
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
