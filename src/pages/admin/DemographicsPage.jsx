import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function DemographicsPage() {
  const adminSection = navigationSections.find((s) => s.id === 'admin');

  return (
    <PlaceholderPage
      section="Administration"
      title="Inclusion & Demographic Benchmarks"
      description="Equity and affirmative inclusion tracking: Women participation ratios, Rural vs Urban distribution, SC/ST/OBC representation, and PwD candidate support."
      iconName="PieChart"
      routePath="/admin/demographics"
      suggestedComponentPath="src/pages/admin/DemographicsPage.jsx"
      siblingRoutes={adminSection?.children || []}
      kpis={[
        { label: 'Women Candidate Participation', value: '47.2%', change: '+4.8%', changeType: 'positive', subtext: 'exceeds 40% statutory target', iconName: 'Users', accent: 'emerald' },
        { label: 'Rural Candidate Share', value: '64.5%', subtext: 'Panchayat level mobilization', iconName: 'MapPin', accent: 'blue' },
        { label: 'SC / ST / OBC Representation', value: '58.9%', subtext: 'affirmative social inclusion', iconName: 'PieChart', accent: 'indigo' },
        { label: 'PwD Trainees Supported', value: '34,200', change: '+12%', changeType: 'positive', subtext: 'accessible center infrastructure', iconName: 'Award', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Demographic breakdown charts (Gender, Social Category, Urban/Rural), state inclusion benchmark comparisons, and equity KPI widgets."
    />
  );
}
