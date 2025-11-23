export interface BreadcrumbItem {
  path: string;
  label: string;
}

const routeNameMap: Record<string, string> = {
  '': 'Dashboard',
  students: 'Quản lý học viên',
  courses: 'Quản lý khóa học',
  enrollments: 'Quản lý đăng ký',
  certificates: 'Quản lý chứng chỉ',
  statistics: 'Thống kê',
};

export const buildBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  const segments = pathname.replace(/^\//, '').split('/');
  const breadcrumbs: BreadcrumbItem[] = [];
  let currentPath = '';

  segments.forEach((seg) => {
    currentPath += `/${seg}`;
    const key = seg || '';
    const label = routeNameMap[key] ?? seg;
    breadcrumbs.push({ path: currentPath || '/', label });
  });

  if (!breadcrumbs.length) {
    breadcrumbs.push({ path: '/', label: 'Dashboard' });
  }

  return breadcrumbs;
};
