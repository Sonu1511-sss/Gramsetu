import { useNavigate } from 'react-router-dom';
import {
  Users,
  Home,
  Grid,
  Megaphone,
  Calendar,
  Award,
  FolderGit2,
  Building2,
  IndianRupee,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Network,
  Store,
  Image as ImageIcon
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrencyINR, formatNumberIN } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Avatar } from '../../components/common/Avatar';
import { SafeImage } from '../../components/common/SafeImage';

export function PublicHomePage() {
  const {
    villageConfig,
    wards,
    members,
    notices,
    meetings,
    schemes,
    projects,
    gallery
  } = useDemoData();
  const { lang } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const totalPopulation = wards.reduce((s, w) => s + w.population, 0);
  const totalHouseholds = wards.reduce((s, w) => s + w.households, 0);
  const totalEstimated = projects.reduce((s, p) => s + p.estimatedCost, 0);
  const totalSanctioned = projects.reduce((s, p) => s + p.sanctionedAmount, 0);
  const totalReleased = projects.reduce((s, p) => s + p.releasedAmount, 0);
  const totalSpent = projects.reduce((s, p) => s + p.spentAmount, 0);

  const upcomingMeeting = meetings.find((m) => m.status === 'upcoming') || meetings[0];

  const handleQuickCitizenPortal = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="space-y-12 pb-8">
      {/* 1. Hero Banner */}
      <section className="relative bg-[#14532D] text-white overflow-hidden">
        <img
          src={villageConfig.heroBannerUrl}
          alt={villageConfig.websiteName}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B] text-[#0F172A] text-xs font-extrabold">
              Welcome to {villageConfig.websiteName} • Demo Portal
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              {lang === 'hi' ? villageConfig.websiteNameHindi : villageConfig.websiteName}
            </h1>
            <p className="text-base sm:text-lg text-emerald-100 font-medium max-w-2xl">
              {lang === 'hi' ? villageConfig.taglineHindi : villageConfig.tagline}
            </p>
            <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
              {villageConfig.villageIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <span>Sarpanch Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/public/works')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Explore Development Works</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Card */}
          <div className="lg:col-span-4 bg-white text-[#0F172A] rounded-2xl p-6 shadow-xl border border-[#E2E8F0] space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#14532D] border-b border-[#E2E8F0] pb-2">
              Village At A Glance (Demo Figures)
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-black text-[#14532D]">{formatNumberIN(totalPopulation)}</div>
                <div className="text-xs text-[#64748B]">Total Population</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#14532D]">{formatNumberIN(totalHouseholds)}</div>
                <div className="text-xs text-[#64748B]">Total Households</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#0F172A]">{wards.length} Wards</div>
                <div className="text-xs text-[#64748B]">Administrative Units</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#F59E0B]">{projects.length} Works</div>
                <div className="text-xs text-[#64748B]">Public Infrastructure</div>
              </div>
            </div>
            <button
              onClick={handleQuickCitizenPortal}
              className="w-full py-2.5 rounded-lg bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#14532D] text-xs font-semibold transition-colors"
            >
              Open Sarpanch Dashboard →
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* 2. Sarpanch Welcome Message & Village Introduction */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-[#E2E8F0] p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-start">
            <Avatar
              src={villageConfig.sarpanchProfile.avatar}
              name={villageConfig.sarpanchProfile.fullName}
              size="detail"
              className="rounded-2xl ring-4 ring-[#DCFCE7]"
            />
            <div className="space-y-2">
              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#DCFCE7] text-[#14532D]">
                Sarpanch Welcome Message
              </div>
              <h2 className="text-xl font-semibold text-[#0F172A]">{villageConfig.sarpanchProfile.fullName}</h2>
              <p className="text-xs text-[#64748B] font-medium">
                {villageConfig.sarpanchProfile.designation} • {villageConfig.websiteName}
              </p>
              <p className="text-sm text-[#0F172A]/85 leading-relaxed pt-1">
                "{lang === 'hi' ? villageConfig.sarpanchMessageHindi : villageConfig.sarpanchMessage}"
              </p>
            </div>
          </div>

          {/* Quick Citizen Services */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-3">
            <h3 className="text-base font-bold text-[#0F172A]">Quick Citizen Services</h3>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <button onClick={handleQuickCitizenPortal} className="p-3 rounded-lg bg-[#F8FAFC] hover:bg-[#DCFCE7] border border-[#E2E8F0] text-left font-semibold text-[#0F172A] transition-colors">
                <AlertCircle className="w-4 h-4 text-red-600 mb-1" />
                Lodge Complaint
              </button>
              <button onClick={() => navigate('/public/schemes')} className="p-3 rounded-lg bg-[#F8FAFC] hover:bg-[#DCFCE7] border border-[#E2E8F0] text-left font-semibold text-[#0F172A] transition-colors">
                <Award className="w-4 h-4 text-amber-600 mb-1" />
                Govt Schemes
              </button>
              <button onClick={() => navigate('/public/directory')} className="p-3 rounded-lg bg-[#F8FAFC] hover:bg-[#DCFCE7] border border-[#E2E8F0] text-left font-semibold text-[#0F172A] transition-colors">
                <BookOpen className="w-4 h-4 text-[#14532D] mb-1" />
                Village Directory
              </button>
              <button onClick={handleQuickCitizenPortal} className="p-3 rounded-lg bg-[#F8FAFC] hover:bg-[#DCFCE7] border border-[#E2E8F0] text-left font-semibold text-[#0F172A] transition-colors">
                <Network className="w-4 h-4 text-sky-600 mb-1" />
                Mentors & Shops
              </button>
            </div>
          </div>
        </section>

        {/* 3. Latest Announcements & Upcoming Gram Sabha */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-[#14532D]" />
                <span>Latest Village Announcements</span>
              </h2>
              <button onClick={() => navigate('/public/notices')} className="text-xs font-bold text-[#14532D] hover:underline">
                View All →
              </button>
            </div>
            <div className="divide-y divide-[#F1F5F9]">
              {notices.slice(0, 4).map((n) => (
                <div key={n.id} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={n.category} />
                      <span className="text-[11px] text-[#64748B]">{n.publishDate}</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#0F172A]">{n.title}</h4>
                    <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">{n.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#14532D] text-white rounded-xl p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
                <Calendar className="w-3 h-3" /> Upcoming Gram Sabha
              </div>
              <h3 className="text-lg font-bold mt-3 leading-snug">{upcomingMeeting.title}</h3>
              <div className="text-xs text-emerald-100 mt-3 space-y-1.5">
                <div><strong>Date:</strong> {upcomingMeeting.date} at {upcomingMeeting.time}</div>
                <div><strong>Venue:</strong> {upcomingMeeting.venue}</div>
                <div><strong>Quorum Target:</strong> {upcomingMeeting.quorumRequired} Citizens</div>
              </div>
            </div>
            <button
              onClick={() => navigate('/public/gram-sabha')}
              className="w-full py-2.5 rounded-lg bg-white text-[#14532D] text-xs font-extrabold hover:bg-[#DCFCE7] transition-colors"
            >
              View Full Agenda & Past Minutes
            </button>
          </div>
        </section>

        {/* 4. Panchayat Members Showcase */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">Panchayat Representatives & Staff</h2>
              <p className="text-xs text-[#64748B]">Elected body and administrative team serving {villageConfig.websiteName}</p>
            </div>
            <button onClick={() => navigate('/public/members')} className="text-xs font-bold text-[#14532D] hover:underline">
              View All {members.length} Members →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {members.slice(0, 4).map((m) => {
              const isSarpanch = m.role === 'sarpanch';
              const displayName = isSarpanch ? villageConfig.sarpanchProfile.fullName : m.name;
              const displayPhoto = isSarpanch ? villageConfig.sarpanchProfile.avatar : m.photo;
              const displayDesig = isSarpanch ? villageConfig.sarpanchProfile.designation : m.designation;
              return (
                <div key={m.id} className="bg-white rounded-xl border border-[#E2E8F0] p-4 flex items-center gap-3.5">
                  <Avatar src={displayPhoto} name={displayName} size="card" className="rounded-full ring-2 ring-[#DCFCE7]" />
                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-[#0F172A] truncate">{displayName}</div>
                    <div className="text-xs text-[#166534] font-medium truncate">{displayDesig}</div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">{m.contact}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Ongoing Development Projects & Public Financial Summary */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">Ongoing Development Works & Financial Summary</h2>
              <p className="text-xs text-[#64748B]">Sample public expenditure figures shown transparently for demonstration</p>
            </div>
            <button onClick={() => navigate('/public/works')} className="text-xs font-bold text-[#14532D] hover:underline">
              All {projects.length} Works →
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4">
              <div className="text-[11px] font-bold text-[#64748B] uppercase">Estimated Project Cost (Sample)</div>
              <div className="text-xl font-black text-[#0F172A] mt-1">{formatCurrencyINR(totalEstimated)}</div>
            </div>
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4">
              <div className="text-[11px] font-bold text-[#64748B] uppercase">Sanctioned Funds (Sample)</div>
              <div className="text-xl font-black text-[#14532D] mt-1">{formatCurrencyINR(totalSanctioned)}</div>
            </div>
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4">
              <div className="text-[11px] font-bold text-[#64748B] uppercase">Released Funds (Sample)</div>
              <div className="text-xl font-black text-sky-700 mt-1">{formatCurrencyINR(totalReleased)}</div>
            </div>
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4">
              <div className="text-[11px] font-bold text-[#64748B] uppercase">Recorded Expenditure (Sample)</div>
              <div className="text-xl font-black text-[#166534] mt-1">{formatCurrencyINR(totalSpent)}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {projects.slice(0, 3).map((p) => (
              <div key={p.id} className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden flex flex-col justify-between">
                <SafeImage src={p.afterPhoto} alt={p.title} ratio="16/9" />
                <div className="p-4 space-y-2.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#14532D] bg-[#DCFCE7] px-2 py-0.5 rounded">
                      Ward {String(p.ward).padStart(2, '0')}
                    </span>
                    <StatusBadge status={p.status} />
                  </div>
                  <h4 className="font-bold text-sm text-[#0F172A] leading-snug">{p.title}</h4>
                  <div className="pt-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#64748B]">Progress</span>
                      <span className="font-bold text-[#14532D]">{p.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                      <div className="h-full bg-[#166534] rounded-full" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Government Schemes & Village Facilities */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F172A]">Flagship Government Schemes (Demo Info)</h2>
              <button onClick={() => navigate('/public/schemes')} className="text-xs font-bold text-[#14532D] hover:underline">
                All {schemes.length} Schemes →
              </button>
            </div>
            <div className="space-y-3">
              {schemes.slice(0, 4).map((s) => (
                <div key={s.id} className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-xs text-[#0F172A]">{s.name}</div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">{s.enrolledBeneficiaries} demo beneficiaries enrolled</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] shrink-0">
                    {s.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F172A]">Village Public Facilities</h2>
              <button onClick={() => navigate('/public/directory')} className="text-xs font-bold text-[#14532D] hover:underline">
                Directory →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { label: 'Govt. Schools', value: '4 Schools' },
                { label: 'Anganwadi Centres', value: '5 Centres' },
                { label: 'Health Sub-Centre', value: '1 Arogya Mandir' },
                { label: 'Overhead Water Tanks', value: '4 Tanks & 22 Borewells' },
                { label: 'Solar LED Streetlights', value: '148 Poles Active' },
                { label: 'CSC & MP Online', value: '2 Digital Kendras' }
              ].map((fac) => (
                <div key={fac.label} className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="font-bold text-[#14532D] text-sm">{fac.value}</div>
                  <div className="text-[#64748B] mt-0.5">{fac.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Village Gallery Preview */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-[#14532D]" />
              <span>Village & Development Photo Gallery</span>
            </h2>
            <button onClick={() => navigate('/public/gallery')} className="text-xs font-bold text-[#14532D] hover:underline">
              Open Full Gallery →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.slice(0, 4).map((g) => (
              <div key={g.id} onClick={() => navigate('/public/gallery')} className="group relative rounded-xl overflow-hidden border border-[#E2E8F0] cursor-pointer">
                <SafeImage src={g.imageUrl} alt={g.title} ratio="4/3" className="group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-3">
                  <div className="text-xs font-bold text-white line-clamp-1">{g.title}</div>
                  <div className="text-[10px] text-emerald-300">{g.category}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Emergency Contacts */}
        <section className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-red-600" />
              <span>Emergency Helplines & Panchayat Contacts (Demo)</span>
            </h2>
            <button onClick={() => navigate('/public/contact')} className="text-xs font-bold text-[#14532D] hover:underline">
              Contact Office →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {villageConfig.emergencyContacts.map((em) => (
              <div key={em.id} className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">{em.label}</div>
                  <div className="text-[11px] text-[#64748B]">{em.department}</div>
                </div>
                <span className="font-mono font-bold text-[#14532D] bg-[#DCFCE7] px-2.5 py-1 rounded">
                  {em.number}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
