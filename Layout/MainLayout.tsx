import React from 'react';
import { Sidebar } from '../Common/Sidebar';
import { Header } from '../Common/Header';
import { Footer } from '../Common/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh' }}>
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <div className="flex-grow-1 d-flex flex-column">
          <Header title={title} subtitle={subtitle} />
          <main className="flex-grow-1 container-fluid py-4">
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};
