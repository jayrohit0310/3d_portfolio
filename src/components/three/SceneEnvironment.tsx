import type { ThemeMode } from "../../data/content";

interface SceneEnvironmentProps {
  theme: ThemeMode;
}

const THEME_LIGHTING: Record<
  ThemeMode,
  {
    ambientIntensity: number;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
    keyColor: string;
    keyIntensity: number;
    rimColor: string;
    shadowOpacity: number;
  }
> = {
  day: {
    ambientIntensity: 0.75,
    hemiSky: "#e6f0ff",
    hemiGround: "#e8e2d8",
    hemiIntensity: 0.85,
    keyColor: "#ffffff",
    keyIntensity: 1.6,
    rimColor: "#c4b5fd",
    shadowOpacity: 0.16,
  },
  dusk: {
    ambientIntensity: 0.65,
    hemiSky: "#f5d0fe",
    hemiGround: "#fbcfe8",
    hemiIntensity: 0.8,
    keyColor: "#ffe4c4",
    keyIntensity: 1.5,
    rimColor: "#a78bfa",
    shadowOpacity: 0.2,
  },
  night: {
    ambientIntensity: 0.45,
    hemiSky: "#312e81",
    hemiGround: "#0f172a",
    hemiIntensity: 0.65,
    keyColor: "#e0e7ff",
    keyIntensity: 1.35,
    rimColor: "#8b5cf6",
    shadowOpacity: 0.32,
  },
};

export function SceneEnvironment({ theme }: SceneEnvironmentProps) {
  const cfg = THEME_LIGHTING[theme];

  return (
    <>
      <ambientLight intensity={cfg.ambientIntensity} />
      <hemisphereLight
        args={[cfg.hemiSky, cfg.hemiGround, cfg.hemiIntensity]}
      />
      <directionalLight
        position={[4.5, 7, 5.5]}
        intensity={cfg.keyIntensity}
        color={cfg.keyColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0005}
      />
      <directionalLight
        position={[-4, 3, -3]}
        intensity={0.65}
        color={cfg.rimColor}
      />

      {/* Ground shadow catcher */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <shadowMaterial transparent opacity={cfg.shadowOpacity} />
      </mesh>
    </>
  );
}
