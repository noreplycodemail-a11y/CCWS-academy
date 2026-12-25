import { programsData } from "./programsData";

const programsById = new Map(programsData.map((course) => [course.id, course]));

export const offlineCoursesConfig = {
  "full-stack-development": {
    slug: "full-stack-development",
    programId: "full-stack",
    eyebrow: "YOUR FUTURE IN TECHNOLOGY",
    heroTitleLine1: "Master the Stack.",
    heroTitleLine2: "Build the Future.",
    subheading: "Full Stack Development Program",
    learningMode: "Offline Training",
    codeSnippet: [
      { text: "const buildApp = async () => {", color: "text-[#F4EEE5]" },
      { text: "  const ui = await react.render();", color: "text-[#FDBA74]" },
      { text: "  const api = await node.connect();", color: "text-[#93C5FD]" },
      { text: "  return deploy({ ui, api });", color: "text-[#86EFAC]" },
      { text: "};", color: "text-[#F4EEE5]" },
    ],
    stackBadges: [
      { label: "Frontend", detail: "React & UI" },
      { label: "Backend", detail: "Node & APIs" },
      { label: "Database", detail: "MongoDB & SQL" },
    ],
    stripLeft: "LEARN. DEVELOP. DEPLOY.",
    stripRight: "01 / THE DEVELOPER JOURNEY",
    highlights: {
      eyebrow: "THE COURSE AT A GLANCE",
      topRight: "01 — 04 / YOUR ADVANTAGE",
      bottomLeft: "BUILT FOR REAL-WORLD LEARNING.",
      bottomRight: "LEARN. BUILD. BECOME.",
      items: [
        {
          number: "01",
          title: "6 Months",
          subtitle: "Course Duration",
          iconName: "Clock",
        },
        {
          number: "02",
          title: "Classroom",
          subtitle: "Learning Mode",
          iconName: "MapPin",
        },
        {
          number: "03",
          title: "Live Projects",
          subtitle: "Practical Experience",
          iconName: "Code2",
        },
        {
          number: "04",
          title: "Career Support",
          subtitle: "Professional Growth",
          iconName: "Briefcase",
        },
      ],
    },
    overview: {
      eyebrow: "UNDERSTAND THE BIG PICTURE",
      headingLine1: "One Course.",
      headingLine2Prefix: "The Entire ",
      headingLine2Highlight: "Stack.",
      description:
        "Go beyond writing code. Understand how modern applications work, from the user interface to the server and database.",
      learningPoints: [
        "Create engaging user interfaces",
        "Build powerful backend systems",
        "Manage and connect databases",
        "Develop complete web applications",
      ],
      ctaLabel: "Discover the Curriculum",
      architectureLayers: [
        {
          id: "frontend",
          layer: "Frontend",
          tech: "React, JavaScript, CSS",
          variant: "light",
          iconName: "Monitor",
        },
        {
          id: "backend",
          layer: "Backend",
          tech: "Node.js, Express.js",
          variant: "dark",
          iconName: "Server",
        },
        {
          id: "database",
          layer: "Database",
          tech: "MongoDB, Mongoose",
          variant: "light",
          iconName: "Database",
        },
      ],
    },
  },
};

export const getOfflineCourseBySlug = (slug) => {
  const config = offlineCoursesConfig[slug];
  if (!config) return null;

  const program = programsById.get(config.programId);
  if (!program) return null;

  return {
    ...program,
    ...config,
    displayName: `${program.title} ${program.highlight?.replace(/\.$/, "") || ""}`.trim(),
  };
};
