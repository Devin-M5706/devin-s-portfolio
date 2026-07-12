import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Raycaster, Vector3 } from "three";
import { aboutMap } from "../../constants";

const MAP_SIZE = 50; // largest horizontal dimension after normalization

export default function HavenScene({ onFloorClick }) {
  const { scene } = useGLTF(aboutMap.model);
  const rootRef = useRef();

  // dev-only ground probe for authoring hotspot coordinates from the console
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const ray = new Raycaster();
    window.__about3dGround = (x, z) => {
      if (!rootRef.current) return [];
      ray.set(new Vector3(x, 80, z), new Vector3(0, -1, 0));
      return ray
        .intersectObject(rootRef.current, true)
        .slice(0, 4)
        .map((h) => ({ y: +h.point.y.toFixed(2), name: h.object.name }));
    };
    window.__about3dRay = (from, to) => {
      if (!rootRef.current) return [];
      const a = new Vector3(...from);
      const b = new Vector3(...to);
      const dir = b.clone().sub(a);
      const seg = new Raycaster(a, dir.clone().normalize(), 0, dir.length());
      return seg
        .intersectObject(rootRef.current, true)
        .slice(0, 3)
        .map((h) => ({ d: +h.distance.toFixed(2), name: h.object.name.slice(0, 20) }));
    };
    window.__about3dRootInfo = () => {
      let o = rootRef.current;
      if (!o) return { root: false };
      let depth = 0;
      while (o.parent) {
        o = o.parent;
        depth++;
      }
      return {
        root: true,
        visible: rootRef.current.visible,
        depth,
        topType: o.type,
        topIsScene: o.isScene === true,
        siblings: o.children?.length,
      };
    };
    window.__about3dNode = (name) => {
      if (!rootRef.current) return null;
      let found = null;
      rootRef.current.traverse((o) => {
        if (!found && o.name === name) found = o;
      });
      if (!found) return null;
      const p = new Vector3();
      found.getWorldPosition(p);
      const box = new Box3().setFromObject(found);
      const c = box.getCenter(new Vector3());
      return { origin: p.toArray().map((n) => +n.toFixed(2)), center: c.toArray().map((n) => +n.toFixed(2)) };
    };
    return () => {
      delete window.__about3dGround;
      delete window.__about3dRay;
      delete window.__about3dNode;
      delete window.__about3dRootInfo;
    };
  }, [scene]);

  const { scale, offset } = useMemo(() => {
    // useGLTF caches the scene object across mounts, and <primitive> applies
    // scale/position directly to it — reset before measuring so the
    // normalization is idempotent on remount (tab switches, HMR).
    scene.position.set(0, 0, 0);
    scene.scale.set(1, 1, 1);
    scene.updateMatrixWorld(true);
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const s = MAP_SIZE / Math.max(size.x, size.z);

    // Ground reference: top of the named floor meshes, not the model's min-Y —
    // the GLB has outlier geometry far below the playable floor.
    scene.updateMatrixWorld(true);
    const floorBox = new Box3();
    scene.traverse((o) => {
      if (o.isMesh && o.name.toLowerCase().startsWith("sols")) {
        floorBox.expandByObject(o);
      }
    });
    const floorTop = floorBox.isEmpty() ? box.min.y : floorBox.max.y;
    return {
      scale: s,
      offset: [-center.x * s, -floorTop * s, -center.z * s],
    };
  }, [scene]);

  const handleClick = (e) => {
    if (!e.object.name.toLowerCase().startsWith("sols")) return;
    e.stopPropagation();
    if (e.delta > 5) return; // was a drag, not a click
    // only walk on the village plane (y = 0) — the GLB has stray floor
    // meshes at other elevations that rays can reach through gaps
    if (Math.abs(e.point.y) > 1.5) return;
    if (import.meta.env.DEV && e.nativeEvent?.altKey) {
      const dir = new Vector3();
      e.camera.getWorldDirection(dir);
      const look = e.camera.position.clone().addScaledVector(dir, 6);
      const fmt = (v) => v.map((n) => +n.toFixed(1)).join(", ");
      console.log(
        `[about3d] position: [${fmt(e.point.toArray())}]  cameraView: { pos: [${fmt(
          e.camera.position.toArray()
        )}], lookAt: [${fmt(look.toArray())}] }`
      );
      return;
    }
    onFloorClick(e.point.clone());
  };

  return (
    <group>
      <ambientLight intensity={0.4} color="#aebdd0" />
      <hemisphereLight args={["#dfeaf5", "#4a5563", 1.15]} />
      <directionalLight position={[30, 50, 20]} intensity={1.6} color="#fff3dd" />
      <directionalLight position={[-25, 30, -20]} intensity={0.55} color="#9db8d6" />
      <primitive
        ref={rootRef}
        object={scene}
        scale={scale}
        position={offset}
        onClick={handleClick}
      />
    </group>
  );
}

useGLTF.preload(aboutMap.model);
