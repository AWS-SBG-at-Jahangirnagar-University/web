import { useEffect, useRef, useState } from 'react';
import { CanopyTile } from '../../components/CanopyTile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TILE_SPECS = [
  { id: 't6', svg: 6, sizeDesktop: 78, sizeMobile: 58, xFrac: 0.22, delay: 0.0, initRot: -8 },
  { id: 't1', svg: 1, sizeDesktop: 74, sizeMobile: 54, xFrac: 0.50, delay: 0.08, initRot: 6 },
  { id: 't2', svg: 2, sizeDesktop: 70, sizeMobile: 52, xFrac: 0.78, delay: 0.16, initRot: -5 },
  { id: 't4', svg: 4, sizeDesktop: 82, sizeMobile: 60, xFrac: 0.36, delay: 0.24, initRot: 7 },
  { id: 't8', svg: 8, sizeDesktop: 68, sizeMobile: 50, xFrac: 0.66, delay: 0.32, initRot: -6 },
  { id: 't3', svg: 3, sizeDesktop: 74, sizeMobile: 54, xFrac: 0.18, delay: 0.40, initRot: 5 },
  { id: 't7', svg: 7, sizeDesktop: 66, sizeMobile: 50, xFrac: 0.56, delay: 0.48, initRot: -4 },
];

const GRAVITY = 1120; // calm gravity (px/s^2)
const RESTITUTION = 0.38; // soft damped bounce
const AIR_DAMP = 0.992;
const FLOOR_FRICTION = 0.85;
const ANGULAR_DAMP = 0.93;
const MAX_THROW_SPEED = 950;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getTileSize(spec, width) {
  return width < 480 ? spec.sizeMobile : spec.sizeDesktop;
}

export function CanopyField({ active = true }) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const tileElsRef = useRef({});
  const bodiesRef = useRef([]);
  const rafRef = useRef(null);
  const startedRef = useRef(false);
  const elapsedRef = useRef(0);
  const dragRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Detect when hero container enters viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Run calm 2D drop + bounce + collision physics loop
  useEffect(() => {
    if (reducedMotion || !active || !inView) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const initBodies = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width || 420;
      bodiesRef.current = TILE_SPECS.map((spec, idx) => {
        const size = getTileSize(spec, width);
        const radius = size * 0.52;
        const jitter = ((idx % 2 === 0 ? 1 : -1) * (10 + idx * 3));
        const x = clamp(spec.xFrac * width + jitter, radius + 4, width - radius - 4);
        const y = -size - 24 - idx * 14;
        return {
          id: spec.id,
          size,
          radius,
          x,
          y,
          vx: (idx % 2 === 0 ? 1 : -1) * 18,
          vy: 0,
          rot: spec.initRot,
          vrot: (idx % 2 === 0 ? 1 : -1) * 28,
          delay: spec.delay,
          released: false,
          grabbed: false,
        };
      });
      elapsedRef.current = 0;
      startedRef.current = true;
    };

    if (!startedRef.current) {
      initBodies();
    }

    const applyDomTransform = (body) => {
      const el = tileElsRef.current[body.id];
      if (!el) return;
      el.style.width = `${body.size}px`;
      el.style.height = `${body.size}px`;
      el.style.transform = `translate3d(${body.x - body.size / 2}px, ${body.y - body.size / 2}px, 0) rotate(${body.rot}deg)`;
    };

    // Place initial off-screen positions immediately
    for (const body of bodiesRef.current) {
      applyDomTransform(body);
    }

    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      elapsedRef.current += dt;

      const rect = container.getBoundingClientRect();
      const width = rect.width || 420;
      const height = rect.height || 420;
      const bodies = bodiesRef.current;

      // Update sizes softly on viewport resize
      for (let i = 0; i < bodies.length; i += 1) {
        const nextSize = getTileSize(TILE_SPECS[i], width);
        if (bodies[i].size !== nextSize) {
          bodies[i].size = nextSize;
          bodies[i].radius = nextSize * 0.52;
        }
      }

      // Integrate forces
      for (const body of bodies) {
        if (!body.released) {
          if (elapsedRef.current >= body.delay) {
            body.released = true;
          } else {
            applyDomTransform(body);
            continue;
          }
        }

        if (body.grabbed) {
          applyDomTransform(body);
          continue;
        }

        body.vy += GRAVITY * dt;
        body.vx *= AIR_DAMP;
        body.vy *= AIR_DAMP;
        body.vrot *= ANGULAR_DAMP;

        body.x += body.vx * dt;
        body.y += body.vy * dt;
        body.rot += body.vrot * dt;

        // Invisible left/right walls
        if (body.x - body.radius < 0) {
          body.x = body.radius;
          body.vx = Math.abs(body.vx) * RESTITUTION;
          body.vrot += body.vy * 0.04;
        } else if (body.x + body.radius > width) {
          body.x = width - body.radius;
          body.vx = -Math.abs(body.vx) * RESTITUTION;
          body.vrot -= body.vy * 0.04;
        }

        // Invisible bottom floor
        if (body.y + body.radius > height) {
          body.y = height - body.radius;
          if (Math.abs(body.vy) < 42) {
            body.vy = 0;
          } else {
            body.vy = -Math.abs(body.vy) * RESTITUTION;
          }
          body.vx *= FLOOR_FRICTION;
          body.vrot *= 0.78;
          // Gently settle rotation near horizontal when nearly still
          if (Math.abs(body.vx) < 8 && Math.abs(body.vy) < 10) {
            body.rot *= 0.94;
          }
        }

        // Invisible top wall (only after tile has dropped inside the container)
        if (body.y > body.radius && body.y - body.radius < 0) {
          body.y = body.radius;
          body.vy = Math.abs(body.vy) * RESTITUTION;
        }
      }

      // Soft pairwise collision resolution (keeps blocks stacked organically)
      for (let i = 0; i < bodies.length; i += 1) {
        const a = bodies[i];
        if (!a.released) continue;

        for (let j = i + 1; j < bodies.length; j += 1) {
          const b = bodies[j];
          if (!b.released) continue;

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minDist = a.radius + b.radius + 2;
          const distSq = dx * dx + dy * dy;

          if (distSq > 0 && distSq < minDist * minDist) {
            const dist = Math.sqrt(distSq);
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;

            // Positional separation
            if (a.grabbed && !b.grabbed) {
              b.x += nx * overlap;
              b.y += ny * overlap;
            } else if (!a.grabbed && b.grabbed) {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
            } else {
              const half = overlap * 0.5;
              a.x -= nx * half;
              a.y -= ny * half;
              b.x += nx * half;
              b.y += ny * half;
            }

            // Velocity impulse exchange with soft restitution
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;

            if (velAlongNormal < 0) {
              const impulse = (-(1 + RESTITUTION) * velAlongNormal) * 0.5;
              if (!a.grabbed) {
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                a.vrot -= (nx * 14 - ny * 4) * Math.min(1, Math.abs(impulse) / 140);
              }
              if (!b.grabbed) {
                b.vx += impulse * nx;
                b.vy += impulse * ny;
                b.vrot += (nx * 14 - ny * 4) * Math.min(1, Math.abs(impulse) / 140);
              }
            }

            // Keep bodies inside container bounds after collision separation
            if (!a.grabbed) {
              a.x = clamp(a.x, a.radius, width - a.radius);
              a.y = Math.min(a.y, height - a.radius);
            }
            if (!b.grabbed) {
              b.x = clamp(b.x, b.radius, width - b.radius);
              b.y = Math.min(b.y, height - b.radius);
            }
          }
        }
      }

      for (const body of bodies) {
        applyDomTransform(body);
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [active, inView, reducedMotion]);

  const handlePointerDown = (event, id) => {
    if (reducedMotion || !containerRef.current) return;
    const body = bodiesRef.current.find((b) => b.id === id);
    if (!body) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = containerRef.current.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;

    body.released = true;
    body.grabbed = true;
    body.vx = 0;
    body.vy = 0;
    body.vrot = 0;

    dragRef.current = {
      id,
      offsetX: body.x - pointerX,
      offsetY: body.y - pointerY,
      lastX: pointerX,
      lastY: pointerY,
      lastTime: performance.now(),
      vx: 0,
      vy: 0,
    };

    event.currentTarget.style.zIndex = '30';
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || !containerRef.current) return;
    const body = bodiesRef.current.find((b) => b.id === drag.id);
    if (!body) return;

    const rect = containerRef.current.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max((now - drag.lastTime) / 1000, 0.008);

    const instVx = (pointerX - drag.lastX) / dt;
    const instVy = (pointerY - drag.lastY) / dt;
    drag.vx = drag.vx * 0.55 + instVx * 0.45;
    drag.vy = drag.vy * 0.55 + instVy * 0.45;
    drag.lastX = pointerX;
    drag.lastY = pointerY;
    drag.lastTime = now;

    body.x = clamp(pointerX + drag.offsetX, body.radius, rect.width - body.radius);
    body.y = clamp(pointerY + drag.offsetY, body.radius, rect.height - body.radius);
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const body = bodiesRef.current.find((b) => b.id === drag.id);
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    event.currentTarget.style.zIndex = '10';

    if (body) {
      body.grabbed = false;
      body.vx = clamp(drag.vx, -MAX_THROW_SPEED, MAX_THROW_SPEED);
      body.vy = clamp(drag.vy, -MAX_THROW_SPEED, MAX_THROW_SPEED);
      body.vrot = clamp(body.vx * 0.2, -160, 160);
    }
    dragRef.current = null;
  };

  const handleKeyDown = (event, id) => {
    if (reducedMotion) return;
    const body = bodiesRef.current.find((b) => b.id === id);
    if (!body) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      body.vx -= 220;
      body.vrot -= 45;
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      body.vx += 220;
      body.vrot += 45;
    } else if (event.key === 'ArrowUp' || event.key === ' ') {
      event.preventDefault();
      body.vy -= 360;
      body.vrot += (Math.random() > 0.5 ? 1 : -1) * 35;
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      body.vy += 200;
    }
  };

  // Reduced motion: tidy static grid inside the borderless area
  if (reducedMotion) {
    return (
      <div
        ref={containerRef}
        className="flex flex-wrap items-center justify-center gap-4"
        style={{ height: 'clamp(360px, 42vw, 540px)' }}
        aria-label="Cloud Canopy motif tiles"
      >
        {TILE_SPECS.map((spec) => (
          <CanopyTile key={spec.id} index={spec.svg} size={74} />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-transparent"
      style={{ height: 'clamp(360px, 42vw, 540px)' }}
      aria-label="Interactive Cloud Canopy blocks. Grab and drag any tile to toss it, or use arrow keys when focused."
    >
      {TILE_SPECS.map((spec) => (
        <button
          key={spec.id}
          ref={(el) => {
            tileElsRef.current[spec.id] = el;
          }}
          type="button"
          onPointerDown={(e) => handlePointerDown(e, spec.id)}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={(e) => handleKeyDown(e, spec.id)}
          aria-label={`Cloud Canopy block ${spec.svg}. Drag or press arrow keys to move.`}
          className="absolute left-0 top-0 z-10 cursor-grab select-none touch-none rounded-sharp p-0 active:cursor-grabbing focus-visible:outline-offset-4"
          style={{
            width: spec.sizeDesktop,
            height: spec.sizeDesktop,
            transform: `translate3d(-200px, -200px, 0)`,
            willChange: 'transform',
          }}
        >
          <CanopyTile
            index={spec.svg}
            size="100%"
            className="h-full w-full"
          />
        </button>
      ))}
    </div>
  );
}
