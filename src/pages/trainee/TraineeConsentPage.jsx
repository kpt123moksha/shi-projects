import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function TraineeConsentPage() {
  const traineeSection = navigationSections.find((s) => s.id === 'trainee');

  return (
    <PlaceholderPage
      section="Trainee"
      title="Consent Management & DPDP Compliance"
      description="Digital Personal Data Protection (DPDP) compliant consent audit logs, purpose limitations, and granular sharing authorizations."
      iconName="ShieldCheck"
      routePath="/trainee/consent"
      suggestedComponentPath="src/pages/trainee/TraineeConsentPage.jsx"
      siblingRoutes={traineeSection?.children || []}
      kpis={[
        { label: 'Active Consent Artifacts', value: '1,412,800', change: '98.9%', changeType: 'positive', subtext: 'digitally signed & timestamped', iconName: 'ShieldCheck', accent: 'emerald' },
        { label: 'Employer Data Sharing Consents', value: '1,280,450', subtext: 'opted-in for job matching', iconName: 'Briefcase', accent: 'blue' },
        { label: 'Wage Verification Consents', value: '1,190,200', subtext: 'authorized EPFO query', iconName: 'FileText', accent: 'indigo' },
        { label: 'Revocation Requests', value: '142', change: '<0.01%', changeType: 'neutral', subtext: 'processed within 24h', iconName: 'AlertTriangle', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Consent ledger table, granular permission toggles (EPFO, Employer Match, Research), and digital signature verifier."
    />
  );
}
