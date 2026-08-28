import { Routes, Route } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';

// Overview
import OverviewPage from '../pages/overview/OverviewPage';

// Trainee Module Pages
import TraineeHubPage from '../pages/trainee/TraineeHubPage';
import TraineeProfilePage from '../pages/trainee/TraineeProfilePage';
import TraineeConsentPage from '../pages/trainee/TraineeConsentPage';
import TraineeSkillsPage from '../pages/trainee/TraineeSkillsPage';
import TraineeTimelinePage from '../pages/trainee/TraineeTimelinePage';

// Outcomes Module Pages
import OutcomesHubPage from '../pages/outcomes/OutcomesHubPage';
import OutcomesFollowUpPage from '../pages/outcomes/OutcomesFollowUpPage';
import OutcomesEmploymentPage from '../pages/outcomes/OutcomesEmploymentPage';
import OutcomesVerificationPage from '../pages/outcomes/OutcomesVerificationPage';
import OutcomesWageRetentionPage from '../pages/outcomes/OutcomesWageRetentionPage';

// Intelligence Module Pages
import IntelligenceHubPage from '../pages/intelligence/IntelligenceHubPage';
import SkillGapPage from '../pages/intelligence/SkillGapPage';
import RiskPage from '../pages/intelligence/RiskPage';
import RootCausePage from '../pages/intelligence/RootCausePage';
import InterventionPage from '../pages/intelligence/InterventionPage';

// Administration Module Pages
import AdminHubPage from '../pages/admin/AdminHubPage';
import CohortsPage from '../pages/admin/CohortsPage';
import CoursesPage from '../pages/admin/CoursesPage';
import ProvidersPage from '../pages/admin/ProvidersPage';
import DistrictsPage from '../pages/admin/DistrictsPage';
import DemographicsPage from '../pages/admin/DemographicsPage';
import HeatmapPage from '../pages/admin/HeatmapPage';

// Fallback Page
import NotFoundPage from '../pages/NotFoundPage';

/**
 * SKILLTRACE Master Router Definition
 *
 * Developers can modify individual page components in `src/pages/<module>/...`
 * without touching this top-level layout routing structure.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Overview */}
        <Route index element={<OverviewPage />} />

        {/* Trainee Module Routes */}
        <Route path="trainee">
          <Route index element={<TraineeHubPage />} />
          <Route path="profile" element={<TraineeProfilePage />} />
          <Route path="consent" element={<TraineeConsentPage />} />
          <Route path="skills" element={<TraineeSkillsPage />} />
          <Route path="timeline" element={<TraineeTimelinePage />} />
        </Route>

        {/* Outcomes Module Routes */}
        <Route path="outcomes">
          <Route index element={<OutcomesHubPage />} />
          <Route path="follow-up" element={<OutcomesFollowUpPage />} />
          <Route path="employment" element={<OutcomesEmploymentPage />} />
          <Route path="verification" element={<OutcomesVerificationPage />} />
          <Route path="wage-retention" element={<OutcomesWageRetentionPage />} />
        </Route>

        {/* Intelligence Module Routes */}
        <Route path="intelligence">
          <Route index element={<IntelligenceHubPage />} />
          <Route path="skill-gap" element={<SkillGapPage />} />
          <Route path="risk" element={<RiskPage />} />
          <Route path="root-cause" element={<RootCausePage />} />
          <Route path="intervention" element={<InterventionPage />} />
        </Route>

        {/* Administration Module Routes */}
        <Route path="admin">
          <Route index element={<AdminHubPage />} />
          <Route path="cohorts" element={<CohortsPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="providers" element={<ProvidersPage />} />
          <Route path="districts" element={<DistrictsPage />} />
          <Route path="demographics" element={<DemographicsPage />} />
          <Route path="heatmap" element={<HeatmapPage />} />
        </Route>

        {/* Catch-all 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
