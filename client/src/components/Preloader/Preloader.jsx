import { useEffect, useState } from 'react';
import { AwsWordmark } from '../BrandMark';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/cn';

/**
 * Left preloader tile: Leaf-Vein Grid (green / teal Cloud Canopy emblem)
 */
function LeafVeinTile() {
  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sharp border border-canopy-green/40 bg-[#082218] md:h-16 md:w-16"
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-9 w-9 md:h-11 md:w-11" fill="none">
        <path
          d="M12 52C12 28 28 12 52 12C52 36 36 52 12 52Z"
          fill="#083D4D"
          stroke="#66E84B"
          strokeWidth="2"
        />
        <path d="M12 52L52 12" stroke="#66E84B" strokeWidth="2" />
        <path d="M22 42V24M32 32V16M22 42H40M32 32H48" stroke="#66E84B" strokeWidth="1.5" strokeOpacity="0.85" />
        <rect x="30" y="30" width="4" height="4" fill="#F4F7F1" />
      </svg>
    </div>
  );
}

/**
 * Right preloader tile: Cloud-Contour (cyan / purple Cloud Canopy emblem)
 */
function CloudContourTile() {
  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sharp border border-canopy-cyan/40 bg-[#0B1824] md:h-16 md:w-16"
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-9 w-9 md:h-11 md:w-11" fill="none">
        <path
          d="M14 44C14 35.163 21.163 28 30 28C32.2 21.5 38.3 17 45.5 17C50 17 53 20 53 24.5C53 31 49.5 44 37 44H14Z"
          stroke="#48CAE4"
          strokeWidth="2"
        />
        <path
          d="M10 38C15 26 26 22 36 26C44 29 48 25 54 19"
          stroke="#A747F5"
          strokeWidth="1.75"
          strokeOpacity="0.9"
        />
        <path
          d="M12 50C22 46 34 52 52 46"
          stroke="#48CAE4"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
        <rect x="28" y="26" width="4" height="4" fill="#A747F5" />
      </svg>
    </div>
  );
}

/**
 * Exact 2.9s Cloud Canopy preloader sequence:
 * 0–200ms:   near-black --bg-void screen with faint 1px grid
 * 200–900ms: AWS wordmark rises from bottom-center
 * 600–1350ms: two square Cloud Canopy emblem tiles slide from opposite sides
 * 1000–1600ms: center text fades in between tiles
 * 1350–1550ms: lockup holds steady
 * 1550–2500ms: horizontal strata line draws across full viewport width
 * 2500–2900ms: screen fades out (opacity 1→0, translateY -8px) and reveals Home
 */
export function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const exitDelay = reducedMotion ? 360 : 2500;
    const unmountDelay = reducedMotion ? 640 : 2920;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, exitDelay);

    const doneTimer = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, unmountDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, reducedMotion]);

  if (done) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-between bg-void canopy-grid-bg px-6 py-10',
        exiting && 'preloader-exit'
      )}
      aria-live="polite"
      aria-hidden={exiting ? 'true' : 'false'}
      role="status"
    >
      <span className="sr-only">Loading AWS Student Builder Group at Jahangirnagar University</span>

      {/* Top spacer for balanced vertical centering */}
      <div className="h-8 w-full" aria-hidden="true" />

      {/* Center lockup + full-width strata line */}
      <div className="flex w-full max-w-canopy flex-col items-center">
        {/* Desktop: [Left Tile]  Center Text  [Right Tile] | Mobile: tiles stacked above text */}
        <div className="flex w-full flex-col items-center justify-center gap-6 md:flex-row md:gap-8">
          {/* Mobile tile row */}
          <div className="flex items-center gap-4 md:hidden">
            <div className="preloader-tile-left">
              <LeafVeinTile />
            </div>
            <div className="preloader-tile-right">
              <CloudContourTile />
            </div>
          </div>

          {/* Desktop left tile */}
          <div className="preloader-tile-left hidden md:block">
            <LeafVeinTile />
          </div>

          {/* Center text */}
          <div className="preloader-center-text text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:text-[12px]">
              AWS SBG · JAHANGIRNAGAR UNIVERSITY
            </p>
            <p className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-ivory md:text-[38px]">
              Jahangirnagar University
            </p>
          </div>

          {/* Desktop right tile */}
          <div className="preloader-tile-right hidden md:block">
            <CloudContourTile />
          </div>
        </div>

        {/* Full-viewport horizontal strata line (1550–2500ms) */}
        <div className="relative mt-10 w-screen overflow-hidden px-0" aria-hidden="true">
          <svg
            viewBox="0 0 1200 4"
            preserveAspectRatio="none"
            className="block h-[2px] w-full"
          >
            <line
              x1="0"
              y1="2"
              x2="1200"
              y2="2"
              stroke="#27352C"
              strokeWidth="2"
              className="preloader-strata-path"
            />
            <line
              x1="460"
              y1="2"
              x2="740"
              y2="2"
              stroke="#48CAE4"
              strokeWidth="2"
              className="preloader-strata-path"
            />
          </svg>
        </div>
      </div>

      {/* Bottom-center AWS wordmark (200–900ms riseSettle) */}
      <div className="preloader-wordmark flex flex-col items-center gap-2 pb-2">
        <AwsWordmark className="h-11 w-11 md:h-12 md:w-12" />
      </div>
    </div>
  );
}
