'use client';

import { useEffect, useRef } from 'react';
import {
  ModalProps,
  ModalHeaderProps,
  ModalContentProps,
  ModalFooterProps,
} from './Modal.types';

const sizeVars: Record<string, string> = {
  small:  'sm',
  medium: 'md',
  large:  'lg',
  xlarge: 'xl',
};

function ModalHeader({ children, onClose, className = '', ...props }: ModalHeaderProps) {
  const key = 'md';
  return (
    <div
      className={['flex items-center justify-between', className].filter(Boolean).join(' ')}
      style={{
        padding: `var(--modal-${key}-nav-vertical) var(--modal-${key}-nav-horizontal)`,
        borderBottom: '1px solid var(--color-line-solid-normal)',
      }}
      {...props}
    >
      <span className="type-headline1 font-semibold" style={{ color: 'var(--color-label-strong)' }}>
        {children}
      </span>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="닫기"
          className="flex items-center justify-center size-6 rounded"
          style={{ color: 'var(--color-label-neutral)' }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

function ModalContent({ children, className = '', style, ...props }: ModalContentProps) {
  return (
    <div
      className={['flex-1 overflow-y-auto', className].filter(Boolean).join(' ')}
      style={{ padding: 'var(--modal-md-content-gap)', ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalFooter({ children, className = '', style, ...props }: ModalFooterProps) {
  return (
    <div
      className={['flex items-center justify-end gap-2', className].filter(Boolean).join(' ')}
      style={{
        padding: `var(--modal-md-action-vertical) var(--modal-md-action-horizontal)`,
        borderTop: '1px solid var(--color-line-solid-normal)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalRoot({
  isOpen,
  onClose,
  size = 'medium',
  closeOnDimmer = true,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const key = sizeVars[size];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const handleDimmerClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (!closeOnDimmer) return;
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleDimmerClick}
      style={
        {
          '--modal-radius': `var(--modal-${key}-radius)`,
          '--modal-width': `var(--modal-${key}-width)`,
          '--modal-width-min': `var(--modal-${key}-width-min)`,
          '--modal-width-max': `var(--modal-${key}-width-max)`,
          '--modal-height-max': `var(--modal-${key}-height-max)`,
        } as React.CSSProperties
      }
      className="modal-dialog"
    >
      <div
        className="flex flex-col overflow-hidden"
        style={{
          borderRadius: 'var(--modal-radius)',
          backgroundColor: 'var(--color-bg-elevated)',
          boxShadow: 'var(--shadow-heavy)',
          width: 'var(--modal-width)',
          minWidth: 'var(--modal-width-min)',
          maxWidth: 'var(--modal-width-max)',
          maxHeight: 'var(--modal-height-max)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </dialog>
  );
}

ModalRoot.displayName = 'Modal';
ModalHeader.displayName = 'Modal.Header';
ModalContent.displayName = 'Modal.Content';
ModalFooter.displayName = 'Modal.Footer';

export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Content: ModalContent,
  Footer: ModalFooter,
});
