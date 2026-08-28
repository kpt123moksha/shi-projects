import { NavLink } from 'react-router-dom';
import DynamicIcon from './DynamicIcon';
import Badge from './Badge';
import StatCard from './StatCard';
import PageHeader from '../layout/PageHeader';
import { Code2, Database } from 'lucide-react';

export default function PlaceholderPage({
  section,
  title,
  description,
  iconName = 'Layers',
  routePath,
  suggestedComponentPath,
  kpis = [],
  siblingRoutes = [],
  handoverNotes,
}) {
  return (
    <div>
      <PageHeader
        title={title}
        subtitle={description}
        badge={section}
        badgeVariant="info"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: section, path: routePath },
          { label: title },
        ]}
      />

    
      {kpis.length > 0 && (
        <div className="stat-grid">
          {kpis.map((kpi, idx) => (
            <StatCard key={idx} {...kpi} />
          ))}
        </div>
      )}

     
      <div className="placeholder-card">
        <div className="placeholder-hero">
          <div className="placeholder-icon-box">
            <DynamicIcon name={iconName} size={28} />
          </div>
          <div className="placeholder-hero-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <h2>{title} Module</h2>
              <Badge variant="success">Module Ready for Integration</Badge>
            </div>
            <p>{description}</p>
          </div>
        </div>

       
        {/* Notes & Schema specifications */}
        {handoverNotes && (
          <div style={{ background: 'var(--gov-slate-50)', padding: '16px 20px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
            <h4 style={{ fontSize: '13.5px', color: 'var(--gov-slate-800)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Database size={16} /> Expected Module Capabilities & Data Contract
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              {handoverNotes}
            </p>
          </div>
        )}

        {/* Sibling navigation shortcuts */}
        {siblingRoutes.length > 0 && (
          <div>
            <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>
              Related {section} Sub-Modules:
            </span>
            <div className="module-nav-pills">
              {siblingRoutes.map((sibling) => (
                <NavLink
                  key={sibling.path}
                  to={sibling.path}
                  end={sibling.path === '/trainee' || sibling.path === '/outcomes' || sibling.path === '/intelligence' || sibling.path === '/admin'}
                  className={({ isActive }) => `module-nav-pill ${isActive ? 'active' : ''}`}
                >
                  <DynamicIcon name={sibling.iconName || 'ChevronRight'} size={14} />
                  <span>{sibling.title}</span>
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
