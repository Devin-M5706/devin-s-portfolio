import { Component, Suspense, useCallback, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import HavenScene from "./HavenScene";
import PlayerControls from "./PlayerControls";
import { aboutMap } from "../../constants";

class MapErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function LoadingOverlay() {
  const { active, progress } = useProgress();
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active && progress >= 100) {
      const t = setTimeout(() => setDone(true), 400);
      return () => clearTimeout(t);
    }
  }, [active, progress]);
  if (done) return null;
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[var(--val-bg)] val-hatch">
      <p className="val-kicker mb-3">// Deploying</p>
      <h2 className="font-display text-3xl md:text-5xl tracking-wide">
        LOADING HAVEN — SITE C
      </h2>
      <div className="mt-6 w-64 h-[3px] bg-[var(--val-bg-3)]">
        <div
          className="h-full bg-[var(--val-red)] transition-[width]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function MapError({ onFallback }) {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-4 val-hatch">
      <p className="val-kicker">// Connection error</p>
      <h2 className="font-display text-3xl tracking-wide">MAP FAILED TO LOAD</h2>
      <button
        onClick={onFallback}
        className="font-cond font-semibold text-sm tracking-[0.2em] uppercase bg-[var(--val-red)] text-[var(--val-bg)] px-6 py-2 cut-both hover:bg-[var(--val-red-deep)] transition-colors"
      >
        View classic version
      </button>
    </div>
  );
}

export default function About3DMap({ onFallback }) {
  const [moveTarget, setMoveTarget] = useState(null);

  const handleFloorClick = useCallback((point) => {
    setMoveTarget({ point });
  }, []);

  return (
    <div className="relative h-full bg-[var(--val-bg)]">
      <MapErrorBoundary fallback={<MapError onFallback={onFallback} />}>
        <Canvas camera={{ fov: 60, near: 0.1, far: 300 }} dpr={[1, 1.5]}>
          <color attach="background" args={["#0f1923"]} />
          <fog attach="fog" args={["#0f1923", 60, 160]} />
          <Suspense fallback={null}>
            <HavenScene onFloorClick={handleFloorClick} />
          </Suspense>
          <PlayerControls moveTarget={moveTarget} flyView={null} locked={false} />
        </Canvas>
      </MapErrorBoundary>

      <div className="absolute top-4 left-4 md:top-6 md:left-8 z-10 pointer-events-none">
        <p className="val-kicker">05 // About me</p>
        <p className="font-cond text-[10px] tracking-[0.2em] uppercase text-[var(--val-gray)] mt-1">
          Click ground to move · drag to look · click beacons for intel
        </p>
      </div>

      <a
        href={aboutMap.credit.url}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-3 left-4 md:left-8 z-10 font-cond text-[9px] tracking-[0.12em] uppercase text-[var(--val-gray)]/60 hover:text-[var(--val-gray)] transition-colors"
      >
        Map: “{aboutMap.credit.title}” by {aboutMap.credit.author} ·{" "}
        {aboutMap.credit.license}
      </a>

      <LoadingOverlay />
    </div>
  );
}
