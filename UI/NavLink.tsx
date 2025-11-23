import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavLinkProps {
  to: string;
  label: string;
  className?: string;
  activeClassName?: string;
  exact?: boolean;
  icon?: string;
  badge?: number;
}

export const NavLink: React.FC<NavLinkProps> = ({
  to,
  label,
  className = 'nav-link',
  activeClassName = 'active',
  exact = true,
  icon,
  badge,
}) => {
  const location = useLocation();

  const isActive = exact
    ? location.pathname === to
    : location.pathname.startsWith(to);

  const finalClassName = `${className} ${isActive ? activeClassName : ''}`.trim();

  return (
    <Link to={to} className={finalClassName}>
      {icon && <i className={`${icon} me-2`} />}
      <span>{label}</span>
      {badge !== undefined && (
        <span className="badge bg-danger rounded-pill ms-2">{badge}</span>
      )}
    </Link>
  );
};
