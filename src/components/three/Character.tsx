import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Component, type ReactNode, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SECTIONS } from "../../data/content";
import { damp, getSectionBlend, lerp } from "../../utils/math";

interface CharacterProps {
  progress: number;
  activeSectionIndex: number;
  reducedMotion: boolean;
}

interface StageTransform {
  x: number;
  y: number;
  z: number;
  rotY: number;
}

const CHARACTER_STAGES: StageTransform[] = [
  // 0: Hero — centered, seated on purple keycap
  { x: 0, y: -0.22, z: 0, rotY: 0 },
  // 1: About — left side, back-right 3/4 view facing desk/monitor
  { x: -1.74, y: -0.22, z: 0.32, rotY: Math.PI - 0.55 },
  // 2: Skills — center-left, standing
  { x: -0.82, y: 0, z: 0.1, rotY: 0.18 },
  // 3: AI Toolkit — center-left, standing closer
  { x: -0.82, y: 0, z: 0.15, rotY: 0.18 },
  // 4: Projects — far left, presenting right toward frame
  { x: -1.72, y: 0, z: 0.05, rotY: 0.28 },
  // 5: Journey — walks left-to-right across the timeline
  { x: -0.9, y: 0, z: 0, rotY: Math.PI / 2 - 0.2 },
  // 6: Contact — right side, seated on lime keycap & waving
  { x: 1.05, y: -0.24, z: 0.15, rotY: -0.25 },
];

type BoneOffsets = Record<string, [number, number, number]>;

const SECTION_POSES: BoneOffsets[] = [
  // 0: Hero (seated relaxed, arms down at lap)
  {
    Spine: [0.05, 0, 0],
    Head: [0.04, 0, 0],
    LeftArm: [1.05, 0, 0.25],
    LeftForeArm: [-0.75, 0, 0],
    RightArm: [1.05, 0, -0.25],
    RightForeArm: [-0.75, 0, 0],
    LeftUpLeg: [-1.35, 0, 0.08],
    LeftLeg: [-1.35, 0, 0],
    RightUpLeg: [-1.35, 0, -0.08],
    RightLeg: [-1.35, 0, 0],
  },
  // 1: About (seated typing)
  {
    Spine: [0.16, 0, 0],
    Head: [0.1, -0.1, 0],
    LeftArm: [0.95, 0.2, 0.35],
    LeftForeArm: [-1.05, 0, 0],
    RightArm: [0.95, -0.2, -0.35],
    RightForeArm: [-1.05, 0, 0],
    LeftUpLeg: [-1.4, 0, 0.06],
    LeftLeg: [-1.4, 0, 0],
    RightUpLeg: [-1.4, 0, -0.06],
    RightLeg: [-1.4, 0, 0],
  },
  // 2: Skills (standing, presenting with right arm)
  {
    Spine: [0, 0.06, 0],
    Head: [0, -0.06, 0],
    LeftArm: [1.15, 0, 0.05],
    LeftForeArm: [-0.25, 0, 0],
    RightArm: [0.55, -0.25, 0.35],
    RightForeArm: [-0.55, 0, 0],
    LeftUpLeg: [0, 0, 0.03],
    LeftLeg: [0.04, 0, 0],
    RightUpLeg: [0, 0, -0.03],
    RightLeg: [0.04, 0, 0],
  },
  // 3: AI Toolkit (standing, palm held out)
  {
    Spine: [0.02, 0.04, 0],
    Head: [-0.04, 0.05, 0],
    LeftArm: [1.15, 0, 0.05],
    LeftForeArm: [-0.2, 0, 0],
    RightArm: [0.65, 0.1, 0.55],
    RightForeArm: [-0.85, 0, 0],
    LeftUpLeg: [0, 0, 0.03],
    LeftLeg: [0.03, 0, 0],
    RightUpLeg: [0, 0, -0.03],
    RightLeg: [0.03, 0, 0],
  },
  // 4: Projects (standing, gesturing toward frame)
  {
    Spine: [0, 0.1, 0],
    Head: [0, -0.08, 0],
    LeftArm: [1.15, 0, 0.05],
    LeftForeArm: [-0.3, 0, 0],
    RightArm: [0.6, -0.35, 0.45],
    RightForeArm: [-0.45, 0, 0],
    LeftUpLeg: [0, 0, 0.04],
    LeftLeg: [0.04, 0, 0],
    RightUpLeg: [0, 0, -0.04],
    RightLeg: [0.04, 0, 0],
  },
  // 5: Journey (walking base pose — stride added in useFrame)
  {
    Spine: [0.08, 0, 0],
    Head: [0, 0, 0],
    LeftArm: [1.15, 0, 0],
    LeftForeArm: [-0.35, 0, 0],
    RightArm: [1.15, 0, 0],
    RightForeArm: [-0.35, 0, 0],
    LeftUpLeg: [0, 0, 0],
    LeftLeg: [0.1, 0, 0],
    RightUpLeg: [0, 0, 0],
    RightLeg: [0.1, 0, 0],
  },
  // 6: Contact (seated & waving hello)
  {
    Spine: [0.02, -0.05, 0],
    Head: [-0.04, 0.08, 0.04],
    LeftArm: [1.05, 0, 0.2],
    LeftForeArm: [-0.75, 0, 0],
    RightArm: [-0.25, 0.1, -0.65],
    RightForeArm: [-0.65, 0, 0],
    LeftUpLeg: [-1.35, 0, 0.08],
    LeftLeg: [-1.35, 0, 0],
    RightUpLeg: [-1.35, 0, -0.08],
    RightLeg: [-1.35, 0, 0],
  },
];

function useStageTransform(
  groupRef: React.RefObject<THREE.Group | null>,
  progress: number,
  reducedMotion: boolean,
) {
  const { size } = useThree();

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const isMobile = size.width < 768;
    const { index, nextIndex, t } = getSectionBlend(progress, SECTIONS.length);
    const a = CHARACTER_STAGES[index];
    const b = CHARACTER_STAGES[nextIndex];

    // Journey walk translation along X while in section 5
    const journeyStrideX =
      index === 5 ? lerp(0, 1.5, t) : index > 5 ? 0 : 0;

    const xScale = isMobile ? 0.28 : 1;
    const goalX = (lerp(a.x, b.x, t) + journeyStrideX) * xScale;
    const goalY =
      lerp(a.y, b.y, t) +
      (reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.8) * 0.015);
    const goalZ = lerp(a.z, b.z, t);
    const goalRotY = lerp(a.rotY, b.rotY, t);

    const lambda = reducedMotion ? 30 : 7;
    group.position.x = damp(group.position.x, goalX, lambda, delta);
    group.position.y = damp(group.position.y, goalY, lambda, delta);
    group.position.z = damp(group.position.z, goalZ, lambda, delta);
    group.rotation.y = damp(group.rotation.y, goalRotY, lambda, delta);
  });
}

function AvatarModel({
  progress,
  activeSectionIndex,
  reducedMotion,
}: CharacterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/avatar.glb");
  const { actions, names } = useAnimations(animations, groupRef);
  const prevClipRef = useRef<string | null>(null);

  // Normalize scale and ground the avatar at y = 0
  const normalized = useMemo(() => {
    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const scale =
      Number.isFinite(size.y) && size.y > 0.05 && size.y < 500
        ? 1.72 / size.y
        : 1;
    const minY = Number.isFinite(box.min.y) ? box.min.y * scale : 0;

    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
      }
    });

    return { scale, offsetY: -minY };
  }, [scene]);

  // Cache bind-pose Euler angles for humanoid bones
  const bindPoses = useMemo(() => {
    const map = new Map<string, { bone: THREE.Object3D; rest: THREE.Euler }>();
    const boneNames = Object.keys(SECTION_POSES[0]);
    boneNames.forEach((name) => {
      const bone = scene.getObjectByName(name);
      if (bone) {
        map.set(name, { bone, rest: bone.rotation.clone() });
      }
    });
    return map;
  }, [scene]);

  // Crossfade embedded GLTF animations if the model includes clips
  useEffect(() => {
    if (names.length === 0) return;
    const targetName = names[activeSectionIndex % names.length];
    if (!targetName || prevClipRef.current === targetName) return;

    const nextAction = actions[targetName];
    const prevAction = prevClipRef.current
      ? actions[prevClipRef.current]
      : null;

    if (nextAction) {
      nextAction.reset().fadeIn(0.4).play();
      if (prevAction && prevAction !== nextAction) {
        prevAction.crossFadeTo(nextAction, 0.4, true);
      }
      prevClipRef.current = targetName;
    }
  }, [actions, names, activeSectionIndex]);

  useStageTransform(groupRef, progress, reducedMotion);

  // Smooth procedural bone crossfade when no embedded clips exist
  useFrame((state, delta) => {
    if (names.length > 0 || bindPoses.size === 0) return;

    const { index, nextIndex, t } = getSectionBlend(progress, SECTIONS.length);
    const poseA = SECTION_POSES[index];
    const poseB = SECTION_POSES[nextIndex];
    const lambda = reducedMotion ? 30 : 8;

    // Walking stride when transitioning through Journey (section 5)
    const walkWeight =
      index === 5 ? 1 - t * 0.5 : nextIndex === 5 ? t : 0;
    const walkPhase = reducedMotion ? 0 : progress * Math.PI * 24;
    const stride = Math.sin(walkPhase) * 0.55 * walkWeight;

    // Gentle wave in Contact (section 6)
    const waveWeight = nextIndex === 6 ? t : index === 6 ? 1 : 0;
    const waveOffset = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 5.2) * 0.35 * waveWeight;

    bindPoses.forEach(({ bone, rest }, name) => {
      const a = poseA[name] ?? [0, 0, 0];
      const b = poseB[name] ?? [0, 0, 0];

      let ox = lerp(a[0], b[0], t);
      const oy = lerp(a[1], b[1], t);
      let oz = lerp(a[2], b[2], t);

      if (name === "LeftUpLeg") ox += stride;
      if (name === "RightUpLeg") ox -= stride;
      if (name === "LeftArm") ox -= stride * 0.65;
      if (name === "RightArm") ox += stride * 0.65;
      if (name === "RightForeArm") oz += waveOffset;

      bone.rotation.x = damp(bone.rotation.x, rest.x + ox, lambda, delta);
      bone.rotation.y = damp(bone.rotation.y, rest.y + oy, lambda, delta);
      bone.rotation.z = damp(bone.rotation.z, rest.z + oz, lambda, delta);
    });
  });

  return (
    <group ref={groupRef}>
      <primitive
        object={scene}
        scale={normalized.scale}
        position={[0, normalized.offsetY, 0]}
      />
    </group>
  );
}

function PlaceholderCharacter({
  progress,
  reducedMotion,
}: Omit<CharacterProps, "activeSectionIndex">) {
  const groupRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);

  useStageTransform(groupRef, progress, reducedMotion);

  useFrame((state, delta) => {
    const { index, nextIndex, t } = getSectionBlend(progress, SECTIONS.length);
    const wave =
      (index === 6 || nextIndex === 6) && !reducedMotion
        ? Math.sin(state.clock.elapsedTime * 5) * 0.35 * (index === 6 ? 1 : t)
        : 0;
    if (rightArmRef.current) {
      const baseZ = index === 6 ? -2.2 : index === 2 || index === 3 ? -0.9 : -0.25;
      rightArmRef.current.rotation.z = damp(
        rightArmRef.current.rotation.z,
        baseZ + wave,
        8,
        delta,
      );
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = damp(
        leftArmRef.current.rotation.z,
        0.25,
        8,
        delta,
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Torso */}
      <mesh position={[0, 1.0, 0]} castShadow>
        <capsuleGeometry args={[0.24, 0.45, 8, 16]} />
        <meshStandardMaterial color="#6d28d9" roughness={0.45} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.56, 0]} castShadow>
        <sphereGeometry args={[0.19, 20, 20]} />
        <meshStandardMaterial color="#f5d0b5" roughness={0.5} />
      </mesh>
      {/* Left & Right Arms */}
      <mesh ref={leftArmRef} position={[-0.33, 1.08, 0]} castShadow>
        <capsuleGeometry args={[0.075, 0.36, 6, 12]} />
        <meshStandardMaterial color="#b8f227" roughness={0.45} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.33, 1.08, 0]} castShadow>
        <capsuleGeometry args={[0.075, 0.36, 6, 12]} />
        <meshStandardMaterial color="#ec4899" roughness={0.45} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.12, 0.36, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.46, 6, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>
      <mesh position={[0.12, 0.36, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.46, 6, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>
    </group>
  );
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class ModelErrorBoundary extends Component<
  ErrorBoundaryProps,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("AvatarModel failed to load:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function Character(props: CharacterProps) {
  const fallback = (
    <PlaceholderCharacter
      progress={props.progress}
      reducedMotion={props.reducedMotion}
    />
  );

  return (
    <ModelErrorBoundary fallback={fallback}>
      <AvatarModel {...props} />
    </ModelErrorBoundary>
  );
}
