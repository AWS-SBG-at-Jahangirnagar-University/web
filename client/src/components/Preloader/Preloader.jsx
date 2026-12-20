import { useEffect, useState } from 'react';
import { AwsWordmark } from '../BrandMark';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/cn';

/**
 * Exact 2.9s Cloud Canopy preloader sequence:
 * 0–200ms:    near-black --bg-void screen with faint 1px grid
 * 200–900ms:  JU emblem rises from bottom-center
 * 600–1350ms: AWS logo (left) and aws-sbg.png (right) slide in from opposite sides
 * 1000–1600ms: center two-line bold text fades in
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
        {/* Desktop: [AWS Logo]  Center Text  [aws-sbg.png] | Mobile: logos stacked above text */}
        <div className="flex w-full flex-col items-center justify-center gap-6 md:flex-row md:gap-8">
          {/* Mobile logo row */}
          <div className="flex items-center gap-5 md:hidden">
            <div className="preloader-tile-left flex h-12 w-12 items-center justify-center">
              <AwsWordmark className="h-12 w-12" />
            </div>
            <div className="preloader-tile-right flex h-12 w-12 items-center justify-center">
              <img
                src="/assets/aws-sbg.png"
                alt="AWS Student Builder Group at Jahangirnagar University"
                className="h-12 w-12 object-contain"
              />
            </div>
          </div>

          {/* Desktop left tile: aws-logo.svg (no leaf, no white border) */}
          <div className="preloader-tile-left hidden h-16 w-16 shrink-0 items-center justify-center md:flex">
            <AwsWordmark className="h-16 w-16" />
          </div>

          {/* Center text: two lines, same size */}
          <div className="preloader-center-text text-center">
            <p className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-ivory md:text-[36px]">
              AWS Student Builder Group
            </p>
            <p className="mt-1 text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-ivory md:text-[36px]">
              at Jahangirnagar University
            </p>
          </div>

          {/* Desktop right tile: aws-sbg.png (no white border, no background box) */}
          <div className="preloader-tile-right hidden h-16 w-16 shrink-0 items-center justify-center md:flex">
            <img
              src="/assets/aws-sbg.png"
              alt="AWS Student Builder Group at Jahangirnagar University"
              className="h-16 w-16 object-contain"
            />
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

      {/* Bottom-center JU emblem (200–900ms riseSettle, no AWS wordmark, no tagline) */}
      <div className="preloader-wordmark flex items-center justify-center pb-2">
        <img
          src="/assets/JU_logo.png"
          alt="Jahangirnagar University"
          className="h-14 w-auto object-contain md:h-16"
        />
      </div>
    </div>
  );
}
