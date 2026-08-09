import { site } from "@/lib/site";

/**
 * JSON-LD for search engines. Course/LearningResource are the schema types
 * Google actually understands for educational material, so lessons can appear
 * as course content rather than as generic pages.
 */

function Ld({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Serialised server-side from our own data, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const publisher = {
  "@type": "Person",
  name: site.author,
  url: site.authorUrl,
};

export function CourseLd({
  parts,
  lessons,
  minutes,
}: {
  parts: number;
  lessons: number;
  minutes: number;
}) {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: site.name,
        description: site.description,
        url: site.url,
        inLanguage: "en",
        provider: publisher,
        author: publisher,
        isAccessibleForFree: true,
        educationalLevel: "Beginner to advanced",
        teaches: [
          "Robot kinematics and dynamics",
          "Robot control and estimation",
          "Motion planning",
          "Robot perception and computer vision",
          "Robot learning and reinforcement learning",
          "Vision-language-action models",
          "Humanoid robots and physical AI",
        ],
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: `PT${Math.round(minutes / 60)}H`,
        },
        numberOfCredits: parts,
        syllabusSections: lessons,
      }}
    />
  );
}

export function PathListLd({
  paths,
}: {
  paths: { slug: string; title: string }[];
}) {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Robotics 1O1 pathways",
        description:
          "Guided routes through robotics and physical AI, each aimed at one concrete capability.",
        itemListElement: paths.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: `${site.url}/paths/${p.slug}`,
        })),
      }}
    />
  );
}

export function PathLd({
  title,
  description,
  slug,
  minutes,
}: {
  title: string;
  description: string;
  slug: string;
  minutes: number;
}) {
  const url = `${site.url}/paths/${slug}`;

  return (
    <>
      <Ld
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: title,
          description,
          url,
          inLanguage: "en",
          learningResourceType: "Learning path",
          timeRequired: `PT${Math.round(minutes / 60)}H`,
          isAccessibleForFree: true,
          author: publisher,
          isPartOf: {
            "@type": "Course",
            name: site.name,
            url: site.url,
          },
        }}
      />
      <Ld
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: site.name,
              item: site.url,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Pathways",
              item: `${site.url}/paths`,
            },
            { "@type": "ListItem", position: 3, name: title, item: url },
          ],
        }}
      />
    </>
  );
}

export function LessonLd({
  title,
  description,
  slug,
  minutes,
  position,
  section,
}: {
  title: string;
  description: string;
  slug: string;
  minutes: number;
  position: number;
  section: string;
}) {
  const url = `${site.url}/lessons/${slug}`;

  return (
    <>
      <Ld
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: title,
          description,
          url,
          inLanguage: "en",
          learningResourceType: "Lesson",
          educationalLevel: section,
          timeRequired: `PT${minutes}M`,
          position,
          isAccessibleForFree: true,
          author: publisher,
          isPartOf: {
            "@type": "Course",
            name: site.name,
            url: site.url,
          },
        }}
      />
      <Ld
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: site.name,
              item: site.url,
            },
            { "@type": "ListItem", position: 2, name: title, item: url },
          ],
        }}
      />
    </>
  );
}
