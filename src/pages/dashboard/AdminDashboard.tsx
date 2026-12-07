import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Home,
  Grid,
  AlertCircle,
  Clock,
  CheckCircle2,
  FolderGit2,
  Award,
  Calendar,
  FileCheck,
  IndianRupee,
  Plus,
  Megaphone,
  ArrowRight,
  Bot
} from 'lucide-react';
import { Avatar } from '../../components/common/Avatar';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  LineChart,
  Line
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { useToast } from '../../hooks/useToast';
import { formatCurrencyINR, formatNumberIN } from '../../utils/formatters';

export function AdminDashboard() {
  const {
    villageConfig,
    wards,
    citizens,
    households,
    complaints,
    projects,
    meetings,
    notices,
    setNotices,
    fieldReports,
    setFieldReports,
    auditLogs,
    addAuditLog
  } = useDemoData();
  const { currentUser } = useAuth();
  const { lang } = useLanguage();
  const { success } = useToast();
  const navigate = useNavigate();
  const sp = villageConfig.sarpanchProfile;

  // Consistent metrics derived from underlying live datasets
  const totalPopulation = wards.reduce((s, w) => s + w.population, 0);
  const totalHouseholds = Math.max(households.length, wards.reduce((s, w) => s + w.households, 0));
  const totalComplaints = complaints.length;
  const resolvedComplaints = complaints.filter((c) => c.status === 'Resolved' || c.status === 'Closed').length;
  const pendingComplaints = totalComplaints - resolvedComplaints;
  const activeProjects = projects.filter((p) => p.status !== 'Completed').length;
  const completedProjects = projects.filter((p) => p.status === 'Completed').length;
  const upcomingMeetings = meetings.filter((m) => m.status === 'upcoming').length;
  const pendingNoticeApprovals = notices.filter((n) => n.workflowStatus === 'Draft' || n.workflowStatus === 'Review');
  const pendingReportApprovals = fieldReports.filter((r) => r.verificationStatus === 'Pending Verification');
  const pendingApprovalsCount = pendingNoticeApprovals.length + pendingReportApprovals.length;
  const totalSanctionedFunds = projects.reduce((s, p) => s + p.sanctionedAmount, 0);

  const statsCards = [
    { label: 'Total Population', value: formatNumberIN(totalPopulation), sub: `${wards.length} Wards Census`, icon: Users, color: 'text-[#14532D] bg-[#DCFCE7]', to: '/village' },
    { label: 'Registered Citizens', value: formatNumberIN(citizens.length), sub: `${citizens.filter((c) => c.verificationStatus === 'Verified').length} Verified Profiles`, icon: UserCheck, color: 'text-sky-700 bg-sky-50', to: '/citizens' },
    { label: 'Total Households', value: formatNumberIN(totalHouseholds), sub: `${households.length} Detailed Registry`, icon: Home, color: 'text-emerald-700 bg-emerald-50', to: '/households' },
    { label: 'Total Wards', value: String(wards.length), sub: 'All Wards Active', icon: Grid, color: 'text-indigo-700 bg-indigo-50', to: '/wards' },
    { label: 'Total Complaints', value: String(totalComplaints), sub: 'Across 10 Categories', icon: AlertCircle, color: 'text-slate-700 bg-slate-100', to: '/complaints' },
    { label: 'Pending Complaints', value: String(pendingComplaints), sub: `${complaints.filter((c) => c.priority === 'Urgent' && c.status !== 'Resolved' && c.status !== 'Closed').length} Urgent`, icon: Clock, color: 'text-amber-700 bg-amber-50', to: '/complaints' },
    { label: 'Resolved Complaints', value: String(resolvedComplaints), sub: `${Math.round((resolvedComplaints / Math.max(1, totalComplaints)) * 100)}% Resolution Rate`, icon: CheckCircle2, color: 'text-[#166534] bg-[#DCFCE7]', to: '/complaints' },
    { label: 'Active Projects', value: String(activeProjects), sub: `${projects.filter((p) => p.status === 'Delayed').length} Delayed`, icon: FolderGit2, color: 'text-sky-700 bg-sky-50', to: '/projects' },
    { label: 'Completed Projects', value: String(completedProjects), sub: '100% Verified Works', icon: Award, color: 'text-[#14532D] bg-[#DCFCE7]', to: '/projects' },
    { label: 'Upcoming Meetings', value: String(upcomingMeetings), sub: meetings.find((m) => m.status === 'upcoming')?.date || 'Scheduled', icon: Calendar, color: 'text-purple-700 bg-purple-50', to: '/meetings' },
    { label: 'Pending Approvals', value: String(pendingApprovalsCount), sub: 'Notices & Site Reports', icon: FileCheck, color: 'text-rose-700 bg-rose-50', to: '/gram-informer' },
    { label: 'Total Sanctioned Funds', value: formatCurrencyINR(totalSanctionedFunds), sub: 'Sample FY 2026-27', icon: IndianRupee, color: 'text-[#14532D] bg-[#DCFCE7]', to: '/finance' }
  ];

  // Chart 1: Monthly Complaints
  const monthlyComplaintsData = [
    { month: 'Jul', received: 14, resolved: 12 },
    { month: 'Aug', received: 19, resolved: 17 },
    { month: 'Sep', received: 16, resolved: 14 },
    { month: 'Oct', received: 22, resolved: 19 },
    { month: 'Nov', received: 18, resolved: 15 },
    { month: 'Dec', received: totalComplaints > 20 ? 15 : totalComplaints, resolved: 10 }
  ];

  // Chart 2: Complaint Resolution Status
  const resolutionPieData = [
    { name: 'Resolved / Closed', value: resolvedComplaints, color: '#166534' },
    { name: 'In Progress / Assigned', value: complaints.filter((c) => ['Assigned', 'Inspected', 'In Progress', 'Action Taken'].includes(c.status)).length, color: '#F59E0B' },
    { name: 'Submitted / Reopened', value: complaints.filter((c) => ['Submitted', 'Acknowledged', 'Reopened'].includes(c.status)).length, color: '#DC2626' }
  ];

  // Chart 3: Ward-wise Complaints
  const wardComplaintsData = wards.map((w) => ({
    ward: `W${w.wardNumber}`,
    complaints: complaints.filter((c) => c.ward === w.wardNumber).length
  }));

  // Chart 4: Development Project Progress
  const projectProgressData = projects.slice(0, 6).map((p) => ({
    name: p.workId.replace('WRK-JIV-2026-', 'W-'),
    progress: p.progress
  }));

  // Chart 5: Monthly Expenditure (Sample)
  const monthlyExpenditureData = [
    { month: 'Jul', spent: 420000 },
    { month: 'Aug', spent: 680000 },
    { month: 'Sep', spent: 590000 },
    { month: 'Oct', spent: 840000 },
    { month: 'Nov', spent: 760000 },
    { month: 'Dec', spent: 626000 }
  ];

  // Chart 6: Citizen Registration Trends
  const citizenTrendData = [
    { month: 'Jul', citizens: 12 },
    { month: 'Aug', citizens: 18 },
    { month: 'Sep', citizens: 24 },
    { month: 'Oct', citizens: 19 },
    { month: 'Nov', citizens: 15 },
    { month: 'Dec', citizens: Math.max(12, citizens.length - 88) }
  ];

  const approveNotice = (id: string, title: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, workflowStatus: 'Approved' } : n))
    );
    addAuditLog('Approved notice draft', 'Gram Informer', title);
    success('Notice Approved', `${title} moved to Approved status.`);
  };

  const verifyFieldReport = (id: string, title: string) => {
    setFieldReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, verificationStatus: 'Verified', verifiedBy: currentUser.name } : r))
    );
    addAuditLog('Verified field report', 'Field Workers', title);
    success('Field Report Verified', `${title} verified.`);
  };

  return (
    <div className="space-y-6">
      {/* Compact Personalized Welcome Section */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div onClick={() => navigate('/profile')} className="cursor-pointer shrink-0">
            <Avatar
              src={sp.avatar}
              name={sp.fullName}
              size="card"
              className="rounded-lg"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-semibold text-[#0F172A] tracking-tight">
                {lang === 'hi'
                  ? `स्वागत है, ${sp.fullNameHindi} जी`
                  : `Welcome, ${sp.fullName}`}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#DCFCE7] text-[#14532D]">
                {lang === 'hi' ? `${sp.designationHindi}, ${villageConfig.websiteNameHindi}` : `${sp.designation}, ${villageConfig.websiteName}`}
              </span>
            </div>
            <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
              {lang === 'hi'
                ? 'ग्राम पंचायत के विकास कार्यों, नागरिक समस्याओं और प्रशासनिक गतिविधियों का प्रबंधन एक ही डिजिटल प्लेटफॉर्म से करें।'
                : 'Manage your Gram Panchayat, monitor village development, address citizen concerns and build a better-connected Jivnara.'}
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => navigate('/gram-informer')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white text-xs font-bold shadow-xs transition-colors"
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>New Announcement</span>
          </button>
          <button
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-bold transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-[#14532D]" />
            <span>Add Work</span>
          </button>
          <button
            onClick={() => navigate('/meetings')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-bold transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Schedule Sabha</span>
          </button>
          <button
            onClick={() => navigate('/ai-assistant')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#14532D] text-xs font-bold transition-colors"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Assistant</span>
          </button>
        </div>
      </div>

      {/* 12 Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.label}
              hoverEffect
              onClick={() => navigate(card.to)}
              className="cursor-pointer"
            >
              <CardContent className="p-4 sm:p-5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] truncate">
                    {card.label}
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-1 truncate">
                    {card.value}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5 truncate">{card.sub}</div>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 6 Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Monthly Complaints */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Monthly Complaints</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyComplaintsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Bar dataKey="received" name="Received" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#166534" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: Complaint Resolution Status */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Complaint Resolution Status</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={resolutionPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={42} outerRadius={70} paddingAngle={3}>
                  {resolutionPieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 3: Ward-wise Complaints */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Ward-wise Complaints</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wardComplaintsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="ward" tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="complaints" name="Complaints" fill="#14532D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 4: Development Project Progress */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Development Project Progress (%)</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectProgressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Bar dataKey="progress" name="Progress %" fill="#166534" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 5: Monthly Expenditure (Sample) */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Monthly Expenditure (Sample Data)</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyExpenditureData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip formatter={(v: any) => formatCurrencyINR(v)} />
                <Area type="monotone" dataKey="spent" name="Expenditure" stroke="#14532D" fill="#DCFCE7" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 6: Citizen Registration Trends */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Citizen Registration Trends</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={citizenTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Line type="monotone" dataKey="citizens" name="Registrations" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Operational Lists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Complaints */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Citizen Complaints</CardTitle>
            <button onClick={() => navigate('/complaints')} className="text-xs font-bold text-[#14532D] hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-[#F1F5F9]">
            {complaints.slice(0, 5).map((c) => (
              <div key={c.id} className="px-5 py-3.5 flex items-center justify-between gap-3 text-xs hover:bg-[#F8FAFC]">
                <div className="min-w-0">
                  <div className="font-bold text-[#0F172A] truncate">{c.title}</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    {c.id} • Ward {String(c.ward).padStart(2, '0')} • {c.category}
                  </div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Approvals Queue ({pendingApprovalsCount})</CardTitle>
            <span className="text-[11px] font-semibold text-[#64748B]">Interactive Demo Actions</span>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {pendingNoticeApprovals.slice(0, 2).map((n) => (
              <div key={n.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-bold text-[#0F172A] truncate">{n.title}</div>
                  <div className="text-[11px] text-[#64748B]">Notice ({n.workflowStatus}) • By {n.author}</div>
                </div>
                <button
                  onClick={() => approveNotice(n.id, n.title)}
                  className="px-3 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold text-[11px] shrink-0"
                >
                  Approve
                </button>
              </div>
            ))}
            {pendingReportApprovals.slice(0, 2).map((r) => (
              <div key={r.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-bold text-[#0F172A] truncate">{r.workTitle}</div>
                  <div className="text-[11px] text-[#64748B]">Field Report • {r.mateName} ({r.date})</div>
                </div>
                <button
                  onClick={() => verifyFieldReport(r.id, r.workTitle)}
                  className="px-3 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold text-[11px] shrink-0"
                >
                  Verify
                </button>
              </div>
            ))}
            {pendingApprovalsCount === 0 && (
              <div className="py-6 text-center text-[#64748B]">All pending approvals have been processed!</div>
            )}
          </CardContent>
        </Card>

        {/* Latest Announcements & Upcoming Meetings */}
        <Card>
          <CardHeader>
            <CardTitle>Latest Announcements & Gram Sabha</CardTitle>
            <button onClick={() => navigate('/gram-informer')} className="text-xs font-bold text-[#14532D] hover:underline">
              Gram Informer →
            </button>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3 rounded-lg border border-[#E2E8F0] flex items-start justify-between gap-3">
                <div>
                  <div className="font-bold text-[#0F172A]">{n.title}</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">{n.category} • {n.targetAudience} • {n.publishDate}</div>
                </div>
                <StatusBadge status={n.workflowStatus} />
              </div>
            ))}
            {meetings.filter((m) => m.status === 'upcoming').slice(0, 1).map((m) => (
              <div key={m.id} className="p-3.5 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-bold uppercase text-[#14532D]">Next Gram Sabha</div>
                  <div className="font-bold text-[#0F172A]">{m.title}</div>
                  <div className="text-[11px] text-[#64748B]">{m.date} • {m.time} • {m.venue}</div>
                </div>
                <button onClick={() => navigate('/meetings')} className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] font-bold text-[#14532D]">
                  Open
                </button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Development Project Overview & Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Development Overview & Recent Activity</CardTitle>
            <button onClick={() => navigate('/audit-logs')} className="text-xs font-bold text-[#14532D] hover:underline">
              Full Logs →
            </button>
          </CardHeader>
          <CardContent className="p-4 space-y-4 text-xs">
            <div className="space-y-2.5">
              {projects.slice(0, 3).map((p) => (
                <div key={p.id} className="space-y-1">
                  <div className="flex justify-between font-semibold text-[#0F172A]">
                    <span className="truncate max-w-[75%]">{p.title}</span>
                    <span className="text-[#14532D] font-bold">{p.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                    <div className="h-full bg-[#166534] rounded-full" style={{ width: `${p.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
              <div className="font-bold text-[#64748B] uppercase text-[10px]">Recent Audit Activity</div>
              {auditLogs.slice(0, 3).map((log) => (
                <div key={log.id} className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-[#0F172A] truncate">• <strong>{log.action}</strong> — {log.details}</span>
                  <span className="text-[#64748B] shrink-0">{log.timestamp.split(' ')[1]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
