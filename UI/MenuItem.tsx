import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface MenuItemProps {
  icon?: string;
  label: string;
  path?: string;
  onClick?: () => void;
  isActive?: boolean;
  badge?: number;
  submenu?: MenuItemProps[];
  expanded?: boolean;
  onToggle?: () => void;
}

export const MenuItem: React.FC<MenuItemProps> = ({
  icon,
  label,
  path,
  onClick,
  isActive,
  badge,
  submenu,
  expanded = false,
  onToggle,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const active = isActive !== undefined ? isActive : path ? location.pathname === path : false;
  const hasSubmenu = submenu && submenu.length > 0;

  const handleClick = () => {
    if (hasSubmenu) {
      onToggle?.();
    } else if (path) {
      navigate(path);
    }
    onClick?.();
  };

  return (
    <div>
      <li className={`nav-item ${hasSubmenu ? 'dropdown' : ''}`}>
        <a
          className={`nav-link ${active ? 'active' : ''}`}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleClick();
          }}
          role="button"
        >
          {icon && <i className={`icon ${icon} me-2`} />}
          <span>{label}</span>
          {badge !== undefined && (
            <span className="badge bg-danger rounded-pill ms-2">{badge}</span>
          )}
          {hasSubmenu && (
            <i className={`bi bi-chevron-down ms-auto ${expanded ? 'rotate' : ''}`} />
          )}
        </a>
      </li>
      {hasSubmenu && expanded && (
        <ul className="nav flex-column ms-3">
          {submenu.map((item, index) => (
            <MenuItem key={index} {...item} />
          ))}
        </ul>
      )}
    </div>
  );
};
