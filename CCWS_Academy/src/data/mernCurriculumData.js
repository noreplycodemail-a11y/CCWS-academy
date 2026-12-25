export const mernCurriculumData = [
  {
    id: "web-foundation",
    number: "01",
    name: "Web Foundation",
    category: "Phase 01 · Core Web & JavaScript",
    title: "Web Foundation",
    description:
      "Build a rock-solid foundation in semantic HTML, modern CSS layouts, and core JavaScript logic before moving into frameworks.",
    topics: [
      "Semantic HTML5 & Accessibility",
      "Modern CSS3, Flexbox & Grid",
      "Responsive Design & Tailwind Basics",
      "JavaScript ES6+, Scope & Closures",
      "DOM Manipulation & Async Fetch",
    ],
    filename: "foundation.js",
    code: `const skills = ["HTML5", "CSS3", "JavaScript"];

function buildFoundation(stack) {
  return stack.map((item, idx) => ({
    step: idx + 1,
    topic: item,
    ready: true,
  }));
}

console.log(buildFoundation(skills));`,
  },
  {
    id: "react-development",
    number: "02",
    name: "React Development",
    category: "Phase 02 · Frontend Engineering",
    title: "React Development",
    description:
      "Architect fast, modular user interfaces with React components, hooks, client-side routing, and clean state management.",
    topics: [
      "JSX, Components & Props Architecture",
      "useState, useEffect & Custom Hooks",
      "React Router & Dynamic Navigation",
      "Forms, Validation & API Integration",
      "Performance & Reusable UI Patterns",
    ],
    filename: "App.jsx",
    code: `import { useState } from "react";

export default function CourseCard() {
  const [enrolled, setEnrolled] = useState(false);

  return (
    <button onClick={() => setEnrolled(true)}>
      {enrolled ? "Enrolled in MERN" : "Start Learning"}
    </button>
  );
}`,
  },
  {
    id: "backend-apis",
    number: "03",
    name: "Backend & APIs",
    category: "Phase 03 · Server-Side Node & Express",
    title: "Backend & APIs",
    description:
      "Design scalable RESTful APIs with Node.js and Express.js, handling routing, middleware, and secure authentication.",
    topics: [
      "Node.js Runtime & Event Loop",
      "Express.js Routing & Middleware",
      "RESTful API Design & Status Codes",
      "JWT Authentication & Password Hashing",
      "Error Handling & Environment Config",
    ],
    filename: "server.js",
    code: `import express from "express";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", stack: "MERN" });
});

app.listen(5000, () => console.log("Server running"));`,
  },
  {
    id: "mongodb-database",
    number: "04",
    name: "MongoDB Database",
    category: "Phase 04 · NoSQL Data Modeling",
    title: "MongoDB Database",
    description:
      "Model, query, and validate application data using MongoDB and Mongoose schemas for real-world production workloads.",
    topics: [
      "NoSQL Document Modeling Principles",
      "MongoDB CRUD & Aggregation Pipelines",
      "Mongoose Schemas & Data Validation",
      "Relationships, Indexing & References",
      "MongoDB Atlas Cloud Setup",
    ],
    filename: "user.model.js",
    code: `import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    role: { type: String, default: "student" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);`,
  },
  {
    id: "full-stack-integration",
    number: "05",
    name: "Full Stack Integration",
    category: "Phase 05 · End-to-End Architecture",
    title: "Full Stack Integration",
    description:
      "Connect your React frontend to Express and MongoDB with protected routes, role-based access, and real-time data flows.",
    topics: [
      "Frontend-Backend API Client Setup",
      "Protected Routes & Token Refresh",
      "File Uploads & Cloud Media Storage",
      "Admin Dashboard & CRUD Workflows",
      "Debugging Full Stack Data Flows",
    ],
    filename: "api.js",
    code: `export async function fetchProjects(token) {
  const res = await fetch("/api/projects", {
    headers: {
      Authorization: \`Bearer \${token}\`,
    },
  });

  if (!res.ok) throw new Error("Failed to load projects");
  return res.json();
}`,
  },
  {
    id: "build-deploy",
    number: "06",
    name: "Build & Deploy",
    category: "Phase 06 · Production & Career",
    title: "Build & Deploy",
    description:
      "Ship production-ready MERN applications with Git workflows, environment security, cloud deployment, and portfolio polish.",
    topics: [
      "Git Branching & Team Workflows",
      "Production Builds & Env Management",
      "Deploying Frontend & Backend Services",
      "Performance Checks & SEO Basics",
      "Capstone Review & Interview Prep",
    ],
    filename: "terminal",
    code: `$ git add .
$ git commit -m "feat: deploy mern capstone"
$ npm run build
$ vercel --prod

✔ Build completed in 14.2s
✔ Live at https://ccws-mern-app.vercel.app`,
  },
];
