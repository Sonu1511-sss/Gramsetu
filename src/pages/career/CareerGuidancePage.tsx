import { useState } from 'react';
import { GraduationCap, Award, BookOpen, Compass, Send, CheckCircle2, Search } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Avatar } from '../../components/common/Avatar';

export function CareerGuidancePage() {
  const { professionals, mentorshipRequests, setMentorshipRequests, schemes, notices, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [mentorSearch, setMentorSearch] = useState('');
  const [selectedMentorId, setSelectedMentorId] = useState(professionals[0]?.id || '');
  const [topic, setTopic] = useState('Software Engineering Career Roadmap');
  const [msg, setMsg] = useState('');

  const careerTracks = [
    { title: 'Software & IT Engineering', path: '12th Maths → B.Tech / BCA / MCA → DSA, React & Cloud Internships', demand: 'High Growth' },
    { title: 'Medical & Healthcare (NEET / Nursing)', path: '12th Biology → NEET UG / B.Sc. Nursing / BAMS → Govt & Hospital Roles', demand: 'Essential' },
    { title: 'Civil Services & MPPSC / Banking', path: 'Any Graduation → NCERT Base + Aptitude + State PCS / IBPS Coaching', demand: 'Govt Sector' },
    { title: 'ITI, Solar Tech & Skilled Trades', path: '10th / 12th → Govt ITI Electrician / Solar / Fitter → Self-Employment', demand: 'Immediate Job' }
  ];

  const competitiveExams = [
    { name: 'MPPSC State Services & Forest Exam', eligibility: 'Any Graduate', window: 'Jan – Mar Cycle (Demo Info)' },
    { name: 'JEE Main / MP PET Engineering', eligibility: '12th PCM', window: 'Jan & Apr Sessions (Demo Info)' },
    { name: 'NEET UG Medical & AYUSH', eligibility: '12th PCB', window: 'May Annual Exam (Demo Info)' },
    { name: 'SSC GD / Agniveer / MP Police', eligibility: '10th / 12th + Physical', window: 'Quarterly Recruitment (Demo Info)' }
  ];

  const filteredMentors = professionals.filter(
    (p) =>
      p.mentorshipAvailable &&
      (p.fullName.toLowerCase().includes(mentorSearch.toLowerCase()) ||
        p.profession.toLowerCase().includes(mentorSearch.toLowerCase()) ||
        p.skills.some((s) => s.toLowerCase().includes(mentorSearch.toLowerCase())))
  );

  const handleRequestMentorship = (e: React.FormEvent) => {
    e.preventDefault();
    const mentor = professionals.find((p) => p.id === selectedMentorId) || professionals[0];
    setMentorshipRequests((prev) => [
      {
        id: `mr-${Date.now()}`,
        studentName: currentUser.name,
        studentWard: currentUser.ward || 6,
        studentEducation: 'Village Student',
        mentorId: mentor.id,
        mentorName: mentor.fullName,
        mentorProfession: mentor.profession,
        requestType: 'Career Guidance',
        topic,
        message: msg || `Looking for guidance on ${topic}.`,
        status: 'Pending',
        createdAt: new Date().toISOString().split('T')[0]
      },
      ...prev
    ]);
    addAuditLog('Student mentorship request sent', 'Career Guidance', `To ${mentor.fullName}`);
    success('Mentorship Request Sent', `Sent to ${mentor.fullName}. Switch to Professional role to Accept/Reject!`);
    setMsg('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student & Career Guidance Portal"
        description="Career roadmaps, scholarships, competitive exams, skill development & village mentor requests"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">Youth Empowerment</span>}
      />

      {/* Career Paths */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {careerTracks.map((track) => (
          <Card key={track.title} hoverEffect>
            <CardContent className="p-5 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <Compass className="w-5 h-5 text-[#14532D]" />
                <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-bold text-[10px]">{track.demand}</span>
              </div>
              <h3 className="font-bold text-sm text-[#0F172A]">{track.title}</h3>
              <p className="text-[#64748B] leading-relaxed">{track.path}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Search Village Mentors & Send Request */}
        <Card>
          <CardHeader>
            <CardTitle>Find Village Mentors & Request Guidance</CardTitle>
            <GraduationCap className="w-5 h-5 text-[#14532D]" />
          </CardHeader>
          <CardContent className="p-5 space-y-4 text-xs">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
              <input value={mentorSearch} onChange={(e) => setMentorSearch(e.target.value)} placeholder="Search mentor e.g. Software Engineer, Doctor, MPPSC..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
            </div>

            <div className="max-h-52 overflow-y-auto space-y-2">
              {filteredMentors.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedMentorId(m.id)}
                  className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between ${
                    selectedMentorId === m.id ? 'bg-[#DCFCE7]/60 border-[#14532D]' : 'bg-[#F8FAFC] border-[#E2E8F0]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Avatar src={m.photo} name={m.fullName} size="table" className="rounded-full" />
                    <div>
                      <div className="font-bold text-[#0F172A]">{m.fullName}</div>
                      <div className="text-[11px] text-[#64748B]">{m.profession} • {m.title}</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-[#14532D]">Select</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleRequestMentorship} className="space-y-2.5 pt-3 border-t border-[#E2E8F0]">
              <input required value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Guidance topic" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <textarea required rows={2} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Describe your question or goal for the mentor..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#14532D] text-white font-bold flex items-center justify-center gap-1.5">
                <Send className="w-3.5 h-3.5" /> Send Mentorship Request (Demo)
              </button>
            </form>
          </CardContent>
        </Card>

        {/* Competitive Exams, Scholarships & Training Updates */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Competitive Exams & Skill Opportunities (Demo)</CardTitle>
              <BookOpen className="w-4 h-4 text-[#14532D]" />
            </CardHeader>
            <CardContent className="p-4 space-y-2.5 text-xs">
              {competitiveExams.map((ex) => (
                <div key={ex.name} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center gap-2">
                  <div>
                    <div className="font-bold text-[#0F172A]">{ex.name}</div>
                    <div className="text-[11px] text-[#64748B]">Eligibility: {ex.eligibility}</div>
                  </div>
                  <span className="text-[10px] font-bold text-[#14532D] bg-[#DCFCE7] px-2 py-0.5 rounded shrink-0">{ex.window}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scholarships & Mentorship Request Status</CardTitle>
              <Award className="w-4 h-4 text-[#F59E0B]" />
            </CardHeader>
            <CardContent className="p-4 space-y-2.5 text-xs">
              {schemes.filter((s) => s.category === 'Scholarship' || s.category === 'Education').map((s) => (
                <div key={s.id} className="p-3 rounded-lg border border-[#E2E8F0]">
                  <div className="font-bold text-[#0F172A]">{s.name}</div>
                  <div className="text-[11px] text-[#64748B]">{s.benefits}</div>
                </div>
              ))}
              {notices.filter((n) => n.category === 'Education updates').slice(0, 1).map((n) => (
                <div key={n.id} className="p-3 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20">
                  <div className="font-bold text-[#14532D]">Training Notice: {n.title}</div>
                </div>
              ))}
              <div className="pt-2 space-y-2">
                <div className="font-bold text-[#0F172A]">Active Mentorship Requests ({mentorshipRequests.length})</div>
                {mentorshipRequests.slice(0, 3).map((r) => (
                  <div key={r.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div>
                      <div className="font-bold">{r.mentorName} — {r.topic}</div>
                      {r.mentorReply && <div className="text-[11px] text-[#14532D] flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> {r.mentorReply}</div>}
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
