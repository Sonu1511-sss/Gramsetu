import { Routes, Route, Navigate } from 'react-router-dom';
import { DemoDataProvider } from './context/DemoDataContext';
import { ToastProvider } from './hooks/useToast';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { MainLayout } from './layouts/MainLayout';
import { useAuth } from './hooks/useAuth';
import { LoginPage } from './pages/auth/LoginPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { CitizensPage } from './pages/citizens/CitizensPage';
import { HouseholdsPage } from './pages/households/HouseholdsPage';
import { WardsPage } from './pages/wards/WardsPage';
import { MembersPage } from './pages/members/MembersPage';
import { GramInformerPage } from './pages/notices/GramInformerPage';
import { NoticesPage } from './pages/notices/NoticesPage';
import { ComplaintsPage } from './pages/complaints/ComplaintsPage';
import { MeetingsPage } from './pages/meetings/MeetingsPage';
import { SchemesPage } from './pages/schemes/SchemesPage';
import { ProjectsPage } from './pages/projects/ProjectsPage';
import { WorkersPage } from './pages/workers/WorkersPage';
import { FinancePage } from './pages/finance/FinancePage';
import { VillagePage } from './pages/village/VillagePage';
import { DirectoryPage } from './pages/directory/DirectoryPage';
import { ProfessionalsPage } from './pages/professionals/ProfessionalsPage';
import { CareerGuidancePage } from './pages/career/CareerGuidancePage';
import { FarmerPortalPage } from './pages/farmer/FarmerPortalPage';
import { BusinessesPage } from './pages/businesses/BusinessesPage';
import { DocumentsPage } from './pages/documents/DocumentsPage';
import { GalleryPage } from './pages/gallery/GalleryPage';
import { ReportsPage } from './pages/reports/ReportsPage';
import { AIAssistantPage } from './pages/ai-intelligence/AIAssistantPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { RolesPage } from './pages/settings/RolesPage';
import { AuditLogsPage } from './pages/settings/AuditLogsPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { SarpanchProfilePage } from './pages/profile/SarpanchProfilePage';

function RootEntryRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />;
}

export function App() {
  return (
    <DemoDataProvider>
      <ToastProvider>
        <Routes>
          {/* Direct Demo Entry: Login First, Then Dashboard */}
          <Route path="/" element={<RootEntryRedirect />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Role Portal & Admin Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/analytics" element={<AdminDashboard />} />
              <Route path="/village" element={<VillagePage />} />
              <Route path="/wards" element={<WardsPage />} />
              <Route path="/members" element={<MembersPage defaultFilter="All" />} />
              <Route path="/staff" element={<MembersPage defaultFilter="Field Staff" />} />
              <Route path="/citizens" element={<CitizensPage />} />
              <Route path="/households" element={<HouseholdsPage />} />
              <Route path="/gram-informer" element={<GramInformerPage />} />
              <Route path="/notices" element={<NoticesPage />} />
              <Route path="/complaints" element={<ComplaintsPage />} />
              <Route path="/meetings" element={<MeetingsPage />} />
              <Route path="/schemes" element={<SchemesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/workers" element={<WorkersPage />} />
              <Route path="/finance" element={<FinancePage />} />
              <Route path="/directory" element={<DirectoryPage />} />
              <Route path="/professionals" element={<ProfessionalsPage />} />
              <Route path="/career-guidance" element={<CareerGuidancePage />} />
              <Route path="/farmer-portal" element={<FarmerPortalPage />} />
              <Route path="/businesses" element={<BusinessesPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/ai-assistant" element={<AIAssistantPage />} />
              <Route path="/ai-intelligence" element={<AIAssistantPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/roles" element={<RolesPage />} />
              <Route path="/audit-logs" element={<AuditLogsPage />} />
              <Route path="/profile" element={<SarpanchProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </DemoDataProvider>
  );
}

export default App;
