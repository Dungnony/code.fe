import React from 'react';

interface LoadingProps {
  isLoading: boolean;
  variant?: 'spinner' | 'skeleton' | 'dots';
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  fullScreen?: boolean;
}

export const Loading: React.FC<LoadingProps> = ({
  isLoading,
  variant = 'spinner',
  size = 'md',
  message,
  fullScreen = false,
}) => {
  if (!isLoading) {
    return null;
  }

  const sizeClass = {
    sm: 'spinner-border-sm',
    md: '',
    lg: '',
  };

  const containerClass = fullScreen
    ? 'd-flex justify-content-center align-items-center vh-100'
    : 'd-flex justify-content-center align-items-center py-5';

  if (variant === 'skeleton') {
    return (
      <div className={containerClass}>
        <div className="flex-grow-1">
          <div className="placeholder-glow">
            <div className="placeholder col-12 mb-2" style={{ height: '20px' }} />
            <div className="placeholder col-12 mb-2" style={{ height: '20px' }} />
            <div className="placeholder col-9" style={{ height: '20px' }} />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className={containerClass}>
        <div>
          <span className="me-1">●</span>
          <span className="me-1">●</span>
          <span>●</span>
          {message && <p className="mt-2 text-muted">{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <div className="text-center">
        <div className={`spinner-border ${sizeClass[size]}`} role="status">
          <span className="visually-hidden">Đang tải...</span>
        </div>
        {message && <p className="mt-2 text-muted">{message}</p>}
      </div>
    </div>
  );
};
