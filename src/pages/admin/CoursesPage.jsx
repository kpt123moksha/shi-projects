import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function CoursesPage() {
  const adminSection = navigationSections.find((s) => s.id === 'admin');

  return (
    <PlaceholderPage
      section="Administration"
      title="Accredited Course & Curriculum Registry"
      description="Official Qualification Pack - National Occupational Standards (QP-NOS) registry, NSQF level mapping, hours breakdown, and syllabus repository."
      iconName="BookOpen"
      routePath="/admin/courses"
      suggestedComponentPath="src/pages/admin/CoursesPage.jsx"
      siblingRoutes={adminSection?.children || []}
      kpis={[
        { label: 'Registered QP Courses', value: '1,420', subtext: 'across 38 Sector Skill Councils', iconName: 'BookOpen', accent: 'blue' },
        { label: 'Green & Future Skills Courses', value: '184', change: '+32 this yr', changeType: 'positive', subtext: 'Renewable, Drone, AI', iconName: 'Sparkles', accent: 'emerald' },
        { label: 'Avg Course Duration', value: '380 Hours', subtext: 'theory + practical lab + OJT', iconName: 'Clock', accent: 'indigo' },
        { label: 'Updated NOS Standards (2026)', value: '412', subtext: 'aligned to industry feedback', iconName: 'CheckCircle2', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Course catalog grid with Sector filters, QP search, NSQF level badge chips, and curriculum module expanders."
    />
  );
}
