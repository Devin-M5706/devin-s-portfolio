// ─── Identity ─────────────────────────────────────────────────────────────────
export const profile = {
  nickname: "DEV",
  fullName: "DEVIN MYERS",
  role: "Computer Engineering Student @ Penn State",
  location: "State College, PA",
  email: "Dmyers5706@gmail.com",
  phone: "(804) 847-0893",
  website: "devincodes.me",
  bio: "I'm a Computer Engineering Student @ Penn State based in State College, PA. I build at the seam where systems meet players — a ROBLOX detective game shipped in Luau, a neural network in Minecraft redstone (500K+ LinkedIn views), autonomous perception at 40–60Hz, on-device ML on Apple Watch, and RAG pipelines over 200-page mortgage docs. I like tight loops, deadlines, and game state that has to feel right at 16ms per frame.",
};

// ─── Navigation ───────────────────────────────────────────────────────────────
export const navLinks = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills" },
  { name: "Work", link: "#work" },
  { name: "Contact", link: "#contact" },
];

// ─── Hero rotating words ──────────────────────────────────────────────────────
export const heroWords = ["AI/ML", "Robotics", "Game Systems", "Embedded", "Real-Time Systems", "Full-Stack"];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experiences = [
  {
    title: "Co-Founder, Engineering Lead · HandsForHearts",
    period: "Jan 2026 — Present · Remote",
    detail: "Built an on-device Core ML / Swift inference pipeline on Apple Watch that detects cardiac arrest in under 90s. Integrated APNs Critical Alerts with automated 911 escalation, dropping dispatch time from ~5 min to under 30s. Held 99%+ background uptime on a battery-constrained device.",
    color: "yellow",
  },
  {
    title: "Software Engineering Extern · Outamation",
    period: "Feb 2025 — Present · Remote",
    detail: "Shipped modular AI extraction pipelines combining Tesseract/PaddleOCR, PyMuPDF, and RAG retrieval to classify and search 200+ page mortgage files. Established CI/CD in GitHub Actions across the full SDLC. Built an eval harness benchmarking OCR accuracy and RAG retrieval quality across model variants.",
    color: "red",
  },
  {
    title: "Research Assistant · HAOV (Penn State)",
    period: "May 2024 — Present · State College, PA",
    detail: "Stable autonomous off-road navigation at 3–5 m/s with ≤12% trajectory error across 6+ terrain profiles using ILC and Robust Control in C++/Python. Architected an NVIDIA Jetson + LiDAR perception pipeline on ROS2 at 40–60 Hz. Cut field-test iteration by ~40% with a modular parameter-config system.",
    color: "blue",
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const education = {
  school: "The Pennsylvania State University",
  period: "Expected May 2028",
  year: "B.S. Computer Engineering",
  major: "DSA · Diff Eq · AI Fundamentals · OOP · CS50 (Harvard)",
};

// ─── Skills (washi tape tags) ─────────────────────────────────────────────────
export const skills = [
  { label: "AI / ML", color: "cyan" },
  { label: "Robotics & ROS2", color: "yellow" },
  { label: "Embedded / Swift", color: "red" },
  { label: "Backend & Cloud", color: "green" },
];

// ─── Certification ────────────────────────────────────────────────────────────
export const certification = {
  title: "DATADOG BACKEND ENGINEERING",
  body: "Completed Datadog's Backend Engineering certification — observability, distributed tracing, and production-grade service design.",
  exhibitor: "Datadog · 2025",
};

// ─── Software stack (app tiles) — programming languages ──────────────────────
export const software = [
  { abbr: "Py", name: "Python" },
  { abbr: "Java", name: "Java" },
  { abbr: "C++", name: "C / C++" },
  { abbr: "TS", name: "TypeScript" },
  { abbr: "Go", name: "Go" },
  { abbr: "Swift", name: "Swift" },
  { abbr: "Lua", name: "Luau" },
  { abbr: "SQL", name: "SQL" },
];

// ─── Featured projects ────────────────────────────────────────────────────────
export const projects = [
  {
    title: "Minecraft Neural Network",
    type: "ML · Redstone",
    caption: "83% MNIST in redstone · 500K+ LinkedIn · Yann LeCun reply",
    color: "green",
    image: "/images/minecraft-nn.jpg",
  },
  {
    title: "Rethread",
    type: "GDG 2026 · 1st Climate",
    caption: "Cloud Vision + Gemini garment sustainability scanner",
    color: "blue",
    image: "/images/rethread.jpg",
    imageFit: "contain",
  },
  {
    title: "Pixel Truth",
    type: "LA Hacks 2026 · Winner",
    caption: "ROBLOX civility / media-literacy game in Luau",
    color: "red",
    images: {
      top: "/images/pixel-truth-top.jpg",
      bottom: "/images/pixel-truth-bottom.jpg",
    },
  },
  {
    title: "HandsForHearts",
    type: "watchOS · Core ML",
    caption: "On-device cardiac arrest detection in <90s",
    color: "yellow",
  },
  {
    title: "Outamation RAG",
    type: "AI Pipeline",
    caption: "OCR + RAG over 200-page mortgage docs",
    color: "cyan",
    image: "/images/outamation.png",
    imageFit: "contain",
  },
  {
    title: "HAOV Off-Road AV",
    type: "Robotics · ROS2",
    caption: "Jetson + LiDAR perception at 40–60 Hz",
    color: "yellow",
    image: "/images/haov.jpg",
  },
  {
    title: "Lumos.health",
    type: "HackPrinceton · 2 Tracks 🏆",
    caption: "AI Noma triage for CHWs · 4-VM Daedalus swarm · WHO staging",
    color: "red",
    image: "/images/lumos.jpg",
    imageFit: "contain",
  },
];

// ─── Socials ──────────────────────────────────────────────────────────────────
export const socials = [
  { name: "GitHub", handle: "Devin-M5706", url: "https://github.com/Devin-M5706" },
  { name: "LinkedIn", handle: "/in/devinmyerspsu", url: "https://linkedin.com/in/devinmyerspsu" },
  { name: "Website", handle: "devincodes.me", url: "https://devincodes.me" },
  { name: "Email", handle: "Dmyers5706@gmail.com", url: "mailto:Dmyers5706@gmail.com" },
];
