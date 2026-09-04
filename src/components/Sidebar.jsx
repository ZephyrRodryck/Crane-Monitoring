import { useState } from 'react';
import { Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', shortLabel: 'DB' },
  { to: '/fuel-usage', label: 'Fuel Usage', shortLabel: 'FU' },
  {
    to: '/energy-usage',
    label: 'Energy Usage',
    shortLabel: 'EU',
    children: [
      { to: '/energy-usage?tab=energy', label: 'Energy Consumption' },
      { to: '/energy-usage?tab=power', label: 'Power Consumption' },
    ],
  },
  { to: '/alerts', label: 'Alerts', shortLabel: 'AL' },
  { to: '/crane-details', label: 'Crane Details', shortLabel: 'CD' },
];

export function ProjectIcon({ size = 21 }) {
  return <Building2 size={size} strokeWidth={1.8} aria-hidden="true" />;
}

function Sidebar({ isMobileOpen = false, onNavigate }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${isCollapsed ? 'sidebar--collapsed' : ''} ${isMobileOpen ? 'sidebar--mobile-open' : ''}`}>
      <div className="sidebar__header">
        <div className="sidebar__brand" aria-label="Remote Crane Monitor">
          <ProjectIcon />
        </div>
        {(!isCollapsed || isMobileOpen) && <div className="sidebar__title">Remote Crane Monitor</div>}
        <button
          type="button"
          className="sidebar__toggle"
          onClick={() => setIsCollapsed((previousValue) => !previousValue)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
          ) : (
            <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>

      <nav id="main-navigation" className="sidebar__nav" aria-label="Main navigation">
        {navItems.map((item) => {
          const link = (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
              }
              onClick={onNavigate}
              title={item.label}
            >
              <span className="sidebar__link-badge">{item.shortLabel}</span>
              {(!isCollapsed || isMobileOpen) && <span className="sidebar__link-label">{item.label}</span>}
            </NavLink>
          );

          if (!item.children) return link;

          return (
            <div className="sidebar__group" key={item.to}>
              {link}
              {(!isCollapsed || isMobileOpen) && (
                <div className="sidebar__submenu">
                  {item.children.map((child) => (
                    <NavLink key={child.to} to={child.to} onClick={onNavigate} className="sidebar__sublink">
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
