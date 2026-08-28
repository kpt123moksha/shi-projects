import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function RootCausePage() {
  const intelSection = navigationSections.find((s) => s.id === 'intelligence');

  return (
    <PlaceholderPage
      section="Intelligence"
      title="Root-Cause Diagnostic & Causality Explorer"
      description="Multi-variable attribution engine uncovering systemic blockers: stipend delays, transport accessibility, trainer pedagogical quality, and peer dynamics."
      iconName="GitMerge"
      routePath="/intelligence/root-cause"
      suggestedComponentPath="src/pages/intelligence/RootCausePage.jsx"
      siblingRoutes={intelSection?.children || []}
      kpis={[
        { label: 'Stipend Disbursal Delay Impact', value: '38.2%', subtext: 'contribution to early dropout', iconName: 'DollarSign', accent: 'rose' },
        { label: 'Commute Distance (>15km)', value: '27.4%', subtext: 'rural connectivity barrier', iconName: 'MapPin', accent: 'amber' },
        { label: 'Trainer Turnover Rate', value: '14.1%', subtext: 'center quality variance', iconName: 'Users', accent: 'indigo' },
        { label: 'Language / Content Barrier', value: '11.8%', subtext: 'regional dialect mismatch', iconName: 'BookOpen', accent: 'blue' },
      ]}
      handoverNotes="Integration target: SHAP / Feature importance breakdown charts, correlation matrix of center parameters vs retention, and diagnostic drilldown."
    />
  );
}
