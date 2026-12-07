import { useAuth } from '../../hooks/useAuth';
import { AdminDashboard } from './AdminDashboard';
import {
  BusinessOwnerDashboard,
  CitizenDashboard,
  FarmerDashboard,
  KotwarDashboard,
  MateDashboard,
  PanchDashboard,
  ProfessionalDashboard,
  StudentDashboard
} from './RoleDashboards';

export function DashboardPage() {
  const { currentUser } = useAuth();

  switch (currentUser.role) {
    case 'citizen':
      return <CitizenDashboard />;
    case 'kotwar':
      return <KotwarDashboard />;
    case 'mate':
    case 'gram_rojgar_sahayak':
      return <MateDashboard />;
    case 'panch':
      return <PanchDashboard />;
    case 'student':
      return <StudentDashboard />;
    case 'farmer':
      return <FarmerDashboard />;
    case 'professional':
      return <ProfessionalDashboard />;
    case 'business_owner':
      return <BusinessOwnerDashboard />;
    case 'super_admin':
    case 'sarpanch':
    case 'up_sarpanch':
    case 'secretary':
    case 'sahayak_secretary':
    case 'block_officer':
    default:
      return <AdminDashboard />;
  }
}
