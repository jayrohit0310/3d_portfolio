import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { SECTIONS } from "../../data/content";
import { damp, getSectionBlend, lerp } from "../../utils/math";

interface CameraRigProps {
  progress: number;
  reducedMotion: boolean;
}

interface CameraStage {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

const CAMERA_STAGES: CameraStage[] = [
  // 0: Hero — centered slightly high, character seated on stage
  { pos: [0, 1.45, 4.2], lookAt: [0, 0.95, 0] },
  // 1: About — framed for character on left, bio on right
  { pos: [-0.3, 1.35, 3.8], lookAt: [-0.55, 0.95, 0] },
  // 2: Skills — character left-center
  { pos: [-0.25, 1.3, 4.0], lookAt: [-0.35, 0.98, 0] },
  // 3: AI Toolkit — character left-center, closer upper body
  { pos: [-0.2, 1.35, 3.7], lookAt: [-0.35, 1.05, 0] },
  // 4: Projects — pulled back slightly for left character + frame
  { pos: [-0.45, 1.3, 4.4], lookAt: [-0.5, 0.95, 0] },
  // 5: Journey — side-ish tracking shot along the path
  { pos: [0, 1.4, 4.7], lookAt: [0, 0.95, 0] },
  // 6: Contact — framed for character on right, "Say hi." above
  { pos: [0.35, 1.3, 3.8], lookAt: [0.55, 0.9, 0] },
];

export function CameraRig({ progress, reducedMotion }: CameraRigProps) {
  const { camera, size } = useThree();
  const targetRef = useRef(new THREE.Vector3(0, 0.95, 0));

  useFrame((_, delta) => {
    const isMobile = size.width < 768;
    const { index, nextIndex, t } = getSectionBlend(progress, SECTIONS.length);
    const a = CAMERA_STAGES[index];
    const b = CAMERA_STAGES[nextIndex];

    // On mobile, pull camera back slightly and center X so text doesn't crowd the character
    const zOffset = isMobile ? 1.15 : 0;
    const xScale = isMobile ? 0.35 : 1;

    const goalPosX = lerp(a.pos[0], b.pos[0], t) * xScale;
    const goalPosY = lerp(a.pos[1], b.pos[1], t);
    const goalPosZ = lerp(a.pos[2], b.pos[2], t) + zOffset;

    const goalLookX = lerp(a.lookAt[0], b.lookAt[0], t) * xScale;
    const goalLookY = lerp(a.lookAt[1], b.lookAt[1], t);
    const goalLookZ = lerp(a.lookAt[2], b.lookAt[2], t);

    const lambda = reducedMotion ? 30 : 6;
    camera.position.x = damp(camera.position.x, goalPosX, lambda, delta);
    camera.position.y = damp(camera.position.y, goalPosY, lambda, delta);
    camera.position.z = damp(camera.position.z, goalPosZ, lambda, delta);

    targetRef.current.x = damp(targetRef.current.x, goalLookX, lambda, delta);
    targetRef.current.y = damp(targetRef.current.y, goalLookY, lambda, delta);
    targetRef.current.z = damp(targetRef.current.z, goalLookZ, lambda, delta);

    camera.lookAt(targetRef.current);
  });

  return null;
}
