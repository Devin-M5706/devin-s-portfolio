import { useEffect, useState } from "react";
import TopNav, { TABS } from "./valorant/TopNav";
import HomeTab from "./valorant/HomeTab";
import ResumeTab from "./valorant/ResumeTab";
import ProjectsTab from "./valorant/ProjectsTab";
import SkillsTab from "./valorant/SkillsTab";
import AboutTab from "./valorant/AboutTab";
import ContactTab from "./valorant/ContactTab";
import EggHint from "./valorant/EggHint";

function tabFromHash() {
  const hash = window.location.hash.replace("#", "").toUpperCase();
  return TABS.includes(hash) ? hash : "HOME";
}

export default function App() {
  const [tab, setTab] = useState(tabFromHash);

  useEffect(() => {
    const onHash = () => setTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const select = (next) => {
    setTab(next);
    window.history.replaceState(null, "", next === "HOME" ? window.location.pathname : `#${next.toLowerCase()}`);
  };

  return (
    <div className="h-full flex flex-col bg-[var(--val-bg)]">
      <TopNav active={tab} onSelect={select} />
      <main className="flex-1 min-h-0">
        {tab === "HOME" && <HomeTab onSelect={select} />}
        {tab === "RESUME" && <ResumeTab />}
        {tab === "PROJECTS" && <ProjectsTab />}
        {tab === "SKILLS" && <SkillsTab />}
        {tab === "ABOUT" && <AboutTab />}
        {tab === "CONTACT" && <ContactTab />}
      </main>
      <footer className="shrink-0 border-t border-[var(--val-line)] bg-[var(--val-bg)] px-4 py-1.5 text-center">
        <p className="font-cond text-[9px] md:text-[10px] tracking-[0.12em] uppercase text-[var(--val-gray)]/70">
          Fan-made portfolio inspired by VALORANT&apos;s UI — not affiliated with or endorsed by Riot Games.
        </p>
      </footer>
      <EggHint active={tab} onSelect={select} />
    </div>
  );
}
