import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function OutcomesVerificationPage() {
  const outcomesSection = navigationSections.find((s) => s.id === 'outcomes');

  return (
    <PlaceholderPage
      section="Outcomes"
      title="Employer & Wage Verification (EPFO/ESIC Pipeline)"
      description="Automated API reconciliation with statutory wage databases (EPFO UAN, ESIC IP, MCA corporate registry, and bank salary credits)."
      iconName="CheckCircle2"
      routePath="/outcomes/verification"
      suggestedComponentPath="src/pages/outcomes/OutcomesVerificationPage.jsx"
      siblingRoutes={outcomesSection?.children || []}
      kpis={[
        { label: 'UAN / EPFO Direct Matched', value: '712,400', change: '+18.2%', changeType: 'positive', subtext: 'zero-touch verified records', iconName: 'CheckCircle2', accent: 'emerald' },
        { label: 'ESIC Contribution Active', value: '684,100', subtext: 'verified health coverage', iconName: 'ShieldCheck', accent: 'blue' },
        { label: 'Manual Audit Queue', value: '18,240', change: '-24%', changeType: 'positive', subtext: 'salary slip upload review', iconName: 'Clock', accent: 'indigo' },
        { label: 'Disputed Claims Flagged', value: '2,150', change: '<0.3%', changeType: 'neutral', subtext: 'audit cell inquiry', iconName: 'AlertTriangle', accent: 'rose' },
      ]}
      handoverNotes="Integration target: Automated verification status pipeline (Pending, Verified, Mismatched, Disputed), batch upload modal, and audit trail inspector."
    />
  );
}
