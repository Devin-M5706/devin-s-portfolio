import { useState } from "react";
import AboutTabClassic from "./AboutTabClassic";
import About3DMap from "./about3d/About3DMap";
import { hasWebGL } from "./about3d/webgl";

export default function AboutTab() {
  const [classic, setClassic] = useState(() => !hasWebGL());
  if (classic) return <AboutTabClassic />;
  return <About3DMap onFallback={() => setClassic(true)} />;
}
