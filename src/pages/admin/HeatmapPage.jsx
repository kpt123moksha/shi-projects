import PlaceholderPage from '../../components/common/PlaceholderPage';
import { navigationSections } from '../../data/navigationData';

export default function HeatmapPage() {
  const adminSection = navigationSections.find((s) => s.id === 'admin');

  return (
    <PlaceholderPage
      section="Administration"
      title="Geographic Skill & Placement Heatmap"
      description="Spatial GIS analytics: density of training center capacity, district-wise placement saturation, migration corridors, and underserved clusters."
      iconName="Map"
      routePath="/admin/heatmap"
      suggestedComponentPath="src/pages/admin/HeatmapPage.jsx"
      siblingRoutes={adminSection?.children || []}
      kpis={[
        { label: 'Highest Density State', value: 'Uttar Pradesh (18.2%)', subtext: 'total mobilization share', iconName: 'MapPin', accent: 'blue' },
        { label: 'Highest Placement Ratio', value: 'Tamil Nadu (84.1%)', subtext: 'industrial corridor absorption', iconName: 'TrendingUp', accent: 'emerald' },
        { label: 'Underserved Pin Codes', value: '412 Clusters', subtext: 'recommended for new TCs', iconName: 'AlertTriangle', accent: 'rose' },
        { label: 'Major Migration Flow', value: 'East → West/South', subtext: 'inter-state placement corridor', iconName: 'Briefcase', accent: 'amber' },
      ]}
      handoverNotes="Integration target: Interactive GIS/SVG India State & District map heatmap, layer toggles (Enrollments, Placements, Risk, Center Density), and hover tooltip cards."
    />
  );
}
