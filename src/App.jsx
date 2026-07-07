import { useEffect, useState } from "react";
import TopNav, { TABS } from "./valorant/TopNav";
import HomeTab from "./valorant/HomeTab";
import ResumeTab from "./valorant/ResumeTab";
import ProjectsTab from "./valorant/ProjectsTab";
import SkillsTab from "./valorant/SkillsTab";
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
        {tab === "CONTACT" && <ContactTab />}
      </main>
      <EggHint active={tab} onSelect={select} />
    </div>
  );
}
