import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function CohortsPage() {
  const adminSection = navigationSections.find((s) => s.id === 'admin');

  return (
    <PlaceholderPage
      section="Administration"
      title="Cohort & Batch Lifecycle Management"
      description="Batch scheduling, classroom capacity allocations, biometric AEBAS center binding, and milestone progress monitoring."
      iconName="Layers"
      routePath="/admin/cohorts"
      suggestedComponentPath="src/pages/admin/CohortsPage.jsx"
      siblingRoutes={adminSection?.children || []}
      kpis={[
        { label: 'Active Running Cohorts', value: '6,140', subtext: 'currently in session', iconName: 'Layers', accent: 'blue' },
        { label: 'Avg Batch Fill Ratio', value: '94.2%', subtext: '28/30 seats occupied', iconName: 'Users', accent: 'emerald' },
        { label: 'Upcoming Batches (30d)', value: '1,890', subtext: 'ready for induction', iconName: 'Clock', accent: 'indigo' },
        { label: 'Delayed Schedule Batches', value: '84', change: '1.3%', changeType: 'neutral', subtext: 'center adjustment needed', iconName: 'AlertTriangle', accent: 'rose' },
      ]}
      handoverNotes="Integration target: Batch scheduling calendar, cohort capacity manager, candidate assignment drawer, and center-level roster view."
    />
  );
}
