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
  // 0: Hero — centered, character seated on purple keycap above bottom text
  { pos: [0, 1.48, 4.7], lookAt: [0, 0.56, 0] },
  // 1: About — framed for back-right 3/4 desk view on left, bio on right
  { pos: [-0.2, 1.38, 4.15], lookAt: [-0.45, 0.92, 0] },
  // 2: Skills — character center-left, floating icons on left
  { pos: [-0.2, 1.3, 4.15], lookAt: [-0.25, 0.98, 0] },
  // 3: AI Toolkit — character center-left, closer upper body
  { pos: [-0.18, 1.34, 3.85], lookAt: [-0.25, 1.04, 0] },
  // 4: Projects — pulled back for far-left character + center-left frame
  { pos: [-0.25, 1.32, 4.75], lookAt: [-0.3, 0.95, 0] },
  // 5: Journey — side-ish tracking shot along the path
  { pos: [0, 1.4, 4.7], lookAt: [0, 0.95, 0] },
  // 6: Contact — framed for character on right lime keycap, "Say hi." above
  { pos: [0.35, 1.32, 4.1], lookAt: [0.45, 0.9, 0] },
];

export function CameraRig({ progress, reducedMotion }: CameraRigProps) {
  const { camera, size } = useThree();
  const targetRef = useRef(new THREE.Vector3(0, 0.95, 0));

  useFrame((_, delta) => {
    const isMobile = size.width < 768;
    const { index, nextIndex, t } = getSectionBlend(progress, SECTIONS.length);
    const a = CAMERA_STAGES[index];
    const b = CAMERA_STAGES[nextIndex];

    // On mobile, pull camera back and center X so character + props fit in narrow portrait viewports
    const zOffset = isMobile ? 1.35 : 0;
    const xScale = isMobile ? 0.28 : 1;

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
