export const SECTIONS = ["home", "about", "skills", "projects", "contact"];

export const STATS = [
  { value: "2+",  label: "Years Coding"    },
  { value: "10+", label: "Projects Built"  },
  { value: "3",   label: "Tech Domains"    },
  { value: "1",   label: "Startup Founded" },
];

export const SKILLS = [
  { category: "Frontend",      items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  { category: "Backend",       items: ["Node.js", "Express.js", "REST APIs", "MongoDB"] },
  { category: "Languages",     items: ["Python", "Java", "C", "Assembly (8086)"] },
  { category: "Tools & DevOps",items: ["Git & GitHub", "Netlify", "VS Code", "Figma"] },
];

export const PROJECTS = [
  {
    tag: "AI · Healthcare",
    title: "NeuroScan",
    desc: "Multimodal AI-powered Parkinson's disease early screening app. Features voice analysis, finger-tap rhythm detection, and spiral drawing tests. Pitched at Shark Tank Elite Forums 2026.",
    stack: ["React", "ML APIs", "PWA"],
    github: "https://github.com/",
    live: "#",
    featured: true,
  },
  {
    tag: "Business Tool · PWA",
    title: "Patil Brothers Quotation Manager",
    desc: "Installable PWA for industrial glass equipment quotation management. Offline-first with auto-totals, PDF export, and share/print functionality. Deployed on Netlify.",
    stack: ["JavaScript", "PWA", "Netlify"],
    github: "https://github.com/",
    live: "#",
    featured: true,
  },
  {
    tag: "Full-Stack · Web App",
    title: "Wanderlust",
    desc: "Airbnb-style property listing platform with full CRUD, image upload, map integration, and JWT authentication built with the MERN stack.",
    stack: ["Node.js", "MongoDB", "Express", "EJS"],
    github: "https://github.com/",
    live: "#",
    featured: false,
  },
  {
    tag: "E-Commerce · Frontend",
    title: "TechZone",
    desc: "Student-oriented tech e-commerce storefront with live product filtering, cart management, and a multi-step checkout — zero frameworks.",
    stack: ["HTML", "CSS", "Vanilla JS"],
    github: "https://github.com/",
    live: "#",
    featured: false,
  },
];

export const FACTS = [
  ["Degree",     "Computer Engineering — 2nd Year"],
  ["Location",   "Maharashtra, India"],
  ["Co-founder", "NeuroScan — AI Health Tech"],
  ["Client",     "Patil Brothers — Industrial Tools"],
  ["Focus",      "Full-Stack · AI/ML · Startups"],
  ["Email",      "tejashreepatil2308@gmail.com"],
];

export const SOCIALS = [
  { label: "GitHub",   href: "https://github.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "Twitter",  href: "https://twitter.com/" },
];

export const INFO = {
  name:  "Tejashree Patil",
  email: "tejashreepatil2308@gmail.com",
  cv:    "/resume.pdf",
};