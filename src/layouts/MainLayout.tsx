import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, MessageSquareText, AlertCircle, Grid, User } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { GlobalSearchModal } from '../components/common/GlobalSearchModal';
import { useDemoData } from '../context/DemoDataContext';

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { villageConfig } = useDemoData();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A]">
      <div className="flex flex-1 relative">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <div
          className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
            sidebarCollapsed ? 'lg:pl-[76px]' : 'lg:pl-[264px]'
          }`}
        >
          <Navbar
            onToggleSidebar={() => setSidebarOpen(true)}
            onOpenSearch={() => setSearchOpen(true)}
          />

          <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-8 animate-fade-in">
            <Outlet />
          </main>

          {/* Footer */}
          <footer className="border-t border-[#E2E8F0] bg-white py-4 px-4 sm:px-6 lg:px-8 text-xs text-[#64748B] mb-14 md:mb-0 no-print">
            <div className="max-w-[1520px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap justify-center">
                <span className="font-bold text-[#14532D]">{villageConfig.websiteName}</span>
                <span>•</span>
                <span>{villageConfig.tagline}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span>
                  Developed by <strong className="text-[#0F172A]">{villageConfig.poweredBy}</strong>
                </span>
                <span className="font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Interactive Demo Data
                </span>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile-First Bottom Navigation Bar (Citizen & Mobile Usability) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] flex items-center justify-around py-2 px-1 shadow-lg no-print">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold px-2 py-1 rounded-lg ${
              isActive ? 'text-[#14532D]' : 'text-[#64748B]'
            }`
          }
        >
          <Home className="w-4 h-4" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/notices"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold px-2 py-1 rounded-lg ${
              isActive ? 'text-[#14532D]' : 'text-[#64748B]'
            }`
          }
        >
          <MessageSquareText className="w-4 h-4" />
          <span>Notices</span>
        </NavLink>
        <NavLink
          to="/complaints"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold px-2 py-1 rounded-lg ${
              isActive ? 'text-[#14532D]' : 'text-[#64748B]'
            }`
          }
        >
          <AlertCircle className="w-4 h-4" />
          <span>Complaints</span>
        </NavLink>
        <NavLink
          to="/directory"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold px-2 py-1 rounded-lg ${
              isActive ? 'text-[#14532D]' : 'text-[#64748B]'
            }`
          }
        >
          <Grid className="w-4 h-4" />
          <span>Services</span>
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold px-2 py-1 rounded-lg ${
              isActive ? 'text-[#14532D]' : 'text-[#64748B]'
            }`
          }
        >
          <User className="w-4 h-4" />
          <span>Profile</span>
        </NavLink>
      </nav>

      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
