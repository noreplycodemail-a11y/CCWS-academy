import { programsData } from "./programsData";

export const primaryNavLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Offline Program", path: "/offline-program/full-stack-development", hasMegaMenu: true },
  { name: "Corporate Training", path: "/corporate-training" },
  { name: "Career", path: "/career" },
  { name: "Contact", path: "/contact" },
];

export const offlineCourseCategories = [
  {
    id: "all",
    label: "All Courses",
    iconName: "LayoutGrid",
    courseIds: programsData.map((course) => course.id),
  },
  {
    id: "software-development",
    label: "Software Development",
    iconName: "Code2",
    courseIds: ["full-stack", "mern-stack", "web-development"],
  },
  {
    id: "design-mobile",
    label: "Design & Mobile",
    iconName: "Smartphone",
    courseIds: ["ui-ux", "mobile-app"],
  },
  {
    id: "programming-dsa",
    label: "Programming & DSA",
    iconName: "Terminal",
    courseIds: ["python", "dsa"],
  },
  {
    id: "internship",
    label: "Internship Program",
    iconName: "Briefcase",
    courseIds: ["internship"],
  },
];

const coursesById = new Map(programsData.map((course) => [course.id, course]));

export const getCoursesForCategory = (categoryId) => {
  const category =
    offlineCourseCategories.find((item) => item.id === categoryId) ||
    offlineCourseCategories[0];

  return category.courseIds
    .map((id) => coursesById.get(id))
    .filter(Boolean);
};

export const getCourseDisplayName = (course) => {
  const cleanHighlight = course.highlight?.replace(/\.$/, "") || "";
  return `${course.title} ${cleanHighlight}`.trim();
};

const dedicatedCoursePaths = {
  "full-stack": "/offline-program/full-stack-development",
  "mern-stack": "/offline-program/mern-stack-development",
  "web-development": "/offline-program/web-development",
  "ui-ux": "/offline-program/ui-ux-design",
  "mobile-app": "/offline-program/mobile-app-development",
  python: "/offline-program/python-programming",
  dsa: "/offline-program/data-structures-algorithms",
  internship: "/offline-program/internship-program",
};

export const getCoursePath = (courseId) =>
  dedicatedCoursePaths[courseId] || "/offline-program/full-stack-development";
