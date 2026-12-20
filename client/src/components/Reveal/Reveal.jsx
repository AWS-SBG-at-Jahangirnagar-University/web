import { useScrollReveal } from '../../hooks/useScrollReveal';
import { cn } from '../../lib/cn';

export function Reveal({ children, delay = 0, className = '' }) {
  const { ref, visible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn('reveal-item', visible && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}
