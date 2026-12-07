import { useState } from 'react';
import { Network, Search, GraduationCap, MapPin, Briefcase, Plus, X, Send, CheckCircle2 } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { MentorshipRequest, ProfessionalCategory, ProfessionalProfile } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Avatar } from '../../components/common/Avatar';
import { formatDate } from '../../utils/formatters';

const PRO_CATEGORIES: ProfessionalCategory[] = [
  'Software Engineers',
  'Doctors',
  'Teachers',
  'Civil Engineers',
  'Lawyers',
  'Government Employees',
  'Entrepreneurs',
  'Defence Professionals',
  'Chartered Accountants',
  'Electricians',
  'Other Professionals'
];

export function ProfessionalsPage() {
  const { professionals, setProfessionals, mentorshipRequests, setMentorshipRequests, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [selectedPro, setSelectedPro] = useState<ProfessionalProfile | null>(null);
  const [requestMode, setRequestMode] = useState<'Career Guidance' | 'Contact Request'>('Career Guidance');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [showBecomeMentor, setShowBecomeMentor] = useState(false);

  // Become mentor form
  const [fullName, setFullName] = useState('');
  const [profession, setProfession] = useState<ProfessionalCategory>('Software Engineers');
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [education, setEducation] = useState('');
  const [currentCity, setCurrentCity] = useState('');
  const [skillsText, setSkillsText] = useState('');

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPro) return;
    const req: MentorshipRequest = {
      id: `mr-${Date.now()}`,
      studentName: currentUser.name,
      studentWard: currentUser.ward || 6,
      studentEducation: 'Village Resident / Student',
      mentorId: selectedPro.id,
      mentorName: selectedPro.fullName,
      mentorProfession: selectedPro.profession,
      requestType: requestMode,
      topic: topic || `${requestMode} with ${selectedPro.fullName}`,
      message,
      status: 'Pending',
      createdAt: formatDate(new Date())
    };
    setMentorshipRequests((prev) => [req, ...prev]);
    addAuditLog(`Sent ${requestMode}`, 'Professional Network', `To ${selectedPro.fullName}`);
    success('Request Sent (Demo)', `Consent-based ${requestMode.toLowerCase()} delivered to ${selectedPro.fullName}.`);
    setTopic('');
    setMessage('');
    setSelectedPro(null);
  };

  const handleDecision = (id: string, status: 'Accepted' | 'Rejected') => {
    setMentorshipRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              mentorReply:
                status === 'Accepted'
                  ? 'Consent approved! Demo contact shared for weekend mentorship call.'
                  : 'Unable to take sessions this week.'
            }
          : r
      )
    );
    addAuditLog(`Mentorship request ${status}`, 'Professional Network', id);
    success(`Request ${status}`, `Updated status to ${status}.`);
  };

  const handleBecomeMentor = (e: React.FormEvent) => {
    e.preventDefault();
    const newPro: ProfessionalProfile = {
      id: `pro-${Date.now()}`,
      fullName: fullName || currentUser.name,
      photo: currentUser.avatar,
      profession,
      title,
      organization,
      education,
      currentCity,
      nativeWard: currentUser.ward || 1,
      experienceYears: 4,
      skills: skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      mentorshipAvailable: true,
      bio: 'Registered through Gram Panchayat Jivnara Professional Network.',
      sampleEmail: 'mentor.jivnara@demo.village'
    };
    setProfessionals((prev) => [newPro, ...prev]);
    addAuditLog('Registered as Village Mentor', 'Professional Network', `${newPro.fullName} (${profession})`);
    success('Mentor Profile Added', 'Thank you for volunteering to mentor Jivnara youth!');
    setShowBecomeMentor(false);
    setFullName('');
    setTitle('');
    setOrganization('');
  };

  const filtered = professionals.filter(
    (p) =>
      (catFilter === 'All' || p.profession === catFilter) &&
      (p.fullName.toLowerCase().includes(search.toLowerCase()) ||
        p.profession.toLowerCase().includes(search.toLowerCase()) ||
        p.skills.some((sk) => sk.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Village Professional Network"
        description="Connect with fictional Software Engineers, Doctors, Teachers, Civil Engineers, Defence Officers & Entrepreneurs from Jivnara"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{professionals.length} Professionals (Fictional)</span>}
        actions={
          <button onClick={() => setShowBecomeMentor(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Plus className="w-4 h-4" /> Become a Mentor
          </button>
        }
      />

      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, skill, software, doctor..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
            <option value="All">All 11 Categories</option>
            {PRO_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </CardContent>
      </Card>

      {/* Professionals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <Card key={p.id} hoverEffect>
            <CardContent className="p-5 flex flex-col justify-between h-full space-y-4 text-xs">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Avatar src={p.photo} name={p.fullName} size="card" className="rounded-full ring-2 ring-[#DCFCE7]" />
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#0F172A]">{p.fullName}</h3>
                    <div className="text-[#166534] font-semibold">{p.title}</div>
                    <div className="text-[11px] text-[#64748B]">{p.organization}</div>
                  </div>
                </div>

                <div className="space-y-1 text-[#64748B] bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <div className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5 text-[#14532D]" /> {p.education}</div>
                  <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#14532D]" /> {p.currentCity} (Native: Ward {p.nativeWard})</div>
                  <div className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-[#64748B]" /> {p.experienceYears} yrs experience</div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {p.skills.map((sk) => (
                    <span key={sk} className="px-2 py-0.5 rounded bg-[#DCFCE7]/60 text-[#14532D] font-semibold text-[10px]">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                <span className={`text-[11px] font-bold ${p.mentorshipAvailable ? 'text-[#166534]' : 'text-[#64748B]'}`}>
                  {p.mentorshipAvailable ? '● Mentor Available' : '○ Network Member'}
                </span>
                <button
                  onClick={() => { setSelectedPro(p); setRequestMode('Career Guidance'); }}
                  className="px-3 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold"
                >
                  View & Connect
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Consent-based Mentorship Requests Panel */}
      <Card>
        <CardHeader><CardTitle>Consent-Based Contact & Career Guidance Requests ({mentorshipRequests.length})</CardTitle></CardHeader>
        <CardContent className="p-4 space-y-3 text-xs">
          {mentorshipRequests.map((req) => (
            <div key={req.id} className="p-4 rounded-xl border border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-[#0F172A]">{req.studentName}</span>
                  <span className="text-[#64748B]">→ {req.mentorName} ({req.requestType})</span>
                  <StatusBadge status={req.status} />
                </div>
                <div className="font-semibold text-[#14532D]">{req.topic}</div>
                <div className="text-[#64748B]">{req.message}</div>
                {req.mentorReply && (
                  <div className="text-[#166534] font-semibold flex items-center gap-1 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {req.mentorReply}
                  </div>
                )}
              </div>
              {req.status === 'Pending' && (
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => handleDecision(req.id, 'Accepted')} className="px-3 py-1.5 rounded-lg bg-[#14532D] text-white font-bold">
                    Accept (Demo)
                  </button>
                  <button onClick={() => handleDecision(req.id, 'Rejected')} className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 font-bold">
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* View Profile & Send Request Modal */}
      {selectedPro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] space-y-4 text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <Avatar src={selectedPro.photo} name={selectedPro.fullName} size="card" className="rounded-full" />
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">{selectedPro.fullName}</h3>
                  <div className="text-[#166534] font-semibold">{selectedPro.title} • {selectedPro.organization}</div>
                </div>
              </div>
              <button onClick={() => setSelectedPro(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <p className="text-[#64748B] leading-relaxed">{selectedPro.bio}</p>
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <strong>Privacy Note:</strong> Direct mobile/email ({selectedPro.sampleEmail}) is shared only after mentor consent acceptance in demo mode.
            </div>

            <form onSubmit={handleSendRequest} className="space-y-3 pt-2 border-t border-[#E2E8F0]">
              <div className="flex gap-2">
                {(['Career Guidance', 'Contact Request'] as const).map((mode) => (
                  <button
                    type="button"
                    key={mode}
                    onClick={() => setRequestMode(mode)}
                    className={`flex-1 py-2 rounded-lg font-bold ${
                      requestMode === mode ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <input required value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic (e.g. How to prepare for Software Engineer role)" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <textarea required rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setSelectedPro(null)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">
                  <Send className="w-3.5 h-3.5" /> Send {requestMode}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Become a Mentor Modal */}
      {showBecomeMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0]">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><Network className="w-4 h-4 text-[#14532D]" /> Register as Village Mentor (Demo)</h3>
              <button onClick={() => setShowBecomeMentor(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleBecomeMentor} className="space-y-3 text-xs">
              <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <select value={profession} onChange={(e) => setProfession(e.target.value as ProfessionalCategory)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                {PRO_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Role / Job Title" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <input required value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="Organization / Company" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <div className="grid grid-cols-2 gap-3">
                <input required value={education} onChange={(e) => setEducation(e.target.value)} placeholder="Education" className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                <input required value={currentCity} onChange={(e) => setCurrentCity(e.target.value)} placeholder="Current City" className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <input required value={skillsText} onChange={(e) => setSkillsText(e.target.value)} placeholder="Skills (comma separated)" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowBecomeMentor(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Join Mentor Network</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
