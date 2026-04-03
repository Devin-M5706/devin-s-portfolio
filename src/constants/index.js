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
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

// ─── Animated Counter Stats ───────────────────────────────────────────────────
const counterItems = [
  { value: 3, suffix: "+", label: "Years of Learning" },
  { value: 20, suffix: "+", label: "Artifacts Crafted" },
  { value: 10, suffix: "+", label: "Spells Mastered" },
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
    desc: "Delivering high-quality results with attention to every detail — like a mage who never rushes a spell.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Clear Communion",
    desc: "Keeping collaborators informed at every step, so nothing is lost in translation across the journey.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Arrival",
    desc: "Projects completed on schedule — because even a thousand-year-old mage respects a deadline.",
  },
];

// ─── Tech Stack (Spellbook) ───────────────────────────────────────────────────
const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

// ─── Experience / Chronicle Cards ─────────────────────────────────────────────
const expCards = [
  {
    review:
      "A comprehensive full-stack endeavor demonstrating mastery of modern web technologies — the kind of artifact a seasoned guild would commission.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Full-Stack Web Application",
    date: "2024 – Present",
    responsibilities: [
      "Developed responsive web applications using React and modern JavaScript frameworks.",
      "Implemented RESTful APIs and database integration for seamless data management.",
      "Applied engineering principles including version control, testing, and continuous deployment.",
    ],
  },
  {
    review:
      "An innovative undertaking that showcases problem-solving across both the physical and digital realms — hardware and software in harmony.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Engineering Capstone Project",
    date: "2023 – 2024",
    responsibilities: [
      "Designed and implemented a hardware/software integrated system solution.",
      "Collaborated with teammates to deliver a functional prototype on schedule.",
      "Applied computer engineering principles including embedded systems and digital design.",
    ],
  },
  {
    review:
      "A cross-platform expedition into mobile development, focused on creating intuitive experiences that feel effortless to the traveler.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "Mobile Development Project",
    date: "2023 – Present",
    responsibilities: [
      "Built mobile applications using modern frameworks and cross-platform development tools.",
      "Focused on crafting intuitive user interfaces and smooth, delightful experiences.",
      "Integrated backend services and APIs to deliver full-stack functionality.",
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
    name: "Professor Smith",
    mentions: "Penn State University",
    review:
      "Devin demonstrates exceptional problem-solving abilities and technical skills. His projects showcase a strong understanding of computer engineering principles and modern development practices.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Team Lead",
    mentions: "Project Collaboration",
    review:
      "Working with Devin was a fantastic experience. He brings attention to detail and commitment to quality in every project. His ability to learn quickly and contribute effectively makes him a valuable team member.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Mentor",
    mentions: "Engineering Program",
    review:
      "Devin's enthusiasm for computer engineering and software development is evident in his work. He approaches challenges with a problem-solving mindset and consistently delivers well-structured solutions.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Classmate",
    mentions: "Penn State",
    review:
      "Devin is a reliable collaborator who brings technical expertise and creativity to group projects. His understanding of full-stack development and engineering principles is impressive.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Project Partner",
    mentions: "Capstone Project",
    review:
      "Devin's technical skills are impressive. He delivered robust solutions for our engineering project, demonstrating strong capabilities in both software and hardware integration. A true engineering student!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Instructor",
    mentions: "Computer Engineering",
    review:
      "Devin consistently exceeds expectations in coursework and projects. His ability to understand complex requirements and deliver high-quality solutions demonstrates strong engineering fundamentals.",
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
