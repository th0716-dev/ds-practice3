import { HTMLAttributes } from 'react';

export type BadgeVariant = 'positive' | 'cautionary' | 'negative' | 'neutral';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}
