import { NavLink } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import { AlertCircle, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div>
      <PageHeader
        title="404 - Page Not Found"
        subtitle="The requested SKILLTRACE resource or module route does not exist."
        badge="Error"
        badgeVariant="danger"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: '404' }]}
      />

      <div className="placeholder-card" style={{ textAlign: 'center', alignItems: 'center', padding: '48px 24px' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--gov-rose-50)',
            color: 'var(--gov-rose-600)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}
        >
          <AlertCircle size={32} />
        </div>

        <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--gov-slate-900)', marginBottom: '8px' }}>
          Module Route Not Found
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '460px', marginBottom: '24px', lineHeight: '1.5' }}>
          The path you entered is not registered in the SKILLTRACE government dashboard shell. Please use the navigation sidebar or return to the overview page.
        </p>

        <NavLink to="/" className="btn btn-primary">
          <Home size={16} />
          <span>Return to Overview</span>
        </NavLink>
      </div>
    </div>
  );
}
