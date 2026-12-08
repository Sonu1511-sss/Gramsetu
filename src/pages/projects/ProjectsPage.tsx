import { useState } from 'react';
import { FolderGit2, Plus, Search, Edit3, Eye, X, Clock, FileText } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { Project, ProjectCategory, ProjectStatus } from '../../types';
import { formatCurrencyINR } from '../../utils/formatters';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SafeImage } from '../../components/common/SafeImage';
import { demoImages } from '../../assets/demoImages';
import { formatDate } from '../../utils/formatters';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Road construction',
  'Water supply',
  'Drainage',
  'Streetlight installation',
  'School development',
  'Anganwadi development',
  'Community buildings',
  'Sanitation',
  'Public infrastructure'
];

const PROJECT_STATUSES: ProjectStatus[] = [
  'Pending Approval',
  'Work Order Issued',
  'In Progress',
  'Inspection',
  'Completed',
  'Delayed'
];

export function ProjectsPage() {
  const { projects, setProjects, addAuditLog } = useDemoData();
  const { success } = useToast();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [selected, setSelected] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Road construction');
  const [ward, setWard] = useState(1);
  const [scheme, setScheme] = useState('15th Finance Commission');
  const [implementingAgency, setImplementingAgency] = useState('Gram Panchayat Jivnara');
  const [estimatedCost, setEstimatedCost] = useState(500000);
  const [sanctionedAmount, setSanctionedAmount] = useState(480000);
  const [releasedAmount, setReleasedAmount] = useState(300000);
  const [spentAmount, setSpentAmount] = useState(180000);
  const [progress, setProgress] = useState(35);
  const [status, setStatus] = useState<ProjectStatus>('In Progress');
  const [afterPhoto, setAfterPhoto] = useState(demoImages.projects.ccRoadAfter);

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setDescription('');
    setCategory('Road construction');
    setWard(1);
    setScheme('15th Finance Commission');
    setImplementingAgency('Gram Panchayat Jivnara');
    setEstimatedCost(500000);
    setSanctionedAmount(480000);
    setReleasedAmount(250000);
    setSpentAmount(0);
    setProgress(10);
    setStatus('Work Order Issued');
    setShowForm(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setTitle(p.title);
    setDescription(p.description);
    setCategory(p.category);
    setWard(p.ward);
    setScheme(p.scheme);
    setImplementingAgency(p.implementingAgency);
    setEstimatedCost(p.estimatedCost);
    setSanctionedAmount(p.sanctionedAmount);
    setReleasedAmount(p.releasedAmount);
    setSpentAmount(p.spentAmount);
    setProgress(p.progress);
    setStatus(p.status);
    setAfterPhoto(p.afterPhoto);
    setShowForm(true);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setAfterPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? { ...p, title, description, category, ward, scheme, implementingAgency, estimatedCost, sanctionedAmount, releasedAmount, spentAmount, progress, status, afterPhoto }
            : p
        )
      );
      addAuditLog('Project progress updated', 'Development Works', `${editing.workId} → ${progress}% (${status})`);
      success('Project Updated', `${title} updated to ${progress}%.`);
    } else {
      const workId = `WRK-JIV-2026-${String(projects.length + 1).padStart(2, '0')}`;
      const newProject: Project = {
        id: `prj-${Date.now()}`,
        workId,
        title,
        titleHindi: title,
        category,
        ward,
        location: `Ward ${String(ward).padStart(2, '0')}, Jivnara`,
        scheme,
        implementingAgency,
        financialYear: '2026-27',
        estimatedCost,
        sanctionedAmount,
        releasedAmount,
        spentAmount,
        progress,
        startDate: formatDate(new Date()),
        completionDate: '31/03/2027',
        status,
        description,
        supervisor: 'Nitin Nagpure (Civil Engineer)',
        workersEngaged: 12,
        beneficiariesCount: 350,
        beforePhoto: demoImages.projects.roadBefore,
        afterPhoto,
        supportingDocuments: ['DPR_Estimate_Demo.pdf'],
        approvalOrderNo: `GPJ/TS/2026/${100 + projects.length}`,
        timeline: [
          { id: `t-${Date.now()}`, stage: 'Work Registered in Demo Portal', date: formatDate(new Date()), completed: true }
        ]
      };
      setProjects((prev) => [newProject, ...prev]);
      addAuditLog('Added development work', 'Development Works', `${workId} — ${title}`);
      success('Project Added', `${workId} created.`);
    }
    setShowForm(false);
  };

  const filtered = projects.filter(
    (p) =>
      (catFilter === 'All' || p.category === catFilter) &&
      (statusFilter === 'All' || p.status === statusFilter) &&
      (p.title.toLowerCase().includes(search.toLowerCase()) || p.workId.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Development Work Management"
        description="Track estimated cost, sanctioned, released & spent amounts, progress bars, timelines, and before/after site photos"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{projects.length} Works (Sample Data)</span>}
        actions={
          <button onClick={openCreate} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Plus className="w-4 h-4" /> Add Project
          </button>
        }
      />

      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Work ID or project name..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <div className="flex flex-wrap gap-2">
            <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All 9 Categories</option>
              {PROJECT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All Statuses</option>
              {PROJECT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <Card key={p.id} hoverEffect>
            <SafeImage src={p.afterPhoto} alt={p.title} ratio="16/9" className="rounded-t-xl" />
            <CardContent className="p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-[#14532D] bg-[#DCFCE7] px-2 py-0.5 rounded">{p.workId}</span>
                <StatusBadge status={p.status} />
              </div>
              <h3 className="text-sm font-bold text-[#0F172A] leading-snug">{p.title}</h3>
              <div className="text-[11px] text-[#64748B]">Ward {String(p.ward).padStart(2, '0')} • {p.scheme}</div>

              <div className="grid grid-cols-2 gap-2 bg-[#F8FAFC] p-2.5 rounded-lg border border-[#E2E8F0] text-[11px]">
                <div>Est: <strong>{formatCurrencyINR(p.estimatedCost)}</strong></div>
                <div>Sanctioned: <strong>{formatCurrencyINR(p.sanctionedAmount)}</strong></div>
                <div>Released: <strong>{formatCurrencyINR(p.releasedAmount)}</strong></div>
                <div>Spent: <strong className="text-[#14532D]">{formatCurrencyINR(p.spentAmount)}</strong></div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#64748B]">Physical Progress</span>
                  <span className="font-bold text-[#14532D]">{p.progress}%</span>
                </div>
                <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                  <div className="h-full bg-[#166534]" style={{ width: `${p.progress}%` }} />
                </div>
              </div>

              <div className="pt-2 border-t border-[#F1F5F9] flex justify-end gap-2">
                <button onClick={() => setSelected(p)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] font-semibold">
                  <Eye className="w-3.5 h-3.5" /> Details
                </button>
                <button onClick={() => openEdit(p)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#14532D] text-white font-bold">
                  <Edit3 className="w-3.5 h-3.5" /> Update
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 border border-[#E2E8F0] space-y-4 text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start pb-3 border-b border-[#E2E8F0]">
              <div>
                <span className="font-mono font-bold text-[#14532D]">{selected.workId} • {selected.approvalOrderNo}</span>
                <h3 className="text-lg font-bold text-[#0F172A] mt-1">{selected.title}</h3>
              </div>
              <button onClick={() => setSelected(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <p className="text-[#64748B] leading-relaxed">{selected.description}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F8FAFC] p-3.5 rounded-xl border border-[#E2E8F0]">
              <div><span className="text-[#64748B]">Estimated Cost</span><strong className="block text-sm">{formatCurrencyINR(selected.estimatedCost)}</strong></div>
              <div><span className="text-[#64748B]">Sanctioned</span><strong className="block text-sm text-[#14532D]">{formatCurrencyINR(selected.sanctionedAmount)}</strong></div>
              <div><span className="text-[#64748B]">Released</span><strong className="block text-sm text-sky-700">{formatCurrencyINR(selected.releasedAmount)}</strong></div>
              <div><span className="text-[#64748B]">Spent</span><strong className="block text-sm text-[#166534]">{formatCurrencyINR(selected.spentAmount)}</strong></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="font-bold mb-1">Before Photo (Illustrative)</div>
                <SafeImage src={selected.beforePhoto} alt="Before" ratio="16/9" className="rounded-lg border border-[#E2E8F0]" />
              </div>
              <div>
                <div className="font-bold mb-1">Current / After Photo (Illustrative)</div>
                <SafeImage src={selected.afterPhoto} alt="After" ratio="16/9" className="rounded-lg border border-[#E2E8F0]" />
              </div>
            </div>
            <div>
              <div className="font-bold text-[#0F172A] mb-2 flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#14532D]" /> Project Timeline</div>
              <div className="space-y-1.5 border-l-2 border-[#14532D]/30 pl-4 ml-1">
                {selected.timeline.map((t) => (
                  <div key={t.id}>
                    <span className="font-bold">{t.stage}</span> <span className="text-[#64748B]">({t.date})</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-[#14532D]" /> Supporting Docs:</span>
              {selected.supportingDocuments.map((d) => (
                <span key={d} className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-mono">{d}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><FolderGit2 className="w-4 h-4 text-[#14532D]" /> {editing ? 'Update Project' : 'Add Development Work'}</h3>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Project Name</label>
                <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value as ProjectCategory)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {PROJECT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Ward</label>
                  <select value={ward} onChange={(e) => setWard(Number(e.target.value))} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => <option key={w} value={w}>Ward {String(w).padStart(2, '0')}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Estimated Cost (₹)</label>
                  <input type="number" value={estimatedCost} onChange={(e) => setEstimatedCost(Number(e.target.value))} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Sanctioned Amount (₹)</label>
                  <input type="number" value={sanctionedAmount} onChange={(e) => setSanctionedAmount(Number(e.target.value))} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Released Amount (₹)</label>
                  <input type="number" value={releasedAmount} onChange={(e) => setReleasedAmount(Number(e.target.value))} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Spent Amount (₹)</label>
                  <input type="number" value={spentAmount} onChange={(e) => setSpentAmount(Number(e.target.value))} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Progress ({progress}%)</label>
                  <input type="range" min={0} max={100} value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="w-full accent-[#14532D]" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {PROJECT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Upload Site Photo Preview</label>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="w-full text-[11px]" />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Save Project</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
