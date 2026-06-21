import { BadgeProps } from './Badge.types';

const variantStyles: Record<string, { color: string; bg: string }> = {
  positive:   { color: 'var(--color-status-positive)',   bg: 'var(--primitive-green-95)' },
  cautionary: { color: 'var(--color-status-cautionary)', bg: 'var(--primitive-orange-95)' },
  negative:   { color: 'var(--color-status-negative)',   bg: 'var(--primitive-red-95)' },
  neutral:    { color: 'var(--color-label-neutral)',     bg: 'var(--color-fill-normal)' },
};

const sizeStyles = {
  sm: 'px-1.5 py-0.5 type-label2 font-semibold',
  md: 'px-2 py-1 type-label1 font-semibold',
};

export function Badge({
  variant = 'neutral',
  size = 'md',
  className = '',
  style,
  children,
  ...props
}: BadgeProps) {
  const { color, bg } = variantStyles[variant];

  return (
    <span
      className={[
        'inline-flex items-center rounded-md',
        sizeStyles[size],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ color, backgroundColor: bg, ...style }}
      {...props}
    >
      {children}
    </span>
  );
}
