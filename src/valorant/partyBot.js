import {
  profile,
  projects,
  skills,
  software,
  experiences,
  leadership,
  education,
  certification,
  socials,
} from "../constants";

// Keyword sets that map a question to a specific project
const PROJECT_KEYS = [
  { keys: ["patches", "postmates", "unreal", "ue5"], title: "Patches' Postmates" },
  { keys: ["minecraft", "redstone", "mnist", "neural network"], title: "Minecraft Neural Network" },
  { keys: ["lumos", "noma", "princeton", "triage"], title: "Lumos.health" },
  { keys: ["claudedj", "dj", "spotify", "berkeley", "music"], title: "ClaudeDJ" },
  { keys: ["pixel", "roblox", "truth", "la hacks", "misinformation"], title: "Pixel Truth" },
  { keys: ["rethread", "climate", "gdg", "google", "fashion"], title: "Rethread" },
  { keys: ["hands", "heart", "cardiac", "watch", "911"], title: "HandsForHearts" },
  { keys: ["haov", "off-road", "offroad", "vehicle", "lidar", "jetson"], title: "HAOV Off-Road AV" },
];

const get = (name) => socials.find((s) => s.name === name);

export function answerQuestion(raw) {
  const q = raw.toLowerCase();
  const has = (...words) => words.some((w) => q.includes(w));

  // Specific project?
  for (const { keys, title } of PROJECT_KEYS) {
    if (has(...keys)) {
      const p = projects.find((pr) => pr.title === title);
      if (p) return `${p.title} (${p.type}) — ${p.caption}`;
    }
  }

  if (has("riot", "valorant studio", "perforce"))
    return "After the LA Hacks win I toured Riot Games HQ and sat in on a Riot Noir developer panel — deep-dives on Perforce version control at live-service scale, what gameplay engineering actually looks like day-to-day, and latency budgets for player-facing services. Also got straight scope advice from a Riot engineer for my first UE5 game: 'your first game isn't your dream game, it's where you learn how to make games.'";

  if (has("game dev", "gamedev", "blueprint", "lumen", "nanite", "devlog", "game engine"))
    return "UE5 is my current deep-dive — a 5-week public devlog covering Blueprint architecture (casting, interfaces, event graphs), Lumen dynamic GI, Nanite virtualized geometry, and PBR material systems, stress-tested at the RVA Game Jam. Also researching MCP-driven UE5 editor tooling (280+ command servers). First title in development: Patches' Postmates. Plus shipped Roblox/Luau games — ask about Pixel Truth.";

  if (has("tech week", "nyc", "new york", "dash", "a16z", "conference"))
    return "NYC Tech Week + Datadog DASH: a16z speedrun kickoff, Cloudflare + Shopify 'Build for the Agent Era', Atlassian's AI Collective Demo Night, Pinecone's launch party — then DASH after literally building on Datadog's stack (I'm certified). Next stop after that was SF for the Berkeley AI Hackathon.";

  if (has("yhack", "yale", "origin", "startup", "founder", "company"))
    return "HandsForHearts started at YHack — no Macs for a watchOS build, a broken merge 3 hours before demo, a Devpost glitch, and a dead laptop before the final pitch. We clutched the demo off a saved video, and now it's moving forward with the Origin Foundation as a real company. Ask about HandsForHearts for the tech.";

  if (has("article", "news", "featured", "press"))
    return "Penn State News and the College of Engineering both published the full story of Pixel Truth — the media-literacy Roblox game we built in 36 hours at LA Hacks. Everything in the demo is real and playable.";

  if (has("followers", "impressions", "viral", "views"))
    return "The Minecraft neural network post pulled 500K+ impressions, 4,300+ reactions, and a comment from Yann LeCun (Chief AI Scientist, Meta). 1,900+ LinkedIn followers and counting.";

  if (has("hackathon", "win", "won", "trophy", "award", "place"))
    return "4x hackathon winner: HackPrinceton — 2x tracks with Lumos.health 🏆🏆, LA Hacks — Roblox Civility Challenge with Pixel Truth 🏆, GDG Solution Challenge — 1st Climate Track, 2nd Overall, Top 10 North America with Rethread 🏆, plus ClaudeDJ at the UC Berkeley AI Hackathon. Ask about any of them by name.";

  if (has("language", "languages", "code in", "coding language"))
    return `Languages in the loadout: ${software.map((s) => s.name).join(", ")}. I also grind Codeforces and LeetCode the way most people grind a Netflix queue.`;

  if (has("skill", "stack", "tech", "framework", "tool"))
    return `${skills.map((s) => s.label).join(" · ")} — plus ${software.length} languages. Hit the SKILLS tab (or type a class name) for the full loadout.`;

  if (has("experience", "work", "intern", "job", "career", "doing now"))
    return experiences
      .map((e) => `${e.title} (${e.period.split(" · ")[0]})`)
      .join(" — ") + ". Full match history is in the RESUME tab.";

  if (has("resume", "cv", "hire"))
    return `TL;DR — ${experiences[0].title.split(" · ")[1]} founder, ${education.year} @ Penn State ('28), 4x hackathon winner, ${certification.title.toLowerCase()} certified. Open the RESUME tab for bullets, or email ${profile.email}.`;

  if (has("leadership", "frc", "first robotics", "team", "lead"))
    return leadership
      .map((l) => `${l.title} (${l.period.split(" · ")[0]}): ${l.bullets[0]}`)
      .join(" // ");

  if (has("education", "school", "college", "university", "penn state", "major", "class", "graduate"))
    return `${education.school} — ${education.year}, ${education.period}. Coursework: ${education.major}.`;

  if (has("datadog", "cert", "observability"))
    return `${certification.title} (${certification.exhibitor}) — ${certification.body}`;

  if (has("contact", "email", "reach", "phone", "call", "message", "touch"))
    return `Direct lines: ${profile.email} · ${profile.phone} · linkedin.com${get("LinkedIn")?.handle}. Or use the CONTACT tab — team chat is always open.`;

  if (has("github", "repo", "source"))
    return `GitHub: github.com/${get("GitHub")?.handle} — that's also my party code.`;

  if (has("linkedin", "social"))
    return `LinkedIn: linkedin.com${get("LinkedIn")?.handle} (1,900+ followers) — the Minecraft neural network post alone pulled 500K+ impressions.`;

  if (has("yann", "lecun"))
    return "Yeah — Yann LeCun (Chief AI Scientist at Meta) commented on my Minecraft neural network post. 83% on MNIST, built entirely in redstone. Still not over it.";

  if (has("where", "location", "based", "from"))
    return `Based in ${profile.location} during the semester, originally from Richmond, VA. Recently: NYC Tech Week, Datadog DASH, and SF for the Berkeley AI Hackathon.`;

  if (has("project", "built", "build", "portfolio", "made"))
    return `${projects.length} featured builds: ${projects.map((p) => p.title).join(", ")}. Type any name for details, or open the PROJECTS tab.`;

  if (has("who", "about", "yourself", "bio", "intro"))
    return profile.bio;

  if (has("hi", "hello", "hey", "sup", "yo", "hows", "how are"))
    return "o7 — welcome to the lobby. Ask me about my projects, hackathon wins, skills, resume, or how to reach me.";

  if (has("anime", "haikyuu", "fullmetal", "alchemist", "frieren"))
    return "Top three: Haikyuu (the Karasuno grind is the hackathon grind), Fullmetal Alchemist (equivalent exchange is just engineering with consequences), and Frieren. Sports anime is the best motivational content ever made — I will die on this hill.";

  if (has("cat", "calico"))
    return "My favorite animal is a calico cat. I will stop mid-sentence for any cat I see in public. This is non-negotiable.";

  if (has("easter egg", "secret", "play button", "red play", "hidden"))
    return "You noticed 👀 — that red PLAY at the top isn't decoration. Click it and see where it takes you. That's all I'm saying.";

  if (has("game", "valorant", "play", "rank", "pokemon", "pokémon", "clove", "minecraft player"))
    return "Valorant (Clove main — the player card should've given it away), Minecraft, and Pokémon. I meta-game with engineering math: EV/IV spreads and damage calcs before every committed turn. Favorite game ever is Pokémon Platinum. Off the sticks: pickup basketball, Haikyuu rewatches, and comp-eng advice on TikTok.";

  return "Good question — try asking about: projects, hackathons, skills, languages, experience, leadership, education, or contact. Or hit START to launch the interactive portfolio.";
}
