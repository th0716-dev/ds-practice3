'use client';

import { useState } from 'react';
import { Text } from '@/design-system/components/Text';
import { Badge } from '@/design-system/components/Badge';
import { Button } from '@/design-system/components/Button';
import { Modal } from '@/design-system/components/Modal';

function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section style={{ borderBottom: '1px solid var(--color-line-solid-normal)', paddingBottom: '40px', marginBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '24px' }}>
        <Text as="h2" variant="heading2" weight="semibold" style={{ color: 'var(--color-label-normal)' }}>
          {title}
        </Text>
        {note && (
          <Text variant="caption1" style={{ color: 'var(--color-label-alt)' }}>{note}</Text>
        )}
      </div>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
      <Text variant="label2" weight="medium" as="span" style={{ width: '130px', flexShrink: 0, color: 'var(--color-label-alt)' }}>
        {label}
      </Text>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        {children}
      </div>
    </div>
  );
}

const sizeKey = { small: 'sm', medium: 'md', large: 'lg', xlarge: 'xl' } as const;

export default function DesignSystemDemo() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSize, setModalSize] = useState<'small' | 'medium' | 'large' | 'xlarge'>('medium');

  const openModal = (size: typeof modalSize) => {
    setModalSize(size);
    setModalOpen(true);
  };

  return (
    <main style={{ maxWidth: '820px', margin: '0 auto', padding: '60px 24px', backgroundColor: 'var(--color-bg-normal)' }}>

      {/* Header */}
      <div style={{ marginBottom: '56px' }}>
        <Text as="h1" variant="display2" weight="bold" style={{ color: 'var(--color-label-strong)', marginBottom: '8px' }}>
          Wanted Design System
        </Text>
        <Text variant="body1" style={{ color: 'var(--color-label-alt)' }}>
          wanted variables.json 기반 토큰 시스템 데모
        </Text>
      </div>

      {/* ── Typography ─────────────────────────── */}
      <Section title="Typography" note="JSON: Typography 컬렉션 / Pretendard JP">
        {([
          ['display1',  'bold',     'Display 1  · 56px · Bold'],
          ['display2',  'bold',     'Display 2  · 40px · Bold'],
          ['title1',    'bold',     'Title 1    · 36px · Bold'],
          ['title2',    'bold',     'Title 2    · 28px · Bold'],
          ['title3',    'bold',     'Title 3    · 24px · Bold'],
          ['heading1',  'semibold', 'Heading 1  · 22px · SemiBold'],
          ['heading2',  'semibold', 'Heading 2  · 20px · SemiBold'],
          ['headline1', 'semibold', 'Headline 1 · 18px · SemiBold'],
          ['headline2', 'semibold', 'Headline 2 · 17px · SemiBold'],
          ['body1',     'regular',  'Body 1     · 16px · Regular'],
          ['body2',     'regular',  'Body 2     · 15px · Regular'],
          ['label1',    'medium',   'Label 1    · 14px · Medium'],
          ['label2',    'medium',   'Label 2    · 13px · Medium'],
          ['caption1',  'regular',  'Caption 1  · 12px · Regular'],
          ['caption2',  'regular',  'Caption 2  · 11px · Regular'],
        ] as const).map(([variant, weight, label]) => (
          <Text
            key={variant}
            as="div"
            variant={variant}
            weight={weight}
            style={{ color: 'var(--color-label-normal)', marginBottom: '2px' }}
          >
            {label}
          </Text>
        ))}
      </Section>

      {/* ── Colors ─────────────────────────────── */}
      <Section title="Semantic Color Tokens" note="JSON: Atomic(palette) + Theme(semantic)  /  Light·Dark 자동 전환">
        <Row label="Primary">
          {(['normal', 'strong', 'heavy'] as const).map((t) => (
            <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundColor: `var(--color-primary-${t})` }} />
              <Text as="span" variant="caption2" style={{ color: 'var(--color-label-alt)' }}>{t}</Text>
            </div>
          ))}
        </Row>
        <Row label="Status">
          {(['positive', 'cautionary', 'negative'] as const).map((t) => (
            <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundColor: `var(--color-status-${t})` }} />
              <Text as="span" variant="caption2" style={{ color: 'var(--color-label-alt)' }}>{t}</Text>
            </div>
          ))}
        </Row>
        <Row label="Label">
          {(['normal', 'neutral', 'alt', 'assistive', 'disable'] as const).map((t) => (
            <Text
              key={t}
              as="span"
              variant="label2"
              style={{
                color: `var(--color-label-${t})`,
                padding: '4px 8px',
                border: '1px solid var(--color-line-solid-normal)',
                borderRadius: '4px',
              }}
            >
              {t}
            </Text>
          ))}
        </Row>
        <Row label="Background">
          {(['normal', 'normal-alt', 'elevated', 'elevated-alt'] as const).map((t) => (
            <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '72px', height: '36px', borderRadius: '6px', backgroundColor: `var(--color-bg-${t})`, border: '1px solid var(--color-line-solid-normal)' }} />
              <Text as="span" variant="caption2" style={{ color: 'var(--color-label-alt)', textAlign: 'center' }}>{t}</Text>
            </div>
          ))}
        </Row>
      </Section>

      {/* ── Badge ──────────────────────────────── */}
      <Section title="Badge" note="JSON: Theme / Status 토큰 기반">
        <Row label="Variant">
          <Badge variant="positive">채용중</Badge>
          <Badge variant="cautionary">마감임박</Badge>
          <Badge variant="negative">마감</Badge>
          <Badge variant="neutral">검토중</Badge>
        </Row>
        <Row label="Size">
          <Badge variant="positive" size="sm">Small 뱃지</Badge>
          <Badge variant="cautionary" size="md">Medium 뱃지</Badge>
        </Row>
      </Section>

      {/* ── Button ─────────────────────────────── */}
      <Section title="Button" note="JSON 외 — 일반 디자인 시스템 패턴으로 작성 (플랫폼 토큰 참조)">
        <Row label="Variant">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </Row>
        <Row label="Size">
          <Button size="xs">XS</Button>
          <Button size="sm">SM</Button>
          <Button size="md">MD</Button>
          <Button size="lg">LG</Button>
          <Button size="xl">XL</Button>
        </Row>
        <Row label="State">
          <Button isLoading>Loading</Button>
          <Button disabled>Disabled</Button>
        </Row>
        <Row label="Full Width">
          <div style={{ width: '100%' }}>
            <Button isFullWidth>Full Width Button</Button>
          </div>
        </Row>
      </Section>

      {/* ── Shadow ─────────────────────────────── */}
      <Section title="Shadow" note="JSON: Effects 컬렉션 기반 (3-layer drop shadow)">
        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
          {(['normal', 'emphasize', 'strong', 'heavy'] as const).map((s) => (
            <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-bg-elevated)',
                  boxShadow: `var(--shadow-${s})`,
                }}
              />
              <Text as="span" variant="caption1" style={{ color: 'var(--color-label-alt)' }}>{s}</Text>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Modal ──────────────────────────────── */}
      <Section title="Modal" note="JSON: Modal 컬렉션 기반 (Small/Medium/Large/XLarge 토큰)">
        <Row label="Size">
          {(['small', 'medium', 'large', 'xlarge'] as const).map((s) => (
            <Button key={s} variant="outline" size="sm" onClick={() => openModal(s)}>
              {s}
            </Button>
          ))}
        </Row>

        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} size={modalSize}>
          <Modal.Header onClose={() => setModalOpen(false)}>
            Modal · {modalSize}
          </Modal.Header>
          <Modal.Content>
            <Text variant="body1" style={{ color: 'var(--color-label-normal)', marginBottom: '16px' }}>
              이 모달은 JSON의 Modal 컬렉션 CSS 토큰을 그대로 사용합니다.
            </Text>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '16px', borderRadius: '8px', backgroundColor: 'var(--color-bg-normal-alt)' }}>
              {([
                ['Radius', `--modal-${sizeKey[modalSize]}-radius`],
                ['Width', `--modal-${sizeKey[modalSize]}-width`],
                ['Nav Vertical', `--modal-${sizeKey[modalSize]}-nav-vertical`],
                ['Content Gap', `--modal-${sizeKey[modalSize]}-content-gap`],
                ['Action H', `--modal-${sizeKey[modalSize]}-action-horizontal`],
              ] as const).map(([label, varName]) => (
                <div key={label} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Text as="span" variant="label2" weight="medium" style={{ color: 'var(--color-label-alt)', width: '90px', flexShrink: 0 }}>{label}</Text>
                  <Text as="code" variant="label2" style={{ color: 'var(--color-primary-normal)', fontFamily: 'monospace' }}>
                    {`var(${varName})`}
                  </Text>
                </div>
              ))}
            </div>
          </Modal.Content>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>취소</Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>확인</Button>
          </Modal.Footer>
        </Modal>
      </Section>

    </main>
  );
}
