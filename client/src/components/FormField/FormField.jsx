import { cn } from '../../lib/cn';

const inputBase =
  'paper-input w-full rounded-input border border-[#C6CFC8] bg-white px-3.5 py-2.5 text-[15px] text-void placeholder:text-[#66736A] transition-colors';

export function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  required = false,
  placeholder,
  rows = 4,
  options = [],
  hint,
  className = '',
  autoComplete,
  inputMode,
  max,
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('space-y-1.5', className)}>
      <label
        htmlFor={id}
        className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-void/80"
      >
        {label}
        {required && (
          <span className="ml-1 text-[#C81E5A]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {type === 'textarea' ? (
        <textarea
          id={id}
          name={id}
          rows={rows}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={cn(inputBase, 'resize-y leading-[1.6]', error && 'paper-input-error')}
        />
      ) : type === 'select' ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={cn(inputBase, 'min-h-[44px]', error && 'paper-input-error')}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          max={max}
          aria-required={required ? 'true' : undefined}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={cn(inputBase, 'min-h-[44px]', error && 'paper-input-error')}
        />
      )}

      {hint && !error && (
        <p id={hintId} className="font-mono text-[11px] text-[#525F56]">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="font-mono text-[11px] font-medium text-[#C81E5A]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ConsentCheckbox({ id, checked, onChange, error, required = false, children }) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'paper-input mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border border-[#8E9B91] accent-[#050706]',
            error && 'paper-input-error'
          )}
        />
        <span className="text-[13px] leading-[1.55] text-void/85">{children}</span>
      </label>
      {error && (
        <p id={errorId} role="alert" className="font-mono text-[11px] font-medium text-[#C81E5A]">
          {error}
        </p>
      )}
    </div>
  );
}
