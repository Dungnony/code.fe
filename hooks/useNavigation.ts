// src/hooks/useNavigation.ts
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { BreadcrumbItem, buildBreadcrumbs } from '../utils/navigationUtils';

export const useNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([]);

  useEffect(() => {
    setBreadcrumbs(buildBreadcrumbs(location.pathname));
  }, [location.pathname]);

  const goTo = (path: string) => navigate(path);

  return {
    breadcrumbs,
    currentPath: location.pathname,
    goTo,
  };
};
