export const courseCurriculumData = {
  "full-stack-development": {
    eyebrow: "YOUR LEARNING ROADMAP",
    topRightLabel: "06 MONTHS / ONE JOURNEY",
    headingBlack: "Six Months.",
    headingOrange: "Endless Possibilities.",
    description:
      "From your first line of code to building complete web applications.",
    phases: [
      {
        id: "foundation",
        phaseNumber: "01",
        stepLabel: "Month 01",
        moduleName: "Foundation",
        category: "WEB FUNDAMENTALS",
        heading: "HTML, CSS & JavaScript",
        description:
          "Build responsive layouts and interactive browser logic from scratch.",
        topics: [
          "Semantic HTML5 document structure",
          "Modern CSS3 Flexbox & Grid layouts",
          "Responsive design & media queries",
          "JavaScript ES6+ fundamentals & DOM",
          "Git & GitHub version control basics",
        ],
        editorFilename: "index.html",
        codeLines: [
          { text: "<section class=\"hero\">", color: "text-[#93C5FD]" },
          { text: "  <h1>Build the Web</h1>", color: "text-[#FDBA74]" },
          { text: "  <button class=\"cta\">Start</button>", color: "text-[#86EFAC]" },
          { text: "</section>", color: "text-[#93C5FD]" },
        ],
        technologies: [
          { name: "HTML5", iconClass: "devicon-html5-plain colored" },
          { name: "CSS3", iconClass: "devicon-css3-plain colored" },
          { name: "JavaScript", iconClass: "devicon-javascript-plain colored" },
        ],
      },
      {
        id: "frontend",
        phaseNumber: "02",
        stepLabel: "Month 02",
        moduleName: "Frontend",
        category: "MODERN UI ENGINEERING",
        heading: "React & Component Architecture",
        description:
          "Create fast, reusable user interfaces with state and routing.",
        topics: [
          "React components, props & JSX",
          "State management with Hooks",
          "Client-side routing with React Router",
          "Tailwind CSS utility-first styling",
          "Reusable UI patterns & forms",
        ],
        editorFilename: "CourseCard.jsx",
        codeLines: [
          { text: "export function CourseCard({ title }) {", color: "text-[#93C5FD]" },
          { text: "  return (", color: "text-[#F4EEE5]" },
          { text: "    <div className=\"card\">{title}</div>", color: "text-[#FDBA74]" },
          { text: "  );", color: "text-[#F4EEE5]" },
          { text: "}", color: "text-[#93C5FD]" },
        ],
        technologies: [
          { name: "React", iconClass: "devicon-react-original colored" },
          { name: "Tailwind", iconClass: "devicon-tailwindcss-original colored" },
          { name: "JavaScript", iconClass: "devicon-javascript-plain colored" },
        ],
      },
      {
        id: "backend",
        phaseNumber: "03",
        stepLabel: "Month 03",
        moduleName: "Backend",
        category: "SERVER & API DEVELOPMENT",
        heading: "Node.js & Express APIs",
        description:
          "Design scalable RESTful APIs, middleware, and authentication.",
        topics: [
          "Node.js runtime & module system",
          "Express.js routing & middleware",
          "RESTful API architecture & status codes",
          "JWT authentication & role-based access",
          "Input validation & error handling",
        ],
        editorFilename: "server.js",
        codeLines: [
          { text: "import express from \"express\";", color: "text-[#93C5FD]" },
          { text: "const app = express();", color: "text-[#F4EEE5]" },
          { text: "app.get(\"/api/courses\", (req, res) => {", color: "text-[#FDBA74]" },
          { text: "  res.json({ status: \"ok\" });", color: "text-[#86EFAC]" },
          { text: "});", color: "text-[#FDBA74]" },
        ],
        technologies: [
          { name: "Node.js", iconClass: "devicon-nodejs-plain colored" },
          { name: "Express", iconClass: "devicon-express-original" },
        ],
      },
      {
        id: "database",
        phaseNumber: "04",
        stepLabel: "Month 04",
        moduleName: "Database",
        category: "DATA MODELING & STORAGE",
        heading: "MongoDB & Mongoose",
        description:
          "Model structured collections and execute efficient database queries.",
        topics: [
          "NoSQL document modeling in MongoDB",
          "Mongoose schemas & data validation",
          "CRUD operations & query filtering",
          "Relationships, indexing & aggregation",
        ],
        editorFilename: "Course.model.js",
        codeLines: [
          { text: "const courseSchema = new Schema({", color: "text-[#93C5FD]" },
          { text: "  title: { type: String, required: true },", color: "text-[#FDBA74]" },
          { text: "  duration: { type: String, default: \"6M\" }", color: "text-[#86EFAC]" },
          { text: "});", color: "text-[#93C5FD]" },
          { text: "export default model(\"Course\", courseSchema);", color: "text-[#F4EEE5]" },
        ],
        technologies: [
          { name: "MongoDB", iconClass: "devicon-mongodb-plain colored" },
          { name: "Mongoose", iconClass: "devicon-mongoose-original colored" },
        ],
      },
      {
        id: "integration",
        phaseNumber: "05",
        stepLabel: "Month 05",
        moduleName: "Integration",
        category: "FULL STACK CONNECTIVITY",
        heading: "Frontend & API Integration",
        description:
          "Connect React interfaces with live backend endpoints and auth flows.",
        topics: [
          "Async data fetching & loading states",
          "Protected routes & token persistence",
          "Form submissions & toast feedback",
          "CORS configuration & environment variables",
        ],
        editorFilename: "apiClient.js",
        codeLines: [
          { text: "export async function fetchCourses() {", color: "text-[#93C5FD]" },
          { text: "  const res = await fetch(\"/api/courses\");", color: "text-[#FDBA74]" },
          { text: "  if (!res.ok) throw new Error(\"Failed\");", color: "text-[#FCA5A5]" },
          { text: "  return res.json();", color: "text-[#86EFAC]" },
          { text: "}", color: "text-[#93C5FD]" },
        ],
        technologies: [
          { name: "React", iconClass: "devicon-react-original colored" },
          { name: "Node.js", iconClass: "devicon-nodejs-plain colored" },
          { name: "MongoDB", iconClass: "devicon-mongodb-plain colored" },
        ],
      },
      {
        id: "deployment",
        phaseNumber: "06",
        stepLabel: "Month 06",
        moduleName: "Deployment",
        category: "PRODUCTION & LAUNCH",
        heading: "Build, Test & Deploy",
        description:
          "Optimize production bundles and ship full stack apps to the cloud.",
        topics: [
          "Production builds with Vite & bundling",
          "Environment secrets & cloud hosting",
          "Performance checks & responsive QA",
          "Capstone project review & portfolio",
        ],
        editorFilename: "terminal",
        codeLines: [
          { text: "$ npm run build", color: "text-[#86EFAC]" },
          { text: "✓ built in 2.41s", color: "text-[#FDBA74]" },
          { text: "$ git push origin main", color: "text-[#93C5FD]" },
          { text: "✓ Deployed to production", color: "text-[#86EFAC]" },
        ],
        technologies: [
          { name: "Vite", iconClass: "devicon-vitejs-plain colored" },
          { name: "Git", iconClass: "devicon-git-plain colored" },
          { name: "GitHub", iconClass: "devicon-github-original" },
        ],
      },
    ],
  },
};

export const getCurriculumBySlug = (slug) =>
  courseCurriculumData[slug] || null;
