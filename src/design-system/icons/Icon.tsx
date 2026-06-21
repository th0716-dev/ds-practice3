import { SVGAttributes, forwardRef } from 'react';

export type IconSize = 12 | 16 | 20 | 24 | 28 | 32 | 40 | 48;

export interface IconProps extends SVGAttributes<SVGElement> {
  /** 아이콘 크기 (width = height) */
  size?: IconSize | number;
  /**
   * 아이콘 색상. CSS 변수 사용 권장.
   * 예: 'var(--color-label-normal)', 'var(--color-primary-normal)'
   * 미입력 시 currentColor를 상속받음.
   */
  color?: string;
  /** 접근성 레이블. 없으면 aria-hidden="true" 처리됨 */
  label?: string;
}

/**
 * 모든 아이콘 컴포넌트의 베이스 래퍼.
 *
 * 사용 예:
 * ```tsx
 * // 새 아이콘 추가 (src/design-system/icons/ChevronRightIcon.tsx)
 * export function ChevronRightIcon(props: IconProps) {
 *   return (
 *     <Icon {...props}>
 *       <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
 *     </Icon>
 *   );
 * }
 * ```
 */
export const Icon = forwardRef<SVGSVGElement, IconProps>(
  ({ size = 24, color, label, className = '', style, children, ...props }, ref) => {
    const isDecorative = !label;

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden={isDecorative ? 'true' : undefined}
        aria-label={label}
        role={label ? 'img' : undefined}
        className={className}
        style={{ color: color ?? 'currentColor', flexShrink: 0, ...style }}
        {...props}
      >
        {children}
      </svg>
    );
  }
);

Icon.displayName = 'Icon';
