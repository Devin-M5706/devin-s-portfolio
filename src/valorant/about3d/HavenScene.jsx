import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { aboutMap } from "../../constants";

const MAP_SIZE = 50; // largest horizontal dimension after normalization

export default function HavenScene({ onFloorClick }) {
  const { scene } = useGLTF(aboutMap.model);

  const { scale, offset } = useMemo(() => {
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const s = MAP_SIZE / Math.max(size.x, size.z);
    return {
      scale: s,
      offset: [-center.x * s, -box.min.y * s, -center.z * s],
    };
  }, [scene]);

  const handleClick = (e) => {
    if (!e.object.name.toLowerCase().startsWith("sols")) return;
    e.stopPropagation();
    if (e.delta > 5) return; // was a drag, not a click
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
      <hemisphereLight args={["#cfe8ff", "#1a2733", 0.9]} />
      <directionalLight position={[30, 50, 20]} intensity={1.4} color="#fff3dd" />
      <primitive object={scene} scale={scale} position={offset} onClick={handleClick} />
    </group>
  );
}

useGLTF.preload(aboutMap.model);
