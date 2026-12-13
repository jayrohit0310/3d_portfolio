import { useEffect, useState } from "react";

export interface DeviceCapability {
  isLowEnd: boolean;
  hasWebGL: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

function detectLowEndDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
  const saveData =
    (navigator as { connection?: { saveData?: boolean } }).connection
      ?.saveData === true;
  return cores <= 2 || memory <= 2 || saveData;
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>(() => ({
    isLowEnd: detectLowEndDevice(),
    hasWebGL: detectWebGL(),
  }));

  useEffect(() => {
    setCapability({
      isLowEnd: detectLowEndDevice(),
      hasWebGL: detectWebGL(),
    });
  }, []);

  return capability;
}
