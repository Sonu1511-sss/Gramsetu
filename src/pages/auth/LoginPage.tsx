import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield,
  Crown,
  UserCheck,
  Users,
  FileText,
  ClipboardList,
  Briefcase,
  Megaphone,
  HardHat,
  User,
  GraduationCap,
  Sprout,
  Network,
  Store,
  Building2,
  ArrowRight,
  Globe,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import { DEMO_ROLES_META } from '../../mock-data/users';
import { useAuth } from '../../hooks/useAuth';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { UserRole } from '../../types';
import { Avatar } from '../../components/common/Avatar';

// Temporary flag: keep all other login roles disabled in UI without deleting source code
const SHOW_OTHER_DEMO_ROLES = false;

const roleIcons: Record<UserRole, any> = {
  super_admin: Shield,
  sarpanch: Crown,
  up_sarpanch: UserCheck,
  panch: Users,
  secretary: FileText,
  sahayak_secretary: ClipboardList,
  gram_rojgar_sahayak: Briefcase,
  kotwar: Megaphone,
  mate: HardHat,
  citizen: User,
  student: GraduationCap,
  farmer: Sprout,
  professional: Network,
  business_owner: Store,
  block_officer: Building2
};

export function LoginPage() {
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Administration' | 'Field & Delivery' | 'Community' | 'Oversight'>('All');
  const { loginWithRole } = useAuth();
  const { villageConfig, addAuditLog } = useDemoData();
  const { success } = useToast();
  const navigate = useNavigate();

  const sp = villageConfig.sarpanchProfile;

  const handleRoleLogin = async (role: UserRole, label: string) => {
    const user = await loginWithRole(role);
    const activeName = role === 'sarpanch' ? sp.fullName : user.name;
    addAuditLog('Demo role login', 'Authentication', `Logged in as ${activeName} (${label})`, activeName, label);
    success(`Welcome, ${activeName}`, `${villageConfig.websiteName} • ${sp.platform}`);
    navigate('/dashboard', { replace: true });
  };

  const filteredRoles =
    categoryFilter === 'All'
      ? DEMO_ROLES_META
      : DEMO_ROLES_META.filter((r) => r.category === categoryFilter);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between">
      {/* Top Bar */}
      <header className="bg-[#14532D] text-white px-4 sm:px-8 py-3 border-b border-white/10">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F59E0B] text-[#0F172A] flex items-center justify-center font-bold">
              {villageConfig.logoText}
            </div>
            <div>
              <div className="font-semibold text-sm">{villageConfig.websiteName}</div>
              <div className="text-[11px] text-emerald-200">{sp.platform} • {villageConfig.district}, {villageConfig.state}</div>
            </div>
          </div>

          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Public Village Website</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        {!SHOW_OTHER_DEMO_ROLES ? (
          /* Sarpanch-Only Login View */
          <div className="w-full max-w-md bg-white rounded-xl border border-[#E2E8F0] shadow-xs overflow-hidden">
            <div className="px-6 py-5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#166534]">
                  {villageConfig.websiteName}
                </div>
                <h1 className="text-lg font-semibold text-[#0F172A] mt-0.5">
                  Sarpanch Login
                </h1>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#DCFCE7] text-[#14532D] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <Avatar
                  src={sp.avatar}
                  name={sp.fullName}
                  size="card"
                  className="rounded-xl"
                />
                <div className="min-w-0">
                  <div className="text-base font-semibold text-[#0F172A] truncate">
                    {sp.fullName}
                  </div>
                  <div className="text-xs font-medium text-[#166534] mt-0.5">
                    {sp.designation}, {villageConfig.websiteName}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    {sp.platform}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleRoleLogin('sarpanch', sp.designation)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors shadow-xs"
              >
                <span>Login to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="p-3 rounded-lg bg-[#DCFCE7]/40 border border-[#166534]/15 text-[11px] text-[#0F172A]/80 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                <span>
                  Demo mode active — no real credentials or OTP required. Other demo roles are currently disabled for this Sarpanch presentation.
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Preserved Multi-Role Demo Grid Source Code (Disabled when SHOW_OTHER_DEMO_ROLES = false) */
          <div className="max-w-7xl w-full space-y-6">
            <div className="flex items-center gap-2 flex-wrap">
              {(['All', 'Administration', 'Field & Delivery', 'Community', 'Oversight'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                    categoryFilter === cat
                      ? 'bg-[#14532D] text-white'
                      : 'bg-white border border-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredRoles.map((item) => {
                const Icon = roleIcons[item.role];
                return (
                  <div key={item.role} className="bg-white rounded-xl border border-[#E2E8F0] p-5 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#DCFCE7] text-[#14532D] flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-base font-semibold text-[#0F172A]">{item.label}</h2>
                      <p className="text-xs text-[#64748B] mt-1">{item.description}</p>
                    </div>
                    <button
                      onClick={() => handleRoleLogin(item.role, item.label)}
                      className="mt-4 w-full py-2 rounded-lg bg-[#14532D] text-white text-xs font-semibold"
                    >
                      Login as Demo User
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E2E8F0] py-3.5 px-4 text-center text-xs text-[#64748B]">
        {villageConfig.websiteName} • {sp.platform} • Developed by{' '}
        <span className="font-semibold text-[#0F172A]">{sp.developedBy}</span>
      </footer>
    </div>
  );
}
