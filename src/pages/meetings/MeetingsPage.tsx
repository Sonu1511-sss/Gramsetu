import { useState } from 'react';
import {
  Calendar,
  List,
  Plus,
  Users,
  CheckCircle2,
  FileText,
  Clock,
  MapPin,
  X
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { GramSabhaMeeting } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

export function MeetingsPage() {
  const { meetings, setMeetings, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedId, setSelectedId] = useState<string>(meetings[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'agenda' | 'attendance' | 'resolutions' | 'actions' | 'minutes'>('agenda');
  const [showCreate, setShowCreate] = useState(false);
  const [showDocPreview, setShowDocPreview] = useState(false);

  // Schedule meeting form
  const [title, setTitle] = useState('');
  const [meetingType, setMeetingType] = useState<GramSabhaMeeting['meetingType']>('Regular Gram Sabha');
  const [date, setDate] = useState('2026-12-28');
  const [time, setTime] = useState('11:00 AM');
  const [venue, setVenue] = useState('Gram Panchayat Bhawan Courtyard, Jivnara');
  const [agendaText, setAgendaText] = useState('');

  // Quick resolution add
  const [newResTitle, setNewResTitle] = useState('');
  const [newDiscussion, setNewDiscussion] = useState('');

  const activeMeeting = meetings.find((m) => m.id === selectedId) || meetings[0];

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const agendaLines = agendaText.split('\n').map((s) => s.trim()).filter(Boolean);
    const newMtg: GramSabhaMeeting = {
      id: `mtg-${Date.now()}`,
      title,
      titleHindi: title,
      meetingType,
      date,
      time,
      venue,
      status: 'upcoming',
      chairperson: currentUser.name,
      secretary: 'Mahesh Nagpure',
      quorumRequired: 120,
      actualAttendance: 0,
      agenda: (agendaLines.length > 0 ? agendaLines : ['Community Development Review']).map((t, idx) => ({
        id: `ag-${Date.now()}-${idx}`,
        order: idx + 1,
        title: t,
        description: 'Proposed for Gram Sabha discussion.',
        proposedBy: currentUser.name
      })),
      discussionPoints: [],
      resolutions: [],
      actionItems: [],
      documentName: `Notice_${date}.pdf`,
      attendeesList: [
        { id: 'a1', name: currentUser.name, ward: 1, role: 'Sarpanch', attended: true },
        { id: 'a2', name: 'Mahesh Nagpure', ward: 1, role: 'Secretary', attended: true },
        { id: 'a3', name: 'Rekha Patel', ward: 4, role: 'Ward Panch', attended: false }
      ]
    };
    setMeetings((prev) => [newMtg, ...prev]);
    setSelectedId(newMtg.id);
    addAuditLog('Meeting scheduled', 'Gram Sabha', `${title} on ${date}`);
    success('Gram Sabha Scheduled', `${title} added to calendar.`);
    setShowCreate(false);
    setTitle('');
    setAgendaText('');
  };

  const toggleAttendee = (mtgId: string, attId: string) => {
    setMeetings((prev) =>
      prev.map((m) => {
        if (m.id !== mtgId || !m.attendeesList) return m;
        const updatedList = m.attendeesList.map((a) => (a.id === attId ? { ...a, attended: !a.attended } : a));
        return {
          ...m,
          attendeesList: updatedList,
          actualAttendance: updatedList.filter((a) => a.attended).length
        };
      })
    );
  };

  const cycleActionStatus = (mtgId: string, actionId: string) => {
    const order: ('Open' | 'In Progress' | 'Completed')[] = ['Open', 'In Progress', 'Completed'];
    setMeetings((prev) =>
      prev.map((m) => {
        if (m.id !== mtgId) return m;
        return {
          ...m,
          actionItems: m.actionItems.map((act) => {
            if (act.id !== actionId) return act;
            const next = order[(order.indexOf(act.status) + 1) % order.length];
            return { ...act, status: next };
          })
        };
      })
    );
    success('Action Item Updated', 'Status updated in demo state.');
  };

  const updateResolutionDecision = (mtgId: string, resId: string, decision: GramSabhaMeeting['resolutions'][number]['decision']) => {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === mtgId
          ? {
              ...m,
              resolutions: m.resolutions.map((r) => (r.id === resId ? { ...r, decision } : r))
            }
          : m
      )
    );
    success('Resolution Updated', `Decision set to ${decision}.`);
  };

  const handleAddResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMeeting || !newResTitle.trim()) return;
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === activeMeeting.id
          ? {
              ...m,
              resolutions: [
                ...m.resolutions,
                {
                  id: `res-${Date.now()}`,
                  resolutionNumber: `RES-${m.resolutions.length + 1}`,
                  title: newResTitle,
                  decision: 'Passed Unanimously',
                  responsiblePerson: 'Panchayat Secretary',
                  deadline: '2026-12-30',
                  status: 'In Progress'
                }
              ]
            }
          : m
      )
    );
    setNewResTitle('');
    success('Resolution Added', 'Recorded in meeting register.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gram Sabha & Meeting Management"
        description="Schedule meetings, manage agenda, mark attendance, record decisions & resolutions, and track action items"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{meetings.length} Meetings</span>}
        actions={
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 ${viewMode === 'list' ? 'bg-[#14532D] text-white' : 'text-[#64748B]'}`}
              >
                <List className="w-3.5 h-3.5" /> List
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 ${viewMode === 'calendar' ? 'bg-[#14532D] text-white' : 'text-[#64748B]'}`}
              >
                <Calendar className="w-3.5 h-3.5" /> Calendar
              </button>
            </div>
            <button onClick={() => setShowCreate(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
              <Plus className="w-4 h-4" /> Schedule Meeting
            </button>
          </div>
        }
      />

      {viewMode === 'calendar' ? (
        <Card>
          <CardHeader><CardTitle>Gram Sabha Calendar View (2026)</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {meetings.map((m) => (
              <div
                key={m.id}
                onClick={() => { setSelectedId(m.id); setViewMode('list'); }}
                className="p-4 rounded-xl border border-[#E2E8F0] hover:border-[#14532D] cursor-pointer space-y-2 bg-[#F8FAFC]"
              >
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-1 rounded bg-[#14532D] text-white font-mono font-bold">{m.date}</span>
                  <StatusBadge status={m.status} />
                </div>
                <div className="font-bold text-sm text-[#0F172A]">{m.title}</div>
                <div className="text-[#64748B] flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {m.time} • {m.venue}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Meeting List */}
          <div className="lg:col-span-4 space-y-3">
            {meetings.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all text-xs space-y-2 ${
                  activeMeeting?.id === m.id
                    ? 'bg-[#DCFCE7]/50 border-[#14532D] shadow-xs'
                    : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge status={m.status} />
                  <span className="font-mono text-[#64748B]">{m.date}</span>
                </div>
                <div className="font-bold text-sm text-[#0F172A] leading-snug">{m.title}</div>
                <div className="text-[11px] text-[#64748B]">{m.meetingType} • {m.time}</div>
              </div>
            ))}
          </div>

          {/* Right Workspace */}
          {activeMeeting && (
            <Card className="lg:col-span-8">
              <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3 w-full">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={activeMeeting.status} />
                      <span className="text-xs font-semibold text-[#64748B]">{activeMeeting.meetingType}</span>
                    </div>
                    <CardTitle className="text-lg">{activeMeeting.title}</CardTitle>
                    <div className="text-xs text-[#64748B] mt-1 flex flex-wrap gap-3">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {activeMeeting.date} at {activeMeeting.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {activeMeeting.venue}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowDocPreview(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-bold text-[#14532D] hover:bg-[#DCFCE7]"
                  >
                    <FileText className="w-3.5 h-3.5" /> Document Preview
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-1.5 flex-wrap pt-2">
                  {([
                    { id: 'agenda', label: 'Agenda & Discussion' },
                    { id: 'attendance', label: 'Participants & Attendance' },
                    { id: 'resolutions', label: 'Resolutions & Decisions' },
                    { id: 'actions', label: 'Action Items' },
                    { id: 'minutes', label: 'Minutes & Status' }
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        activeTab === tab.id ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="p-5 space-y-4 text-xs">
                {activeTab === 'agenda' && (
                  <div className="space-y-4">
                    <div className="space-y-2.5">
                      {activeMeeting.agenda.map((ag) => (
                        <div key={ag.id} className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                          <div className="font-bold text-[#0F172A]">{ag.order}. {ag.title}</div>
                          <p className="text-[#64748B] mt-0.5">{ag.description}</p>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
                      <div className="font-bold text-[#0F172A]">Discussion Points</div>
                      {activeMeeting.discussionPoints.map((dp, i) => (
                        <div key={i} className="text-[#64748B]">• {dp}</div>
                      ))}
                      <div className="flex gap-2 pt-1">
                        <input value={newDiscussion} onChange={(e) => setNewDiscussion(e.target.value)} placeholder="Add discussion point..." className="flex-1 p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                        <button
                          onClick={() => {
                            if (!newDiscussion.trim()) return;
                            setMeetings((prev) => prev.map((m) => (m.id === activeMeeting.id ? { ...m, discussionPoints: [...m.discussionPoints, newDiscussion] } : m)));
                            setNewDiscussion('');
                            success('Point Added', 'Discussion note recorded.');
                          }}
                          className="px-3 py-2 rounded-lg bg-[#14532D] text-white font-bold"
                        >
                          Add Point
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'attendance' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20">
                      <span>Quorum Required: <strong>{activeMeeting.quorumRequired}</strong></span>
                      <span>Present Marked: <strong>{activeMeeting.actualAttendance ?? activeMeeting.attendeesList?.filter((a) => a.attended).length ?? 0}</strong></span>
                    </div>
                    <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
                      {(activeMeeting.attendeesList || []).map((att) => (
                        <div key={att.id} className="px-4 py-3 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-[#0F172A]">{att.name}</div>
                            <div className="text-[11px] text-[#64748B]">{att.role} • Ward {att.ward}</div>
                          </div>
                          <button
                            onClick={() => toggleAttendee(activeMeeting.id, att.id)}
                            className={`px-3 py-1 rounded-lg font-bold ${
                              att.attended ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                            }`}
                          >
                            {att.attended ? 'Present ✓' : 'Mark Present'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'resolutions' && (
                  <div className="space-y-3">
                    {activeMeeting.resolutions.map((r) => (
                      <div key={r.id} className="p-3.5 rounded-lg border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="font-mono text-[10px] font-bold text-[#14532D]">{r.resolutionNumber}</div>
                          <div className="font-bold text-[#0F172A]">{r.title}</div>
                          <div className="text-[11px] text-[#64748B]">Lead: {r.responsiblePerson} • Target: {r.deadline}</div>
                        </div>
                        <select
                          value={r.decision}
                          onChange={(e) => updateResolutionDecision(activeMeeting.id, r.id, e.target.value as any)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] font-semibold"
                        >
                          <option value="Passed Unanimously">Passed Unanimously</option>
                          <option value="Passed by Majority">Passed by Majority</option>
                          <option value="Deferred">Deferred</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                    ))}
                    <form onSubmit={handleAddResolution} className="flex gap-2 pt-2">
                      <input value={newResTitle} onChange={(e) => setNewResTitle(e.target.value)} placeholder="Record new resolution title..." className="flex-1 p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                      <button type="submit" className="px-3.5 py-2 rounded-lg bg-[#14532D] text-white font-bold">Add Resolution</button>
                    </form>
                  </div>
                )}

                {activeTab === 'actions' && (
                  <div className="space-y-2.5">
                    {activeMeeting.actionItems.length === 0 && (
                      <div className="text-[#64748B] py-4 text-center">No action items added yet.</div>
                    )}
                    {activeMeeting.actionItems.map((act) => (
                      <div key={act.id} className="p-3.5 rounded-lg border border-[#E2E8F0] flex items-center justify-between gap-3">
                        <div>
                          <div className="font-bold text-[#0F172A]">{act.task}</div>
                          <div className="text-[11px] text-[#64748B]">Assigned to: {act.assignedTo} • Due: {act.deadline}</div>
                        </div>
                        <button onClick={() => cycleActionStatus(activeMeeting.id, act.id)} title="Click to update status">
                          <StatusBadge status={act.status} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'minutes' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0F172A]">Meeting Status:</span>
                      <select
                        value={activeMeeting.status}
                        onChange={(e) => {
                          const st = e.target.value as GramSabhaMeeting['status'];
                          setMeetings((prev) => prev.map((m) => (m.id === activeMeeting.id ? { ...m, status: st } : m)));
                          success('Meeting Status Updated', `Marked as ${st}`);
                        }}
                        className="px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-semibold"
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="completed">Completed</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                    <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] leading-relaxed">
                      <div className="font-bold text-[#0F172A] mb-1">Minutes Summary</div>
                      <p className="text-[#64748B]">{activeMeeting.minutesSummary || 'Minutes will be published upon meeting completion.'}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Document Preview Modal */}
      {showDocPreview && activeMeeting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] space-y-4 text-xs">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0]">
              <h3 className="text-base font-bold">Official Gram Sabha Document Preview (Demo)</h3>
              <button onClick={() => setShowDocPreview(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] space-y-2">
              <div className="text-center font-extrabold text-[#14532D] uppercase">Gram Panchayat Jivnara • Proceeding Sheet</div>
              <div><strong>File:</strong> {activeMeeting.documentName || 'Gram_Sabha_Proceedings.pdf'}</div>
              <div><strong>Meeting:</strong> {activeMeeting.title}</div>
              <div><strong>Date & Venue:</strong> {activeMeeting.date} ({activeMeeting.time}) — {activeMeeting.venue}</div>
              <div><strong>Chairperson:</strong> {activeMeeting.chairperson}</div>
              <div><strong>Agenda Items:</strong> {activeMeeting.agenda.length}</div>
            </div>
            <div className="flex justify-end"><button onClick={() => setShowDocPreview(false)} className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Close</button></div>
          </div>
        </div>
      )}

      {/* Schedule Meeting Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A]">Schedule Gram Sabha / Meeting</h3>
              <button onClick={() => setShowCreate(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleSchedule} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Meeting Title</label>
                <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Republic Day Gram Sabha" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block font-semibold mb-1">Type</label>
                  <select value={meetingType} onChange={(e) => setMeetingType(e.target.value as any)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    <option value="Regular Gram Sabha">Regular Gram Sabha</option>
                    <option value="Special Gram Sabha">Special Gram Sabha</option>
                    <option value="Panchayat Standing Committee">Standing Committee</option>
                    <option value="Social Audit">Social Audit</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Time</label>
                  <input value={time} onChange={(e) => setTime(e.target.value)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Venue</label>
                <input required value={venue} onChange={(e) => setVenue(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Meeting Agenda (one item per line)</label>
                <textarea rows={3} value={agendaText} onChange={(e) => setAgendaText(e.target.value)} placeholder="1. Budget review&#10;2. Water connection update" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Schedule Meeting</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
