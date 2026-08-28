import { NavLink } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import DynamicIcon from '../../components/common/DynamicIcon';
import { nationalOverviewStats, programMetadata } from '../../data/mockData';
import { navigationSections } from '../../data/navigationData';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export default function OverviewPage() {
  const modules = navigationSections.filter((sec) => sec.id !== 'overview');

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="National Skilling Overview"
        subtitle="Real-time verifiable trainee registry, outcome verification, and predictive skill gap intelligence."
        badge="Executive Summary"
        badgeVariant="primary"
        breadcrumbs={[{ label: 'Home' }, { label: 'Overview' }]}
        actions={
          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="badge badge-success">
              <ShieldCheck size={13} /> {programMetadata.currentFiscalYear}
            </span>
          </div>
        }
      />

      {/* Top Level National Metrics */}
      <div className="stat-grid">
        {nationalOverviewStats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Module Hub Navigation Cards */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--gov-slate-900)', marginBottom: '14px' }}>
          Program Modules & Operational Workspaces
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="stat-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '20px',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div className="stat-card-icon-wrap blue">
                    <DynamicIcon name={mod.iconName} size={20} />
                  </div>
                  <Badge variant="info">{mod.children?.length || 0} Submodules</Badge>
                </div>

                <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--gov-slate-900)', marginBottom: '6px' }}>
                  {mod.title} Module
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.4', marginBottom: '16px' }}>
                  {mod.description}
                </p>
              </div>

              <div>
                <NavLink
                  to={mod.path}
                  className="btn btn-outline"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '12.5px' }}
                >
                  <span>Open {mod.title} Hub</span>
                  <ArrowRight size={14} />
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Program Architecture & IEEE Hackathon Overview Note */}
      <div className="placeholder-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <Sparkles size={22} color="var(--gov-blue-600)" />
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--gov-slate-900)' }}>
            SKILLTRACE Architecture & Integration Standards
          </h3>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
          SKILLTRACE integrates candidate identity, credential verification, biometric attendance, outcome audit trails (EPFO/ESIC), and predictive machine learning models into a unified decision dashboard for policymakers and training providers.
        </p>
      </div>
    </div>
  );
}
