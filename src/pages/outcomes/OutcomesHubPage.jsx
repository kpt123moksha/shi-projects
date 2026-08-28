import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function OutcomesHubPage() {
  const outcomesSection = navigationSections.find((s) => s.id === 'outcomes');

  return (
    <PlaceholderPage
      section="Outcomes"
      title="Placement & Outcomes Intelligence Hub"
      description="National placement audits, wage verification pipelines, 30/60/90-day retention tracking, and employer satisfaction benchmarks."
      iconName="TrendingUp"
      routePath="/outcomes"
      suggestedComponentPath="src/pages/outcomes/OutcomesHubPage.jsx"
      siblingRoutes={outcomesSection?.children || []}
      kpis={[
        { label: 'Overall Placement Rate', value: '77.0%', change: '+5.4%', changeType: 'positive', subtext: 'of certified candidates', iconName: 'TrendingUp', accent: 'emerald' },
        { label: 'Avg Starting Wage', value: '₹18,450', change: '+9.2%', changeType: 'positive', subtext: 'per month base salary', iconName: 'DollarSign', accent: 'blue' },
        { label: 'Formal Sector Placements', value: '82.4%', subtext: 'with provident fund / ESIC', iconName: 'Briefcase', accent: 'indigo' },
        { label: 'Active Employer Partners', value: '8,420', change: '+320 this mo', changeType: 'positive', subtext: 'accredited hiring entities', iconName: 'Building2', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Placement summary charts (by sector, gender, geography), wage distribution histograms, and verified vs self-reported comparison metrics."
    />
  );
}
