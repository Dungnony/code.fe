import React, { useState, useEffect } from 'react';

type AlertVariant = 'success' | 'warning' | 'error' | 'info';

interface AlertProps {
  variant: AlertVariant;
  title?: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  autoClose?: boolean;
  autoCloseDelay?: number;
}

const variantMap: Record<AlertVariant, string> = {
  success: 'alert-success',
  warning: 'alert-warning',
  error: 'alert-danger',
  info: 'alert-info',
};

const iconMap: Record<AlertVariant, string> = {
  success: '✓',
  warning: '⚠',
  error: '✕',
  info: 'ℹ',
};

export const Alert: React.FC<AlertProps> = ({
  variant,
  title,
  message,
  dismissible = true,
  onDismiss,
  autoClose = false,
  autoCloseDelay = 5000,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onDismiss?.();
      }, autoCloseDelay);
      return () => clearTimeout(timer);
    }
  }, [autoClose, autoCloseDelay, onDismiss]);

  if (!isVisible) {
    return null;
  }

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  return (
    <div className={`alert ${variantMap[variant]} alert-dismissible fade show`} role="alert">
      <div className="d-flex align-items-start">
        <span className="me-2 fs-5">{iconMap[variant]}</span>
        <div className="flex-grow-1">
          {title && <strong>{title}</strong>}
          {title && message && <br />}
          {message}
        </div>
        {dismissible && (
          <button
            type="button"
            className="btn-close"
            onClick={handleDismiss}
            aria-label="Close"
          />
        )}
      </div>
    </div>
  );
};
