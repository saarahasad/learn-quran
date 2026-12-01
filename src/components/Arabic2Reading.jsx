const LETTERS = ["a", "b", "c", "d", "e", "f"];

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

export function Rich({ text }) {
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

export function Beats({ text }) {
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

function RuleLine({ line }) {
  if (isArabicLine(line)) {
    return (
      <span className="ar2-plate" lang="ar">
        {line}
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

export function LessonReading({ lesson, running, standalone = false }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <div className="ar2-read" id={lesson.id}>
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
        <Title className="ar2-title-en">{lesson.title}</Title>
        <div className="ar2-lead">
          <Beats text={lesson.focus} />
        </div>
      </header>
      {lesson.rules.map((rule, index) => {
        const lines = ruleLines(rule.body);
        const [say, ...points] = lines;
        return (
          <section key={rule.title} className="ar2-rule">
            <h3>
              <span className="ar2-num">Rule {index + 1}.</span> {rule.title}
            </h3>
            {say ? (
              <p className="ar2-say">
                <span className="ar2-say-label">Say this</span>
                <RuleLine line={say} />
              </p>
            ) : null}
            {points.length > 0 ? (
              <ul className="ar2-lines">
                {points.map((line) => (
                  <li key={line}>
                    <RuleLine line={line} />
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        );
      })}
      {lesson.table && (
        <figure className="ar2-table-wrap">
          <figcaption className="ar2-section">Table</figcaption>
          <table className="ar2-table">
            <thead>
              <tr>
                {lesson.table.headers.map((header) => (
                  <th key={header} scope="col">
                    {hasArabic(header) ? header : <Rich text={header} />}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lesson.table.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${cellIndex}-${cell}`} lang={hasArabic(cell) ? "ar" : undefined}>
                      {hasArabic(cell) ? cell : <Rich text={cell} />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      )}
      {lesson.examples?.length > 0 && (
        <section className="ar2-examples">
          <p className="ar2-section">Examples</p>
          <ol>
            {lesson.examples.map((example) => (
              <li key={example.ar} className="ar2-ex">
                <p className="ar2-plate" lang="ar">
                  {example.ar}
                </p>
                <p className="ar2-gloss">
                  <Rich text={example.en} />
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}
      {lesson.traps?.length > 0 && (
        <aside className="ar2-note">
          <p className="ar2-section">A mistake to avoid</p>
          {lesson.traps.map((trap) => (
            <Beats key={trap} text={trap} />
          ))}
        </aside>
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
}) {
  if (!items?.length) return null;
  const interactive = typeof onPick === "function";
  return (
    <section className="ar2-exercises">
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
                        {arabic && !latin ? option : <Rich text={option} />}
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
