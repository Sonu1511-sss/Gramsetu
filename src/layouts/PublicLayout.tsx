import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, LogIn, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useDemoData } from '../context/DemoDataContext';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { villageConfig } = useDemoData();
  const { lang, changeLanguage } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', labelHi: 'होम', path: '/' },
    { label: 'About Village', labelHi: 'ग्राम परिचय', path: '/about' },
    { label: 'Panchayat Members', labelHi: 'पंचायत सदस्य', path: '/public/members' },
    { label: 'Notices', labelHi: 'सूचनाएं', path: '/public/notices' },
    { label: 'Government Schemes', labelHi: 'योजनाएं', path: '/public/schemes' },
    { label: 'Development Works', labelHi: 'विकास कार्य', path: '/public/works' },
    { label: 'Gram Sabha', labelHi: 'ग्राम सभा', path: '/public/gram-sabha' },
    { label: 'Village Directory', labelHi: 'ग्राम निर्देशिका', path: '/public/directory' },
    { label: 'Gallery', labelHi: 'गैलरी', path: '/public/gallery' },
    { label: 'Contact', labelHi: 'संपर्क', path: '/public/contact' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans">
      {/* Top Official Strip */}
      <div className="bg-[#14532D] text-white text-[11px] py-2 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="font-semibold">
              {villageConfig.gramPanchayatName} • Block {villageConfig.block}, Dist. {villageConfig.district} ({villageConfig.state})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-200 font-bold">
              DEMO PORTAL
            </span>
            <button
              onClick={() => changeLanguage(lang === 'en' ? 'hi' : 'en')}
              className="inline-flex items-center gap-1 font-bold hover:text-amber-300 transition-colors"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Public Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-[#14532D] text-[#F59E0B] flex items-center justify-center font-black text-xs shadow-xs">
              {villageConfig.logoText}
            </div>
            <div>
              <div className="font-extrabold text-sm text-[#0F172A] leading-tight">
                {lang === 'hi' ? villageConfig.websiteNameHindi : villageConfig.websiteName}
              </div>
              <div className="text-[10px] text-[#64748B] font-medium">
                {lang === 'hi' ? villageConfig.subtitleHindi : villageConfig.subtitle}
              </div>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#DCFCE7] text-[#14532D]'
                      : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`
                }
              >
                {lang === 'hi' ? item.labelHi : item.label}
              </NavLink>
            ))}
          </nav>

          {/* Login / Dashboard CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white text-xs font-bold shadow-xs transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{isAuthenticated ? 'Open Dashboard' : 'Login'}</span>
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-lg border border-[#E2E8F0] text-[#0F172A]"
              aria-label="Toggle public menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-xs font-semibold ${
                    isActive
                      ? 'bg-[#DCFCE7] text-[#14532D]'
                      : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`
                }
              >
                {lang === 'hi' ? item.labelHi : item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Page Body */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Public Footer */}
      <footer className="bg-[#0F172A] text-slate-300 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#F59E0B] text-[#0F172A] flex items-center justify-center font-black text-xs">
                {villageConfig.logoText}
              </div>
              <div>
                <div className="font-extrabold text-base text-white">{villageConfig.websiteName}</div>
                <div className="text-[11px] text-emerald-400">{villageConfig.subtitle}</div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md">
              {villageConfig.tagline} All figures, citizen records, and financial summaries displayed on this portal are realistic fictional demonstration data.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 font-semibold text-[11px]">
              Developed & Powered by {villageConfig.poweredBy}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Quick Links</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><button onClick={() => navigate('/about')} className="hover:text-white">About Village</button></li>
              <li><button onClick={() => navigate('/public/schemes')} className="hover:text-white">Government Schemes</button></li>
              <li><button onClick={() => navigate('/public/works')} className="hover:text-white">Development Works</button></li>
              <li><button onClick={() => navigate('/public/directory')} className="hover:text-white">Village Directory</button></li>
              <li><button onClick={() => navigate('/login')} className="hover:text-white text-amber-300 font-semibold">Demo Role Login →</button></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Panchayat Contact (Demo)</h4>
            <div className="flex items-start gap-2 text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{villageConfig.officeAddress}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{villageConfig.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{villageConfig.email}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 px-4 text-center text-[11px] text-slate-400">
          © 2026 {villageConfig.websiteName} • Digital Gram Panchayat Demonstration Portal • Powered by {villageConfig.poweredBy}
        </div>
      </footer>
    </div>
  );
}
