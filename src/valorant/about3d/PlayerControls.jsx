import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Euler, Vector3 } from "three";
import gsap from "gsap";
import { aboutMap } from "../../constants";

const PITCH_LIMIT = Math.PI / 3; // ±60°
const LOOK_SPEED = 0.0045;

export default function PlayerControls({ moveTarget, flyView, locked }) {
  // Subscribe to the camera so a StrictMode/HMR camera replacement re-runs
  // the spawn effect, but always read the live camera via get() inside
  // handlers — a captured reference can go stale when the store camera is
  // recreated after mount.
  const camera = useThree((s) => s.camera);
  const get = useThree((s) => s.get);
  const gl = useThree((s) => s.gl);
  const rig = useRef({ yaw: 0, pitch: 0, dragging: false, lastX: 0, lastY: 0 });

  const syncRig = (cam) => {
    const e = new Euler().setFromQuaternion(cam.quaternion, "YXZ");
    rig.current.yaw = e.y;
    rig.current.pitch = e.x;
  };

  // spawn — re-runs if the store camera object is replaced
  useEffect(() => {
    const place = (pos, look) => {
      const cam = get().camera;
      cam.position.set(...pos);
      cam.lookAt(...look);
      syncRig(cam);
    };
    place(aboutMap.spawn.position, aboutMap.spawn.lookAt);
    if (import.meta.env.DEV) {
      // dev-only teleport for authoring camera views from the console
      window.__about3dTeleport = place;
      window.__about3dCamInfo = () => {
        const cam = get().camera;
        return {
          pos: cam.position.toArray().map((n) => +n.toFixed(2)),
          isMine: cam.userData?.about3d === true,
          fov: cam.fov,
        };
      };
      return () => {
        delete window.__about3dTeleport;
        delete window.__about3dCamInfo;
      };
    }
  }, [camera, get]);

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
      get().camera.setRotationFromEuler(new Euler(r.pitch, r.yaw, 0, "YXZ"));
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointermove", move);
    };
  }, [gl, get, locked]);

  // click-to-move glide
  useEffect(() => {
    if (!moveTarget) return;
    const cam = get().camera;
    const p = moveTarget.point;
    const dest = new Vector3(p.x, p.y + aboutMap.eyeHeight, p.z);
    const dist = cam.position.distanceTo(dest);
    if (dist > aboutMap.maxStep) {
      dest.copy(cam.position).lerp(dest, aboutMap.maxStep / dist);
    }
    const tween = gsap.to(cam.position, {
      x: dest.x,
      y: dest.y,
      z: dest.z,
      duration: Math.min(0.5 + dist * 0.05, 1.4),
      ease: "power2.inOut",
      overwrite: true,
    });
    return () => tween.kill();
  }, [moveTarget, get]);

  // fly to a hotspot's framed view
  useEffect(() => {
    if (!flyView) return;
    const cam = get().camera;
    const from = new Vector3();
    cam.getWorldDirection(from).multiplyScalar(6).add(cam.position);
    const target = new Vector3(...flyView.lookAt);
    const proxy = { t: 0 };
    const tl = gsap.timeline();
    tl.to(
      cam.position,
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
        onUpdate: () => cam.lookAt(from.clone().lerp(target, proxy.t)),
        onComplete: () => syncRig(cam),
      },
      0
    );
    return () => tl.kill();
  }, [flyView, get]);

  return null;
}
