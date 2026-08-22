import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';

// Pages
import LandingPage from './pages/LandingPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import TaskCenterPage from './pages/TaskCenterPage';
import ComplaintCenterPage from './pages/ComplaintCenterPage';
import WasteOperationsPage from './pages/WasteOperationsPage';
import OrganizationMapPage from './pages/OrganizationMapPage';
import PartnerDiscoveryPage from './pages/PartnerDiscoveryPage';
import CollaborationCenterPage from './pages/CollaborationCenterPage';
import DataContributionPage from './pages/DataContributionPage';
import EnvironmentalIntelligencePage from './pages/EnvironmentalIntelligencePage';
import IntelligenceMapPage from './pages/IntelligenceMapPage';
import AiIntelligencePage from './pages/AiIntelligencePage';
import ImpactDashboardPage from './pages/ImpactDashboardPage';
import PerformancePage from './pages/PerformancePage';
import NotificationsPage from './pages/NotificationsPage';
import EscalationsPage from './pages/EscalationsPage';
import ReportingPage from './pages/ReportingPage';
import PublicOrgProfilePage from './pages/PublicOrgProfilePage';
import CommandCenterPage from './pages/CommandCenterPage';
import ApiIntegrationPage from './pages/ApiIntegrationPage';
import EcoSmartConnectionPage from './pages/EcoSmartConnectionPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing & Onboarding */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />

          {/* Authenticated / App Shell Routes */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tasks" element={<TaskCenterPage />} />
            <Route path="/complaints" element={<ComplaintCenterPage />} />
            <Route path="/waste-operations" element={<WasteOperationsPage />} />
            <Route path="/organization-map" element={<OrganizationMapPage />} />
            <Route path="/partner-discovery" element={<PartnerDiscoveryPage />} />
            <Route path="/collaboration" element={<CollaborationCenterPage />} />
            <Route path="/data-contribution" element={<DataContributionPage />} />
            <Route path="/environmental-intelligence" element={<EnvironmentalIntelligencePage />} />
            <Route path="/intelligence-map" element={<IntelligenceMapPage />} />
            <Route path="/ai-intelligence" element={<AiIntelligencePage />} />
            <Route path="/impact" element={<ImpactDashboardPage />} />
            <Route path="/performance" element={<PerformancePage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/escalations" element={<EscalationsPage />} />
            <Route path="/reporting" element={<ReportingPage />} />
            <Route path="/organization-profile" element={<PublicOrgProfilePage />} />
            <Route path="/command-center" element={<CommandCenterPage />} />
            <Route path="/api-integration" element={<ApiIntegrationPage />} />
            <Route path="/eco-smart-connection" element={<EcoSmartConnectionPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
