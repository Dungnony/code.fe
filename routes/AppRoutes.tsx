

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from './routeConstants';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

// Pages
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import StudentManagementPage from '../pages/StudentManagementPage';
import CourseManagementPage from '../pages/CourseManagementPage';
import EnrollmentManagementPage from '../pages/EnrollmentManagementPage';
import CertificateManagementPage from '../pages/CertificateManagementPage';
import StatisticsPage from '../pages/StatisticsPage';
import NotFoundPage from '../pages/NotFoundPage';

/**
 * AppRoutes Component
 * Định nghĩa tất cả routes của ứng dụng với middleware bảo vệ
 */
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicRoute />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path={ROUTES.STUDENTS} element={<StudentManagementPage />} />
        <Route path={ROUTES.COURSES} element={<CourseManagementPage />} />
        <Route path={ROUTES.ENROLLMENTS} element={<EnrollmentManagementPage />} />
        <Route path={ROUTES.CERTIFICATES} element={<CertificateManagementPage />} />
        <Route path={ROUTES.STATISTICS} element={<StatisticsPage />} />
      </Route>

      {/* 404 Not Found */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;