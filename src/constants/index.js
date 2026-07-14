// ─── Identity ─────────────────────────────────────────────────────────────────
export const profile = {
  nickname: "DEV",
  fullName: "DEVIN MYERS",
  role: "Computer Engineering Student @ Penn State",
  headline: "4x Hackathon Winner",
  location: "State College, PA",
  email: "Dmyers5706@gmail.com",
  phone: "(804) 847-0893",
  website: "devincodes.me",
  bio: "4x hackathon winner — UCLA, Princeton, Penn State, Michigan State, plus a Top-10 North America finish in the Google Solution Challenge. I taught Minecraft redstone to read handwritten digits (83% MNIST, 500K+ impressions, a reply from Yann LeCun), I'm building an Apple Watch app that detects cardiac arrest and gets 911 moving in under 30 seconds, and I'm deep in UE5 — Blueprints, Lumen, Nanite — building my first title, Patches' Postmates. I show up, I build, and I don't wait for permission.",
};

// ─── Navigation ───────────────────────────────────────────────────────────────
export const navLinks = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills" },
  { name: "Work", link: "#work" },
  { name: "Contact", link: "#contact" },
];

// ─── Experience (resume) ──────────────────────────────────────────────────────
export const experiences = [
  {
    title: "Software Engineer, Founder · HandsForHearts",
    period: "Jan 2026 — Present · New Haven, CT",
    color: "yellow",
    bullets: [
      "Reduced cardiac arrest detection latency to under 90 seconds by architecting an on-device Core ML / Swift inference pipeline on Apple Watch — no network dependency, continuously analyzing heart-rate and motion sensor data locally.",
      "Cut emergency dispatch time from ~5 minutes to under 30 seconds by integrating APNs Critical Alerts with automated 911 escalation, compressing the path from ML inference to first responder end-to-end.",
      "Sustained 99%+ background uptime on a battery-constrained device by optimizing watchOS sensor sampling and HealthKit query cadence, balancing detection accuracy against power draw.",
    ],
  },
  {
    title: "Research Assistant · High Speed Off-Road Autonomous Vehicle (HAOV)",
    period: "May 2024 — Present · State College, PA",
    color: "blue",
    bullets: [
      "Achieved stable autonomous navigation at 3–5 m/s with ≤12% trajectory error across 6+ uneven terrain profiles by implementing Iterative Learning Control (ILC) and Robust Control algorithms in C++/Python.",
      "Enabled real-time obstacle avoidance at highway-relevant speeds by architecting an NVIDIA Jetson + LiDAR perception pipeline on ROS2 processing telemetry at 40–60 Hz under tight latency budgets.",
      "Cut field-test iteration time by ~40% by designing a modular parameter-config system that lets the team swap controllers and sensor profiles per terrain without recompiling.",
    ],
  },
];

// ─── Leadership (resume) ──────────────────────────────────────────────────────
export const leadership = [
  {
    title: "Co-Communications Director · MICS by ColorStack (Penn State)",
    period: "Apr 2024 — Jul 2026 · State College, PA",
    color: "blue",
    bullets: [
      "Helping underrepresented builders find their people and their platform — running digital strategy across Instagram, LinkedIn, and the chapter website, bridging design, storytelling, and outreach into one content machine.",
      "Launched a student spotlight series putting underrepresented voices in tech on the timeline.",
      "Coordinated with industry sponsors and campus orgs to actually get students in the room.",
    ],
  },
  {
    title: "Content Creator · TikTok",
    period: "Apr 2025 — Present · Self-employed",
    color: "yellow",
    bullets: [
      "Post college and computer-engineering advice for students figuring it out in real time — course strategy, hackathons, internship hunting, and what the comp-eng grind actually looks like.",
      "Actively seek out resources and collaborate with fellow creators — trading content ideas, feedback, and strategy to help each other grow.",
      "Track the whole journey in public, failures and successes alike — an honest, documented record of progress that keeps me accountable.",
    ],
  },
  {
    title: "FRC Team Founder · FIRST Robotics",
    period: "2022 — 2024 · Richmond, VA",
    color: "red",
    bullets: [
      "Founded a FIRST Robotics Competition team from zero and led it to a top-20 global finish at the World Championships across two seasons.",
      "Architected the full robot software stack in Java (WPILib, TalonFX/Phoenix 6, SPARK MAX) — PID-controlled drivetrains, autonomous routines, and AdvantageScope-driven telemetry.",
    ],
  },
  {
    title: "Programming Lead · Penn State RIS3D",
    period: "June 2024 · State College, PA",
    color: "gold",
    bullets: [
      "Delivered a working FRC robot prototype in 72 hours by leading 8 engineers in Java/WPILib with a Git branching workflow.",
      "Published the codebase as an open reference reaching 500+ FIRST teams globally, cutting onboarding time by ~60%.",
    ],
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const education = {
  school: "The Pennsylvania State University",
  period: "Expected May 2028",
  year: "B.S. Computer Engineering",
  major: "Data Structures & Algorithms · Differential Equations · AI Fundamentals · OOP · CS50 (Harvard)",
};

// ─── Certification ────────────────────────────────────────────────────────────
export const certification = {
  title: "DATADOG BACKEND ENGINEERING",
  body: "Datadog's Backend Engineering certification — observability, distributed tracing, and production-grade service design. Attended Datadog DASH at NYC Tech Week after building on their stack.",
  exhibitor: "Datadog · 2025",
};

// ─── Skill classes (Agents screen) ────────────────────────────────────────────
export const skills = [
  {
    label: "AI / ML",
    color: "cyan",
    blurb: "PyTorch, TensorFlow, Core ML, scikit-learn, Reinforcement Learning, Neural Networks, RAG, OCR, MCP, AI Agents — from a 4-VM Claude agent swarm to a neural net built in redstone.",
  },
  {
    label: "Backend, Cloud & DBs",
    color: "green",
    blurb: "Node.js, Express, Flask, REST APIs, Microservices, CI/CD, GCP, AWS, BigQuery, Redis, MongoDB, PostgreSQL, Docker, Linux. Datadog-certified in observability and tracing.",
  },
  {
    label: "Robotics & Embedded",
    color: "yellow",
    blurb: "ROS2, NVIDIA Jetson, LiDAR perception at 40–60 Hz, WPILib/TalonFX robot stacks, watchOS + HealthKit + APNs on battery-constrained hardware.",
  },
  {
    label: "Game Dev & UE5",
    color: "red",
    blurb: "Unreal Engine 5 — Blueprint architecture (casting, interfaces, event graphs), Lumen dynamic GI, Nanite virtualized geometry, PBR material systems — documented in a weekly public devlog, stress-tested at the RVA Game Jam. Plus shipped Roblox/Luau titles and research into MCP-driven UE5 editor tooling.",
  },
  {
    label: "Tools & Frameworks",
    color: "green",
    blurb: "Git, GitHub Actions, React, Three.js, REST APIs, WebSockets, HealthKit, APNs, ROS2 — plus unit/integration testing across the full SDLC.",
  },
];

// ─── Career highlights (LinkedIn flex reel) ───────────────────────────────────
export const achievements = [
  {
    title: "Featured by Penn State",
    detail: "Penn State News and the College of Engineering published the full story of Pixel Truth — the media-literacy game we shipped in 36 hours at LA Hacks among 1,000+ hackers.",
    image: "/images/psu-feature.jpg",
    url: "https://www.psu.edu/news/engineering/story/engineering-undergrads-win-award-roblox-media-literacy-game-la-hacks",
  },
  {
    title: "Riot Games HQ",
    detail: "Toured Riot HQ and sat in on a Riot Noir developer panel after the LA Hacks win — deep-dives on Perforce at live-service scale, gameplay engineering day-to-day, and latency budgets for player-facing services.",
    image: "/images/riot-hq.jpg",
    url: "https://www.linkedin.com/posts/devinmyerscodes_i-almost-missed-my-flight-to-la-but-ugcPost-7455344002633134080-Jlm0/",
  },
  {
    title: "Google Engineer Mentorship",
    detail: "Rethread placed Top 10 in North America in the Google Solution Challenge out of thousands of teams — now in direct mentorship with Google engineers. Started by crashing a GDG hackathon at 2am.",
    image: "/images/google-mural.jpg",
  },
  {
    title: "YHack → A Real Company",
    detail: "HandsForHearts started as a YHack build that survived four near-death demo disasters — now moving forward with the Origin Foundation as a real product.",
    image: "/images/h4h-founders.jpg",
  },
  {
    title: "Datadog DASH",
    detail: "Full circle — walked into DASH after getting Datadog Backend Engineering certified and building on their stack. Saw the observability + AI story up close, plus the Datadog for Startups event with founders, investors, and CEOs in the room.",
    image: "/images/datadog-dash.png",
  },
  {
    title: "NYC Tech Week",
    detail: "1,700+ events across Manhattan and Brooklyn: a16z speedrun kickoff, Cloudflare + Shopify's 'Build for the Agent Era' (hit different as someone shipping agentic pipelines), Atlassian's AI Collective Demo Night, and Pinecone's launch party. Builders > talkers.",
    image: "/images/nyc-techweek.jpg",
  },
  {
    title: "500K+ Impressions",
    detail: "The Minecraft neural network post pulled 500K+ impressions, 4,300+ reactions, and a comment from Yann LeCun. 1,900+ followers and counting.",
    image: "/images/minecraft-nn.jpg",
  },
];

// ─── Languages (loadout tiles) ────────────────────────────────────────────────
export const software = [
  { abbr: "Java", name: "Java" },
  { abbr: "C++", name: "C / C++" },
  { abbr: "C#", name: "C#" },
  { abbr: "Py", name: "Python" },
  { abbr: "TS", name: "TypeScript" },
  { abbr: "JS", name: "JavaScript" },
  { abbr: "Go", name: "Go" },
  { abbr: "Swift", name: "Swift" },
  { abbr: "Lua", name: "Luau" },
  { abbr: "SQL", name: "SQL" },
  { abbr: "Bash", name: "Bash" },
  { abbr: "⌁", name: "Codeforces / LC" },
];

// ─── Featured projects & hackathons ───────────────────────────────────────────
export const projects = [
  {
    title: "Minecraft Neural Network",
    type: "ML · Redstone · 500K+ Views",
    caption: "A full 784→10→10 feedforward network built in redstone — 83% on MNIST. 500K+ LinkedIn impressions and a comment from Yann LeCun (Chief AI Scientist, Meta).",
    color: "green",
    image: "/images/minecraft-nn.jpg",
    url: "https://github.com/Devin-M5706/MNSIT-NEURAL-NETWORK",
  },
  {
    title: "Lumos.health",
    type: "HackPrinceton · 2x Track Winner 🏆🏆",
    caption: "AI triage for noma (kills 90% of 140K kids/yr) — photo to clinical decision in 8–12s via a 4-VM Dedalus swarm running Claude Haiku 4.5: WHO staging, 3D infection mapping in React Three.js, outbreak detection with auto-alerts over iMessage/WhatsApp.",
    color: "red",
    image: "/images/lumos.jpg",
    imageFit: "contain",
    url: "https://github.com/Devin-M5706/HackPrinceton26",
  },
  {
    title: "ClaudeDJ",
    type: "UC Berkeley AI Hackathon 2026",
    caption: "Autonomous DJ that reads listener reactions live — Claude Code SDK + custom MCP server for taste, deterministic executor for timing, Redis vector search over CLAP embeddings, Deepgram voice transitions. Playback never stalls.",
    color: "cyan",
    image: "/images/claudedj.png",
  },
  {
    title: "Pixel Truth",
    type: "LA Hacks 2026 · Roblox Civility Winner 🏆",
    caption: "Playable media-literacy game in Luau, shipped in 36 hours — a real-time City Trust metric syncs 0–100% across client and server. Featured by Penn State News and the College of Engineering.",
    color: "blue",
    images: {
      top: "/images/pixel-truth-top.jpg",
      bottom: "/images/pixel-truth-bottom.jpg",
    },
    demo: "https://www.psu.edu/news/engineering/story/engineering-undergrads-win-award-roblox-media-literacy-game-la-hacks",
    demoLabel: "Press",
  },
  {
    title: "Rethread",
    type: "GDG Solution Challenge · Top 10 NA 🏆",
    caption: "1st Place Climate Track, 2nd Overall — garment sustainability scanner combining Cloud Vision OCR, Gemini normalization, and BigQuery emissions analytics. Now in direct mentorship with Google engineers.",
    color: "green",
    image: "/images/rethread.jpg",
    imageFit: "contain",
  },
  {
    title: "HandsForHearts",
    type: "watchOS · Founder",
    caption: "On-device cardiac arrest detection in <90s, automated 911 escalation in <30s — live at handsforhearts.health with Origin Foundation.",
    color: "yellow",
    image: "/images/h4h-founders.jpg",
    url: "https://github.com/Devin-M5706/Y-Hack26",
    demo: "https://handsforhearts.health",
    demoLabel: "Live",
  },
  {
    title: "HAOV Off-Road AV",
    type: "Robotics · ROS2",
    caption: "Jetson + LiDAR perception at 40–60 Hz; ≤12% trajectory error at 3–5 m/s across 6+ terrain profiles.",
    color: "yellow",
    image: "/images/haov.jpg",
  },
  {
    title: "Patches' Postmates",
    type: "UE5 · In Development",
    caption: "First Unreal Engine 5 title, built on a 5-week engine deep-dive documented in a public devlog — Blueprint architecture, Lumen GI, Nanite, PBR materials — plus research into MCP-driven editor tooling and scope advice straight from a Riot engineer.",
    color: "cyan",
  },
];

// ─── About me (Identity screen — life outside engineering) ───────────────────
export const aboutMe = {
  photo: "/images/dev-off-duty.jpg",
  photoCaption: "OFF DUTY · FIT CHECK",
  photoNote: "Mirror check mid-shopping run — camera on the strap, because the content never stops.",
  intro:
    "Off the clock I'm not staring at a compiler. I'm the guy calling next at the rec, arguing that Haikyuu's Karasuno vs. Nekoma is peak television, filming a TikTok about whatever just went wrong this week, and stopping mid-sentence because a cat walked by. Engineering is what I do — this is who's doing it.",
  stats: [
    { label: "Home base", value: "Richmond, VA → State College, PA" },
    { label: "Currently", value: "Penn State CmpEn · Class of '28" },
    { label: "Last seen", value: "SF · NYC · New Haven · LA" },
    { label: "Val main", value: "Clove — obviously" },
  ],
  hobbies: [
    {
      label: "Gaming",
      color: "red",
      wide: true,
      blurb:
        "Valorant (Clove main — you saw the player card), Minecraft, and Pokémon. I bring the engineering math into the game: EV/IV spread optimization, damage calcs before committing a turn — if there's a meta, I'm running the numbers on it. Favorite game of all time: Pokémon Platinum, no debate.",
    },
    {
      label: "Hoops",
      color: "red",
      blurb:
        "Pickup basketball is the reset button. I'll call next on any court — the same competitiveness that wins hackathons shows up in the paint.",
    },
    {
      label: "Anime",
      color: "cyan",
      blurb:
        "Haikyuu (the Karasuno grind is literally the hackathon grind), Fullmetal Alchemist (equivalent exchange is just engineering with consequences), and Frieren. Yes, I will explain why sports anime is the best motivational content ever made.",
    },
    {
      label: "Creator",
      color: "yellow",
      blurb:
        "@804.dev_ on TikTok — documenting the whole college comp-eng journey: a running Day 1–29 computer engineering advice streak, daily LeetCode solves, hackathon runs from an LA Hacks win to Cal Hacks AI, stops at Datadog and Riot Games, and the internship hunt for the big '26 — wins, Ls, and whatever broke this week. Public accountability keeps me honest.",
    },
    {
      label: "Music",
      color: "cyan",
      blurb:
        "EDM while I build — Zedd's 'Clarity' is the lobby soundtrack for a reason. If the bass drops, the code compiles. That's science. Off the clock it's rap and R&B: underground picks like Slayr next to keshi, Kuala, and Tiffany Day on the mainstream side. The playlist has range and so do I.",
    },
    {
      label: "Cats",
      color: "yellow",
      blurb:
        "Calico cats are my favorite animal. I will stop mid-sentence for any cat I see in public. This is non-negotiable and I've made it everyone's problem.",
    },
    {
      label: "Travel",
      color: "red",
      blurb:
        "Hackathons turned me into a nomad — LA, SF, NYC, New Haven, Princeton. Half my camera roll is airport gates and skylines. Worth it every time.",
    },
  ],
};

// ─── About 3D map (Haven Site C) ──────────────────────────────────────────────
const hobbyBlurb = (label) =>
  aboutMe.hobbies.find((h) => h.label === label)?.blurb ?? "";

export const aboutMap = {
  model: "/models/haven-site-c.glb",
  credit: {
    title: "Site C Haven (Valorant Low Poly)",
    author: "Suhigaray",
    url: "https://sketchfab.com/3d-models/site-c-haven-valorant-low-poly-06f7449b2a0c409691487ae21444c747",
    license: "CC-BY-4.0",
  },
  eyeHeight: 1.7, // normalized units ≈ meters; walkable ground sits at y = 0
  maxStep: 16, // furthest a single click can glide the camera
  // Spawn reproduces the map author's "enter site" Sketchfab annotation:
  // under the entrance arch, looking into the site square.
  spawn: { position: [17.32, 1.7, -5.07], lookAt: [7.55, 0.9, 3.02] },
  hotspots: [
    // The five POVs mirror the Sketchfab annotations on the source model
    // (enter site / spike / garage / mid / elevator). position = beacon
    // ground point; cameraView = the annotation's framing, converted into
    // this scene's coordinates and nudged out of geometry where needed.
    {
      id: "entersite",
      callout: "ENTER SITE",
      accent: "red",
      position: [14.32, 0, -4.82],
      cameraView: { pos: [16.9, 1.6, -5.1], lookAt: [14.32, 1.2, -4.82] },
      photo: aboutMe.photo,
      photoCaption: aboutMe.photoCaption,
      photoAlt: `${profile.fullName} — off duty`,
      facts: [{ label: "Who's behind the keyboard", blurb: aboutMe.intro }],
    },
    {
      id: "spike",
      callout: "SPIKE",
      accent: "red",
      position: [11.62, 0, -0.77],
      cameraView: { pos: [12.84, 0.85, -1.76], lookAt: [8.13, -1.14, 2.77] },
      video: "/videos/valorant-card-story.mp4",
      videoPoster: "/videos/valorant-card-story-poster.jpg",
      facts: [{ label: "Gaming", blurb: hobbyBlurb("Gaming") }],
    },
    {
      id: "garage",
      callout: "GARAGE",
      accent: "gold",
      position: [10.66, 0, -4.74],
      cameraView: { pos: [8.66, 1.5, -4.49], lookAt: [10.66, 1.0, -4.74] },
      facts: [
        {
          label: "Creator",
          blurb: hobbyBlurb("Creator"),
          photo: "/images/tiktok-804dev.jpg",
          photoAlt: "@804.dev_ TikTok profile with pinned videos",
          photoCaption: "@804.DEV_ · THE DAILY LOG",
        },
      ],
    },
    {
      id: "mid",
      callout: "MID",
      accent: "teal",
      position: [5.46, 0, -1.13],
      cameraView: { pos: [10.42, 2.66, 0.68], lookAt: [3.67, -0.47, -3.02] },
      // side-by-side pair keeps the card short enough to read without scrolling
      photos: [
        {
          src: "/images/football-pregame.jpg",
          alt: "Lacing up in the locker room before a football game",
          caption: "GAME DAY",
        },
        {
          src: "/images/hoops-court.jpg",
          alt: "Squaring up a free throw at the outdoor court",
          caption: "CALL NEXT",
        },
      ],
      facts: [
        { label: "Hoops", blurb: hobbyBlurb("Hoops") },
        {
          label: "Anime",
          blurb: hobbyBlurb("Anime"),
          photo: "/images/anime-field.jpg",
          photoAlt: "Anime still — a swordsman standing in a golden field",
          photoCaption: "ALWAYS IN ROTATION",
        },
      ],
    },
    {
      // beacon floats on the garden ledge by the golden horns, under the sakura
      id: "garden",
      callout: "GARDEN",
      accent: "gold",
      position: [18.5, 1.5, 1],
      cameraView: { pos: [16.5, 1.9, -0.5], lookAt: [18.5, 2.7, 1] },
      facts: [
        {
          label: "Music",
          blurb: hobbyBlurb("Music"),
          photo: "/images/halfblood-cover.jpg",
          photoAlt: "HALFBLOOD album cover by Slayr",
          photoCaption: "SLAYR · HALFBLOOD · ON REPEAT",
        },
      ],
    },
    {
      id: "elevator",
      callout: "ELEVATOR",
      accent: "teal",
      position: [10.76, 0.95, 2.57],
      cameraView: { pos: [7.49, 1.65, 0.75], lookAt: [11.89, 0.46, 2.88] },
      facts: [
        {
          label: "Cats",
          blurb: hobbyBlurb("Cats"),
          photo: "/images/calico-cat.jpg",
          photoAlt: "A sleeping calico cat",
          photoCaption: "CALICO · NON-NEGOTIABLE",
        },
        { label: "Travel", blurb: hobbyBlurb("Travel") },
      ],
    },
  ],
};

// ─── Socials ──────────────────────────────────────────────────────────────────
export const socials = [
  { name: "GitHub", handle: "Devin-M5706", url: "https://github.com/Devin-M5706" },
  { name: "LinkedIn", handle: "/in/devinmyerscodes", url: "https://www.linkedin.com/in/devinmyerscodes/" },
  { name: "Website", handle: "devincodes.me", url: "https://devincodes.me" },
  { name: "Email", handle: "Dmyers5706@gmail.com", url: "mailto:Dmyers5706@gmail.com" },
];
