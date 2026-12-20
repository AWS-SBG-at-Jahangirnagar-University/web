import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

const variantClasses = {
  primary:
    'btn-primary-canopy border border-canopy-green bg-canopy-green text-void hover:bg-canopy-green',
  orange:
    'border border-canopy-orange bg-canopy-orange text-void hover:bg-[#ffad33] hover:-translate-y-0.5',
  secondary:
    'border border-line bg-transparent text-ivory hover:border-ivory hover:bg-ivory hover:text-void',
  inverse:
    'border border-void bg-void text-ivory hover:bg-surface-2 hover:-translate-y-0.5',
  'inverse-outline':
    'border border-void/40 bg-transparent text-void hover:border-void hover:bg-void hover:text-ivory',
};

const baseClasses =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sharp px-5 py-2.5 font-mono text-[13px] font-medium tracking-[0.02em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50';

export function Button({
  children,
  variant = 'primary',
  to,
  href,
  external = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = cn(baseClasses, variantClasses[variant] || variantClasses.primary, className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
