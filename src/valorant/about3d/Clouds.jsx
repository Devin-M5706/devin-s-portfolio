import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

const rand = (a, b) => a + Math.random() * (b - a);

/**
 * Low-poly clouds: clusters of flattened, flat-shaded icosahedrons drifting
 * slowly east and wrapping around. Tagged minimapHide so the top-down
 * minimap snapshot doesn't bake them in.
 */
export default function Clouds({ count = 10 }) {
  const group = useRef();

  const clouds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        pos: [rand(-50, 75), rand(24, 38), rand(-65, 45)],
        scale: rand(2.5, 5),
        speed: rand(0.4, 1.1),
        puffs: Array.from({ length: 3 + Math.floor(rand(0, 3)) }, () => ({
          offset: [rand(-1.6, 1.6), rand(-0.25, 0.35), rand(-0.7, 0.7)],
          s: rand(0.55, 1.05),
        })),
      })),
    [count]
  );

  useFrame((_, dt) => {
    if (!group.current) return;
    for (const cloud of group.current.children) {
      cloud.position.x += cloud.userData.speed * dt;
      if (cloud.position.x > 85) cloud.position.x = -60;
    }
  });

  return (
    <group ref={group} userData={{ minimapHide: true }}>
      {clouds.map((c, i) => (
        <group key={i} position={c.pos} scale={c.scale} userData={{ speed: c.speed }}>
          {c.puffs.map((p, j) => (
            <mesh key={j} position={p.offset} scale={[p.s * 1.7, p.s * 0.65, p.s]}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color="#ffffff" flatShading />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
