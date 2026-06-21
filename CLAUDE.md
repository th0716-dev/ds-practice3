@AGENTS.md

# Wanted Design System – 참조 규칙

## 프로젝트 개요
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- 디자인 시스템 소스: Figma variables (`wanted variables.json`)
- 토큰 계층: **Primitive → Semantic → Component**

---

## 1. 토큰 계층 구조

```
src/design-system/tokens/css/
├── primitive.css       ← Atomic 팔레트 (--primitive-blue-50 등)
├── semantic.css        ← Theme 시맨틱 (--color-primary-normal 등)  Light/Dark 자동 전환
├── typography.css      ← 타이포그래피 변수 + @layer components 클래스
├── effects.css         ← 그림자 토큰 (--shadow-normal 등)
└── component-tokens.css ← Modal 사이즈, 플랫폼 토큰
```

**규칙: 컴포넌트에서는 반드시 semantic 변수를 사용한다. primitive 변수 직접 사용 금지.**

```tsx
// ✅ 올바른 사용
style={{ color: 'var(--color-label-normal)' }}

// ❌ 잘못된 사용 – primitive 직접 참조
style={{ color: 'var(--primitive-cool-neutral-10)' }}

// ❌ 잘못된 사용 – 하드코딩
style={{ color: '#171719' }}
```

---

## 2. 색상 토큰 참조표

### Primary
| CSS 변수 | Light | Dark |
|---|---|---|
| `--color-primary-normal` | Blue/50 `#0066ff` | Blue/60 `#3385ff` |
| `--color-primary-strong` | Blue/45 `#005eeb` | Blue/55 `#1a75ff` |
| `--color-primary-heavy`  | Blue/40 `#0054d1` | Blue/50 `#0066ff` |

### Label (텍스트)
| CSS 변수 | 용도 |
|---|---|
| `--color-label-normal`    | 본문 텍스트 |
| `--color-label-strong`    | 강조 텍스트 |
| `--color-label-neutral`   | 보조 텍스트 (87.5% opacity) |
| `--color-label-alt`       | 비활성 텍스트 (61% opacity) |
| `--color-label-assistive` | 힌트/플레이스홀더 (28% opacity) |
| `--color-label-disable`   | 비활성화 (16% opacity) |

### Background
| CSS 변수 | 용도 |
|---|---|
| `--color-bg-normal`       | 기본 배경 |
| `--color-bg-normal-alt`   | 대체 배경 (그룹/구역 구분) |
| `--color-bg-elevated`     | 플로팅 요소 배경 (카드, 모달) |
| `--color-bg-elevated-alt` | 플로팅 요소 대체 배경 |

### Line
| CSS 변수 | 용도 |
|---|---|
| `--color-line-normal`       | 반투명 구분선 (일반) |
| `--color-line-solid-normal` | 불투명 구분선 (섹션 구분) |
| `--color-line-solid-strong` | 강한 구분선 (입력 테두리) |

### Status
| CSS 변수 | 용도 |
|---|---|
| `--color-status-positive`   | 성공/긍정 (Green) |
| `--color-status-cautionary` | 경고 (Orange) |
| `--color-status-negative`   | 에러/위험 (Red) |

### Fill (배경 채우기)
| CSS 변수 | 용도 |
|---|---|
| `--color-fill-normal` | 기본 채우기 (버튼 secondary 등) |
| `--color-fill-strong` | 강한 채우기 |
| `--color-fill-alt`    | 약한 채우기 |

---

## 3. 타이포그래피 사용법

### Text 컴포넌트 사용 (권장)
```tsx
import { Text } from '@/design-system/components';

// variant: display1/2, title1/2/3, heading1/2, headline1/2,
//          body1/2, label1/2, caption1/2
// weight: regular | medium | semibold | bold

<Text variant="headline1" weight="semibold">채용 공고</Text>
<Text variant="body1" reading>긴 본문 텍스트는 reading 모드로 줄간격이 넓어짐</Text>
<Text variant="label1" weight="medium" color="var(--color-label-alt)">보조 정보</Text>
```

### CSS 클래스 직접 사용
```tsx
// typography.css의 @layer components 클래스
<p className="type-body1 font-medium">텍스트</p>
<span className="type-caption1 font-regular">캡션</span>
```

### 타이포그래피 스케일 (Pretendard JP 기준)
| Variant | Size | Weight 옵션 |
|---|---|---|
| display1 | 56px | Regular/Medium/Bold |
| display2 | 40px | Regular/Medium/Bold |
| title1 | 36px | Regular/Medium/Bold |
| title2 | 28px | Regular/Medium/Bold |
| title3 | 24px | Regular/Medium/Bold |
| heading1 | 22px | Regular/Medium/**SemiBold** |
| heading2 | 20px | Regular/Medium/**SemiBold** |
| headline1 | 18px | Regular/Medium/**SemiBold** |
| headline2 | 17px | Regular/Medium/**SemiBold** |
| body1 | 16px | Regular/Medium/**SemiBold** |
| body2 | 15px | Regular/Medium/**SemiBold** |
| label1 | 14px | Regular/Medium/**SemiBold** |
| label2 | 13px | Regular/Medium/**SemiBold** |
| caption1 | 12px | Regular/Medium/**SemiBold** |
| caption2 | 11px | Regular/Medium/**SemiBold** |

---

## 4. 그림자 토큰

```css
/* 용도별 선택 가이드 */
--shadow-normal     /* 리스트 아이템, 기본 카드 */
--shadow-emphasize  /* 강조 카드, 드롭다운 */
--shadow-strong     /* FAB, 툴팁, 팝오버 */
--shadow-heavy      /* 모달, 바텀시트 */
```

```tsx
style={{ boxShadow: 'var(--shadow-emphasize)' }}
```

---

## 5. 컴포넌트 토큰

### Modal 사이즈
| Size | Width | Radius |
|---|---|---|
| small | 360px | 12px |
| medium | 400px | 12px |
| large | 480px | 20px |
| xlarge | 560px | 20px |

```tsx
import { Modal } from '@/design-system/components';

<Modal isOpen={isOpen} onClose={handleClose} size="medium">
  <Modal.Header onClose={handleClose}>제목</Modal.Header>
  <Modal.Content>내용</Modal.Content>
  <Modal.Footer>
    <Button variant="ghost" onClick={handleClose}>취소</Button>
    <Button variant="primary">확인</Button>
  </Modal.Footer>
</Modal>
```

### 플랫폼 토큰 (반응형)
```css
--space-gap-normal   /* Mobile: 16px / Desktop(≥1100px): 20px */
--padding-card-tiny  /* Mobile: 4px  / Desktop: 6px */
--margin-platform    /* 20px (공통) */
```

---

## 6. 아이콘 추가 방법

```tsx
// 1. src/design-system/icons/ChevronRightIcon.tsx 생성
import { Icon, IconProps } from './Icon';

export function ChevronRightIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" {...props}>
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Icon>
  );
}

// 2. src/design-system/icons/index.ts에 export 추가
// export { ChevronRightIcon } from './ChevronRightIcon';

// 3. 사용
<ChevronRightIcon size={20} color="var(--color-label-normal)" />
<ChevronRightIcon size={24} label="다음으로 이동" />  // 접근성 레이블
```

---

## 7. 다크 모드

CSS 변수가 자동으로 처리. 별도 조건문 불필요.

```tsx
// 시스템 설정 자동 감지 (prefers-color-scheme)
// 수동 전환: <html data-color-scheme="dark"> 또는 <html data-color-scheme="light">

// ✅ 자동으로 Light/Dark 대응
<div style={{ backgroundColor: 'var(--color-bg-normal)' }} />

// ❌ 하드코딩은 다크 모드 미지원
<div style={{ backgroundColor: '#ffffff' }} />
```

---

## 8. 새 컴포넌트 추가 규칙

1. `src/design-system/components/{ComponentName}/` 폴더 생성
2. `{ComponentName}.types.ts` → Props 타입 정의
3. `{ComponentName}.tsx` → 컴포넌트 구현 (CSS 변수로 색상 적용)
4. `index.ts` → named export
5. `src/design-system/components/index.ts`에 `export * from './{ComponentName}'` 추가

---

## 9. TypeScript 토큰 참조

```tsx
import { colorTokens, shadowTokens, typographyClass, weightClass } from '@/design-system/tokens';

// 인라인 스타일에서 타입 안전하게 참조
style={{ color: colorTokens.label.normal }}          // 'var(--color-label-normal)'
style={{ boxShadow: shadowTokens.emphasize }}        // 'var(--shadow-emphasize)'

// className에서 타입 안전하게 참조
className={`${typographyClass.body1} ${weightClass.medium}`}
```
