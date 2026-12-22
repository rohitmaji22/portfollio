"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import {
  BallCollider, CuboidCollider, InstancedRigidBodies, Physics, RigidBody,
  useBeforePhysicsStep, type InstancedRigidBodyProps, type RapierRigidBody,
} from "@react-three/rapier";
import { SphereGeometry, Vector3 } from "three";
import TechSphere from "./TechSphere";
import { useGamepad } from "@/hooks/useGamepad";
import { useSphereForces, type Bounds } from "@/hooks/useSphereForces";
import { buildSpheres } from "@/lib/tech";
import { input, readAxis } from "@/lib/input";
import { PHYSICS, damp } from "@/lib/physics";

const FOV = 32;

/** Camera distance that keeps the cluster framed and large on both wide and tall screens */
const distanceFor = (aspect: number) => (aspect < 1 ? Math.min(26, 12.5 / Math.max(aspect, 0.45) ** 0.85) : 16.5);

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const look = useRef(new Vector3());
  const axis = useRef({ x: 0, y: 0 });
  useFrame(({ camera, pointer, size }, dt) => {
    const a = readAxis(axis.current);
    const still = reducedMotion ? 0 : 1;
    const z = distanceFor(size.width / size.height) + input.scroll * 8;
    camera.position.x = damp(camera.position.x, (pointer.x * 0.9 + a.x * 0.8) * still, 2.5, dt);
    camera.position.y = damp(camera.position.y, (pointer.y * 0.6 + a.y * 0.4) * still + input.scroll * 4, 2.5, dt);
    camera.position.z = damp(camera.position.z, z, 3, dt);
    camera.lookAt(look.current);
  });
  return null;
}

/** An invisible ball that follows the cursor and shoulders spheres aside */
function PointerBall() {
  const body = useRef<RapierRigidBody>(null);
  const active = useRef(false);
  const element = useThree((s) => s.gl.domElement);
  const get = useThree((s) => s.get);

  useEffect(() => {
    const move = (e: PointerEvent) => { active.current = e.pointerType === "mouse" && e.target === element; };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [element]);

  const point = useRef(new Vector3());
  useBeforePhysicsStep(() => {
    const { pointer, camera } = get();
    const p = point.current.set(pointer.x, pointer.y, 0.5).unproject(camera).sub(camera.position);
    p.multiplyScalar(-camera.position.z / p.z).add(camera.position);
    // Park it far away when the cursor is not over the scene
    body.current?.setNextKinematicTranslation(active.current ? { x: p.x, y: p.y, z: 0.4 } : { x: 0, y: 40, z: 0 });
  });

  return (
    <RigidBody ref={body} type="kinematicPosition" colliders={false} position={[0, 40, 0]}>
      <BallCollider args={[0.7]} />
    </RigidBody>
  );
}

/** Small chrome beads, drawn in one instanced call, that add scale and extra collisions */
function Beads({ count, bounds, geometry }: { count: number; bounds: Bounds; geometry: SphereGeometry }) {
  const api = useRef<RapierRigidBody[]>(null);
  const instances = useMemo<InstancedRigidBodyProps[]>(
    () => Array.from({ length: count }, (_, i) => {
      const angle = i * 2.399;
      const s = 0.16 + (i % 3) * 0.07;
      return {
        key: i,
        position: [Math.cos(angle) * bounds.x * 0.55, Math.sin(angle) * bounds.y * 0.55, -1.5 + (i % 4)],
        scale: [s, s, s] as [number, number, number],
      };
    }),
    [count, bounds.x, bounds.y],
  );
  const axis = useRef({ x: 0, y: 0 });

  useBeforePhysicsStep(() => {
    const a = readAxis(axis.current);
    const depth = input.mode === "depth";
    api.current?.forEach((body) => {
      const p = body.translation();
      const m = body.mass() * PHYSICS.step;
      body.applyImpulse({
        x: (-p.x * 0.25 + a.x * 6) * m,
        y: (-p.y * 0.35 + (depth ? 0 : a.y * 4)) * m,
        z: (-p.z * 0.6 - (depth ? a.y * 8 : 0)) * m,
      }, true);
    });
  });

  return (
    <InstancedRigidBodies ref={api} instances={instances} colliders="ball" linearDamping={0.9} restitution={0.8} canSleep={false}>
      <instancedMesh args={[geometry, undefined, count]} count={count} castShadow frustumCulled={false}>
        <meshStandardMaterial color="#8d9bb0" metalness={1} roughness={0.18} />
      </instancedMesh>
    </InstancedRigidBodies>
  );
}

function Walls({ bounds }: { bounds: Bounds }) {
  const t = 1;
  const d = 10;
  return (
    <RigidBody type="fixed" colliders={false} restitution={0.6}>
      <CuboidCollider args={[t, bounds.y + 2, d]} position={[-bounds.x * 0.9 - t, 0, 0]} />
      <CuboidCollider args={[t, bounds.y + 2, d]} position={[bounds.x * 0.9 + t, 0, 0]} />
      <CuboidCollider args={[bounds.x + 2, t, d]} position={[0, -bounds.y - t, 0]} />
      <CuboidCollider args={[bounds.x + 2, t, d]} position={[0, bounds.y * 0.7 + t, 0]} />
      <CuboidCollider args={[bounds.x, bounds.y, t]} position={[0, 0, -7.5 - t]} />
      <CuboidCollider args={[bounds.x, bounds.y, t]} position={[0, 0, 6 + t]} />
    </RigidBody>
  );
}

function World({ reducedMotion }: { reducedMotion: boolean }) {
  const size = useThree((s) => s.size);
  const aspect = size.width / size.height;
  const compact = size.width < 768;
  // Visible half-extents at the cluster plane
  const bounds = useMemo<Bounds>(() => {
    const y = Math.tan((FOV * Math.PI) / 360) * distanceFor(aspect);
    return { x: y * aspect, y };
  }, [aspect]);
  const specs = useMemo(() => buildSpheres(compact), [compact]);
  const geometry = useMemo(() => new SphereGeometry(1, compact ? 20 : 28, compact ? 14 : 20), [compact]);
  const beadGeometry = useMemo(() => new SphereGeometry(1, 14, 10), []);
  const bodies = useRef(new Map<string, RapierRigidBody>());
  // Starting positions are fixed once so a resize does not teleport the spheres
  const [spawn] = useState(() =>
    Array.from({ length: 40 }, (_, i): [number, number, number] => {
      const angle = i * 2.399;
      const r = 0.8 * Math.sqrt(i + 0.5);
      return [Math.cos(angle) * r * Math.min(1.4, aspect), (Math.sin(angle) * r) / Math.max(1, aspect * 0.8), (i % 5) - 2];
    }),
  );

  useSphereForces(bodies, bounds, reducedMotion);

  useEffect(() => {
    const poke = (e: Event) => { input.poke = (e as CustomEvent<string>).detail; };
    window.addEventListener("poke", poke);
    return () => window.removeEventListener("poke", poke);
  }, []);

  return (
    <>
      {specs.map((spec, i) => (
        <TechSphere key={spec.key} spec={spec} index={i} geometry={geometry} position={spawn[i]} bodies={bodies} reducedMotion={reducedMotion} />
      ))}
      <Beads key={compact ? "s" : "l"} count={compact ? 4 : 8} bounds={bounds} geometry={beadGeometry} />
      <Walls bounds={bounds} />
      <PointerBall />
      <ContactShadows position={[0, -bounds.y + 0.05, 0]} opacity={0.5} scale={bounds.x * 2.4} blur={2} far={6} resolution={compact ? 128 : 256} color="#000000" />
    </>
  );
}

function GamepadBridge() {
  useGamepad();
  return null;
}

export interface SceneProps {
  /** False while the hero is off screen, which stops all rendering work */
  active: boolean;
  reducedMotion: boolean;
}

export default function TechStack3D({ active, reducedMotion }: SceneProps) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      shadows
      dpr={[1, dpr]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: FOV, position: [0, 0, 24], near: 1, far: 80 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 9, 10]} intensity={2.4} castShadow shadow-mapSize={[512, 512]} shadow-bias={-0.0004}
        shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={10} shadow-camera-bottom={-10} />
      <pointLight position={[-10, -4, 4]} intensity={90} color="#4d7cff" />
      <pointLight position={[10, -2, -3]} intensity={60} color="#ff8a5c" />
      {/* Studio reflections generated locally, so there is no HDR file to download */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 6, 4]} scale={[10, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} position={[-8, 0, 3]} scale={[2, 8, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={1.2} position={[7, 2, 6]} scale={3} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.8} color="#4d7cff" position={[5, -5, -5]} scale={[8, 3, 1]} target={[0, 0, 0]} />
      </Environment>
      <CameraRig reducedMotion={reducedMotion} />
      <GamepadBridge />
      <Physics gravity={[0, 0, 0]} timeStep={PHYSICS.step} paused={!active}>
        <World reducedMotion={reducedMotion} />
      </Physics>
    </Canvas>
  );
}
