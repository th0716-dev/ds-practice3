import { ElementType, HTMLAttributes } from 'react';
import { TypographyVariant, TypographyWeight } from '@/design-system/tokens';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  /** Body/Label 계열의 넓은 줄간격 모드 */
  reading?: boolean;
  /** 렌더링할 HTML 태그 (기본값은 variant에서 자동 추론) */
  as?: ElementType;
  /** CSS 변수를 사용한 색상 (예: 'var(--color-label-normal)') */
  color?: string;
}
