import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PieChart,
  MapPin,
  Grid,
  Users,
  UserCheck,
  Home,
  Briefcase,
  Megaphone,
  MessageSquareText,
  AlertCircle,
  Calendar,
  Award,
  FolderGit2,
  HardHat,
  IndianRupee,
  BookOpen,
  Network,
  GraduationCap,
  Sprout,
  Store,
  FileText,
  Image,
  BarChart3,
  Bot,
  Bell,
  ShieldCheck,
  History,
  Settings,
  UserCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Globe
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { useDemoData } from '../../context/DemoDataContext';
import { UserRole } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

interface NavItem {
  name: string;
  nameHindi: string;
  path: string;
  icon: any;
  roles?: UserRole[];
  badge?: string;
  badgeTone?: 'green' | 'amber' | 'red' | 'blue';
}

interface NavSection {
  title: string;
  titleHindi: string;
  items: NavItem[];
}

export function Sidebar({ isOpen, onClose, isCollapsed = false, onToggleCollapse }: SidebarProps) {
  const { currentUser, logout } = useAuth();
  const { lang } = useLanguage();
  const { villageConfig, complaints, notifications } = useDemoData();
  const navigate = useNavigate();

  const openComplaintsCount = complaints.filter(
    (c) => c.status !== 'Resolved' && c.status !== 'Closed'
  ).length;
  const unreadNotifCount = notifications.filter((n) => !n.isRead).length;

  const adminRoles: UserRole[] = ['super_admin', 'sarpanch', 'up_sarpanch', 'secretary', 'block_officer'];
  const staffRoles: UserRole[] = [
    'super_admin',
    'sarpanch',
    'up_sarpanch',
    'panch',
    'secretary',
    'sahayak_secretary',
    'gram_rojgar_sahayak',
    'kotwar',
    'mate',
    'block_officer'
  ];

  const navSections: NavSection[] = [
    {
      title: 'Overview',
      titleHindi: 'मुख्य अवलोकन',
      items: [
        { name: 'Dashboard', nameHindi: 'डैशबोर्ड', path: '/dashboard', icon: LayoutDashboard },
        {
          name: 'Analytics',
          nameHindi: 'एनालिटिक्स',
          path: '/analytics',
          icon: PieChart,
          roles: ['super_admin', 'sarpanch', 'up_sarpanch', 'secretary', 'block_officer', 'panch']
        }
      ]
    },
    {
      title: 'Panchayat Management',
      titleHindi: 'पंचायत प्रबंधन',
      items: [
        { name: 'Village Profile', nameHindi: 'ग्राम प्रोफ़ाइल', path: '/village', icon: MapPin },
        { name: 'Wards', nameHindi: 'वार्ड प्रबंधन', path: '/wards', icon: Grid },
        { name: 'Panchayat Members', nameHindi: 'पंचायत सदस्य', path: '/members', icon: Users },
        {
          name: 'Citizens',
          nameHindi: 'नागरिक प्रबंधन',
          path: '/citizens',
          icon: UserCheck,
          roles: staffRoles
        },
        {
          name: 'Households',
          nameHindi: 'परिवार रजिस्टर',
          path: '/households',
          icon: Home,
          roles: ['super_admin', 'sarpanch', 'up_sarpanch', 'secretary', 'sahayak_secretary', 'kotwar', 'panch']
        },
        {
          name: 'Staff',
          nameHindi: 'पंचायत स्टाफ',
          path: '/staff',
          icon: Briefcase,
          roles: staffRoles
        }
      ]
    },
    {
      title: 'Governance',
      titleHindi: 'शासन एवं सेवाएं',
      items: [
        {
          name: 'Gram Informer',
          nameHindi: 'ग्राम इन्फॉर्मर (कोटवार)',
          path: '/gram-informer',
          icon: Megaphone,
          badge: 'Live',
          badgeTone: 'amber'
        },
        { name: 'Notices', nameHindi: 'सूचनाएं', path: '/notices', icon: MessageSquareText },
        {
          name: 'Complaints',
          nameHindi: 'शिकायत निवारण',
          path: '/complaints',
          icon: AlertCircle,
          badge: String(openComplaintsCount),
          badgeTone: 'red'
        },
        { name: 'Gram Sabha', nameHindi: 'ग्राम सभा', path: '/meetings', icon: Calendar },
        { name: 'Government Schemes', nameHindi: 'शासकीय योजनाएं', path: '/schemes', icon: Award }
      ]
    },
    {
      title: 'Development',
      titleHindi: 'विकास एवं वित्त',
      items: [
        { name: 'Development Works', nameHindi: 'विकास कार्य', path: '/projects', icon: FolderGit2 },
        {
          name: 'Field Workers',
          nameHindi: 'फील्ड वर्कर एवं मेट',
          path: '/workers',
          icon: HardHat,
          roles: ['super_admin', 'sarpanch', 'up_sarpanch', 'secretary', 'gram_rojgar_sahayak', 'mate', 'panch', 'block_officer']
        },
        { name: 'Financial Transparency', nameHindi: 'वित्तीय पारदर्शिता', path: '/finance', icon: IndianRupee }
      ]
    },
    {
      title: 'Village Ecosystem',
      titleHindi: 'ग्राम इकोसिस्टम',
      items: [
        { name: 'Village Directory', nameHindi: 'ग्राम निर्देशिका', path: '/directory', icon: BookOpen },
        { name: 'Professional Network', nameHindi: 'प्रोफेशनल नेटवर्क', path: '/professionals', icon: Network },
        { name: 'Career Guidance', nameHindi: 'करियर मार्गदर्शन', path: '/career-guidance', icon: GraduationCap },
        { name: 'Farmer Portal', nameHindi: 'किसान पोर्टल', path: '/farmer-portal', icon: Sprout },
        { name: 'Local Businesses', nameHindi: 'स्थानीय व्यापार', path: '/businesses', icon: Store }
      ]
    },
    {
      title: 'Resources',
      titleHindi: 'संसाधन एवं रिपोर्ट',
      items: [
        { name: 'Documents', nameHindi: 'दस्तावेज़ अभिलेख', path: '/documents', icon: FileText },
        { name: 'Gallery', nameHindi: 'ग्राम गैलरी', path: '/gallery', icon: Image },
        {
          name: 'Reports',
          nameHindi: 'रिपोर्ट्स',
          path: '/reports',
          icon: BarChart3,
          roles: ['super_admin', 'sarpanch', 'up_sarpanch', 'secretary', 'sahayak_secretary', 'gram_rojgar_sahayak', 'block_officer']
        },
        { name: 'AI Assistant', nameHindi: 'एआई सहायक', path: '/ai-assistant', icon: Bot, badge: 'Demo', badgeTone: 'green' }
      ]
    },
    {
      title: 'Administration',
      titleHindi: 'प्रशासन व सेटिंग्स',
      items: [
        {
          name: 'Notifications',
          nameHindi: 'सूचना केंद्र',
          path: '/notifications',
          icon: Bell,
          badge: unreadNotifCount > 0 ? String(unreadNotifCount) : undefined,
          badgeTone: 'blue'
        },
        {
          name: 'Roles and Permissions',
          nameHindi: 'रोल व अनुमतियां',
          path: '/roles',
          icon: ShieldCheck,
          roles: adminRoles
        },
        {
          name: 'Audit Logs',
          nameHindi: 'ऑडिट लॉग',
          path: '/audit-logs',
          icon: History,
          roles: adminRoles
        },
        { name: 'My Profile', nameHindi: 'मेरी प्रोफ़ाइल', path: '/profile', icon: UserCircle2 },
        { name: 'Settings', nameHindi: 'सेटिंग्स', path: '/settings', icon: Settings }
      ]
    }
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
    onClose();
  };

  const getBadgeStyle = (tone?: NavItem['badgeTone']) => {
    switch (tone) {
      case 'red':
        return 'bg-red-500/20 text-red-200 border border-red-400/30';
      case 'amber':
        return 'bg-amber-400/20 text-amber-200 border border-amber-400/30';
      case 'blue':
        return 'bg-sky-500/20 text-sky-200 border border-sky-400/30';
      default:
        return 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/30';
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-[#14532D] text-white flex flex-col transition-all duration-300 shadow-xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-[76px]' : 'w-[264px]'}`}
      >
        {/* Brand Logo Header */}
        <div className="h-16 px-4 bg-[#0E3E21] border-b border-white/10 flex items-center justify-between shrink-0">
          <div
            onClick={() => {
              navigate('/dashboard');
              onClose();
            }}
            className="flex items-center gap-3 cursor-pointer min-w-0"
          >
            <div className="w-9 h-9 rounded-lg bg-[#F59E0B] text-[#0F172A] flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
              {villageConfig.logoText}
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <div className="font-extrabold text-sm tracking-tight text-white truncate">
                  {lang === 'hi' ? villageConfig.websiteNameHindi : villageConfig.websiteName}
                </div>
                <div className="text-[10px] text-emerald-200 font-medium truncate">
                  {lang === 'hi' ? villageConfig.subtitleHindi : villageConfig.subtitle}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-emerald-200 hover:text-white hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Public Website Quick Switch */}
        {!isCollapsed && (
          <div className="px-3 pt-3 pb-1">
            <button
              onClick={() => {
                navigate('/');
                onClose();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-emerald-100 border border-white/10 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Public Village Website</span>
              </span>
              <span className="text-[10px] text-emerald-200">View →</span>
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5 scrollbar-thin">
          {navSections.map((section) => {
            const visibleItems = section.items.filter(
              (item) => !item.roles || item.roles.includes(currentUser.role)
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={section.title} className="space-y-1">
                {!isCollapsed && (
                  <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-emerald-200/70">
                    {lang === 'hi' ? section.titleHindi : section.title}
                  </div>
                )}

                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => onClose()}
                      title={isCollapsed ? item.name : undefined}
                      className={({ isActive }) =>
                        `relative group flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          isCollapsed ? 'justify-center px-0' : ''
                        } ${
                          isActive
                            ? 'bg-[#166534] text-white font-semibold shadow-xs ring-1 ring-white/15'
                            : 'text-emerald-100/85 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-[#F59E0B]" />
                          )}

                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-[#F59E0B]' : 'text-emerald-200/80 group-hover:text-white'
                              }`}
                            />
                            {!isCollapsed && (
                              <span className="truncate">
                                {lang === 'hi' ? item.nameHindi : item.name}
                              </span>
                            )}
                          </div>

                          {!isCollapsed && item.badge && (
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${getBadgeStyle(
                                item.badgeTone
                              )}`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Logout & Collapse Footer */}
        <div className="p-3 bg-[#0E3E21] border-t border-white/10 space-y-2 shrink-0">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-amber-200 hover:text-white hover:bg-white/10 transition-colors ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
            title="Logout"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>{lang === 'hi' ? 'लॉगआउट करें' : 'Logout / Switch User'}</span>}
          </button>

          <div className="flex items-center justify-between pt-1">
            {!isCollapsed && (
              <div className="text-[10px] text-emerald-200/80 truncate">
                Powered by <span className="font-bold text-white">{villageConfig.poweredBy}</span>
              </div>
            )}
            {onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                className="hidden lg:flex p-1.5 rounded text-emerald-200 hover:text-white hover:bg-white/10 transition-colors ml-auto"
                title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
