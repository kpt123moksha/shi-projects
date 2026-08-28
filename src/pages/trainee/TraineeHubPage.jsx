import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function TraineeHubPage() {
  const traineeSection = navigationSections.find((s) => s.id === 'trainee');

  return (
    <PlaceholderPage
      section="Trainee"
      title="Trainee Overview & Registry Hub"
      description="Centralized candidate enrollment tracking, biometric attendance, batch allocation, and verifiable profile dossiers."
      iconName="Users"
      routePath="/trainee"
      suggestedComponentPath="src/pages/trainee/TraineeHubPage.jsx"
      siblingRoutes={traineeSection?.children || []}
      kpis={[
        { label: 'Active Enrolled Trainees', value: '1,428,950', change: '+8.3%', changeType: 'positive', subtext: 'across 742 districts', iconName: 'Users', accent: 'blue' },
        { label: 'Aadhaar eKYC Verified', value: '98.4%', change: '+1.2%', changeType: 'positive', subtext: 'UIDAI linked candidates', iconName: 'ShieldCheck', accent: 'emerald' },
        { label: 'Avg Daily Attendance', value: '89.2%', change: '+3.1%', changeType: 'positive', subtext: 'biometric/AEBAS logs', iconName: 'Clock', accent: 'indigo' },
        { label: 'Pending Assessments', value: '38,420', change: '-5.0%', changeType: 'neutral', subtext: 'scheduled this month', iconName: 'Award', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Connect Trainee table filters (district, sector, gender, batch), candidate search, and summary cohort cards."
    />
  );
}
