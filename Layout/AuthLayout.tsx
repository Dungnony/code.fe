import React from 'react';
import { Footer } from '../Common/Footer';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh' }}>
      <div className="flex-grow-1 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              <div className="card shadow-lg">
                <div className="card-body p-5">
                  {title && (
                    <div className="text-center mb-4">
                      <h2 className="h3 mb-2">{title}</h2>
                      {subtitle && <p className="text-muted">{subtitle}</p>}
                    </div>
                  )}
                  {children}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
