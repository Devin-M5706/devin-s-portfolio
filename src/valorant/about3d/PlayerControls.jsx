import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Euler, Vector3 } from "three";
import gsap from "gsap";
import { aboutMap } from "../../constants";

const PITCH_LIMIT = Math.PI / 3; // ±60°
const LOOK_SPEED = 0.0045;

export default function PlayerControls({ moveTarget, flyView, locked }) {
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);
  const rig = useRef({ yaw: 0, pitch: 0, dragging: false, lastX: 0, lastY: 0 });

  // spawn once
  useEffect(() => {
    const place = (pos, look) => {
      camera.position.set(...pos);
      camera.lookAt(...look);
      const e = new Euler().setFromQuaternion(camera.quaternion, "YXZ");
      rig.current.yaw = e.y;
      rig.current.pitch = e.x;
    };
    place(aboutMap.spawn.position, aboutMap.spawn.lookAt);
    if (import.meta.env.DEV) {
      // dev-only teleport for authoring camera views from the console
      window.__about3dTeleport = place;
      return () => {
        delete window.__about3dTeleport;
      };
    }
  }, [camera]);

  // drag to look
  useEffect(() => {
    const el = gl.domElement;
    const r = rig.current;
    const down = (e) => {
      r.dragging = true;
      r.lastX = e.clientX;
      r.lastY = e.clientY;
    };
    const up = () => {
      r.dragging = false;
    };
    const move = (e) => {
      if (!r.dragging || locked) return;
      r.yaw -= (e.clientX - r.lastX) * LOOK_SPEED;
      r.pitch -= (e.clientY - r.lastY) * LOOK_SPEED;
      r.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, r.pitch));
      r.lastX = e.clientX;
      r.lastY = e.clientY;
      camera.setRotationFromEuler(new Euler(r.pitch, r.yaw, 0, "YXZ"));
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointermove", move);
    };
  }, [gl, camera, locked]);

  // click-to-move glide
  useEffect(() => {
    if (!moveTarget) return;
    const p = moveTarget.point;
    const dest = new Vector3(p.x, p.y + aboutMap.eyeHeight, p.z);
    const dist = camera.position.distanceTo(dest);
    if (dist > aboutMap.maxStep) {
      dest.copy(camera.position).lerp(dest, aboutMap.maxStep / dist);
    }
    const tween = gsap.to(camera.position, {
      x: dest.x,
      y: dest.y,
      z: dest.z,
      duration: Math.min(0.5 + dist * 0.05, 1.4),
      ease: "power2.inOut",
      overwrite: true,
    });
    return () => tween.kill();
  }, [moveTarget, camera]);

  // fly to a hotspot's framed view
  useEffect(() => {
    if (!flyView) return;
    const from = new Vector3();
    camera.getWorldDirection(from).multiplyScalar(6).add(camera.position);
    const target = new Vector3(...flyView.lookAt);
    const proxy = { t: 0 };
    const tl = gsap.timeline();
    tl.to(
      camera.position,
      {
        x: flyView.pos[0],
        y: flyView.pos[1],
        z: flyView.pos[2],
        duration: 1.2,
        ease: "power2.inOut",
        overwrite: true,
      },
      0
    );
    tl.to(
      proxy,
      {
        t: 1,
        duration: 1.2,
        ease: "power2.inOut",
        onUpdate: () => camera.lookAt(from.clone().lerp(target, proxy.t)),
        onComplete: () => {
          const e = new Euler().setFromQuaternion(camera.quaternion, "YXZ");
          rig.current.yaw = e.y;
          rig.current.pitch = e.x;
        },
      },
      0
    );
    return () => tl.kill();
  }, [flyView, camera]);

  return null;
}
