import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navigationSections } from '../../data/navigationData';
import { userProfile } from '../../data/mockData';
import DynamicIcon from '../common/DynamicIcon';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Shield,
  Sparkles,
} from 'lucide-react';

export default function Sidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}) {
  const location = useLocation();

  // Track which submenus are expanded in sidebar
  const [expandedSections, setExpandedSections] = useState({
    trainee: true,
    outcomes: true,
    intelligence: true,
    admin: true,
  });

  // Automatically expand active section on route change
  useEffect(() => {
    navigationSections.forEach((sec) => {
      if (sec.children && location.pathname.startsWith(sec.path)) {
        setExpandedSections((prev) => ({ ...prev, [sec.id]: true }));
      }
    });
  }, [location.pathname]);

  const toggleSection = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLinkClick = () => {
    if (isMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${
          isMobileOpen ? 'mobile-open' : ''
        }`}
      >
        {/* Brand Header */}
        <div className="sidebar-header">
          <NavLink to="/" className="brand-link" onClick={handleLinkClick}>
            <div className="brand-emblem">
              <Shield size={20} />
            </div>
            {!isCollapsed && (
              <div className="brand-text">
                <span className="brand-name">
                  SKILLTRACE
                  <Sparkles size={12} color="var(--gov-gold)" />
                </span>
                <span className="brand-tag">National Mission</span>
              </div>
            )}
          </NavLink>

          <button
            type="button"
            className="sidebar-toggle-btn"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label="Toggle Sidebar"
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="sidebar-nav">
          {navigationSections.map((section) => {
            const hasChildren = section.children && section.children.length > 0;
            const isExpanded = expandedSections[section.id] && !isCollapsed;

            return (
              <div key={section.id} className="nav-group">
                {/* Main Level Item */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <NavLink
                    to={section.path}
                    end={section.path === '/'}
                    className={({ isActive }) =>
                      `nav-link-item ${isActive ? 'active' : ''}`
                    }
                    onClick={handleLinkClick}
                    title={isCollapsed ? section.title : undefined}
                  >
                    <DynamicIcon
                      name={section.iconName}
                      className="nav-icon"
                      size={18}
                    />

                    {!isCollapsed && (
                      <>
                        <span className="nav-label">{section.title}</span>
                        {section.badge && (
                          <span
                            className={`nav-badge nav-badge-${
                              section.badgeVariant || 'neutral'
                            }`}
                          >
                            {section.badge}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>

                  {!isCollapsed && hasChildren && (
                    <button
                      type="button"
                      onClick={(e) => toggleSection(section.id, e)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-on-dark-muted)',
                        padding: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      aria-label={`Toggle ${section.title} sub-navigation`}
                    >
                      {isExpanded ? (
                        <ChevronDown size={14} />
                      ) : (
                        <ChevronRight size={14} />
                      )}
                    </button>
                  )}
                </div>

                {/* Sub-items (when section has children and is expanded) */}
                {hasChildren && isExpanded && (
                  <div className="sub-nav-list">
                    {section.children.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        end={child.path === section.path}
                        className={({ isActive }) =>
                          `sub-nav-item ${isActive ? 'active' : ''}`
                        }
                        onClick={handleLinkClick}
                      >
                        <DynamicIcon
                          name={child.iconName}
                          size={14}
                          style={{ opacity: 0.8 }}
                        />
                        <span>{child.title}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User Card in Footer */}
        {!isCollapsed && (
          <div className="sidebar-footer">
            <div className="sidebar-user-card">
              <div className="sidebar-user-avatar">
                {userProfile.avatarInitials}
              </div>
              <div className="sidebar-user-info">
                <span className="sidebar-user-name">{userProfile.name}</span>
                <span className="sidebar-user-role">{userProfile.role}</span>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
