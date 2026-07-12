import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, useProgress } from "@react-three/drei";
import HavenScene from "./HavenScene";
import PlayerControls from "./PlayerControls";
import Hotspot from "./Hotspot";
import FactCard from "./FactCard";
import Minimap, { MinimapSnapshot, MinimapTracker } from "./Minimap";
import Clouds from "./Clouds";
import { aboutMap } from "../../constants";

const STORAGE_KEY = "about3d-found-v2";

function loadFound() {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return new Set();
  }
}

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
  const [found, setFound] = useState(loadFound);
  const [activeId, setActiveId] = useState(null);
  const [moveTarget, setMoveTarget] = useState(null);
  // bumped when the WebGL context is lost — remounts the Canvas with a fresh
  // canvas element (and context), self-healing StrictMode races and GPU resets
  const [glKey, setGlKey] = useState(0);
  const [minimapUrl, setMinimapUrl] = useState(null);
  const activeRef = useRef(null);
  const minimapMarkerRef = useRef(null);

  useEffect(() => {
    activeRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...found]));
    } catch {
      /* private mode — progress just won't persist */
    }
  }, [found]);

  const total = aboutMap.hotspots.length;
  const active = useMemo(
    () => aboutMap.hotspots.find((h) => h.id === activeId) ?? null,
    [activeId]
  );
  const flyView = useMemo(
    () => (active ? { ...active.cameraView } : null),
    [active]
  );

  const handleFloorClick = useCallback((point) => {
    if (activeRef.current) {
      setActiveId(null); // first click only closes the card
      return;
    }
    setMoveTarget({ point });
  }, []);

  const openHotspot = useCallback((id) => {
    activeRef.current = id; // sync immediately so rapid arrow presses advance
    setActiveId(id);
    setFound((prev) => new Set(prev).add(id));
  }, []);

  // ← / → cycle through the waypoints in map order
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      if (e.target?.tagName === "VIDEO") return; // keep video seek keys working
      e.preventDefault();
      const ids = aboutMap.hotspots.map((h) => h.id);
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const i = ids.indexOf(activeRef.current);
      const next =
        i === -1 ? (dir === 1 ? 0 : ids.length - 1) : (i + dir + ids.length) % ids.length;
      openHotspot(ids[next]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openHotspot]);

  return (
    <div className="relative h-full bg-[var(--val-bg)]">
      <MapErrorBoundary fallback={<MapError onFallback={onFallback} />}>
        <Canvas
          key={glKey}
          dpr={[1, 1.5]}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setTimeout(() => setGlKey((k) => k + 1), 150);
            });
          }}
        >
          {/* declarative camera: owned by this tree, so StrictMode remounts
              and R3F internals can never leave a stale default camera */}
          <PerspectiveCamera makeDefault fov={60} near={0.1} far={300} userData={{ about3d: true }} />
          {/* light-blue sky with drifting low-poly clouds */}
          <color attach="background" args={["#9bd1f2"]} />
          <fog attach="fog" args={["#bcdcf5", 60, 170]} />
          <Clouds />
          <Suspense fallback={null}>
            <HavenScene onFloorClick={handleFloorClick} />
            {aboutMap.hotspots.map((spot) => (
              <Hotspot
                key={spot.id}
                spot={spot}
                found={found.has(spot.id)}
                onOpen={openHotspot}
              />
            ))}
            <MinimapSnapshot onReady={setMinimapUrl} />
          </Suspense>
          <PlayerControls
            moveTarget={moveTarget}
            flyView={flyView}
            locked={activeId !== null}
          />
          <MinimapTracker markerRef={minimapMarkerRef} />
        </Canvas>
      </MapErrorBoundary>

      <div className="absolute top-4 left-4 md:top-6 md:left-8 z-10 pointer-events-none">
        <p className="val-kicker">05 // About me</p>
        <p className="font-cond text-[10px] tracking-[0.2em] uppercase text-[var(--val-gray)] mt-1">
          Click ground to move · drag to look · click beacons for intel · ←→ cycle
        </p>
      </div>

      <div className="absolute top-4 right-4 md:top-6 md:right-8 z-10 pointer-events-none text-right">
        <p className="font-cond font-semibold text-sm tracking-[0.2em] uppercase text-[var(--val-off)]/90">
          Intel {found.size}/{total}
        </p>
        {found.size === total && (
          <p className="val-kicker mt-1 anim-fade-up">// Area cleared</p>
        )}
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

      {!active && (
        <Minimap
          found={found}
          markerRef={minimapMarkerRef}
          snapshotUrl={minimapUrl}
          onOpen={openHotspot}
        />
      )}

      {active && (
        <FactCard
          spot={active}
          foundCount={found.size}
          total={total}
          onClose={() => setActiveId(null)}
        />
      )}

      <LoadingOverlay />
    </div>
  );
}
