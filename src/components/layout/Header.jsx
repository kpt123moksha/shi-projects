import { useLocation, NavLink } from 'react-router-dom';
import { programMetadata, demoNotifications } from '../../data/mockData';
import { navigationSections } from '../../data/navigationData';
import {
  Menu,
  Search,
  Bell,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';

export default function Header({ setIsMobileOpen }) {
  const location = useLocation();

  // Find active section and child title for breadcrumb
  let activeSectionTitle = 'Overview';
  let activeChildTitle = '';

  const matchedSection = navigationSections.find(
    (sec) =>
      sec.path === location.pathname ||
      (sec.path !== '/' && location.pathname.startsWith(sec.path))
  );

  if (matchedSection) {
    activeSectionTitle = matchedSection.title;
    if (matchedSection.children) {
      const matchedChild = matchedSection.children.find(
        (c) => c.path === location.pathname
      );
      if (matchedChild && matchedChild.path !== matchedSection.path) {
        activeChildTitle = matchedChild.title;
      }
    }
  }

  return (
    <header className="header">
      <div className="header-left">
        {/* Mobile menu trigger */}
        <button
          type="button"
          className="mobile-menu-trigger"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        {/* Government Insignia Badge */}
        <div className="header-gov-badge">
          <div className="flag-stripe" aria-hidden="true">
            <div className="flag-orange" />
            <div className="flag-white" />
            <div className="flag-green" />
          </div>
          <span>MSDE / Skilling Directorate</span>
        </div>

        {/* Active Route Context Breadcrumb */}
        <div className="header-breadcrumb" style={{ marginLeft: '12px' }}>
          <NavLink to="/" className="header-breadcrumb-link">
            SKILLTRACE
          </NavLink>
          {location.pathname !== '/' && (
            <>
              <ChevronRight size={12} color="var(--text-subtle)" />
              <NavLink
                to={matchedSection?.path || '/'}
                className="header-breadcrumb-link"
              >
                {activeSectionTitle}
              </NavLink>
            </>
          )}
          {activeChildTitle && (
            <>
              <ChevronRight size={12} color="var(--text-subtle)" />
              <span className="header-breadcrumb-current">
                {activeChildTitle}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="header-right">
        {/* Search Bar Mockup */}
        <div className="search-bar-mock">
          <Search size={15} color="var(--text-subtle)" />
          <input
            type="text"
            placeholder="Search candidate ID, QP code, district..."
            readOnly
          />
        </div>

        {/* Live Operational Status */}
        <div className="status-chip" title={`Last Sync: ${programMetadata.lastSync}`}>
          <div className="pulse-dot" />
          <span>{programMetadata.systemStatus}</span>
        </div>

        {/* Notification Bell */}
        <button
          type="button"
          className="header-icon-btn"
          title={`${demoNotifications.length} Unread System Notifications`}
          aria-label="Notifications"
        >
          <Bell size={16} />
          <span className="icon-badge" />
        </button>

        {/* Help & Support */}
        <button
          type="button"
          className="header-icon-btn"
          title="Documentation & Standards"
          aria-label="Help and documentation"
        >
          <HelpCircle size={16} />
        </button>
      </div>
    </header>
  );
}
