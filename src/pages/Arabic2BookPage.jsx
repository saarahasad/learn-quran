import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ExerciseList, LessonReading, Rich } from "../components/Arabic2Reading.jsx";
import {
  ARABIC2_META,
  ARABIC2_PAPER,
  ARABIC2_UNITS,
  arabic2Chapter,
  arabic2RunningHead,
  arabic2StudyPath,
} from "../data/arabic2Course.js";
import "../styles/arabic2.css";

const CHAPTERS = ARABIC2_UNITS.filter((unit) => unit.id !== "u7");

function lessonMark(lesson) {
  if (lesson.id === "start") return "Introduction";
  if (lesson.id === "cram") return "Summary";
  return lesson.n;
}

export default function Arabic2BookPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Arabic Language · Semester 2";
    document.body.classList.add("ar2-publishing");
    return () => {
      document.title = previous;
      document.body.classList.remove("ar2-publishing");
    };
  }, []);

  return (
    <div className="pub-desk">
      <div className="pub-bar">
        <Link to={ARABIC2_META.path}>Back to the course</Link>
        <button type="button" onClick={() => window.print()}>
          Print the book
        </button>
      </div>
      <article className="pub">
        <header className="pub-title">
          <p className="pub-kicker">A study textbook</p>
          <p className="pub-ar" lang="ar" dir="rtl">
            اللُّغَةُ العَرَبِيَّةُ
          </p>
          <h1>Arabic Language</h1>
          <p className="pub-sem">Semester 2</p>
          <p className="pub-deck">
            The numbers, the sentence, the verb, and the endings. Each lesson states the rule,
            shows it in Arabic, and sets exercises. The answers are gathered at the back, and an
            examination closes the book.
          </p>
        </header>

        <nav className="pub-toc" aria-label="Contents">
          <h2>Contents</h2>
          {CHAPTERS.map((unit) => {
            const chapter = arabic2Chapter(unit);
            return (
              <section key={unit.id}>
                <h3>
                  <a href={`#${unit.id}`}>{chapter.kicker}</a>
                </h3>
                <p className="pub-toc-name">{chapter.title}</p>
                <ol>
                  {unit.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <a href={`#${lesson.id}`}>
                        <span className="pub-toc-n">{lessonMark(lesson)}</span>
                        <span>{lesson.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
          <section>
            <h3>
              <a href="#examination">Examination</a>
            </h3>
            <h3>
              <a href="#key">Key to the exercises</a>
            </h3>
            <h3>
              <a href="#exam-key">Key to the examination</a>
            </h3>
          </section>
        </nav>

        {CHAPTERS.map((unit) => {
          const chapter = arabic2Chapter(unit);
          return (
            <section key={unit.id} className="pub-chapter" id={unit.id}>
              <header className="pub-chapter-open">
                <p>{chapter.kicker}</p>
                <h2>{chapter.title}</h2>
              </header>
              {unit.lessons.map((lesson) => (
                <section key={lesson.id} className="pub-lesson">
                  <LessonReading lesson={lesson} running={arabic2RunningHead(lesson.id)} />
                  <ExerciseList
                    items={lesson.checks}
                    heading="Exercises"
                    cue="Write the answer, then check it in the key at the back."
                  />
                  <p className="pub-study">
                    <Link to={arabic2StudyPath(lesson.id)}>Practice this lesson on screen</Link>
                  </p>
                </section>
              ))}
            </section>
          );
        })}

        <section className="pub-back" id="examination">
          <header className="pub-chapter-open">
            <p>Examination</p>
            <h2>The paper</h2>
          </header>
          <ExerciseList
            items={ARABIC2_PAPER}
            heading=""
            cue="One question from every lesson, in the order of the book. Sit it with the lessons closed."
          />
        </section>

        <section className="pub-back" id="key">
          <header className="pub-chapter-open">
            <p>Key</p>
            <h2>Answers to the exercises</h2>
          </header>
          {CHAPTERS.flatMap((unit) => unit.lessons).map((lesson) => (
            <div key={lesson.id} className="pub-key-lesson">
              <h3>
                {lessonMark(lesson)} · {lesson.title}
              </h3>
              <ol>
                {lesson.checks.map((item, index) => (
                  <li key={index}>
                    <p className="pub-key-a">
                      <Rich text={item.options[item.answer]} />
                    </p>
                    <p className="ar2-gloss">
                      <Rich text={item.why} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <section className="pub-back" id="exam-key">
          <header className="pub-chapter-open">
            <p>Key</p>
            <h2>Answers to the examination</h2>
          </header>
          <ol className="pub-exam-key">
            {ARABIC2_PAPER.map((item) => (
              <li key={item.lessonId + item.q}>
                <p className="pub-key-lesson-line">
                  Lesson {item.n} · {item.lessonTitle}
                </p>
                <p className="pub-key-a">
                  <Rich text={item.options[item.answer]} />
                </p>
                <p className="ar2-gloss">
                  <Rich text={item.why} />
                </p>
              </li>
            ))}
          </ol>
        </section>

        <p className="pub-end">End of the book.</p>
      </article>
    </div>
  );
}
