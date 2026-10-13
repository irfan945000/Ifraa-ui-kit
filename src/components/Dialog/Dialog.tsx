import React, { useEffect, ReactNode, CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { theme } from '../../theme';
import { cx } from '../../utils';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const Dialog: React.FC<DialogProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  closeOnOverlayClick = true,
  closeOnEsc = true,
  className,
  style,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (closeOnEsc && event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, closeOnEsc]);

  if (!isOpen) return null;

  const overlayStyles: CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: theme.spacing.md,
    animation: 'ifra-fade-in 0.2s ease-out',
  };

  const modalStyles: CSSProperties = {
    backgroundColor: theme.colors.neutral.white,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows.xl,
    width: '100%',
    maxWidth: '520px',
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    position: 'relative',
    fontFamily: theme.typography.fontFamily.sans,
    animation: 'ifra-slide-up 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
    ...style,
  };

  const headerStyles: CSSProperties = {
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    borderBottom: `1px solid ${theme.colors.neutral.gray200}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const bodyStyles: CSSProperties = {
    padding: theme.spacing.lg,
    overflowY: 'auto',
    flex: 1,
    color: theme.colors.neutral.gray700,
    fontSize: theme.typography.fontSize.md,
    lineHeight: theme.typography.lineHeight.normal,
  };

  const footerStyles: CSSProperties = {
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    borderTop: `1px solid ${theme.colors.neutral.gray200}`,
    backgroundColor: theme.colors.neutral.gray100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: theme.spacing.sm,
  };

  const closeButtonStyles: CSSProperties = {
    background: 'none',
    border: 'none',
    fontSize: '1.25rem',
    cursor: 'pointer',
    color: theme.colors.neutral.gray500,
    padding: '4px 8px',
    borderRadius: theme.borderRadius.sm,
    lineHeight: 1,
  };

  const dialogContent = (
    <div
      className="ifra-dialog-overlay"
      style={overlayStyles}
      onClick={() => closeOnOverlayClick && onClose()}
      data-testid="dialog-overlay"
    >
      <div
        className={cx('ifra-dialog', className)}
        style={modalStyles}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {title && (
          <div className="ifra-dialog__header" style={headerStyles}>
            <h3 style={{ margin: 0, fontSize: theme.typography.fontSize.xl, fontWeight: theme.typography.fontWeight.semibold }}>
              {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              style={closeButtonStyles}
              aria-label="Close dialog"
              className="ifra-dialog__close"
            >
              ✕
            </button>
          </div>
        )}
        <div className="ifra-dialog__body" style={bodyStyles}>
          {children}
        </div>
        {footer && <div className="ifra-dialog__footer" style={footerStyles}>{footer}</div>}
      </div>
    </div>
  );

  return createPortal(dialogContent, document.body);
};
