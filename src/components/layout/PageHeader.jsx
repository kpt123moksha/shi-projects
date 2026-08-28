import { Fragment } from 'react';
import { NavLink } from 'react-router-dom';
import Badge from '../common/Badge';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({
  title,
  subtitle,
  badge,
  badgeVariant = 'neutral',
  breadcrumbs = [],
  actions,
}) {
  return (
    <div className="page-header">
      <div className="page-header-info">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="header-breadcrumb" style={{ marginBottom: '6px' }}>
            {breadcrumbs.map((crumb, idx) => (
              <Fragment key={idx}>
                {idx > 0 && <ChevronRight size={12} color="var(--text-subtle)" />}
                {crumb.path ? (
                  <NavLink to={crumb.path} className="header-breadcrumb-link">
                    {crumb.label}
                  </NavLink>
                ) : (
                  <span className="header-breadcrumb-current">{crumb.label}</span>
                )}
              </Fragment>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <h1 className="page-title">{title}</h1>
          {badge && <Badge variant={badgeVariant}>{badge}</Badge>}
        </div>

        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>

      {actions && <div className="page-header-actions">{actions}</div>}
    </div>
  );
}
