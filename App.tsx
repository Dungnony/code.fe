import React from 'react';
import { Routes, Route, Navigate, Link, Outlet, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import StudentManagementPage from './pages/StudentManagementPage';
import CourseManagementPage from './pages/CourseManagementPage';
import EnrollmentManagementPage from './pages/EnrollmentManagementPage';
import CertificateManagementPage from './pages/CertificateManagementPage';
import StatisticsPage from './pages/StatisticsPage';
import NotFoundPage from './pages/NotFoundPage';
import { useAuth } from './hooks/useAuth';

import './App.scss';

const MainLayout: React.FC = () => {
  const location = useLocation();

  return (
    <div className="main-layout d-flex">
      <aside className="sidebar">
        <div className="sidebar__logo">TMS</div>
        <nav className="sidebar__nav">
          <Link
            to="/"
            className={`sidebar__link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          <Link
            to="/students"
            className={`sidebar__link ${location.pathname.startsWith('/students') ? 'active' : ''}`}
          >
            Học viên
          </Link>
          <Link
            to="/courses"
            className={`sidebar__link ${location.pathname.startsWith('/courses') ? 'active' : ''}`}
          >
            Khóa học
          </Link>
          <Link
            to="/enrollments"
            className={`sidebar__link ${location.pathname.startsWith('/enrollments') ? 'active' : ''}`}
          >
            Đăng ký
          </Link>
          <Link
            to="/certificates"
            className={`sidebar__link ${location.pathname.startsWith('/certificates') ? 'active' : ''}`}
          >
            Chứng chỉ
          </Link>
          <Link
            to="/statistics"
            className={`sidebar__link ${location.pathname.startsWith('/statistics') ? 'active' : ''}`}
          >
            Thống kê
          </Link>
        </nav>
      </aside>
      <div className="main-layout__content flex-grow-1 d-flex flex-column">
        <header className="main-navbar d-flex align-items-center justify-content-between px-4">
          <h1 className="main-navbar__title">Training Management System</h1>
          <UserMenu />
        </header>
        <main className="main-layout__page container-fluid py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const AuthLayout: React.FC = () => {
  return (
    <div className="auth-layout d-flex align-items-center justify-content-center">
      <div className="auth-layout__card card shadow-sm p-4">
        <Outlet />
      </div>
    </div>
  );
};

const UserMenu: React.FC = () => {
  const { user, logout } = useAuth();
  return (
    <div className="d-flex align-items-center gap-3">
      {user && <span className="fw-semibold">{user.name}</span>}
      <button className="btn btn-outline-light btn-sm" onClick={logout}>
        Đăng xuất
      </button>
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div>Đang kiểm tra phiên đăng nhập...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/students" element={<StudentManagementPage />} />
        <Route path="/courses" element={<CourseManagementPage />} />
        <Route path="/enrollments" element={<EnrollmentManagementPage />} />
        <Route path="/certificates" element={<CertificateManagementPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default App;