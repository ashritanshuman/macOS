export interface GenieTargets {
  winX: number;
  winY: number;
  winW: number;
  winH: number;
  dockCenterX: number;
  dockCenterY: number;
}

export interface GenieFrameStyle {
  clipPath: string;
  transform: string;
  transformOrigin: string;
  opacity: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeInCubic(t: number): number {
  return t * t * t;
}

function cubicBezier(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const u = 1 - t;
  return (
    u * u * u * p0 +
    3 * u * u * t * p1 +
    3 * u * t * t * p2 +
    t * t * t * p3
  );
}

/**
 * Computes a single frame of the macOS Genie effect at progress p in [0, 1].
 * p = 0: full resting window
 * p = 1: funneled down into the target Dock icon
 */
export function computeGenieFrame(
  p: number,
  targets: GenieTargets,
  mode: 'genie' | 'scale' = 'genie'
): GenieFrameStyle {
  const progress = clamp01(p);
  const { winX, winY, winW, winH, dockCenterX, dockCenterY } = targets;

  if (progress <= 0.001) {
    return {
      clipPath: 'none',
      transform: 'translate3d(0px, 0px, 0px) scale(1, 1)',
      transformOrigin: 'center bottom',
      opacity: 1,
    };
  }

  if (mode === 'scale') {
    const winCenterX = winX + winW / 2;
    const winCenterY = winY + winH / 2;
    const dx = (dockCenterX - winCenterX) * progress;
    const dy = (dockCenterY - winCenterY) * progress;
    const scale = lerp(1, 0.1, progress);
    const opacity = progress < 0.72 ? 1 : clamp01(1 - (progress - 0.72) / 0.28);
    return {
      clipPath: 'none',
      transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) scale(${scale.toFixed(3)})`,
      transformOrigin: 'center center',
      opacity,
    };
  }

  // Keep neck anchor within window bounds so the Bezier curve never clips at edges
  const pad = Math.min(48, winW * 0.25);
  const neckX = Math.max(pad, Math.min(winW - pad, dockCenterX - winX));

  // Phase 1: bottom pinches inward into a curved neck; Phase 2: funnel slides into Dock
  const pinch = easeInOutCubic(clamp01(progress / 0.48));
  const topNarrow = easeInCubic(clamp01((progress - 0.14) / 0.86));
  const drop = easeInOutCubic(clamp01((progress - 0.16) / 0.84));

  const botHalf = lerp(winW / 2, 22, pinch);
  const botCenter = lerp(winW / 2, neckX, pinch);
  const botLeftX = Math.max(0, botCenter - botHalf);
  const botRightX = Math.min(winW, botCenter + botHalf);

  const topHalf = lerp(winW / 2, 72, topNarrow);
  const topCenter = lerp(winW / 2, neckX, topNarrow);
  const topLeftX = Math.max(0, topCenter - topHalf);
  const topRightX = Math.min(winW, topCenter + topHalf);

  // Sample cubic Bezier curves along left & right edges
  const steps = 12;
  const leftPoints: string[] = [];
  const rightPoints: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = (t * 100).toFixed(2);
    const lx = cubicBezier(topLeftX, topLeftX, botLeftX, botLeftX, t);
    const rx = cubicBezier(topRightX, topRightX, botRightX, botRightX, t);
    const lxPct = ((lx / winW) * 100).toFixed(2);
    const rxPct = ((rx / winW) * 100).toFixed(2);
    leftPoints.push(`${lxPct}% ${y}%`);
    rightPoints.unshift(`${rxPct}% ${y}%`);
  }

  const clipPath = `polygon(${leftPoints.join(', ')}, ${rightPoints.join(', ')})`;

  // Translate bottom neck directly into the Dock icon's center
  const tx = (dockCenterX - (winX + neckX)) * drop;
  const ty = (dockCenterY - (winY + winH)) * drop;
  const scaleX = lerp(1, 0.36, drop);
  const scaleY = lerp(1, 0.08, drop);
  const opacity = progress < 0.76 ? 1 : clamp01(1 - (progress - 0.76) / 0.24);

  return {
    clipPath,
    transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0px) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`,
    transformOrigin: `${neckX.toFixed(1)}px 100%`,
    opacity,
  };
}

export interface AnimateGenieOptions {
  element: HTMLElement;
  from: number;
  to: number;
  durationMs?: number;
  mode?: 'genie' | 'scale';
  targets: GenieTargets;
  onComplete?: () => void;
}

export function animateGenie({
  element,
  from,
  to,
  durationMs = 400,
  mode = 'genie',
  targets,
  onComplete,
}: AnimateGenieOptions): () => void {
  let rafId = 0;
  let cancelled = false;
  const startTime = performance.now();

  const applyFrame = (p: number) => {
    const frame = computeGenieFrame(p, targets, mode);
    element.style.clipPath = frame.clipPath;
    element.style.transform = frame.transform;
    element.style.transformOrigin = frame.transformOrigin;
    element.style.opacity = String(frame.opacity);
  };

  // Apply starting frame synchronously before first paint
  applyFrame(from);

  const tick = (now: number) => {
    if (cancelled) return;
    const rawT = clamp01((now - startTime) / durationMs);
    const easedT =
      to < from
        ? 1 - Math.pow(1 - rawT, 3)
        : easeInOutCubic(rawT);
    const p = lerp(from, to, easedT);
    applyFrame(p);

    if (rawT < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      if (to === 0) {
        element.style.clipPath = '';
        element.style.transform = '';
        element.style.transformOrigin = '';
        element.style.opacity = '1';
      }
      onComplete?.();
    }
  };

  rafId = requestAnimationFrame(tick);
  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
  };
}
