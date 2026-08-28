import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function TraineeTimelinePage() {
  const traineeSection = navigationSections.find((s) => s.id === 'trainee');

  return (
    <PlaceholderPage
      section="Trainee"
      title="Trainee Milestones & Lifecycle Timeline"
      description="Chronological journey tracking: mobilization, counseling, batch enrollment, practical training, OJT, certification, and post-placement touchpoints."
      iconName="Clock"
      routePath="/trainee/timeline"
      suggestedComponentPath="src/pages/trainee/TraineeTimelinePage.jsx"
      siblingRoutes={traineeSection?.children || []}
      kpis={[
        { label: 'Avg Journey Duration', value: '112 Days', subtext: 'enrollment to first placement', iconName: 'Clock', accent: 'blue' },
        { label: 'OJT Completion Rate', value: '92.1%', change: '+2.5%', changeType: 'positive', subtext: 'on-the-job training phase', iconName: 'Briefcase', accent: 'emerald' },
        { label: 'Assessment Turnaround', value: '4.2 Days', subtext: 'exam to certified credential', iconName: 'Award', accent: 'indigo' },
        { label: 'Milestone Dropoff Point', value: 'Mid-OJT (8%)', subtext: 'highest disengagement risk', iconName: 'AlertTriangle', accent: 'rose' },
      ]}
      handoverNotes="Integration target: Interactive vertical/horizontal timeline stepper with timestamped milestone badges, attendance heat strips, and placement trigger logs."
    />
  );
}
