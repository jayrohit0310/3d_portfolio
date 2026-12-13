import { useFrame } from "@react-three/fiber";
import { type ReactNode, useRef } from "react";
import * as THREE from "three";
import { SECTIONS } from "../../../data/content";
import { clamp, damp } from "../../../utils/math";

interface PropStageProps {
  sectionIndex: number;
  progress: number;
  reducedMotion: boolean;
  children: ReactNode;
}

/**
 * Smoothly scales a section's 3D prop group in/out based on scroll proximity
 * to `sectionIndex`, keeping inactive props hidden at scale 0.
 */
export function PropStage({
  sectionIndex,
  progress,
  reducedMotion,
  children,
}: PropStageProps) {
  const groupRef = useRef<THREE.Group>(null);
  const currentScale = useRef(sectionIndex === 0 ? 1 : 0);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const scaled = clamp(progress, 0, 1) * (SECTIONS.length - 1);
    const distance = Math.abs(scaled - sectionIndex);
    const target = clamp(1 - (distance - 0.35) / 0.5, 0, 1);

    const next = reducedMotion
      ? target
      : damp(currentScale.current, target, 10, delta);
    currentScale.current = next;

    group.visible = next > 0.01;
    group.scale.setScalar(Math.max(0.001, next));
  });

  return <group ref={groupRef}>{children}</group>;
}
