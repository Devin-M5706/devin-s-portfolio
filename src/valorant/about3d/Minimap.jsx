import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera, Vector3, WebGLRenderTarget } from "three";
import { aboutMap } from "../../constants";

// world-space rectangle the minimap covers (walkable village + margin)
const MAP_BOUNDS = { minX: 2, maxX: 22.5, minZ: -12.5, maxZ: 5.5 };

const ACCENT = { red: "#ff4655", teal: "#34e5c3", gold: "#f5c86e" };

const pct = (v, min, max) =>
  Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));

/**
 * Renders the loaded map once from above into a texture and hands back a
 * data URL for the minimap background. Runs inside <Canvas>, after the GLB
 * has resolved (mount it inside the same <Suspense> as the scene).
 */
export function MinimapSnapshot({ onReady }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);

  useEffect(() => {
    const { minX, maxX, minZ, maxZ } = MAP_BOUNDS;
    try {
      const cam = new OrthographicCamera(
        -(maxX - minX) / 2,
        (maxX - minX) / 2,
        (maxZ - minZ) / 2,
        -(maxZ - minZ) / 2,
        1,
        100
      );
      cam.position.set((minX + maxX) / 2, 40, (minZ + maxZ) / 2);
      cam.up.set(0, 0, -1); // north (-z) at the top of the map
      cam.lookAt((minX + maxX) / 2, 0, (minZ + maxZ) / 2);
      cam.updateProjectionMatrix();

      // hide beacon gems/rings so they don't get baked into the snapshot —
      // the minimap draws its own dots for them
      const hidden = [];
      scene.traverse((o) => {
        if (o.userData?.minimapHide && o.visible) {
          o.visible = false;
          hidden.push(o);
        }
      });

      const size = 512;
      const target = new WebGLRenderTarget(size, size);
      const prev = gl.getRenderTarget();
      gl.setRenderTarget(target);
      gl.render(scene, cam);
      hidden.forEach((o) => (o.visible = true));
      const pixels = new Uint8Array(size * size * 4);
      gl.readRenderTargetPixels(target, 0, 0, size, size, pixels);
      gl.setRenderTarget(prev);
      target.dispose();

      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const img = ctx.createImageData(size, size);
      // GL reads bottom-up — flip rows
      for (let y = 0; y < size; y++) {
        const src = (size - 1 - y) * size * 4;
        img.data.set(pixels.subarray(src, src + size * 4), y * size * 4);
      }
      ctx.putImageData(img, 0, 0);
      onReady(canvas.toDataURL());
    } catch {
      onReady(null); // minimap falls back to the hatched panel background
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, scene]);

  return null;
}

/**
 * Writes the player's position/facing into the minimap marker's inline
 * styles every frame — no React re-renders. Runs inside <Canvas>.
 */
export function MinimapTracker({ markerRef }) {
  const dir = useRef(new Vector3());

  useFrame(({ camera }) => {
    const el = markerRef.current;
    if (!el) return;
    const { minX, maxX, minZ, maxZ } = MAP_BOUNDS;
    camera.getWorldDirection(dir.current);
    // 0 = facing -z (up on the map), clockwise positive
    const angle = Math.atan2(dir.current.x, -dir.current.z);
    el.style.left = `${pct(camera.position.x, minX, maxX)}%`;
    el.style.top = `${pct(camera.position.z, minZ, maxZ)}%`;
    el.style.transform = `translate(-50%, -50%) rotate(${angle}rad)`;
  });

  return null;
}

export default function Minimap({ found, markerRef, snapshotUrl, onOpen }) {
  return (
    <div className="absolute bottom-8 right-4 md:right-8 z-10 pointer-events-none anim-fade-up">
      <div className="val-panel cut-both relative w-40 h-40 md:w-44 md:h-44 overflow-hidden">
        {snapshotUrl ? (
          <img
            src={snapshotUrl}
            alt="Site C minimap"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
        ) : (
          <div className="absolute inset-0 val-hatch" />
        )}

        {aboutMap.hotspots.map((h) => {
          const color = ACCENT[h.accent] ?? ACCENT.red;
          const isFound = found.has(h.id);
          return (
            <button
              key={h.id}
              onClick={() => onOpen(h.id)}
              title={h.callout}
              aria-label={`Open ${h.callout} intel`}
              className="absolute w-2.5 h-2.5 p-0 pointer-events-auto cursor-pointer hover:brightness-150"
              style={{
                left: `${pct(h.position[0], MAP_BOUNDS.minX, MAP_BOUNDS.maxX)}%`,
                top: `${pct(h.position[2], MAP_BOUNDS.minZ, MAP_BOUNDS.maxZ)}%`,
                transform: "translate(-50%, -50%) rotate(45deg)",
                background: isFound ? "transparent" : color,
                border: `1.5px solid ${color}`,
                boxShadow: isFound ? "none" : `0 0 6px ${color}`,
              }}
            />
          );
        })}

        {/* player arrow — position/rotation driven by MinimapTracker */}
        <span
          ref={markerRef}
          className="absolute"
          style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
        >
          <span
            className="block"
            style={{
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderBottom: "9px solid #ece8e1",
              filter: "drop-shadow(0 0 3px rgba(236,232,225,0.8))",
            }}
          />
        </span>
      </div>
      <p className="font-cond text-[9px] tracking-[0.25em] uppercase text-[var(--val-gray)]/80 text-right mt-1">
        Haven — Site C
      </p>
    </div>
  );
}
