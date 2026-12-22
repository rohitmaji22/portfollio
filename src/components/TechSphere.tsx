"use client";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { BallCollider, RigidBody, type RapierRigidBody } from "@react-three/rapier";
import gsap from "gsap";
import type { Mesh, SphereGeometry } from "three";
import type { SphereSpec } from "@/lib/tech";
import { skillTexture } from "@/lib/textures";
import { PHYSICS } from "@/lib/physics";

interface Props {
  spec: SphereSpec;
  index: number;
  geometry: SphereGeometry;
  position: [number, number, number];
  bodies: RefObject<Map<string, RapierRigidBody>>;
  reducedMotion: boolean;
}

export default function TechSphere({ spec, index, geometry, position, bodies, reducedMotion }: Props) {
  const body = useRef<RapierRigidBody>(null);
  const mesh = useRef<Mesh>(null);
  const hovered = useRef(false);
  const entrance = useRef({ scale: reducedMotion ? 1 : 0 });
  const hover = useRef(1);
  const map = useMemo(() => skillTexture(spec), [spec]);

  useEffect(() => {
    const registry = bodies.current;
    if (body.current && registry) registry.set(spec.key, body.current);
    return () => void registry?.delete(spec.key);
  }, [bodies, spec.key]);

  useEffect(() => {
    if (reducedMotion) return;
    const tween = gsap.to(entrance.current, { scale: 1, duration: 1.1, delay: 0.15 + index * 0.025, ease: "back.out(1.5)" });
    return () => void tween.kill();
  }, [index, reducedMotion]);

  useFrame((_, dt) => {
    hover.current += ((hovered.current ? 1.09 : 1) - hover.current) * Math.min(1, dt * 10);
    mesh.current?.scale.setScalar(spec.radius * entrance.current.scale * hover.current);
  });

  return (
    <RigidBody
      ref={body}
      position={position}
      colliders={false}
      canSleep={false}
      linearDamping={PHYSICS.linearDamping}
      angularDamping={PHYSICS.angularDamping}
      restitution={PHYSICS.restitution}
      friction={PHYSICS.friction}
    >
      <BallCollider args={[spec.radius]} />
      <mesh
        ref={mesh}
        geometry={geometry}
        scale={reducedMotion ? spec.radius : 0}
        castShadow
        receiveShadow
        onPointerOver={(e) => { e.stopPropagation(); hovered.current = true; }}
        onPointerOut={() => { hovered.current = false; }}
        onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent("poke", { detail: spec.key })); }}
      >
        <meshPhysicalMaterial map={map} roughness={0.22} metalness={0.05} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={1.15} />
      </mesh>
    </RigidBody>
  );
}
