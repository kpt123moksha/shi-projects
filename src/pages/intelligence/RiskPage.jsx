import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function RiskPage() {
  const intelSection = navigationSections.find((s) => s.id === 'intelligence');

  return (
    <PlaceholderPage
      section="Intelligence"
      title="Candidate Attrition & Early Warning Risk Engine"
      description="Predictive classification model identifying candidates at elevated risk of dropouts during classroom training and on-the-job apprenticeship."
      iconName="AlertTriangle"
      routePath="/intelligence/risk"
      suggestedComponentPath="src/pages/intelligence/RiskPage.jsx"
      siblingRoutes={intelSection?.children || []}
      kpis={[
        { label: 'Critical Risk Candidates (>80%)', value: '3,840', subtext: 'immediate intervention needed', iconName: 'AlertTriangle', accent: 'rose' },
        { label: 'Moderate Risk (50-80%)', value: '10,370', subtext: 'counselor follow-up assigned', iconName: 'Clock', accent: 'amber' },
        { label: 'Model Prediction Accuracy', value: '91.3%', subtext: 'ROC-AUC verified benchmark', iconName: 'ShieldCheck', accent: 'emerald' },
        { label: 'Top Risk Factor', value: 'Attendance Dip (>3d)', subtext: 'strongest predictor weight', iconName: 'Users', accent: 'blue' },
      ]}
      handoverNotes="Integration target: Risk priority triage table (sortable by risk score, days absent, center name), filter by risk tier, and quick dispatch button."
    />
  );
}
