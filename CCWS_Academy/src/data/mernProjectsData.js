import mernEcommerceImg from "../assets/images/mern-ecommerce.jpg";
import mernDashboardImg from "../assets/images/mern-dashboard.jpg";
import mernLearningImg from "../assets/images/mern-learning.jpg";
import mernTaskImg from "../assets/images/mern-task.jpg";

export const mernProjectsData = [
  {
    id: "ecommerce-platform",
    number: "01",
    name: "E-Commerce Platform",
    category: "Full Stack Commerce",
    description:
      "A complete online storefront with dynamic product filtering, persistent cart state, and secure order workflows.",
    image: mernEcommerceImg,
    imageAlt: "MERN Stack E-Commerce Platform application preview",
    features: [
      "Product Catalogue",
      "Shopping Cart",
      "Order Management",
      "User Authentication",
    ],
  },
  {
    id: "admin-dashboard",
    number: "02",
    name: "Admin Dashboard",
    category: "Operations & Analytics",
    description:
      "Role-protected management console for monitoring key metrics, managing users, and handling CRUD operations.",
    image: mernDashboardImg,
    imageAlt: "MERN Stack Admin Dashboard application preview",
    features: [
      "User Management",
      "Analytics",
      "CRUD Operations",
      "Protected Routes",
    ],
  },
  {
    id: "learning-management",
    number: "03",
    name: "Learning Management",
    category: "EdTech Platform",
    description:
      "Structured course delivery portal featuring student profiles, module tracking, and organized learning dashboards.",
    image: mernLearningImg,
    imageAlt: "MERN Stack Learning Management application preview",
    features: [
      "Course Management",
      "Student Profiles",
      "Learning Dashboard",
    ],
  },
  {
    id: "task-management",
    number: "04",
    name: "Task Management",
    category: "Team Productivity",
    description:
      "Collaborative workspace for organizing project boards, assigning tasks, and tracking delivery status in real time.",
    image: mernTaskImg,
    imageAlt: "MERN Stack Task Management application preview",
    features: [
      "Task Boards",
      "Team Workspace",
      "Status Tracking",
    ],
  },
];
