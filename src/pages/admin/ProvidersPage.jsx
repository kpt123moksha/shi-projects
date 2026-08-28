import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function ProvidersPage() {
  const adminSection = navigationSections.find((s) => s.id === 'admin');

  return (
    <PlaceholderPage
      section="Administration"
      title="Training Providers & Accredited Centers"
      description="SMART portal accredited training partners (TPs), training centers (TCs), infrastructure audit scores, and provider performance ratings."
      iconName="Building2"
      routePath="/admin/providers"
      suggestedComponentPath="src/pages/admin/ProvidersPage.jsx"
      siblingRoutes={adminSection?.children || []}
      kpis={[
        { label: 'Accredited Training Partners', value: '1,240', subtext: 'NSDC / State affiliated', iconName: 'Building2', accent: 'blue' },
        { label: 'Active Training Centers (TCs)', value: '6,850', subtext: 'geo-tagged biometric nodes', iconName: 'MapPin', accent: 'emerald' },
        { label: '5-Star Rated Centers', value: '42.8%', subtext: 'high placement & audit score', iconName: 'Award', accent: 'indigo' },
        { label: 'Under Review / Show Cause', value: '38', subtext: 'quality inspection flags', iconName: 'AlertTriangle', accent: 'rose' },
      ]}
      handoverNotes="Integration target: Training Provider leaderboard, center audit status badges, geo-location locator, and compliance verification modal."
    />
  );
}
