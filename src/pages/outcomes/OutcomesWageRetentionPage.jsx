import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function OutcomesWageRetentionPage() {
  const outcomesSection = navigationSections.find((s) => s.id === 'outcomes');

  return (
    <PlaceholderPage
      section="Outcomes"
      title="Wage Progression & Retention Analytics"
      description="Longitudinal economic impact assessment: 6-month and 12-month job continuity, promotion rates, and salary growth over baseline."
      iconName="DollarSign"
      routePath="/outcomes/wage-retention"
      suggestedComponentPath="src/pages/outcomes/OutcomesWageRetentionPage.jsx"
      siblingRoutes={outcomesSection?.children || []}
      kpis={[
        { label: '6-Month Retention Rate', value: '74.8%', change: '+4.1%', changeType: 'positive', subtext: 'continuous statutory contribution', iconName: 'TrendingUp', accent: 'emerald' },
        { label: '12-Month Retention Rate', value: '62.4%', change: '+3.0%', changeType: 'positive', subtext: 'long-term career stability', iconName: 'ShieldCheck', accent: 'blue' },
        { label: 'Avg 1-Year Wage Growth', value: '+21.4%', subtext: 'appraisal & increment delta', iconName: 'DollarSign', accent: 'indigo' },
        { label: 'Top Retention Sector', value: 'Healthcare (88%)', subtext: 'highest longevity', iconName: 'Award', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Longitudinal cohort retention curves, salary progression line charts, and district-level economic multiplier tables."
    />
  );
}
