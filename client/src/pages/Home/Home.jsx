import { useCallback, useRef, useState } from 'react';
import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { Reveal } from '../../components/Reveal';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import {
  brandCopy,
  globalCommunityCopy,
  heroMetrics,
  welcomeParagraphs,
  whatWeDo,
} from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/cn';

const FIELD_TILES = [
  { id: 't6', svg: 6, x: 18, y: 20, size: 78, rotate: -3 },
  { id: 't1', svg: 1, x: 54, y: 14, size: 72, rotate: 2 },
  { id: 't2', svg: 2, x: 76, y: 36, size: 68, rotate: -2 },
  { id: 't4', svg: 4, x: 38, y: 46, size: 82, rotate: 1 },
  { id: 't8', svg: 8, x: 14, y: 66, size: 68, rotate: 3 },
  { id: 't3', svg: 3, x: 64, y: 68, size: 74, rotate: -3 },
  { id: 't7', svg: 7, x: 44, y: 78, size: 58, rotate: 2 },
];

const MOBILE_TILES = [6, 1, 2];

function CanopyTileField() {
  const reducedMotion = useReducedMotion();
  const fieldRef = useRef(null);
  const dragState = useRef(null);
  const [offsets, setOffsets] = useState({});
  const [draggingId, setDraggingId] = useState(null);

  const updateOffset = useCallback((id, next) => {
    setOffsets((prev) => ({
      ...prev,
      [id]: next,
    }));
  }, []);

  const handlePointerDown = (event, tile) => {
    if (reducedMotion || !fieldRef.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const current = offsets[tile.id] || { dx: 0, dy: 0 };
    dragState.current = {
      id: tile.id,
      startX: event.clientX,
      startY: event.clientY,
      originX: current.dx,
      originY: current.dy,
    };
    setDraggingId(tile.id);
  };

  const handlePointerMove = (event) => {
    const active = dragState.current;
    if (!active || !fieldRef.current) return;
    const rect = fieldRef.current.getBoundingClientRect();
    const maxShiftX = Math.max(80, rect.width * 0.28);
    const maxShiftY = Math.max(80, rect.height * 0.28);

    const dx = Math.max(-maxShiftX, Math.min(maxShiftX, active.originX + (event.clientX - active.startX)));
    const dy = Math.max(-maxShiftY, Math.min(maxShiftY, active.originY + (event.clientY - active.startY)));
    updateOffset(active.id, { dx, dy });
  };

  const handlePointerUp = (event) => {
    const active = dragState.current;
    if (!active) return;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const settledId = active.id;
    dragState.current = null;
    setDraggingId(null);
    // Calm damped settle back to anchor position
    updateOffset(settledId, { dx: 0, dy: 0 });
  };

  const handleKeyDown = (event, tile) => {
    if (reducedMotion) return;
    const step = 12;
    const current = offsets[tile.id] || { dx: 0, dy: 0 };

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      updateOffset(tile.id, { dx: Math.max(-64, current.dx - step), dy: current.dy });
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      updateOffset(tile.id, { dx: Math.min(64, current.dx + step), dy: current.dy });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      updateOffset(tile.id, { dx: current.dx, dy: Math.max(-64, current.dy - step) });
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      updateOffset(tile.id, { dx: current.dx, dy: Math.min(64, current.dy + step) });
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      updateOffset(tile.id, { dx: 0, dy: 0 });
    }
  };

  return (
    <div className="relative flex flex-col border border-line bg-forest">
      {/* Top rule strip */}
      <div className="flex items-center justify-between border-b border-line-soft px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          <span className="h-1.5 w-1.5 bg-canopy-cyan" aria-hidden="true" />
          Canopy Field
        </span>
        <span className="hidden font-mono text-[11px] tracking-[0.06em] text-muted md:inline">
          drag · release · settle
        </span>
        <span className="font-mono text-[11px] text-muted md:hidden">03 motifs</span>
      </div>

      {/* Mobile static 3-tile row */}
      <div className="flex items-center justify-center gap-4 px-5 py-10 canopy-grid-subtle md:hidden">
        {MOBILE_TILES.map((svgIndex) => (
          <CanopyTile key={svgIndex} index={svgIndex} size={76} />
        ))}
      </div>

      {/* Desktop interactive draggable tile field */}
      <div
        ref={fieldRef}
        className="relative hidden h-[400px] w-full overflow-hidden canopy-grid-subtle md:block lg:h-[440px]"
        aria-label="Interactive Cloud Canopy tile field. Drag tiles or use arrow keys to nudge and press Enter to settle."
      >
        {/* Crosshair center rules */}
        <span
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 border border-canopy-green/60 bg-forest"
          aria-hidden="true"
        />

        {FIELD_TILES.map((tile) => {
          const offset = offsets[tile.id] || { dx: 0, dy: 0 };
          const isDragging = draggingId === tile.id;

          return (
            <button
              key={tile.id}
              type="button"
              onPointerDown={(e) => handlePointerDown(e, tile)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(e) => handleKeyDown(e, tile)}
              aria-label={`Canopy motif tile ${tile.svg}. Drag or use arrow keys to move, Enter to settle.`}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 touch-none rounded-sharp focus-visible:outline-offset-4',
                isDragging ? 'z-30 cursor-grabbing' : 'z-10 cursor-grab hover:z-20'
              )}
              style={{
                left: `${tile.x}%`,
                top: `${tile.y}%`,
                transform: `translate(calc(-50% + ${offset.dx}px), calc(-50% + ${offset.dy}px)) rotate(${
                  isDragging ? 0 : tile.rotate
                }deg)`,
                transition:
                  isDragging || reducedMotion
                    ? 'none'
                    : 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <CanopyTile index={tile.svg} size={tile.size} />
            </button>
          );
        })}
      </div>

      {/* Bottom coordinate caption */}
      <div className="flex items-center justify-between border-t border-line-soft px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        <span>JU · Savar, Dhaka</span>
        <span>23.8825° N · 90.2671° E</span>
      </div>
    </div>
  );
}

export function Home() {
  return (
    <>
      <Seo path="/" description={brandCopy.supportingLine} />

      {/* HERO */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
                <span className="h-1.5 w-1.5 shrink-0 bg-canopy-green" aria-hidden="true" />
                <span>{brandCopy.kicker}</span>
              </p>

              <h1 className="mt-5 text-[40px] font-semibold leading-[1.03] tracking-[-0.03em] text-ivory sm:text-[56px] lg:text-[72px]">
                {brandCopy.tagline}
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-muted sm:text-[18px]">
                {brandCopy.supportingLine}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/join" variant="primary">
                  <span>Join us</span>
                  <span aria-hidden="true">↗</span>
                </Button>
                <Button to="/events" variant="secondary">
                  <span>Explore events</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CanopyTileField />
            </div>
          </div>
        </div>

        {/* Metrics strip */}
        <div className="border-t border-line bg-forest">
          <div className="canopy-container">
            <dl className="grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
              {heroMetrics.map((metric, idx) => (
                <div
                  key={metric.value}
                  className={cn(
                    'px-4 py-6 first:pl-0 sm:px-6',
                    idx >= 2 && 'border-t border-line sm:border-t-0',
                    idx % 2 === 1 && 'border-l border-line sm:border-l-0'
                  )}
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {metric.label}
                  </dt>
                  <dd className="mt-1.5 text-[24px] font-semibold tracking-[-0.025em] text-ivory md:text-[28px]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* WELCOME TO OUR WORKSPACE */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-16 md:py-24">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                kicker="Field Notebook"
                title="Welcome to our workspace."
                dotColor="green"
              />
            </div>

            <div className="space-y-5 lg:col-span-8">
              {welcomeParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={cn(
                    'leading-[1.7]',
                    idx === 0
                      ? 'font-mono text-[13px] uppercase tracking-[0.1em] text-canopy-green'
                      : idx === welcomeParagraphs.length - 1
                        ? 'text-[19px] font-medium text-ivory'
                        : 'text-[16px] text-muted md:text-[17px]'
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="border-b border-line bg-forest">
        <div className="canopy-container py-16 md:py-24">
          <Reveal>
            <SectionHeading
              kicker="What we do"
              title="Four pillars of building together."
              dotColor="cyan"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whatWeDo.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 70}>
                <article className="group flex h-full flex-col justify-between border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-ivory/50">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[13px] font-medium text-muted">
                        {item.index}
                      </span>
                      <CanopyTile index={item.tile} size={44} />
                    </div>
                    <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART OF A GLOBAL COMMUNITY */}
      <section className="relative overflow-hidden border-b border-line bg-void">
        {/* Sparingly used organic contour motif */}
        <svg
          viewBox="0 0 800 320"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[320px] w-[720px] -translate-y-1/2 opacity-25"
        >
          <path
            d="M40 240C180 120 320 290 480 170C620 65 700 130 780 60"
            stroke="#48CAE4"
            strokeWidth="1.2"
          />
          <path
            d="M20 270C170 150 330 315 500 195C630 100 710 160 790 95"
            stroke="#66E84B"
            strokeWidth="1"
          />
          <path
            d="M60 210C190 95 310 260 460 145C600 40 690 100 770 30"
            stroke="#27352C"
            strokeWidth="1"
          />
        </svg>

        <div className="canopy-container relative py-16 md:py-24">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
                <span className="h-1.5 w-1.5 bg-canopy-cyan" aria-hidden="true" />
                <span>Part of a global community</span>
              </p>
              <blockquote className="border-l-2 border-canopy-green pl-6 text-[20px] font-medium leading-[1.5] tracking-[-0.015em] text-ivory sm:text-[24px] md:text-[26px]">
                {globalCommunityCopy}
              </blockquote>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-4">
              <div className="border border-line bg-surface p-5">
                <p className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-canopy-green md:text-[48px]">
                  600+
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Colleges & universities
                </p>
              </div>
              <div className="border border-line bg-surface p-5">
                <p className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-canopy-cyan md:text-[48px]">
                  63
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Countries worldwide
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-forest">
        <div className="canopy-container py-16 md:py-24">
          <Reveal className="flex flex-col justify-between gap-8 border border-line bg-surface p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="h-1.5 w-1.5 bg-canopy-orange" aria-hidden="true" />
                <span>Next step</span>
              </p>
              <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-ivory sm:text-[40px]">
                Let&apos;s build the future, together.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button to="/join" variant="orange">
                <span>Join Us</span>
                <span aria-hidden="true">↗</span>
              </Button>
              <Button to="/contact" variant="secondary">
                <span>Contact</span>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
