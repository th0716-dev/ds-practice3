/** Effects 토큰 – CSS 변수 이름 레퍼런스 */

export const shadowTokens = {
  normal:    'var(--shadow-normal)',
  emphasize: 'var(--shadow-emphasize)',
  strong:    'var(--shadow-strong)',
  heavy:     'var(--shadow-heavy)',
} as const;

export type ShadowToken = keyof typeof shadowTokens;
