import { cn } from '../../lib/cn';

/**
 * Renders any Cloud Canopy block SVG (1.svg–10.svg) directly on a dark/transparent
 * tile surface with no white background box and no white border.
 */
export function CanopyTile({
  index = 1,
  size = 48,
  alt = '',
  className = '',
  decorative = true,
}) {
  const safeIndex = Math.min(10, Math.max(1, Number(index) || 1));

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-sharp bg-surface select-none',
        className
      )}
      style={{ width: size, height: size }}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <img
        src={`/assets/svg/${safeIndex}.svg`}
        alt={decorative ? '' : alt}
        draggable={false}
        className="h-full w-full object-cover"
        loading="eager"
      />
    </span>
  );
}
