import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  Bell,
  Briefcase,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FolderGit2,
  GraduationCap,
  HardHat,
  Megaphone,
  Network,
  Plus,
  Sprout,
  Store,
  Truck
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { Avatar } from '../../components/common/Avatar';
import { SafeImage } from '../../components/common/SafeImage';

export function CitizenDashboard() {
  const { notices, complaints, meetings, schemes, projects, professionals, businesses, notifications } = useDemoData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    { label: 'Register Complaint', icon: Plus, to: '/complaints', tone: 'bg-red-50 text-red-700' },
    { label: 'Track Complaint', icon: AlertCircle, to: '/complaints', tone: 'bg-amber-50 text-amber-700' },
    { label: 'View Notices', icon: Megaphone, to: '/notices', tone: 'bg-[#DCFCE7] text-[#14532D]' },
    { label: 'Govt Schemes', icon: Award, to: '/schemes', tone: 'bg-sky-50 text-sky-700' },
    { label: 'Gram Sabha', icon: Calendar, to: '/meetings', tone: 'bg-purple-50 text-purple-700' },
    { label: 'Development Works', icon: FolderGit2, to: '/projects', tone: 'bg-emerald-50 text-emerald-700' },
    { label: 'Find Professionals', icon: Network, to: '/professionals', tone: 'bg-indigo-50 text-indigo-700' },
    { label: 'Local Businesses', icon: Store, to: '/businesses', tone: 'bg-orange-50 text-orange-700' }
  ];

  const myComplaints = complaints.slice(0, 4);
  const emergencyAlerts = notices.filter((n) => n.category === 'Emergency notices' || n.priority === 'urgent');

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Citizen Self-Service Portal
          </span>
          <h1 className="text-2xl font-extrabold mt-2">Namaste, {currentUser.name}</h1>
          <p className="text-xs text-emerald-100 mt-1">
            Ward {String(currentUser.ward || 3).padStart(2, '0')} • Gram Panchayat Jivnara • Track grievances, schemes & village updates
          </p>
        </div>
        <button
          onClick={() => navigate('/complaints')}
          className="px-4 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] text-xs font-extrabold shrink-0"
        >
          + Lodge New Complaint
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {quickActions.map((qa) => {
          const Icon = qa.icon;
          return (
            <button
              key={qa.label}
              onClick={() => navigate(qa.to)}
              className="bg-white rounded-xl border border-[#E2E8F0] p-4 hover:border-[#14532D]/40 text-left transition-all flex items-center gap-3"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${qa.tone}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[#0F172A]">{qa.label}</span>
            </button>
          );
        })}
      </div>

      {/* Emergency Alerts */}
      {emergencyAlerts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-xs">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-red-900">Emergency & Priority Alert: {emergencyAlerts[0].title}</div>
            <p className="text-red-800 mt-0.5">{emergencyAlerts[0].description}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Complaints */}
        <Card>
          <CardHeader>
            <CardTitle>My Recent Complaints</CardTitle>
            <button onClick={() => navigate('/complaints')} className="text-xs font-bold text-[#14532D]">Track All →</button>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-[#F1F5F9]">
            {myComplaints.map((c) => (
              <div key={c.id} className="px-5 py-3.5 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-bold text-[#0F172A]">{c.title}</div>
                  <div className="text-[11px] text-[#64748B]">{c.id} • {c.submittedDate}</div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Latest Notices & Upcoming Gram Sabha */}
        <Card>
          <CardHeader>
            <CardTitle>Latest Notices & Gram Sabha</CardTitle>
            <button onClick={() => navigate('/notices')} className="text-xs font-bold text-[#14532D]">View Notices →</button>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="font-bold text-[#0F172A]">{n.title}</div>
                <div className="text-[11px] text-[#64748B] mt-0.5">{n.category} • {n.publishDate}</div>
              </div>
            ))}
            {meetings.filter((m) => m.status === 'upcoming').slice(0, 1).map((m) => (
              <div key={m.id} className="p-3 rounded-lg bg-[#DCFCE7] border border-[#166534]/20">
                <div className="font-bold text-[#14532D]">Upcoming Sabha: {m.title}</div>
                <div className="text-[11px] text-[#0F172A]">{m.date} at {m.time} • {m.venue}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Village Professionals & Local Business Updates */}
        <Card>
          <CardHeader>
            <CardTitle>Village Mentors & Local Business Updates</CardTitle>
            <button onClick={() => navigate('/businesses')} className="text-xs font-bold text-[#14532D]">Explore Shops →</button>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {professionals.slice(0, 2).map((p) => (
              <div key={p.id} className="flex items-center justify-between p-2.5 rounded-lg border border-[#E2E8F0]">
                <div className="flex items-center gap-2.5">
                  <Avatar src={p.photo} name={p.fullName} size="table" className="rounded-full" />
                  <div>
                    <div className="font-bold text-[#0F172A]">{p.fullName}</div>
                    <div className="text-[11px] text-[#64748B]">{p.title}</div>
                  </div>
                </div>
                <button onClick={() => navigate('/professionals')} className="text-[#14532D] font-bold">Connect</button>
              </div>
            ))}
            {businesses.slice(0, 2).map((b) => (
              <div key={b.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <div>
                  <div className="font-bold text-[#0F172A]">{b.businessName}</div>
                  <div className="text-[11px] text-[#64748B]">{b.category} • {b.location}</div>
                </div>
                <StatusBadge status={b.availabilityStatus} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Schemes, Projects & Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Schemes, Works & Recent Notifications</CardTitle>
            <button onClick={() => navigate('/notifications')} className="text-xs font-bold text-[#14532D]">All Alerts →</button>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5 text-xs">
            {schemes.slice(0, 2).map((s) => (
              <div key={s.id} className="p-2.5 rounded-lg border border-[#E2E8F0] flex items-center justify-between">
                <span className="font-semibold text-[#0F172A]">{s.name}</span>
                <span className="text-[10px] font-bold bg-[#DCFCE7] text-[#14532D] px-2 py-0.5 rounded">{s.code}</span>
              </div>
            ))}
            {projects.slice(0, 2).map((p) => (
              <div key={p.id} className="p-2.5 rounded-lg border border-[#E2E8F0] flex items-center justify-between">
                <span className="font-semibold text-[#0F172A] truncate max-w-[70%]">{p.title}</span>
                <span className="font-bold text-[#14532D]">{p.progress}%</span>
              </div>
            ))}
            {notifications.slice(0, 2).map((n) => (
              <div key={n.id} className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200 flex items-center gap-2">
                <Bell className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                <span className="truncate text-[#0F172A]">{n.title}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function KotwarDashboard() {
  const { notices, setNotices, households, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();

  const kotwarNotices = notices.filter((n) => n.channels.includes('Kotwar-assisted delivery'));

  const handleMarkDelivered = (noticeId: string, title: string) => {
    setNotices((prev) =>
      prev.map((n) =>
        n.id === noticeId
          ? {
              ...n,
              workflowStatus: 'Delivered',
              deliveryStats: {
                ...n.deliveryStats,
                deliveredCount: n.deliveryStats.targetedHouseholds
              }
            }
          : n
      )
    );
    addAuditLog('Confirmed Kotwar household delivery', 'Gram Informer', title);
    success('Delivery Confirmed', `Marked ${title} as delivered across target wards.`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Gram Informer — Digital Kotwar Desk
          </span>
          <h1 className="text-2xl font-extrabold mt-2">Namaste, {currentUser.name}</h1>
          <p className="text-xs text-emerald-100 mt-1">Manage assigned announcements, household munadi deliveries & emergency alerts</p>
        </div>
        <button onClick={() => navigate('/gram-informer')} className="px-4 py-2 rounded-lg bg-white text-[#14532D] text-xs font-bold">
          Open Gram Informer
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Assigned Announcements for Delivery ({kotwarNotices.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {kotwarNotices.map((n) => (
              <div key={n.id} className="p-4 rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge status={n.workflowStatus} />
                  <span className="text-[#64748B]">Wards: {n.selectedWards.join(', ')}</span>
                </div>
                <div className="font-bold text-sm text-[#0F172A]">{n.title}</div>
                <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                  <span className="text-[#64748B]">
                    Delivered: <strong>{n.deliveryStats.deliveredCount}</strong> / {n.deliveryStats.targetedHouseholds} households
                  </span>
                  <button
                    onClick={() => handleMarkDelivered(n.id, n.title)}
                    className="px-3 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold"
                  >
                    Confirm Delivery
                  </button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Household Delivery Roster (Sample)</CardTitle>
            <Truck className="w-4 h-4 text-[#14532D]" />
          </CardHeader>
          <CardContent className="p-0 divide-y divide-[#F1F5F9]">
            {households.slice(0, 8).map((h) => (
              <div key={h.id} className="px-5 py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#0F172A]">{h.headOfFamily}</div>
                  <div className="text-[11px] text-[#64748B]">{h.householdRef} • Ward {h.wardNumber} • {h.mobile}</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold">Ready</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function MateDashboard() {
  const { projects, fieldWorkers, setFieldWorkers, fieldReports, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();

  const toggleAttendance = (id: string, status: 'Present' | 'Absent' | 'Leave') => {
    setFieldWorkers((prev) => prev.map((w) => (w.id === id ? { ...w, todayAttendance: status } : w)));
    addAuditLog('Updated worker demo attendance', 'Field Workers', `Worker ${id} marked ${status}`);
    success('Attendance Updated', `Marked ${status}`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Mate / Field Supervisor Dashboard
          </span>
          <h1 className="text-2xl font-extrabold mt-2">Namaste, {currentUser.name}</h1>
          <p className="text-xs text-emerald-100 mt-1">Assigned work sites, daily attendance demo & site progress reporting</p>
        </div>
        <button onClick={() => navigate('/workers')} className="px-4 py-2 rounded-lg bg-white text-[#14532D] text-xs font-bold">
          Submit Daily Site Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Assigned Work Sites</CardTitle>
            <HardHat className="w-4 h-4 text-[#14532D]" />
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {projects.filter((p) => p.status === 'In Progress').slice(0, 4).map((p) => (
              <div key={p.id} className="p-3.5 rounded-lg border border-[#E2E8F0] space-y-1.5">
                <div className="flex justify-between font-bold text-[#0F172A]">
                  <span>{p.title}</span>
                  <span className="text-[#14532D]">{p.progress}%</span>
                </div>
                <div className="text-[11px] text-[#64748B]">Ward {p.ward} • {p.workersEngaged} Workers Engaged</div>
                <div className="w-full h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                  <div className="h-full bg-[#166534]" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Worker Attendance Demo</CardTitle>
            <ClipboardCheck className="w-4 h-4 text-[#14532D]" />
          </CardHeader>
          <CardContent className="p-0 divide-y divide-[#F1F5F9]">
            {fieldWorkers.slice(0, 6).map((w) => (
              <div key={w.id} className="px-5 py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#0F172A]">{w.name}</div>
                  <div className="text-[11px] text-[#64748B]">{w.role} • {w.assignedSiteName}</div>
                </div>
                <div className="flex gap-1">
                  {(['Present', 'Absent', 'Leave'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => toggleAttendance(w.id, st)}
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        w.todayAttendance === st ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      {st[0]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Daily Site Reports ({fieldReports.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {fieldReports.slice(0, 3).map((r) => (
            <div key={r.id} className="p-3.5 rounded-lg border border-[#E2E8F0] space-y-2">
              <SafeImage src={r.photoPreviewUrl} alt={r.workTitle} ratio="4/3" className="rounded-lg" />
              <div className="font-bold text-[#0F172A]">{r.workTitle}</div>
              <p className="text-[#64748B]">{r.activitySummary}</p>
              <StatusBadge status={r.verificationStatus} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function PanchDashboard() {
  const { complaints, projects, meetings, wards } = useDemoData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const myWard = currentUser.ward || 4;
  const wardInfo = wards.find((w) => w.wardNumber === myWard) || wards[0];
  const wardComplaints = complaints.filter((c) => c.ward === myWard);
  const wardProjects = projects.filter((p) => p.ward === myWard);

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Ward Member Dashboard — {wardInfo.wardName}
          </span>
          <h1 className="text-2xl font-extrabold mt-2">Namaste, {currentUser.name}</h1>
          <p className="text-xs text-emerald-100 mt-1">
            Ward Population: {wardInfo.population} • Households: {wardInfo.households} • Active Works: {wardProjects.length}
          </p>
        </div>
        <button onClick={() => navigate('/gram-informer')} className="px-4 py-2 rounded-lg bg-white text-[#14532D] text-xs font-bold">
          Draft Ward Announcement
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ward {String(myWard).padStart(2, '0')} Complaints ({wardComplaints.length})</CardTitle>
            <button onClick={() => navigate('/complaints')} className="text-xs font-bold text-[#14532D]">Manage →</button>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-[#F1F5F9]">
            {wardComplaints.map((c) => (
              <div key={c.id} className="px-5 py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#0F172A]">{c.title}</div>
                  <div className="text-[11px] text-[#64748B]">{c.id} • {c.location}</div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ward Development Works & Gram Sabha</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {wardProjects.map((p) => (
              <div key={p.id} className="p-3 rounded-lg border border-[#E2E8F0] space-y-1">
                <div className="flex justify-between font-bold text-[#0F172A]">
                  <span>{p.title}</span>
                  <span className="text-[#14532D]">{p.progress}%</span>
                </div>
                <StatusBadge status={p.status} />
              </div>
            ))}
            {meetings.filter((m) => m.status === 'upcoming').slice(0, 1).map((m) => (
              <div key={m.id} className="p-3 rounded-lg bg-[#DCFCE7] border border-[#166534]/20">
                <div className="font-bold text-[#14532D]">Next Gram Sabha: {m.title}</div>
                <div className="text-[11px] text-[#0F172A]">{m.date} • {m.venue}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function StudentDashboard() {
  const { professionals, mentorshipRequests, schemes, notices } = useDemoData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Student & Career Portal
          </span>
          <h1 className="text-2xl font-extrabold mt-2">Welcome, {currentUser.name}</h1>
          <p className="text-xs text-emerald-100 mt-1">Explore scholarships, competitive exams, skill courses & connect with Jivnara mentors</p>
        </div>
        <button onClick={() => navigate('/career-guidance')} className="px-4 py-2.5 rounded-lg bg-[#F59E0B] text-[#0F172A] text-xs font-extrabold">
          Open Career Guidance Portal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Village Mentors ({professionals.filter((p) => p.mentorshipAvailable).length})</CardTitle>
            <GraduationCap className="w-4 h-4 text-[#14532D]" />
          </CardHeader>
          <CardContent className="p-4 space-y-2.5 text-xs">
            {professionals.filter((p) => p.mentorshipAvailable).slice(0, 4).map((p) => (
              <div key={p.id} className="p-2.5 rounded-lg border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">{p.fullName}</div>
                  <div className="text-[11px] text-[#64748B]">{p.profession} • {p.currentCity}</div>
                </div>
                <button onClick={() => navigate('/professionals')} className="text-[#14532D] font-bold">Request</button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My Mentorship Requests ({mentorshipRequests.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5 text-xs">
            {mentorshipRequests.map((req) => (
              <div key={req.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#0F172A]">{req.mentorName}</span>
                  <StatusBadge status={req.status} />
                </div>
                <div className="text-[11px] text-[#64748B]">{req.topic}</div>
                {req.mentorReply && <div className="text-[11px] text-[#14532D] font-semibold">Reply: {req.mentorReply}</div>}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scholarships & Training Alerts</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5 text-xs">
            {schemes.filter((s) => s.category === 'Scholarship' || s.category === 'Education').map((s) => (
              <div key={s.id} className="p-3 rounded-lg border border-[#E2E8F0]">
                <div className="font-bold text-[#0F172A]">{s.name}</div>
                <div className="text-[11px] text-[#64748B] mt-0.5">{s.benefits}</div>
              </div>
            ))}
            {notices.filter((n) => n.category === 'Education updates').slice(0, 2).map((n) => (
              <div key={n.id} className="p-3 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20">
                <div className="font-bold text-[#14532D]">{n.title}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function FarmerDashboard() {
  const { notices, schemes, businesses, complaints } = useDemoData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Farmer Information Portal
          </span>
          <h1 className="text-2xl font-extrabold mt-2">Namaste, {currentUser.name}</h1>
          <p className="text-xs text-emerald-100 mt-1">Seeds, fertilizer stock, agriculture schemes, weather alerts & local agri stores</p>
        </div>
        <button onClick={() => navigate('/farmer-portal')} className="px-4 py-2.5 rounded-lg bg-[#F59E0B] text-[#0F172A] text-xs font-extrabold">
          Open Full Farmer Portal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Agriculture Updates & Alerts</CardTitle>
            <Sprout className="w-4 h-4 text-[#14532D]" />
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {notices.filter((n) => n.category === 'Agriculture updates' || n.targetAudience === 'Farmers').map((n) => (
              <div key={n.id} className="p-3 rounded-lg border border-[#E2E8F0]">
                <div className="font-bold text-[#0F172A]">{n.title}</div>
                <p className="text-[11px] text-[#64748B] mt-1">{n.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Seed & Fertilizer Stock (Local Stores)</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {businesses.filter((b) => b.category === 'Agriculture stores').map((b) => (
              <div key={b.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                <div className="flex justify-between font-bold text-[#0F172A]">
                  <span>{b.businessName}</span>
                  <StatusBadge status={b.availabilityStatus} />
                </div>
                {b.products.map((pr) => (
                  <div key={pr.id} className="flex justify-between text-[11px] text-[#64748B]">
                    <span>• {pr.name}</span>
                    <span className="font-bold text-[#14532D]">{pr.stockNote}</span>
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Agriculture Schemes</CardTitle></CardHeader>
          <CardContent className="p-4 space-y-2 text-xs">
            {schemes.filter((s) => s.category === 'Agriculture').map((s) => (
              <div key={s.id} className="p-3 rounded-lg border border-[#E2E8F0]">
                <div className="font-bold text-[#0F172A]">{s.name}</div>
                <div className="text-[11px] text-[#64748B] mt-0.5">{s.benefits}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Electricity / Irrigation Related Complaints</CardTitle></CardHeader>
          <CardContent className="p-4 space-y-2 text-xs">
            {complaints.filter((c) => c.category === 'Electricity' || c.category === 'Water supply').slice(0, 3).map((c) => (
              <div key={c.id} className="p-3 rounded-lg border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">{c.title}</div>
                  <div className="text-[11px] text-[#64748B]">{c.id}</div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function ProfessionalDashboard() {
  const { mentorshipRequests, setMentorshipRequests, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();

  const handleDecision = (id: string, status: 'Accepted' | 'Rejected') => {
    setMentorshipRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              mentorReply:
                status === 'Accepted'
                  ? 'Happy to guide you! Let us connect this weekend for a career session.'
                  : 'Currently unavailable due to schedule; please check other village mentors.'
            }
          : r
      )
    );
    addAuditLog(`Mentorship request ${status}`, 'Professional Network', `Request ${id}`);
    success(`Request ${status}`, `Student mentorship status updated to ${status}.`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Village Professional & Mentor Dashboard
          </span>
          <h1 className="text-2xl font-extrabold mt-2">Welcome, {currentUser.name}</h1>
          <p className="text-xs text-emerald-100 mt-1">Guide students from Gram Panchayat Jivnara and manage mentorship requests</p>
        </div>
        <button onClick={() => navigate('/professionals')} className="px-4 py-2 rounded-lg bg-white text-[#14532D] text-xs font-bold">
          View Village Network
        </button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Mentorship & Contact Requests ({mentorshipRequests.length})</CardTitle>
          <Briefcase className="w-4 h-4 text-[#14532D]" />
        </CardHeader>
        <CardContent className="p-4 space-y-3 text-xs">
          {mentorshipRequests.map((req) => (
            <div key={req.id} className="p-4 rounded-xl border border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#0F172A]">{req.studentName}</span>
                  <span className="text-[#64748B]">({req.studentEducation} • Ward {req.studentWard})</span>
                  <StatusBadge status={req.status} />
                </div>
                <div className="font-semibold text-[#14532D]">{req.topic}</div>
                <p className="text-[#64748B]">{req.message}</p>
              </div>
              {req.status === 'Pending' && (
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => handleDecision(req.id, 'Accepted')}
                    className="px-3.5 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold"
                  >
                    Accept Request
                  </button>
                  <button
                    onClick={() => handleDecision(req.id, 'Rejected')}
                    className="px-3.5 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-bold"
                  >
                    Decline
                  </button>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function BusinessOwnerDashboard() {
  const { businesses, businessAnnouncements } = useDemoData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const myBiz = businesses[0];

  return (
    <div className="space-y-6">
      <div className="bg-[#14532D] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold uppercase">
            Local Business Owner Dashboard
          </span>
          <h1 className="text-2xl font-extrabold mt-2">{myBiz.businessName}</h1>
          <p className="text-xs text-emerald-100 mt-1">Owner: {currentUser.name} • Manage products, stock availability & village offers</p>
        </div>
        <button onClick={() => navigate('/businesses')} className="px-4 py-2.5 rounded-lg bg-[#F59E0B] text-[#0F172A] text-xs font-extrabold">
          Manage Shop & Post Update
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Listed Products & Stock ({myBiz.products.length})</CardTitle></CardHeader>
          <CardContent className="p-4 space-y-2.5 text-xs">
            {myBiz.products.map((p) => (
              <div key={p.id} className="p-3 rounded-lg border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">{p.name}</div>
                  <div className="text-[#64748B]">{p.unitPriceLabel} • {p.stockNote}</div>
                </div>
                <StatusBadge status={p.inStock ? 'Open Now' : 'Closed'} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Simulated Product Announcements (Non-Official)</CardTitle></CardHeader>
          <CardContent className="p-4 space-y-2.5 text-xs">
            {businessAnnouncements.map((ba) => (
              <div key={ba.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex justify-between font-bold text-[#0F172A]">
                  <span>{ba.title}</span>
                  <span className="text-[#14532D]">{ba.notifiedCount} notified (Demo)</span>
                </div>
                <p className="text-[#64748B] mt-1">{ba.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
