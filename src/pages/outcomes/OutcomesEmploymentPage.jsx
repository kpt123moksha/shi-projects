import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function OutcomesEmploymentPage() {
  const outcomesSection = navigationSections.find((s) => s.id === 'outcomes');

  return (
    <PlaceholderPage
      section="Outcomes"
      title="Employment & Placement Distribution"
      description="Sectoral hiring breakdown, captive vs open market placements, self-employment/micro-entrepreneurship tracking, and job role mapping."
      iconName="Briefcase"
      routePath="/outcomes/employment"
      suggestedComponentPath="src/pages/outcomes/OutcomesEmploymentPage.jsx"
      siblingRoutes={outcomesSection?.children || []}
      kpis={[
        { label: 'Wage Employment Placements', value: '756,200', change: '82.3%', changeType: 'neutral', subtext: 'of total placed candidates', iconName: 'Briefcase', accent: 'blue' },
        { label: 'Self-Employed / Micro-Entr.', value: '162,140', change: '17.7%', changeType: 'neutral', subtext: 'Mudra / PM-SVANidhi aided', iconName: 'TrendingUp', accent: 'emerald' },
        { label: 'Top Sector: Electronics / Tech', value: '28.4%', subtext: 'highest demand volume', iconName: 'Award', accent: 'indigo' },
        { label: 'Inter-State Migrant Placed', value: '24.1%', subtext: 'provided transit & hostel support', iconName: 'MapPin', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Sectoral breakdown pie/donut charts, industry partner leaderboard, role classification filters, and job offer verification table."
    />
  );
}
