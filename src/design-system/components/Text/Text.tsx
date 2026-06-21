import { ElementType, forwardRef } from 'react';
import { typographyClass, weightClass, TypographyVariant } from '@/design-system/tokens';
import { TextProps } from './Text.types';

const defaultTag: Record<TypographyVariant, ElementType> = {
  display1: 'h1', display2: 'h1',
  title1: 'h1', title2: 'h2', title3: 'h3',
  heading1: 'h4', heading2: 'h5',
  headline1: 'h6', headline2: 'h6',
  body1: 'p', body2: 'p',
  label1: 'span', label2: 'span',
  caption1: 'span', caption2: 'span',
};

const readingVariants = new Set(['body1', 'body2', 'label1']);

export const Text = forwardRef<HTMLElement, TextProps>(
  (
    {
      variant = 'body1',
      weight = 'regular',
      reading = false,
      as,
      color,
      className = '',
      style,
      children,
      ...props
    },
    ref
  ) => {
    const Tag = (as ?? defaultTag[variant]) as ElementType;

    const typeClass = reading && readingVariants.has(variant)
      ? `${typographyClass[variant]}-reading`
      : typographyClass[variant];

    return (
      <Tag
        ref={ref}
        className={[typeClass, weightClass[weight], className].filter(Boolean).join(' ')}
        style={color ? { color, ...style } : style}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Text.displayName = 'Text';
