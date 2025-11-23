export interface BreadcrumbItem {
  path: string;
  label: string;
}

export interface NavigationItem {
  path: string;
  label: string;
  icon?: string;
  active?: boolean;
}
