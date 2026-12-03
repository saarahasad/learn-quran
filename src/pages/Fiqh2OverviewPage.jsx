import {
  FIQH2_LESSONS,
  FIQH2_META,
  FIQH2_UNITS,
  fiqh2Banner,
  fiqh2StudyPath,
} from "../data/fiqh2Course.js";
import { LEARN_ISLAM } from "../data/platform.js";
import CourseModuleOverview from "../components/CourseModuleOverview.jsx";
import { useCourseProgress } from "../hooks/useCourseProgress.js";

const STUDY_UNITS = FIQH2_UNITS;
const STUDY_LESSONS = FIQH2_LESSONS.filter((lesson) => lesson.kind !== "tool");

export default function Fiqh2OverviewPage() {
  const { isDone } = useCourseProgress(FIQH2_META.id);
  const studyPath = fiqh2StudyPath();
  const resumeLesson =
    STUDY_LESSONS.find((lesson) => !isDone(lesson.id)) ?? STUDY_LESSONS[0];

  const units = STUDY_UNITS.map((unit) => ({
    id: unit.id,
    title: unit.title,
    items: unit.lessons.map((lesson) => ({
      id: lesson.id,
      num: lesson.icon,
      label: lesson.title,
      badge: lesson.badge,
      meta: lesson.kind === "tool" ? "Practice" : lesson.draft ? "Notes coming" : undefined,
      done: isDone(lesson.id),
      trackable: lesson.kind !== "tool",
    })),
  }));

  return (
    <CourseModuleOverview
      banner={fiqh2Banner()}
      breadcrumbs={[
        { label: LEARN_ISLAM.name, to: "/" },
        { label: FIQH2_META.name },
      ]}
      nameAr={FIQH2_META.nameAr}
      description={FIQH2_META.description}
      studyPath={studyPath}
      resumePath={
        resumeLesson ? `${studyPath}?lesson=${encodeURIComponent(resumeLesson.id)}` : studyPath
      }
      resumeLabel={resumeLesson ? `Resume: ${resumeLesson.title}` : "Start study"}
      units={units}
      paramKey="lesson"
      courseId={FIQH2_META.id}
      sequentialUnlock={false}
    />
  );
}
