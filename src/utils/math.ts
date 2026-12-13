export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function damp(
  current: number,
  target: number,
  lambda: number,
  delta: number,
): number {
  return lerp(current, target, 1 - Math.exp(-lambda * Math.min(delta, 0.1)));
}

export interface SectionBlend {
  index: number;
  nextIndex: number;
  t: number;
}

/**
 * Maps normalized global scroll progress [0..1] to the current section index,
 * next section index, and smoothstepped interpolation factor [0..1].
 */
export function getSectionBlend(
  progress: number,
  sectionCount: number,
): SectionBlend {
  if (sectionCount <= 1) {
    return { index: 0, nextIndex: 0, t: 0 };
  }
  const scaled = clamp(progress, 0, 1) * (sectionCount - 1);
  const index = Math.min(sectionCount - 2, Math.floor(scaled));
  const nextIndex = index + 1;
  const rawT = scaled - index;
  const t = rawT * rawT * (3 - 2 * rawT);
  return { index, nextIndex, t };
}
