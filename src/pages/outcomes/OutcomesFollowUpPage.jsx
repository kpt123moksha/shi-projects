import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function OutcomesFollowUpPage() {
  const outcomesSection = navigationSections.find((s) => s.id === 'outcomes');

  return (
    <PlaceholderPage
      section="Outcomes"
      title="Post-Training Follow-Up & Contact Center"
      description="Systematic post-placement tracking: 30, 60, 90, and 180-day telephonic/digital touchpoints with candidates and hiring supervisors."
      iconName="PhoneCall"
      routePath="/outcomes/follow-up"
      suggestedComponentPath="src/pages/outcomes/OutcomesFollowUpPage.jsx"
      siblingRoutes={outcomesSection?.children || []}
      kpis={[
        { label: 'Follow-Up Reach Rate', value: '91.8%', change: '+2.1%', changeType: 'positive', subtext: 'connected within 3 attempts', iconName: 'PhoneCall', accent: 'blue' },
        { label: '30-Day Stability', value: '88.5%', subtext: 'retained in initial placement', iconName: 'CheckCircle2', accent: 'emerald' },
        { label: '60-Day Stability', value: '81.2%', subtext: 'ongoing active employment', iconName: 'Clock', accent: 'indigo' },
        { label: 'Needs Career Re-engagement', value: '11,450', subtext: 'candidates looking for redeployment', iconName: 'AlertTriangle', accent: 'rose' },
      ]}
      handoverNotes="Integration target: Follow-up survey call queue, sentiment indicator, job satisfaction breakdown, and grievance logging interface."
    />
  );
}
