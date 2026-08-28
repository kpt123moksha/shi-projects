import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function AdminHubPage() {
  const adminSection = navigationSections.find((s) => s.id === 'admin');

  return (
    <PlaceholderPage
      section="Administration"
      title="Master Governance & Registry Console"
      description="Centralized administrative master data: accredited training centers, QP-NOS course curricula, district allocations, and demographic diversity quotas."
      iconName="SlidersHorizontal"
      routePath="/admin"
      suggestedComponentPath="src/pages/admin/AdminHubPage.jsx"
      siblingRoutes={adminSection?.children || []}
      kpis={[
        { label: 'Active Training Providers', value: '4,280', subtext: 'accredited SMART centers', iconName: 'Building2', accent: 'blue' },
        { label: 'Accredited QP Courses', value: '1,420', subtext: 'NSQF approved syllabi', iconName: 'BookOpen', accent: 'emerald' },
        { label: 'Operational Districts', value: '742', subtext: '100% pan-India coverage', iconName: 'MapPin', accent: 'indigo' },
        { label: 'Scheduled Batches (FY26)', value: '18,450', subtext: 'active & upcoming cohorts', iconName: 'Layers', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Governance registry search, partner onboarding workflow, district allocation matrix, and system audit logs."
    />
  );
}
