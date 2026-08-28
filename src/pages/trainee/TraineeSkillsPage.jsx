import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function TraineeSkillsPage() {
  const traineeSection = navigationSections.find((s) => s.id === 'trainee');

  return (
    <PlaceholderPage
      section="Trainee"
      title="Skills & Competency Framework"
      description="National Skills Qualifications Framework (NSQF) levels, micro-credentials, practical rubric assessments, and verified skill badges."
      iconName="Award"
      routePath="/trainee/skills"
      suggestedComponentPath="src/pages/trainee/TraineeSkillsPage.jsx"
      siblingRoutes={traineeSection?.children || []}
      kpis={[
        { label: 'Avg Competency Score', value: '84.6%', change: '+3.4%', changeType: 'positive', subtext: 'practical & viva benchmark', iconName: 'Award', accent: 'emerald' },
        { label: 'NSQF Level 4+ Certified', value: '742,300', change: '+14.2%', changeType: 'positive', subtext: 'advanced vocational skills', iconName: 'TrendingUp', accent: 'blue' },
        { label: 'Digital Badges Issued', value: '2,140,800', subtext: 'verifiable W3C credentials', iconName: 'Sparkles', accent: 'indigo' },
        { label: 'Re-assessment Required', value: '4,180', change: '-12%', changeType: 'positive', subtext: 'below passing threshold', iconName: 'AlertTriangle', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Radar chart of candidate competencies vs QP-NOS benchmarks, module scorecards, and verifiable badge issuance UI."
    />
  );
}
