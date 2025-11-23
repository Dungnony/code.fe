/**
 * Route Constants
 * Tập hợp tất cả các đường dẫn (path) trong ứng dụng
 */

export const ROUTES = {
  // Public Routes
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  REGISTER: '/register',

  // Protected Routes
  DASHBOARD: '/',
  STUDENTS: '/students',
  COURSES: '/courses',
  ENROLLMENTS: '/enrollments',
  CERTIFICATES: '/certificates',
  STATISTICS: '/statistics',

  // Catch All
  NOT_FOUND: '*',
} as const;

/**
 * Route Names - Tên hiển thị của các route
 */
export const ROUTE_NAMES = {
  LOGIN: 'Đăng nhập',
  FORGOT_PASSWORD: 'Quên mật khẩu',
  RESET_PASSWORD: 'Đặt lại mật khẩu',
  REGISTER: 'Đăng ký',
  DASHBOARD: 'Dashboard',
  STUDENTS: 'Quản lý học viên',
  COURSES: 'Quản lý khóa học',
  ENROLLMENTS: 'Quản lý đăng ký',
  CERTIFICATES: 'Quản lý chứng chỉ',
  STATISTICS: 'Thống kê',
} as const;

/**
 * Sidebar Menu Navigation Items
 */
export const SIDEBAR_MENU = [
  {
    label: ROUTE_NAMES.DASHBOARD,
    path: ROUTES.DASHBOARD,
    icon: 'dashboard',
  },
  {
    label: ROUTE_NAMES.STUDENTS,
    path: ROUTES.STUDENTS,
    icon: 'students',
  },
  {
    label: ROUTE_NAMES.COURSES,
    path: ROUTES.COURSES,
    icon: 'courses',
  },
  {
    label: ROUTE_NAMES.ENROLLMENTS,
    path: ROUTES.ENROLLMENTS,
    icon: 'enrollments',
  },
  {
    label: ROUTE_NAMES.CERTIFICATES,
    path: ROUTES.CERTIFICATES,
    icon: 'certificates',
  },
  {
    label: ROUTE_NAMES.STATISTICS,
    path: ROUTES.STATISTICS,
    icon: 'statistics',
  },
] as const;

export type RouteKey = keyof typeof ROUTES;
