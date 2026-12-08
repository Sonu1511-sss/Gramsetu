import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  User,
  Settings as SettingsIcon,
  Globe,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { DEMO_ROLES_META } from '../../mock-data/users';
import { UserRole } from '../../types';
import { Avatar } from '../common/Avatar';

// Keep role switcher code preserved but hidden while Sarpanch-only login mode is active
const ENABLE_NAVBAR_ROLE_SWITCHER = false;

interface NavbarProps {
  onToggleSidebar: () => void;
  onOpenSearch: () => void;
}

export function Navbar({ onToggleSidebar, onOpenSearch }: NavbarProps) {
  const { currentUser, loginWithRole, logout } = useAuth();
  const { lang, changeLanguage } = useLanguage();
  const { villageConfig, notifications, setNotifications, resetDemoData, addAuditLog } = useDemoData();
  const { success } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const sp = villageConfig.sarpanchProfile;
  const isSarpanch = currentUser.role === 'sarpanch';
  const displayName = isSarpanch ? (lang === 'hi' ? sp.fullNameHindi : sp.fullName) : (lang === 'hi' ? currentUser.nameHindi : currentUser.name);
  const displayDesignation = isSarpanch ? (lang === 'hi' ? sp.designationHindi : sp.designation) : (lang === 'hi' ? currentUser.designationHindi : currentUser.designation);
  const displayAvatar = isSarpanch ? sp.avatar : currentUser.avatar;

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleRoleChange = async (role: UserRole) => {
    const user = await loginWithRole(role);
    setShowProfileMenu(false);
    addAuditLog('Switched demo role', 'Authentication', `Active role changed to ${user.designation}`, user.name, user.designation);
    success('Demo Role Switched', `Logged in as ${user.designation}`);
    navigate('/dashboard');
  };

  const handleLogout = async () => {
    setShowProfileMenu(false);
    await logout();
    navigate('/login');
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const getPageBreadcrumb = () => {
    const p = location.pathname;
    const map: Record<string, { en: string; hi: string }> = {
      '/dashboard': { en: 'Dashboard', hi: 'डैशबोर्ड' },
      '/analytics': { en: 'Analytics', hi: 'एनालिटिक्स' },
      '/profile': { en: 'Sarpanch Profile', hi: 'सरपंच प्रोफ़ाइल' },
      '/village': { en: 'Village Profile', hi: 'ग्राम प्रोफ़ाइल' },
      '/wards': { en: 'Ward Management', hi: 'वार्ड प्रबंधन' },
      '/members': { en: 'Panchayat Members', hi: 'पंचायत सदस्य' },
      '/citizens': { en: 'Citizen Management', hi: 'नागरिक प्रबंधन' },
      '/households': { en: 'Households', hi: 'परिवार रजिस्टर' },
      '/staff': { en: 'Panchayat Staff', hi: 'पंचायत स्टाफ' },
      '/gram-informer': { en: 'Gram Informer – Digital Kotwar', hi: 'ग्राम इन्फॉर्मर – डिजिटल कोटवार' },
      '/notices': { en: 'Notices & Announcements', hi: 'सूचनाएं एवं घोषणाएं' },
      '/complaints': { en: 'Complaint Management', hi: 'शिकायत निवारण' },
      '/meetings': { en: 'Gram Sabha Management', hi: 'ग्राम सभा प्रबंधन' },
      '/schemes': { en: 'Government Schemes', hi: 'शासकीय योजनाएं' },
      '/projects': { en: 'Development Works', hi: 'विकास कार्य' },
      '/workers': { en: 'Field Worker Management', hi: 'फील्ड वर्कर एवं मेट' },
      '/finance': { en: 'Financial Transparency', hi: 'वित्तीय पारदर्शिता' },
      '/directory': { en: 'Village Directory', hi: 'ग्राम निर्देशिका' },
      '/professionals': { en: 'Village Professional Network', hi: 'प्रोफेशनल नेटवर्क' },
      '/career-guidance': { en: 'Student & Career Guidance', hi: 'करियर मार्गदर्शन' },
      '/farmer-portal': { en: 'Farmer Portal', hi: 'किसान पोर्टल' },
      '/businesses': { en: 'Local Business Network', hi: 'स्थानीय व्यापार नेटवर्क' },
      '/documents': { en: 'Document Repository', hi: 'दस्तावेज़ अभिलेख' },
      '/gallery': { en: 'Village Gallery', hi: 'ग्राम गैलरी' },
      '/reports': { en: 'Reports & Analytics', hi: 'रिपोर्ट्स' },
      '/ai-assistant': { en: 'AI Governance Assistant (Demo)', hi: 'एआई सहायक (डेमो)' },
      '/notifications': { en: 'Notification Center', hi: 'सूचना केंद्र' },
      '/roles': { en: 'Roles & Permissions', hi: 'रोल व अनुमतियां' },
      '/audit-logs': { en: 'Activity & Audit Logs', hi: 'ऑडिट लॉग' },
      '/settings': { en: 'Settings', hi: 'सेटिंग्स' },
    };
    const match = map[p];
    return match ? (lang === 'hi' ? match.hi : match.en) : villageConfig.websiteName;
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.03)] no-print">
      <div className="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left: Hamburger + Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <span className="hidden sm:inline font-medium">{villageConfig.websiteName}</span>
              <span className="hidden sm:inline">/</span>
              <span className="font-semibold text-sm text-[#0F172A] truncate">
                {getPageBreadcrumb()}
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2 mt-0.5">
              <span className="inline-flex items-center px-2 py-0.2 rounded text-[10px] font-medium bg-[#DCFCE7] text-[#14532D] border border-[#166534]/20">
                {villageConfig.block}, {villageConfig.district} ({villageConfig.state})
              </span>
              <span className="inline-flex items-center px-2 py-0.2 rounded text-[10px] font-semibold bg-amber-100 text-amber-900">
                DEMO DATA
              </span>
            </div>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden md:flex flex-1 max-w-sm">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#64748B] hover:border-[#14532D]/40 transition-colors"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
              <span className="truncate">Search village records, people, complaints...</span>
            </span>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 bg-white border border-[#E2E8F0] rounded text-[#64748B]">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Right: Actions + Compact Profile Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => changeLanguage(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#DCFCE7]/50 text-xs font-semibold text-[#0F172A] transition-colors"
            title="Switch English / Hindi"
          >
            <Globe className="w-3.5 h-3.5 text-[#14532D]" />
            <span>{lang === 'en' ? 'EN' : 'हिंदी'}</span>
          </button>

          <button
            onClick={() => {
              resetDemoData();
              success('Demo Data Reset', 'All sample village data restored to default state.');
            }}
            className="hidden xl:flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] hover:bg-amber-50 text-xs font-medium text-[#64748B] hover:text-amber-900 transition-colors"
            title="Reset all demo changes back to initial data"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowProfileMenu(false);
              }}
              className="relative p-2 rounded-lg text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="fixed sm:absolute left-3 right-3 sm:left-auto sm:right-0 top-16 sm:top-auto sm:mt-2 sm:w-96 bg-white rounded-xl shadow-lg border border-[#E2E8F0] z-50 animate-fade-in overflow-hidden">
                <div className="px-4 py-3 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0F172A]">
                    Notifications ({unreadCount} Unread)
                  </span>
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-medium text-[#14532D] hover:underline"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-[#F1F5F9]">
                  {notifications.slice(0, 6).map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        if (n.link) navigate(n.link);
                        setShowNotifMenu(false);
                      }}
                      className={`p-3 text-xs hover:bg-[#F8FAFC] cursor-pointer transition-colors ${
                        !n.isRead ? 'bg-[#DCFCE7]/35' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-semibold text-[#0F172A] truncate">{n.title}</span>
                        <span className="text-[10px] text-[#64748B] shrink-0">{n.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-[#64748B] line-clamp-2">{n.message}</p>
                    </div>
                  ))}
                </div>

                <div className="p-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] text-center">
                  <button
                    onClick={() => {
                      navigate('/notifications');
                      setShowNotifMenu(false);
                    }}
                    className="text-xs font-semibold text-[#14532D] hover:underline"
                  >
                    Open Notification Center →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Compact Sarpanch Profile & Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifMenu(false);
              }}
              className="flex items-center gap-2.5 px-2 py-1 rounded-lg hover:bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0] transition-colors"
            >
              <Avatar
                src={displayAvatar}
                name={displayName}
                size="nav"
              />
              <div className="hidden sm:block text-left max-w-[160px]">
                <div className="text-xs font-medium text-[#0F172A] truncate leading-tight">
                  {displayName}
                </div>
                <div className="text-[11px] text-[#166534] font-medium truncate">
                  {displayDesignation}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-lg border border-[#E2E8F0] py-1.5 z-50 animate-fade-in">
                <div className="px-4 py-2.5 border-b border-[#F1F5F9]">
                  <div className="text-xs font-semibold text-[#0F172A] truncate">{displayName}</div>
                  <div className="text-[11px] text-[#64748B] truncate">
                    {displayDesignation} • {villageConfig.websiteName}
                  </div>
                </div>

                <div className="py-1 px-1.5 space-y-0.5 text-xs">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate('/profile');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#0F172A] hover:bg-[#F8FAFC] font-medium transition-colors"
                  >
                    <User className="w-4 h-4 text-[#14532D]" />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      navigate('/settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#0F172A] hover:bg-[#F8FAFC] font-medium transition-colors"
                  >
                    <SettingsIcon className="w-4 h-4 text-[#64748B]" />
                    <span>Settings</span>
                  </button>

                  {ENABLE_NAVBAR_ROLE_SWITCHER && (
                    <div className="max-h-40 overflow-y-auto border-t border-[#F1F5F9] pt-1 mt-1">
                      {DEMO_ROLES_META.map((r) => (
                        <button
                          key={r.role}
                          onClick={() => handleRoleChange(r.role)}
                          className="w-full text-left px-3 py-1.5 rounded hover:bg-[#F8FAFC] text-[11px]"
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-[#F1F5F9] my-1" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 font-medium transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
