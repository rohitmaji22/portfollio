"use client";
import { useRef, type RefObject } from "react";
import { useBeforePhysicsStep, type RapierRigidBody } from "@react-three/rapier";
import { Quaternion } from "three";
import { input, readAxis } from "@/lib/input";
import { PHYSICS, damp } from "@/lib/physics";

export interface Bounds { x: number; y: number }

const rotation = new Quaternion();
const axis = { x: 0, y: 0 };

/**
 * Applies joystick, gravity, idle drift and burst impulses before every physics step.
 * Impulses (not teleports) are used so Rapier still resolves every collision.
 */
export function useSphereForces(
  bodies: RefObject<Map<string, RapierRigidBody>>,
  bounds: Bounds,
  reducedMotion: boolean,
) {
  const target = useRef({ x: 0, y: 0, z: 0 });
  const time = useRef(0);
  const burst = useRef(input.burst);

  useBeforePhysicsStep(() => {
    const dt = PHYSICS.step;
    time.current += dt;
    const { x, y } = readAxis(axis);
    const held = x !== 0 || y !== 0;
    const depth = input.mode === "depth";

    // Ease the cluster centre towards the stick, and drift home more slowly on release
    const rate = held ? PHYSICS.follow : PHYSICS.release;
    const reachX = Math.min(PHYSICS.reach.x, bounds.x * 0.48);
    const reachY = Math.min(PHYSICS.reach.y, bounds.y * 0.26);
    const t = target.current;
    const rest = bounds.x < bounds.y ? 0 : -bounds.y * PHYSICS.restOffset;
    t.x = damp(t.x, x * reachX, rate, dt);
    t.y = damp(t.y, rest + (depth ? 0 : y * reachY), rate, dt);
    t.z = damp(t.z, depth ? -y * PHYSICS.reach.z : 0, rate, dt);

    const bursting = burst.current !== input.burst;
    burst.current = input.burst;
    const poke = input.poke;
    input.poke = null;

    let i = 0;
    bodies.current?.forEach((body, key) => {
      i++;
      const p = body.translation();
      const m = body.mass();
      const k = PHYSICS.attraction * m * dt;
      const idle = reducedMotion ? 0 : PHYSICS.idleForce * m * dt;
      const drive = PHYSICS.drive * m * dt;
      const clock = time.current;

      body.applyImpulse({
        x: (t.x - p.x) * k + Math.sin(clock * 0.7 + i * 2.1) * idle + x * drive * 0.7,
        y: (t.y - p.y) * k * 1.5 + Math.cos(clock * 0.9 + i * 1.3) * idle + (depth ? 0 : y * drive * 0.5),
        z: (t.z - p.z) * k * 2 + Math.sin(clock * 0.5 + i) * idle * 0.5 - (depth ? y * drive : 0),
      }, true);

      // Turn each logo back towards the viewer, with a slow sway
      const r = body.rotation();
      rotation.set(r.x, r.y, r.z, r.w);
      if (rotation.w < 0) rotation.set(-rotation.x, -rotation.y, -rotation.z, -rotation.w);
      const sway = reducedMotion ? 0 : Math.sin(clock * 0.4 + i * 1.7) * 0.18;
      const inertia = 0.4 * m * 0.8;
      const spin = PHYSICS.upright * inertia * dt * 2;
      body.applyTorqueImpulse({
        x: -rotation.x * spin,
        y: (sway - rotation.y) * spin,
        z: -rotation.z * spin,
      }, true);

      if (bursting) {
        const dx = p.x - t.x || Math.sin(i);
        const dy = p.y - t.y || Math.cos(i);
        const len = Math.hypot(dx, dy) || 1;
        const power = 9 * m;
        body.applyImpulse({ x: (dx / len) * power, y: (dy / len) * power, z: (i % 2 ? 2 : -2) * m }, true);
      }
      if (poke && (key === poke || (poke.endsWith(":") && key.startsWith(poke)))) {
        body.applyImpulse({ x: (Math.random() - 0.5) * 5 * m, y: 3 * m, z: 7 * m }, true);
        body.applyTorqueImpulse({ x: m, y: 2 * m, z: 0 }, true);
      }
    });
  });
}
