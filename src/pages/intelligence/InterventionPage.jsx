import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function InterventionPage() {
  const intelSection = navigationSections.find((s) => s.id === 'intelligence');

  return (
    <PlaceholderPage
      section="Intelligence"
      title="Automated Intervention & Remediation Planner"
      description="Prescriptive action workflows: automated counselor dispatch, bridge learning modules, transport stipend approvals, and emergency career coaching."
      iconName="LifeBuoy"
      routePath="/intelligence/intervention"
      suggestedComponentPath="src/pages/intelligence/InterventionPage.jsx"
      siblingRoutes={intelSection?.children || []}
      kpis={[
        { label: 'Active Remediation Workflows', value: '8,420', subtext: 'currently being executed', iconName: 'LifeBuoy', accent: 'blue' },
        { label: 'Avg Time to Intervention', value: '18.4 Hrs', subtext: 'from risk flag trigger', iconName: 'Clock', accent: 'emerald' },
        { label: 'Success / Recovery Rate', value: '72.6%', change: '+8.4%', changeType: 'positive', subtext: 'candidates retained in course', iconName: 'TrendingUp', accent: 'indigo' },
        { label: 'Fast-Track Stipend Triggers', value: '2,910', subtext: 'automated DBT approvals', iconName: 'DollarSign', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Actionable recommendation cards (Assign Mentor, Offer Bridge Module, Issue Transit Pass), counselor response tracker, and workflow timeline."
    />
  );
}
