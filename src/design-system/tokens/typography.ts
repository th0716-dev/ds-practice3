/** Typography 토큰 – CSS class 이름과 CSS 변수 이름 레퍼런스 */

export type TypographyVariant =
  | 'display1' | 'display2'
  | 'title1' | 'title2' | 'title3'
  | 'heading1' | 'heading2'
  | 'headline1' | 'headline2'
  | 'body1' | 'body2'
  | 'label1' | 'label2'
  | 'caption1' | 'caption2';

export type TypographyWeight = 'regular' | 'medium' | 'semibold' | 'bold';

/** CSS class 이름 매핑 (typography.css의 @layer components 클래스) */
export const typographyClass: Record<TypographyVariant, string> = {
  display1:  'type-display1',
  display2:  'type-display2',
  title1:    'type-title1',
  title2:    'type-title2',
  title3:    'type-title3',
  heading1:  'type-heading1',
  heading2:  'type-heading2',
  headline1: 'type-headline1',
  headline2: 'type-headline2',
  body1:     'type-body1',
  body2:     'type-body2',
  label1:    'type-label1',
  label2:    'type-label2',
  caption1:  'type-caption1',
  caption2:  'type-caption2',
} as const;

export const weightClass: Record<TypographyWeight, string> = {
  regular:  'font-regular',
  medium:   'font-medium',
  semibold: 'font-semibold',
  bold:     'font-bold',
} as const;

/** 픽셀 기준 fontSize (참조용) */
export const typographyScale: Record<TypographyVariant, number> = {
  display1: 56, display2: 40,
  title1: 36, title2: 28, title3: 24,
  heading1: 22, heading2: 20,
  headline1: 18, headline2: 17,
  body1: 16, body2: 15,
  label1: 14, label2: 13,
  caption1: 12, caption2: 11,
} as const;
