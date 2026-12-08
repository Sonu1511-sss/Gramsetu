import { useState } from 'react';
import {
  AlertCircle,
  Search,
  Plus,
  Clock,
  MapPin,
  Star,
  X,
  ArrowUpRight,
  RotateCcw,
  Building2,
  Camera
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import {
  Complaint,
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus
} from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Pagination } from '../../components/common/Pagination';
import { SafeImage } from '../../components/common/SafeImage';
import { demoImages } from '../../assets/demoImages';
import { formatDate, formatDateTimeIN } from '../../utils/formatters';

const CATEGORIES: ComplaintCategory[] = [
  'Road',
  'Water supply',
  'Drainage',
  'Streetlight',
  'Cleanliness',
  'Waste management',
  'Electricity',
  'Ration',
  'Public infrastructure',
  'Other'
];

const WORKFLOW_STATUSES: ComplaintStatus[] = [
  'Submitted',
  'Acknowledged',
  'Assigned',
  'Inspected',
  'In Progress',
  'Action Taken',
  'Resolved',
  'Closed',
  'Reopened'
];

export function ComplaintsPage() {
  const { complaints, setComplaints, members, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const [selected, setSelected] = useState<Complaint | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  // New complaint form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ComplaintCategory>('Water supply');
  const [ward, setWard] = useState(currentUser.ward || 1);
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState<ComplaintPriority>('Medium');
  const [photoPreview, setPhotoPreview] = useState(demoImages.complaints.waterTap);

  // Detail modal action states
  const [remarkInput, setRemarkInput] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [resolutionPhotoPreview, setResolutionPhotoPreview] = useState('');

  const handleFilePreview = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setter(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `GPJ-2026-${String(101 + complaints.length).padStart(5, '0')}`;
    const today = formatDate(new Date());
    const nowStamp = formatDateTimeIN(new Date());
    const newComp: Complaint = {
      id,
      citizenName: currentUser.name,
      citizenMobile: currentUser.mobile,
      ward,
      category,
      priority,
      status: 'Submitted',
      title,
      description,
      location: location || `Ward ${String(ward).padStart(2, '0')}, Jivnara`,
      photoUrl: photoPreview,
      submittedDate: today,
      expectedResolutionDate: today,
      assignedOfficerName: 'Pending Assignment',
      assignedOfficerDesignation: 'Panchayat Desk',
      timeline: [
        {
          id: `tl-${Date.now()}`,
          status: 'Submitted',
          timestamp: nowStamp,
          note: 'Complaint submitted with photo preview.',
          updatedBy: currentUser.name
        }
      ]
    };
    setComplaints((prev) => [newComp, ...prev]);
    addAuditLog('Complaint created', 'Complaints', `${id} — ${title}`);
    success('Complaint Registered', `Tracking ID ${id} generated.`);
    setShowCreate(false);
    setTitle('');
    setDescription('');
    setLocation('');
  };

  const updateComplaint = (comp: Complaint, changes: Partial<Complaint>, timelineNote: string) => {
    const stamp = new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });
    const updated: Complaint = {
      ...comp,
      ...changes,
      timeline: [
        ...comp.timeline,
        {
          id: `tl-${Date.now()}`,
          status: changes.status || comp.status,
          timestamp: stamp,
          note: timelineNote,
          updatedBy: currentUser.name
        }
      ]
    };
    setComplaints((prev) => prev.map((c) => (c.id === comp.id ? updated : c)));
    setSelected(updated);
    addAuditLog('Complaint updated', 'Complaints', `${comp.id}: ${timelineNote}`);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    updateComplaint(
      selected,
      {
        citizenFeedback: {
          rating: feedbackRating,
          comment: feedbackComment || 'Resolved satisfactorily.',
          submittedAt: new Date().toISOString().split('T')[0]
        }
      },
      `Citizen submitted ${feedbackRating}/5 feedback.`
    );
    setFeedbackComment('');
    success('Feedback Saved', 'Thank you for rating the resolution.');
  };

  const filtered = complaints.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch = c.id.toLowerCase().includes(q) || c.title.toLowerCase().includes(q) || c.citizenName.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesCat = catFilter === 'All' || c.category === catFilter;
    return matchesSearch && matchesStatus && matchesCat;
  });

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Citizen Complaint Management System"
        description="End-to-end grievance workflow from Submission → Inspection → Action Taken → Resolution → Feedback / Reopen"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{complaints.length} Complaints</span>}
        actions={
          <button onClick={() => setShowCreate(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white text-xs font-bold shadow-xs">
            <Plus className="w-4 h-4" /> Register Complaint
          </button>
        }
      />

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID (GPJ-2026), title, citizen..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <div className="flex flex-wrap gap-2">
            <select value={catFilter} onChange={(e) => { setCatFilter(e.target.value); setPage(1); }} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All 10 Categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All Statuses</option>
              {WORKFLOW_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Complaints Table */}
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3.5">Tracking ID & Issue</th>
                <th className="px-5 py-3.5">Category & Ward</th>
                <th className="px-5 py-3.5">Assigned To</th>
                <th className="px-5 py-3.5">Priority</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {paginated.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5 max-w-sm">
                    <div className="font-mono font-bold text-[#14532D]">{c.id}</div>
                    <div className="font-bold text-[#0F172A] truncate">{c.title}</div>
                    <div className="text-[11px] text-[#64748B]">{c.citizenName} • {c.submittedDate}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-[#0F172A]">{c.category}</div>
                    <div className="text-[11px] text-[#64748B] flex items-center gap-1"><MapPin className="w-3 h-3" /> Ward {String(c.ward).padStart(2, '0')}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-[#0F172A]">{c.assignedOfficerName}</div>
                    <div className="text-[11px] text-[#64748B]">{c.assignedOfficerDesignation}</div>
                  </td>
                  <td className="px-5 py-3.5"><StatusBadge status={c.priority} /></td>
                  <td className="px-5 py-3.5"><StatusBadge status={c.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => setSelected(c)} className="px-3 py-1.5 rounded-lg bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#14532D] font-bold">
                      Manage / Track
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        <Pagination currentPage={page} totalItems={filtered.length} pageSize={pageSize} onPageChange={setPage} itemLabel="complaints" />
      </Card>

      {/* Complaint Detail & Action Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] max-w-3xl w-full p-6 max-h-[92vh] overflow-y-auto space-y-5 text-xs">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono font-bold text-[#14532D] bg-[#DCFCE7] px-2.5 py-0.5 rounded">{selected.id}</span>
                  <StatusBadge status={selected.status} />
                  <StatusBadge status={selected.priority} />
                </div>
                <h2 className="text-lg font-bold text-[#0F172A] mt-2">{selected.title}</h2>
                <p className="text-[#64748B] mt-0.5">
                  Reported by <strong>{selected.citizenName}</strong> • {selected.location} • {selected.submittedDate}
                </p>
              </div>
              <button onClick={() => setSelected(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="font-bold text-[#0F172A] mb-1">Description</div>
                  <p className="text-[#64748B] leading-relaxed">{selected.description}</p>
                </div>
                {selected.photoUrl && (
                  <div>
                    <div className="font-bold text-[#0F172A] mb-1">Reported Evidence Photo (Illustrative)</div>
                    <SafeImage src={selected.photoUrl} alt="Reported issue" ratio="4/3" className="rounded-lg border border-[#E2E8F0]" />
                  </div>
                )}
                {selected.resolvedPhotoUrl && (
                  <div>
                    <div className="font-bold text-[#14532D] mb-1">Resolution Evidence Photo (Illustrative)</div>
                    <SafeImage src={selected.resolvedPhotoUrl} alt="Resolved evidence" ratio="4/3" className="rounded-lg border border-[#166534]/30" />
                  </div>
                )}
              </div>

              {/* Action Controls */}
              <div className="space-y-3 bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
                <div className="font-bold text-sm text-[#0F172A]">Workflow & Assignment Controls</div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-semibold mb-1">Change Status</label>
                    <select
                      value={selected.status}
                      onChange={(e) => {
                        const st = e.target.value as ComplaintStatus;
                        updateComplaint(selected, { status: st }, `Status changed to ${st}`);
                        success('Status Updated', `${selected.id} → ${st}`);
                      }}
                      className="w-full p-2 bg-white border border-[#E2E8F0] rounded-lg"
                    >
                      {WORKFLOW_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Change Priority</label>
                    <select
                      value={selected.priority}
                      onChange={(e) => {
                        const pr = e.target.value as ComplaintPriority;
                        updateComplaint(selected, { priority: pr }, `Priority updated to ${pr}`);
                        success('Priority Updated', `${selected.id} → ${pr}`);
                      }}
                      className="w-full p-2 bg-white border border-[#E2E8F0] rounded-lg"
                    >
                      {(['Low', 'Medium', 'High', 'Urgent'] as ComplaintPriority[]).map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Assign Officer / Staff</label>
                  <select
                    value={selected.assignedOfficerName}
                    onChange={(e) => {
                      const officer = members.find((m) => m.name === e.target.value);
                      if (officer) {
                        updateComplaint(
                          selected,
                          {
                            assignedOfficerName: officer.name,
                            assignedOfficerDesignation: officer.designation,
                            status: selected.status === 'Submitted' ? 'Assigned' : selected.status
                          },
                          `Assigned to ${officer.name} (${officer.designation})`
                        );
                        success('Officer Assigned', officer.name);
                      }
                    }}
                    className="w-full p-2 bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    <option value={selected.assignedOfficerName}>{selected.assignedOfficerName}</option>
                    {members.map((m) => <option key={m.id} value={m.name}>{m.name} ({m.designation})</option>)}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Add Field Remarks</label>
                  <div className="flex gap-1.5">
                    <input value={remarkInput} onChange={(e) => setRemarkInput(e.target.value)} placeholder="Inspection or action note..." className="flex-1 p-2 bg-white border border-[#E2E8F0] rounded-lg" />
                    <button
                      type="button"
                      onClick={() => {
                        if (!remarkInput.trim()) return;
                        updateComplaint(selected, { remarks: remarkInput }, `Remark: ${remarkInput}`);
                        setRemarkInput('');
                        success('Remark Added', 'Timeline updated.');
                      }}
                      className="px-3 py-2 bg-[#14532D] text-white font-bold rounded-lg"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1 flex items-center gap-1"><Camera className="w-3.5 h-3.5" /> Upload Resolution Evidence Preview</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleFilePreview(e, (url) => {
                        setResolutionPhotoPreview(url);
                        updateComplaint(selected, { resolvedPhotoUrl: url, status: 'Resolved' }, 'Resolution evidence photo uploaded.');
                        success('Evidence Uploaded', 'Complaint marked Resolved.');
                      })
                    }
                    className="w-full text-[11px]"
                  />
                  {resolutionPhotoPreview && <span className="text-[10px] text-[#14532D] font-bold">Evidence attached</span>}
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => {
                      updateComplaint(selected, { escalatedTo: 'Janpad Panchayat CEO (Demo)' }, 'Simulated escalation to Block Officer.');
                      success('Simulated Escalation', 'Escalated to Block / District Officer dashboard.');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 font-bold"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" /> Escalate (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateComplaint(selected, { departmentReferral: 'Block PHE / Electricity Dept (Demo)' }, 'Referred to external line department (Demo).');
                      success('Department Referral (Demo)', 'Logged department referral.');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-100 text-sky-900 font-bold"
                  >
                    <Building2 className="w-3.5 h-3.5" /> Dept Referral (Demo)
                  </button>
                  {(selected.status === 'Resolved' || selected.status === 'Closed') && (
                    <button
                      type="button"
                      onClick={() => {
                        updateComplaint(selected, { status: 'Reopened' }, 'Citizen reopened complaint for follow-up.');
                        success('Complaint Reopened', `${selected.id} reopened.`);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-100 text-red-900 font-bold"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reopen
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Complaint Timeline */}
            <div className="space-y-2">
              <div className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#14532D]" /> Tracking Timeline</div>
              <div className="space-y-2 border-l-2 border-[#14532D]/30 pl-4 ml-2">
                {selected.timeline.map((item) => (
                  <div key={item.id} className="relative">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#14532D] absolute -left-[21px] top-1" />
                    <div className="flex justify-between font-bold text-[#0F172A]">
                      <span>{item.status}</span>
                      <span className="text-[11px] font-normal text-[#64748B]">{item.timestamp}</span>
                    </div>
                    <p className="text-[#64748B]">{item.note} — <em>{item.updatedBy}</em></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Citizen Feedback */}
            <div className="p-4 rounded-xl bg-[#DCFCE7]/40 border border-[#166534]/20">
              {selected.citizenFeedback ? (
                <div>
                  <div className="font-bold text-[#14532D] flex items-center gap-1">
                    Citizen Rating: {selected.citizenFeedback.rating}/5 <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  </div>
                  <p className="text-[#0F172A] mt-1">"{selected.citizenFeedback.comment}"</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitFeedback} className="flex flex-col sm:flex-row items-center gap-2">
                  <span className="font-bold text-[#14532D] shrink-0">Citizen Feedback:</span>
                  <select value={feedbackRating} onChange={(e) => setFeedbackRating(Number(e.target.value))} className="p-2 bg-white border border-[#E2E8F0] rounded-lg">
                    {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
                  </select>
                  <input value={feedbackComment} onChange={(e) => setFeedbackComment(e.target.value)} placeholder="Optional comment..." className="flex-1 w-full p-2 bg-white border border-[#E2E8F0] rounded-lg" />
                  <button type="submit" className="px-3.5 py-2 bg-[#14532D] text-white font-bold rounded-lg shrink-0">Submit</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Complaint Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><AlertCircle className="w-4 h-4 text-[#14532D]" /> Lodge New Citizen Complaint</h3>
              <button onClick={() => setShowCreate(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleCreateComplaint} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">Complaint Title</label>
                <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Brief summary of the issue" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detailed problem description..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value as ComplaintCategory)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Ward</label>
                  <select value={ward} onChange={(e) => setWard(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => (
                      <option key={w} value={w}>Ward {String(w).padStart(2, '0')}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Exact Location / Landmark</label>
                  <input required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Near Temple Lane" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Priority</label>
                  <select value={priority} onChange={(e) => setPriority(e.target.value as ComplaintPriority)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Photo Upload Preview</label>
                <input type="file" accept="image/*" onChange={(e) => handleFilePreview(e, setPhotoPreview)} className="w-full text-[11px]" />
                {photoPreview && <SafeImage src={photoPreview} alt="Preview" ratio="4/3" className="mt-2 w-40 rounded-lg border border-[#E2E8F0]" />}
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Submit & Generate ID</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
