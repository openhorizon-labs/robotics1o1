import { CourseIndex, type OutlineModule } from "@/components/course-index";
import { CourseLd } from "@/components/structured-data";
import { course, levels, modules, prereqIds, stats } from "@/lib/course";
import { pathOutlines } from "@/lib/paths";

// Only the outline crosses to the client; lesson bodies stay on the server.
// Prereq keys are resolved to display numbers here, on the server.
const outline: OutlineModule[] = modules.map((m) => ({
  id: m.id,
  title: m.title,
  job: m.job,
  level: m.level,
  prereqs: prereqIds(m.prereqs),
  lessons: m.lessons.map(({ slug, code, title, minutes }) => ({
    slug,
    code,
    title,
    minutes,
  })),
}));

export default function Home() {
  return (
    <>
      <CourseLd
        parts={stats.parts}
        lessons={stats.lessons}
        minutes={stats.minutes}
      />
      <CourseIndex
        outline={outline}
        levels={levels}
        blurb={course.blurb}
        stats={stats}
        paths={pathOutlines()}
      />
    </>
  );
}
