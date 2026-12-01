import {
  ARABIC2_LESSONS,
  ARABIC2_META,
  ARABIC2_UNITS,
  arabic2Banner,
  arabic2StudyPath,
} from "../data/arabic2Course.js";
import { LEARN_ISLAM } from "../data/platform.js";
import CourseModuleOverview from "../components/CourseModuleOverview.jsx";
import { useCourseProgress } from "../hooks/useCourseProgress.js";

const STUDY_LESSONS = ARABIC2_LESSONS.filter((lesson) => lesson.kind !== "exam");

export default function Arabic2OverviewPage() {
  const { isDone } = useCourseProgress(ARABIC2_META.id);
  const studyPath = arabic2StudyPath();
  const resumeLesson = STUDY_LESSONS.find((lesson) => !isDone(lesson.id)) ?? STUDY_LESSONS[0];

  const units = ARABIC2_UNITS.map((unit) => ({
    id: unit.id,
    title: unit.title,
    items: unit.lessons.map((lesson) => ({
      id: lesson.id,
      num: lesson.n,
      label: lesson.title,
      badge: lesson.kind === "exam" ? "Paper" : undefined,
      done: isDone(lesson.id),
      trackable: true,
    })),
  }));

  return (
    <CourseModuleOverview
      banner={arabic2Banner()}
      breadcrumbs={[{ label: LEARN_ISLAM.name, to: "/" }, { label: ARABIC2_META.name }]}
      nameAr={ARABIC2_META.nameAr}
      description={ARABIC2_META.description}
      studyPath={studyPath}
      resumePath={`${studyPath}?lesson=${encodeURIComponent(resumeLesson.id)}`}
      resumeLabel={`Resume: ${resumeLesson.title}`}
      units={units}
      paramKey="lesson"
      courseId={ARABIC2_META.id}
      sequentialUnlock={false}
      extraLinks={[{ to: "/arabic-2/book", label: "The book · print" }]}
    />
  );
}
