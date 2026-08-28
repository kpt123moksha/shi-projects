import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function DistrictsPage() {
  const adminSection = navigationSections.find((s) => s.id === 'admin');

  return (
    <PlaceholderPage
      section="Administration"
      title="District Skill Committees (DSC) & Regional Targets"
      description="District-level skilling plans, annual mobilization targets, Aspirational District initiatives, and local District Skill Development Plans (DSDP)."
      iconName="MapPin"
      routePath="/admin/districts"
      suggestedComponentPath="src/pages/admin/DistrictsPage.jsx"
      siblingRoutes={adminSection?.children || []}
      kpis={[
        { label: 'Aspirational Districts Covered', value: '112 / 112', subtext: '100% targeted reach', iconName: 'Target', accent: 'emerald' },
        { label: 'Avg District Target Fulfillment', value: '88.4%', change: '+6.2%', changeType: 'positive', subtext: 'against FY26 quotas', iconName: 'TrendingUp', accent: 'blue' },
        { label: 'Active DSC Committees', value: '742', subtext: 'chaired by District Collectors', iconName: 'ShieldCheck', accent: 'indigo' },
        { label: 'Special Tribal / Hill Quotas', value: '184 Districts', subtext: 'enhanced per-trainee stipend', iconName: 'MapPin', accent: 'amber' },
      ]}
      handoverNotes="Integration target: District performance table (searchable, filterable by State), target vs achieved progress bars, and DSC nodal officer contacts."
    />
  );
}
