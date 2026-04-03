// ─── Navigation ───────────────────────────────────────────────────────────────
const navLinks = [
  {
    name: "Artifacts",
    link: "#work",
  },
  {
    name: "Chronicle",
    link: "#experience",
  },
  {
    name: "Spellbook",
    link: "#skills",
  },
  {
    name: "Echoes",
    link: "#testimonials",
  },
];

// ─── Hero Word Slider ─────────────────────────────────────────────────────────
const words = [
  { text: "Models", imgPath: "/images/ideas.svg" },
  { text: "Agents", imgPath: "/images/concepts.svg" },
  { text: "Robots", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Models", imgPath: "/images/ideas.svg" },
  { text: "Agents", imgPath: "/images/concepts.svg" },
  { text: "Robots", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

// ─── Animated Counter Stats ───────────────────────────────────────────────────
const counterItems = [
  { value: 500, suffix: "K+", label: "LinkedIn Impressions" },
  { value: 5, suffix: "+", label: "Artifacts Crafted" },
  { value: 3, suffix: "+", label: "Hackathons Entered" },
  { value: 100, suffix: "%", label: "Passion for Engineering" },
];

// ─── Logo / Tech Marquee ──────────────────────────────────────────────────────
const logoIconsList = [
  { imgPath: "/images/logos/company-logo-1.png" },
  { imgPath: "/images/logos/company-logo-2.png" },
  { imgPath: "/images/logos/company-logo-3.png" },
  { imgPath: "/images/logos/company-logo-4.png" },
  { imgPath: "/images/logos/company-logo-5.png" },
  { imgPath: "/images/logos/company-logo-6.png" },
  { imgPath: "/images/logos/company-logo-7.png" },
  { imgPath: "/images/logos/company-logo-8.png" },
  { imgPath: "/images/logos/company-logo-9.png" },
  { imgPath: "/images/logos/company-logo-10.png" },
  { imgPath: "/images/logos/company-logo-11.png" },
];

// ─── Core Abilities (FeatureCards) ────────────────────────────────────────────
const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Precision Casting",
    desc: "I build AI systems from the ground up — PyTorch, RAG pipelines, and RL agents from scratch. No shortcuts. Understand it before you use it.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Builder in Public",
    desc: "500K+ LinkedIn impressions. Daily TikTok content. I share the journey as I build — the process is part of the artifact.",
  },
  {
    imgPath: "/images/time.png",
    title: "Forged Under Pressure",
    desc: "RI3D robot in 72 hours. Hackathon sprints at Yale, CMU, and beyond. I thrive when the deadline is the only constant.",
  },
];

// ─── Tech Stack (Spellbook) ───────────────────────────────────────────────────
const techStackImgs = [
  {
    name: "Python · AI/ML",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Robotics (ROS2)",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Three.js / WebGL",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Git · Open Source",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "Python · AI/ML",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Robotics & Embedded",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Three.js / WebGL",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Git · Open Source",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

// ─── Experience / Chronicle Cards ─────────────────────────────────────────────
const expCards = [
  {
    review:
      "Building production-grade AI document pipelines at Outamation — OCR, RAG, and LangChain handling real enterprise data. The kind of work that demands precision: one misread document can cascade into bad decisions at scale.",
    imgPath: "/images/frieren/frieren-flowers.png",
    logoPath: "/images/logo1.png",
    title: "Software Engineering Extern",
    date: "2025 – Present · Outamation",
    responsibilities: [
      "Building AI document processing pipelines using OCR and Retrieval-Augmented Generation (RAG).",
      "Working with LangChain, vector databases, and document ingestion workflows to handle enterprise-scale data.",
      "Deploying production-grade AI pipelines that process and interpret real business documents end-to-end.",
    ],
  },
  {
    review:
      "Contributing to high-speed off-road autonomous vehicle research — where every sensor reading is a spell that either keeps the vehicle on course or sends it into the unknown. Precision in perception is non-negotiable.",
    imgPath: "/images/frieren/frieren-journey.png",
    logoPath: "/images/logo2.png",
    title: "Research Assistant — HAOV",
    date: "2025 – Present · Penn State",
    responsibilities: [
      "Developing perception and control systems for autonomous off-road navigation using ROS2 and MicroROS.",
      "Implementing sensor fusion pipelines for high-speed vehicle operation across unstructured terrain.",
      "Contributing to embedded systems integration across the full robotics software stack.",
    ],
  },
  {
    review:
      "Leading Penn State's RI3D programming team — zero to competition-ready robot in 72 hours. Every line of code matters when the clock runs out at the same time the build does.",
    imgPath: "/images/frieren/frieren-era-meteors.png",
    logoPath: "/images/logo3.png",
    title: "Programming Lead — Penn State RI3D",
    date: "2024 – Present · Penn State",
    responsibilities: [
      "Leading software development for FRC-adjacent robot-in-3-days (RI3D) competition builds using WPILib and Java.",
      "Architecting shooter, intake, and drivetrain subsystems with Phoenix 6 TalonFX motor controllers.",
      "Coordinating the full programming team's efforts under an extreme 72-hour time constraint.",
    ],
  },
];

const expLogos = [
  { name: "logo1", imgPath: "/images/logo1.png" },
  { name: "logo2", imgPath: "/images/logo2.png" },
  { name: "logo3", imgPath: "/images/logo3.png" },
];

// ─── Testimonials / Echoes ────────────────────────────────────────────────────
const testimonials = [
  {
    name: "HAOV Research Lead",
    mentions: "Penn State — Autonomous Vehicles",
    review:
      "Devin brings a rare combination of embedded systems depth and software intuition. His contributions to our perception stack have been both technically rigorous and delivered with consistency that belies his year in the program.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Outamation Mentor",
    mentions: "AI Engineering · RAG Pipelines",
    review:
      "He grasped the nuances of retrieval-augmented generation faster than most senior engineers I've worked with. What stands out is that he always wants to understand *why* something works — not just get it working.",
    imgPath: "/images/client3.png",
  },
  {
    name: "RI3D Teammate",
    mentions: "Penn State · Robot-in-3-Days",
    review:
      "72 hours to build a robot from nothing. Devin kept the codebase clean, the team unblocked, and still found time to optimize the shooter subsystem at 2 AM on day three. That's the standard he sets.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Hackathon Partner",
    mentions: "TartanHacks 2026 · CMU",
    review:
      "When our original concept hit a wall at hour six, Devin was the one who saw the pivot. We shipped Assisto in time, won the track, and he wrote the cleanest TypeScript I've seen come out of a 24-hour sprint.",
    imgPath: "/images/client5.png",
  },
  {
    name: "LinkedIn Connection",
    mentions: "500K+ Impressions · Minecraft NN",
    review:
      "The Minecraft neural network post is the most creative piece of CS education I've seen on this platform. Building a working MNIST classifier with redstone is both a technical flex and a masterclass in teaching fundamentals.",
    imgPath: "/images/client4.png",
  },
  {
    name: "MICS Community Member",
    mentions: "ColorStack · Penn State",
    review:
      "As Co-Communications Director, Devin doesn't just represent the community — he actively builds pathways for people who look like us to get into rooms they've never been invited to before.",
    imgPath: "/images/client6.png",
  },
];

// ─── Social Links (Footer) ────────────────────────────────────────────────────
const socialImgs = [
  { name: "insta", imgPath: "/images/insta.png" },
  { name: "fb", imgPath: "/images/fb.png" },
  { name: "x", imgPath: "/images/x.png" },
  { name: "linkedin", imgPath: "/images/linkedin.png" },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
