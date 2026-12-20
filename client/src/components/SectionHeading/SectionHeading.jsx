import { cn } from '../../lib/cn';

const dotColorMap = {
  green: 'bg-canopy-green',
  cyan: 'bg-canopy-cyan',
  orange: 'bg-canopy-orange',
  purple: 'bg-canopy-purple',
  pink: 'bg-canopy-pink',
};

export function SectionHeading({
  kicker,
  title,
  description,
  dotColor = 'green',
  as: Tag = 'h2',
  align = 'left',
  className = '',
  titleClassName = '',
}) {
  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {kicker && (
        <p
          className={cn(
            'mb-3 inline-flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-muted',
            align === 'center' && 'justify-center'
          )}
        >
          <span
            className={cn('inline-block h-1.5 w-1.5 shrink-0', dotColorMap[dotColor] || dotColorMap.green)}
            aria-hidden="true"
          />
          <span>{kicker}</span>
        </p>
      )}
      <Tag
        className={cn(
          'text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-ivory sm:text-[40px]',
          titleClassName
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            'mt-4 text-[16px] leading-[1.65] text-muted',
            align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
