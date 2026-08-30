import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', shortLabel: 'DB' },
  { to: '/fuel-usage', label: 'Fuel Usage', shortLabel: 'FU' },
  { to: '/energy-usage', label: 'Energy Usage', shortLabel: 'EU' },
  { to: '/alerts', label: 'Alerts', shortLabel: 'AL' },
  { to: '/crane-details', label: 'Crane Details', shortLabel: 'CD' },
];

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${isCollapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__header">
        <div className="sidebar__brand">RCM</div>
        {!isCollapsed && <div className="sidebar__title">Remote Crane Monitor</div>}
        <button
          type="button"
          className="sidebar__toggle"
          onClick={() => setIsCollapsed((previousValue) => !previousValue)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? '>' : '<'}
        </button>
      </div>

      <nav className="sidebar__nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/dashboard'}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
            title={item.label}
          >
            <span className="sidebar__link-badge">{item.shortLabel}</span>
            {!isCollapsed && <span className="sidebar__link-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
