/** CSS variable 이름 레퍼런스. 실제 값은 CSS 파일에서 관리됨. */

export const primitiveColorVars = {
  common: { 0: '--primitive-common-0', 100: '--primitive-common-100' },
  blue: {
    10: '--primitive-blue-10', 20: '--primitive-blue-20', 30: '--primitive-blue-30',
    40: '--primitive-blue-40', 45: '--primitive-blue-45', 50: '--primitive-blue-50',
    55: '--primitive-blue-55', 60: '--primitive-blue-60', 65: '--primitive-blue-65',
    70: '--primitive-blue-70', 80: '--primitive-blue-80', 90: '--primitive-blue-90',
    95: '--primitive-blue-95', 99: '--primitive-blue-99',
  },
  coolNeutral: {
    5: '--primitive-cool-neutral-5', 7: '--primitive-cool-neutral-7',
    10: '--primitive-cool-neutral-10', 15: '--primitive-cool-neutral-15',
    17: '--primitive-cool-neutral-17', 20: '--primitive-cool-neutral-20',
    22: '--primitive-cool-neutral-22', 23: '--primitive-cool-neutral-23',
    25: '--primitive-cool-neutral-25', 30: '--primitive-cool-neutral-30',
    40: '--primitive-cool-neutral-40', 50: '--primitive-cool-neutral-50',
    60: '--primitive-cool-neutral-60', 70: '--primitive-cool-neutral-70',
    80: '--primitive-cool-neutral-80', 90: '--primitive-cool-neutral-90',
    95: '--primitive-cool-neutral-95', 96: '--primitive-cool-neutral-96',
    97: '--primitive-cool-neutral-97', 98: '--primitive-cool-neutral-98',
    99: '--primitive-cool-neutral-99',
  },
} as const;

/** 컴포넌트에서 사용할 시맨틱 CSS 변수 이름. `var()` 없이 이름만 반환. */
export const colorTokens = {
  primary: {
    normal: 'var(--color-primary-normal)',
    strong: 'var(--color-primary-strong)',
    heavy:  'var(--color-primary-heavy)',
  },
  label: {
    normal:    'var(--color-label-normal)',
    strong:    'var(--color-label-strong)',
    neutral:   'var(--color-label-neutral)',
    alt:       'var(--color-label-alt)',
    assistive: 'var(--color-label-assistive)',
    disable:   'var(--color-label-disable)',
  },
  background: {
    normal:      'var(--color-bg-normal)',
    normalAlt:   'var(--color-bg-normal-alt)',
    elevated:    'var(--color-bg-elevated)',
    elevatedAlt: 'var(--color-bg-elevated-alt)',
  },
  interaction: {
    inactive: 'var(--color-interaction-inactive)',
    disable:  'var(--color-interaction-disable)',
  },
  line: {
    normal:       'var(--color-line-normal)',
    neutral:      'var(--color-line-neutral)',
    alt:          'var(--color-line-alt)',
    strong:       'var(--color-line-strong)',
    solidNormal:  'var(--color-line-solid-normal)',
    solidNeutral: 'var(--color-line-solid-neutral)',
    solidAlt:     'var(--color-line-solid-alt)',
    solidStrong:  'var(--color-line-solid-strong)',
  },
  fill: {
    normal: 'var(--color-fill-normal)',
    strong: 'var(--color-fill-strong)',
    alt:    'var(--color-fill-alt)',
  },
  status: {
    positive:   'var(--color-status-positive)',
    cautionary: 'var(--color-status-cautionary)',
    negative:   'var(--color-status-negative)',
  },
  static: {
    white: 'var(--color-static-white)',
    black: 'var(--color-static-black)',
  },
  material: {
    dimmer: 'var(--color-material-dimmer)',
  },
  inverse: {
    primary: 'var(--color-inverse-primary)',
    bg:      'var(--color-inverse-bg)',
    label:   'var(--color-inverse-label)',
  },
  accent: {
    bg: {
      lime: 'var(--color-accent-bg-lime)', cyan: 'var(--color-accent-bg-cyan)',
      lightBlue: 'var(--color-accent-bg-light-blue)', violet: 'var(--color-accent-bg-violet)',
      purple: 'var(--color-accent-bg-purple)', pink: 'var(--color-accent-bg-pink)',
      redOrange: 'var(--color-accent-bg-red-orange)',
    },
    fg: {
      red: 'var(--color-accent-fg-red)', redOrange: 'var(--color-accent-fg-red-orange)',
      orange: 'var(--color-accent-fg-orange)', lime: 'var(--color-accent-fg-lime)',
      green: 'var(--color-accent-fg-green)', cyan: 'var(--color-accent-fg-cyan)',
      lightBlue: 'var(--color-accent-fg-light-blue)', blue: 'var(--color-accent-fg-blue)',
      violet: 'var(--color-accent-fg-violet)', purple: 'var(--color-accent-fg-purple)',
      pink: 'var(--color-accent-fg-pink)',
    },
  },
} as const;

export type ColorTokenKey = keyof typeof colorTokens;
