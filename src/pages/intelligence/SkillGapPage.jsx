import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function SkillGapPage() {
  const intelSection = navigationSections.find((s) => s.id === 'intelligence');

  return (
    <PlaceholderPage
      section="Intelligence"
      title="District & Sectoral Skill Gap Analysis"
      description="Real-time macro and micro labor market demand analysis comparing employer job openings vs candidate pipeline by Qualification Pack (QP)."
      iconName="Target"
      routePath="/intelligence/skill-gap"
      suggestedComponentPath="src/pages/intelligence/SkillGapPage.jsx"
      siblingRoutes={intelSection?.children || []}
      kpis={[
        { label: 'Identified Skill Shortage Jobs', value: '184,200', subtext: 'open employer requisitions', iconName: 'Target', accent: 'rose' },
        { label: 'Surplus Capacity Sectors', value: '14 QP Codes', subtext: 'recommended quota rebalancing', iconName: 'Layers', accent: 'amber' },
        { label: 'Emerging Tech Deficit', value: '42.8%', subtext: 'Green energy, AI, automation', iconName: 'Sparkles', accent: 'blue' },
        { label: 'District Alignment Score', value: '78.2%', change: '+5.1%', changeType: 'positive', subtext: 'DSC planned vs real demand', iconName: 'MapPin', accent: 'emerald' },
      ]}
      handoverNotes="Integration target: Demand vs Supply comparison charts (Recharts Bar/Area), Sector skill matrices, and dynamic district gap selector."
    />
  );
}
