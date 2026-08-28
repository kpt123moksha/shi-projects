import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function TraineeProfilePage() {
  const traineeSection = navigationSections.find((s) => s.id === 'trainee');

  return (
    <PlaceholderPage
      section="Trainee"
      title="Trainee Comprehensive Profile"
      description="Individual 360-degree candidate dossier: socio-economic background, education, assessment scores, and verified contact details."
      iconName="User"
      routePath="/trainee/profile"
      suggestedComponentPath="src/pages/trainee/TraineeProfilePage.jsx"
      siblingRoutes={traineeSection?.children || []}
      kpis={[
        { label: 'Candidate Dossier Status', value: 'Complete', subtext: '100% data fields captured', iconName: 'CheckCircle2', accent: 'emerald' },
        { label: 'APAAR / ABC ID', value: 'Linked', subtext: 'Academic Bank of Credits', iconName: 'ShieldCheck', accent: 'blue' },
        { label: 'Socio-Economic Category', value: 'Rural BPL', subtext: 'Priority tier 1', iconName: 'PieChart', accent: 'indigo' },
        { label: 'Stipend Disbursal', value: 'Direct DBT', subtext: 'PFMS verified account', iconName: 'DollarSign', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Candidate selector, personal identity card, education background timeline, and document verification viewer."
    />
  );
}
