import React from 'react';

interface ModalProps {
  isOpen: boolean;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  centered?: boolean;
  backdrop?: boolean | 'static';
}

const sizeMap = {
  sm: 'modal-sm',
  md: '',
  lg: 'modal-lg',
  xl: 'modal-xl',
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  children,
  onClose,
  footer,
  size = 'md',
  centered = true,
  backdrop = true,
}) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleBackdropClick = () => {
    if (backdrop !== 'static') {
      onClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        className="modal-backdrop fade show"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />
      <div
        className={`modal fade show ${centered ? 'modal-dialog-centered' : ''}`}
        style={{ display: 'block' }}
        tabIndex={-1}
        role="dialog"
        aria-labelledby="modalTitle"
        aria-hidden="false"
      >
        <div className={`modal-dialog ${sizeMap[size]} ${centered ? 'modal-dialog-centered' : ''}`}>
          <div className="modal-content">
            {title && (
              <div className="modal-header">
                <h5 className="modal-title" id="modalTitle">
                  {title}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={onClose}
                  aria-label="Close"
                />
              </div>
            )}
            <div className="modal-body">{children}</div>
            {footer && <div className="modal-footer">{footer}</div>}
          </div>
        </div>
      </div>
    </>
  );
};
