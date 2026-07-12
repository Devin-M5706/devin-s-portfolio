import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const ACCENT = { red: "#ff4655", teal: "#34e5c3", gold: "#f5c86e" };

export default function Hotspot({ spot, found, onOpen }) {
  const gem = useRef();
  const ring = useRef();
  const color = ACCENT[spot.accent] ?? ACCENT.red;

  // spot.position is the ground point: gem floats above it, ring sits on it
  const gemY = spot.position[1] + 1.2;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (gem.current) {
      gem.current.rotation.y = t * 1.2;
      gem.current.position.y = gemY + Math.sin(t * 2 + spot.position[0]) * 0.15;
    }
    if (ring.current) {
      const pulse = 1 + 0.18 * Math.sin(t * 3);
      ring.current.scale.setScalar(found ? 1 : pulse);
      ring.current.material.opacity = found
        ? 0.15
        : 0.35 + 0.2 * Math.sin(t * 3);
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    if (e.delta > 5) return;
    onOpen(spot.id);
  };

  return (
    <group userData={{ minimapHide: true }}>
      {/* depthTest off + high renderOrder = beacons show through walls,
          like Valorant's through-wall markers */}
      <mesh
        ref={gem}
        position={[spot.position[0], gemY, spot.position[2]]}
        renderOrder={999}
        onClick={handleClick}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "auto")}
      >
        <octahedronGeometry args={[0.38]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={found ? 0.35 : 0.95}
          depthTest={false}
        />
      </mesh>
      <mesh
        ref={ring}
        position={[spot.position[0], spot.position[1] + 0.05, spot.position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={998}
      >
        <ringGeometry args={[0.7, 0.85, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.4}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
    </group>
  );
}
