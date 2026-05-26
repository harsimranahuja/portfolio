export const developerInfo = {
  name: "Harsimran Jot Singh",
  title: "M.E.R.N - Full Stack Web Development",
  subtitle: "Building web applications with modern tools.",
  bio: "MERN Stack Developer passionate about building scalable, responsive, and user-friendly web applications using MongoDB, Express.js, React.js, and Node.js.",
  location: "New Delhi, India",
  email: "harsimranahuja123@gmail.com",
  github: "https://github.com/harsimranahuja",
  linkedin: "https://linkedin.com/in/harsimranahuja",
  // resume: "",
};

export const skills = [
  { name: "React / Next.js", category: "Frontend", level: 95, color: "#61DAFB" },
  { name: "JavaScript (ES6+)", category: "Frontend", level: 92, color: "#F7DF1E" },
  { name: "Vanilla CSS & Responsive Design", category: "Frontend", level: 96, color: "#1572B6" },
  { name: "HTML5 / Semantic Web", category: "Frontend", level: 98, color: "#E34F26" },
  { name: "Node.js / Express", category: "Backend", level: 88, color: "#339933" },
  { name: "REST APIs & WebSockets", category: "Backend", level: 90, color: "#00CC88" },
  { name: "PostgreSQL / MongoDB", category: "Backend", level: 85, color: "#4169E1" },
  { name: "Git / GitHub / CI-CD", category: "Tools", level: 90, color: "#F05032" },
  { name: "Vercel / AWS / Netlify", category: "Tools", level: 88, color: "#000000" },
  { name: "UI/UX & Glassmorphism", category: "Design", level: 92, color: "#FF007F" },
];

export const timeline = [
  {
    year: "Post Graduation",
    role: "Master of Computer Applications (MCA)",
    company: "Guru Nanak Dev Engineering College",
    description: "Pursuing advanced studies in software development, computer applications, and systems engineering."
  },
  {
    year: "Graduation",
    role: "Bachelor of Computer Applications (BCA)",
    company: "PCTE Group of Institutes",
    description: "Graduated with 77%. Gained a solid foundation in coding, databases, web applications, and computer networks."
  },
  {
    year: "Higher Secondary (12th)",
    role: "Science Stream",
    company: "DAV Public School",
    description: "Completed in Science stream with 81.6% marks, specializing in Physics, Chemistry, Mathematics, and Computer Science."
  }
];

// ============================================================================
// 🔧 PROJECTS — EDIT YOUR PROJECT LINKS, TITLES & DETAILS BELOW
// ============================================================================
// To add a new project:   Copy any project block below and paste it at the end.
// To remove a project:    Delete the entire { ... } block (including the comma).
// To change links/info:   Edit the values inside the quotes "...".
//
// Each project needs a unique "id" (lowercase, no spaces).
// The "id" is used to identify the project and order it in the showcase slider.
// ============================================================================

export const projects = [

  // ── PROJECT 1 ─────────────────────────────────────────────────────────
  {
    id: "zyro",
    title: "Zyro Social Media App",
    tagline: "A Social Media App",
    description: "A full-stack social media application with real-time features, user authentication, and interactive feeds.",
    longDescription: "Zyro is a social media platform built with React and Node.js. It features real-time messaging via Socket.io, user profiles, post feeds, and a responsive design across all devices.",

    // ✏️ EDIT THESE LINKS
    vercelUrl: "https://zyro-user.vercel.app",
    githubUrl: "https://github.com/harsimranahuja/zyro",

    tech: ["React", "Node.js", "Express", "Socket.io", "CSS Modules"],
    stats: { stars: 48, forks: 14, openIssues: 2, commits: 120, linesOfCode: "8.4k" },
    languages: [
      { name: "JavaScript", percent: 74.2, color: "#f7df1e" },
      { name: "CSS", percent: 18.1, color: "#1572b6" },
      { name: "NodeJS", percent: 7.7, color: "#339933" }
    ],
    features: [
      "Real-time messaging with Socket.io",
      "User authentication and profiles",
      "Interactive post feeds and interactions",
      "Responsive design across all devices",
      "Cloud-based data storage"
    ]
  },

  // ── PROJECT 2 ─────────────────────────────────────────────────────────
  {
    id: "resume-builder",
    title: "Resume Builder",
    tagline: "Build professional resumes instantly",
    description: "A resume builder app that lets you create, customize, and export polished resumes with a clean, modern UI.",
    longDescription: "Resume Builder provides an intuitive interface for crafting professional resumes. Pick a template, fill in your details, and download a ready-to-use PDF — no design skills needed.",

    // ✏️ EDIT THESE LINKS
    vercelUrl: "https://resume-twin.vercel.app",
    githubUrl: "https://github.com/harsimranahuja/resume-twin",

    tech: ["React", "Vite", "Vanilla CSS"],
    stats: { stars: 12, forks: 3, openIssues: 0, commits: 35, linesOfCode: "2.5k" },
    languages: [
      { name: "JavaScript", percent: 72, color: "#f7df1e" },
      { name: "CSS", percent: 22, color: "#1572b6" },
      { name: "HTML", percent: 6, color: "#e34f26" }
    ],
    features: [
      "Multiple professional resume templates",
      "Real-time preview while editing",
      "Export to PDF with one click",
      "Responsive and mobile-friendly UI",
      "Clean, modern design"
    ]
  },

  // ── PROJECT 3 ─────────────────────────────────────────────────────────
  {
    id: "learn-cart",
    title: "Learn Cart",
    tagline: "Online learning platform",
    description: "An e-learning platform where users can browse, enroll in, and track courses across multiple categories.",
    longDescription: "Learn Cart is an educational hub built to make online learning accessible. It features course listings, category filters, and a clean interface for browsing and tracking your learning progress.",

    // ✏️ EDIT THESE LINKS
    vercelUrl: "https://harsimranahuja.github.io/Learnhub/",
    githubUrl: "https://github.com/harsimranahuja/Learnhub",

    tech: ["HTML", "CSS", "JavaScript"],
    stats: { stars: 8, forks: 2, openIssues: 0, commits: 28, linesOfCode: "1.8k" },
    languages: [
      { name: "HTML", percent: 45, color: "#e34f26" },
      { name: "CSS", percent: 35, color: "#1572b6" },
      { name: "JavaScript", percent: 20, color: "#f7df1e" }
    ],
    features: [
      "Browse courses by category",
      "Clean and responsive course cards",
      "Mobile-friendly layout",
      "Fast static site hosted on GitHub Pages",
      "Easy to navigate UI"
    ]
  },

  // ── ADD MORE PROJECTS BELOW ───────────────────────────────────────────
  // Copy the template below, uncomment it, and fill in your details:
  //
  // {
  //   id: "my-project",
  //   title: "My Project Name",
  //   tagline: "One-line description",
  //   description: "A short paragraph shown on the project card.",
  //   longDescription: "A longer description shown in the showcase slider details panel.",
  //
  //   // ✏️ YOUR LINKS
  //   vercelUrl: "https://my-project.vercel.app",
  //   githubUrl: "https://github.com/yourusername/my-project",
  //
  //   tech: ["React", "Node.js"],
  //   stats: { stars: 0, forks: 0, openIssues: 0, commits: 0, linesOfCode: "0" },
  //   languages: [
  //     { name: "JavaScript", percent: 80, color: "#f7df1e" },
  //     { name: "CSS", percent: 20, color: "#1572b6" }
  //   ],
  //   features: [
  //     "Feature one",
  //     "Feature two"
  //   ]
  // },

];

