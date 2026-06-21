import { forwardRef } from 'react';
import { ButtonProps } from './Button.types';

const variantStyles: Record<string, React.CSSProperties> = {
  primary: {
    backgroundColor: 'var(--color-primary-normal)',
    color: 'var(--color-static-white)',
  },
  secondary: {
    backgroundColor: 'var(--color-fill-normal)',
    color: 'var(--color-label-normal)',
  },
  outline: {
    backgroundColor: 'transparent',
    color: 'var(--color-label-normal)',
    border: '1px solid var(--color-line-solid-normal)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--color-label-normal)',
  },
  danger: {
    backgroundColor: 'var(--color-status-negative)',
    color: 'var(--color-static-white)',
  },
};

const sizeClass = {
  xs: 'h-7 px-2.5 gap-1 type-label2',
  sm: 'h-8 px-3 gap-1.5 type-label2',
  md: 'h-10 px-4 gap-2 type-label1',
  lg: 'h-11 px-5 gap-2 type-body2',
  xl: 'h-12 px-6 gap-2.5 type-body1',
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      isFullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      className = '',
      style,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={[
          'inline-flex items-center justify-center font-semibold rounded-lg',
          'transition-colors duration-150 cursor-pointer',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-40',
          sizeClass[size],
          isFullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          ...variantStyles[variant],
          outlineColor: 'var(--color-primary-normal)',
          ...style,
        }}
        {...props}
      >
        {isLoading ? (
          <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
