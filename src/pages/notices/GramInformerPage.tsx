import { useState } from 'react';
import {
  Megaphone,
  Plus,
  Search,
  CheckCircle2,
  Send,
  Users,
  FileText,
  X,
  ArrowRight,
  Radio
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import {
  AnnouncementCategory,
  AnnouncementWorkflowStatus,
  Notice,
  NotificationChannelType,
  TargetAudienceType
} from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

const CATEGORIES: AnnouncementCategory[] = [
  'General announcements',
  'Emergency notices',
  'Gram Sabha',
  'Government schemes',
  'Agriculture updates',
  'Health camps',
  'Education updates',
  'Water supply',
  'Electricity',
  'Village events'
];

const AUDIENCES: TargetAudienceType[] = [
  'All villagers',
  'Selected wards',
  'Farmers',
  'Students',
  'Professionals',
  'Business owners',
  'Women and SHG members'
];

const CHANNELS: NotificationChannelType[] = [
  'In-app',
  'WhatsApp',
  'SMS',
  'Push notification',
  'Kotwar-assisted delivery'
];

const WORKFLOW_STEPS: AnnouncementWorkflowStatus[] = [
  'Draft',
  'Review',
  'Approved',
  'Published',
  'Delivered',
  'Acknowledged'
];

export function GramInformerPage() {
  const { notices, setNotices, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  // Create form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<AnnouncementCategory>('General announcements');
  const [targetAudience, setTargetAudience] = useState<TargetAudienceType>('All villagers');
  const [selectedWards, setSelectedWards] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [priority, setPriority] = useState<Notice['priority']>('medium');
  const [publishDate, setPublishDate] = useState(new Date().toISOString().split('T')[0]);
  const [attachmentName, setAttachmentName] = useState('');
  const [channels, setChannels] = useState<NotificationChannelType[]>(['In-app', 'WhatsApp', 'Kotwar-assisted delivery']);

  const toggleWard = (w: number) => {
    setSelectedWards((prev) => (prev.includes(w) ? prev.filter((item) => item !== w) : [...prev, w]));
  };

  const toggleChannel = (ch: NotificationChannelType) => {
    setChannels((prev) => (prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const targetHouseholds = targetAudience === 'Selected wards' ? selectedWards.length * 95 : 978;
    const newNotice: Notice = {
      id: `not-${Date.now()}`,
      title,
      titleHindi: title,
      category,
      description,
      publishDate,
      validUntil: '31/12/2026',
      priority,
      targetAudience,
      selectedWards: selectedWards.length > 0 ? selectedWards : [1],
      channels: channels.length > 0 ? channels : ['In-app'],
      workflowStatus: 'Draft',
      attachmentName: attachmentName || undefined,
      attachmentSize: attachmentName ? '1.2 MB' : undefined,
      isRead: false,
      author: currentUser.name,
      authorRole: currentUser.designation,
      deliveryStats: {
        targetedHouseholds: targetHouseholds,
        deliveredCount: 0,
        acknowledgedCount: 0,
        kotwarAssigned: channels.includes('Kotwar-assisted delivery') ? 'Kamlesh Daharwal' : undefined
      }
    };
    setNotices((prev) => [newNotice, ...prev]);
    addAuditLog('Created Gram Informer announcement', 'Gram Informer', `${title} (Draft)`);
    success('Announcement Created (Draft)', 'Advance through the approval workflow to simulate delivery.');
    setShowCreate(false);
    setTitle('');
    setDescription('');
    setAttachmentName('');
  };

  const advanceWorkflow = (notice: Notice) => {
    const idx = WORKFLOW_STEPS.indexOf(notice.workflowStatus);
    if (idx === -1 || idx >= WORKFLOW_STEPS.length - 1) return;
    const nextStatus = WORKFLOW_STEPS[idx + 1];

    const updatedStats = { ...notice.deliveryStats };
    if (nextStatus === 'Published') {
      updatedStats.deliveredCount = Math.round(updatedStats.targetedHouseholds * 0.55);
    } else if (nextStatus === 'Delivered') {
      updatedStats.deliveredCount = Math.round(updatedStats.targetedHouseholds * 0.94);
      updatedStats.acknowledgedCount = Math.round(updatedStats.targetedHouseholds * 0.62);
    } else if (nextStatus === 'Acknowledged') {
      updatedStats.deliveredCount = updatedStats.targetedHouseholds;
      updatedStats.acknowledgedCount = Math.round(updatedStats.targetedHouseholds * 0.89);
    }

    const updated = { ...notice, workflowStatus: nextStatus, deliveryStats: updatedStats };
    setNotices((prev) => prev.map((n) => (n.id === notice.id ? updated : n)));
    if (selectedNotice?.id === notice.id) setSelectedNotice(updated);
    addAuditLog(`Announcement moved to ${nextStatus}`, 'Gram Informer', notice.title);
    success('Workflow Updated (Demo)', `${notice.title} → ${nextStatus}`);
  };

  const filtered = notices.filter((n) => {
    const q = search.toLowerCase();
    const matchesSearch = n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q);
    const matchesCat = catFilter === 'All' || n.category === catFilter;
    const matchesStatus = statusFilter === 'All' || n.workflowStatus === statusFilter;
    return matchesSearch && matchesCat && matchesStatus;
  });

  const totalDelivered = notices.reduce((s, n) => s + n.deliveryStats.deliveredCount, 0);
  const totalAcknowledged = notices.reduce((s, n) => s + n.deliveryStats.acknowledgedCount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gram Informer – Digital Kotwar"
        description="Targeted village announcement dispatch across In-App, WhatsApp, SMS, Push & Kotwar-assisted household delivery (Simulated Demo)"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Simulated Delivery Demo</span>}
        actions={
          <button onClick={() => setShowCreate(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white text-xs font-bold shadow-xs">
            <Plus className="w-4 h-4" /> Create Announcement
          </button>
        }
      />

      {/* Simulated Statistics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><CardContent className="p-4">
          <div className="text-[11px] font-bold text-[#64748B] uppercase">Total Announcements</div>
          <div className="text-2xl font-extrabold text-[#0F172A] mt-1">{notices.length}</div>
          <div className="text-[11px] text-[#64748B]">Across 10 Categories</div>
        </CardContent></Card>
        <Card><CardContent className="p-4">
          <div className="text-[11px] font-bold text-[#64748B] uppercase">Published / Delivered</div>
          <div className="text-2xl font-extrabold text-[#14532D] mt-1">
            {notices.filter((n) => ['Published', 'Delivered', 'Acknowledged'].includes(n.workflowStatus)).length}
          </div>
          <div className="text-[11px] text-[#166534]">Active Broadcasts</div>
        </CardContent></Card>
        <Card><CardContent className="p-4">
          <div className="text-[11px] font-bold text-[#64748B] uppercase">Simulated Deliveries (Demo)</div>
          <div className="text-2xl font-extrabold text-[#0F172A] mt-1">{totalDelivered.toLocaleString('en-IN')}</div>
          <div className="text-[11px] text-amber-700 font-semibold">Demo Delivery Reach</div>
        </CardContent></Card>
        <Card><CardContent className="p-4">
          <div className="text-[11px] font-bold text-[#64748B] uppercase">Simulated Acknowledgements</div>
          <div className="text-2xl font-extrabold text-[#166534] mt-1">{totalAcknowledged.toLocaleString('en-IN')}</div>
          <div className="text-[11px] text-[#64748B]">Kotwar & Digital Reads (Demo)</div>
        </CardContent></Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search announcements..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <div className="flex flex-wrap gap-2">
            <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All 10 Categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All Workflow States</option>
              {WORKFLOW_STEPS.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Announcements List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((n) => {
          const stepIndex = WORKFLOW_STEPS.indexOf(n.workflowStatus);
          const nextStep = stepIndex < WORKFLOW_STEPS.length - 1 ? WORKFLOW_STEPS[stepIndex + 1] : null;
          return (
            <Card key={n.id} hoverEffect>
              <CardContent className="p-5 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={n.category} />
                    <StatusBadge status={n.workflowStatus} />
                  </div>
                  <span className="text-[11px] font-bold uppercase text-[#64748B]">{n.priority}</span>
                </div>

                <h3 onClick={() => setSelectedNotice(n)} className="text-base font-bold text-[#0F172A] hover:text-[#14532D] cursor-pointer">
                  {n.title}
                </h3>
                <p className="text-[#64748B] line-clamp-2 leading-relaxed">{n.description}</p>

                {/* Workflow Mini Stepper */}
                <div className="flex items-center gap-1 pt-1 overflow-x-auto">
                  {WORKFLOW_STEPS.map((step, i) => (
                    <span
                      key={step}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold whitespace-nowrap ${
                        i <= stepIndex ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {step}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                  <span className="inline-flex items-center gap-1 text-[#64748B] font-semibold mr-1"><Users className="w-3 h-3" /> {n.targetAudience}</span>
                  {n.channels.map((ch) => (
                    <span key={ch} className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]">{ch}</span>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#64748B]">
                    Demo Reach: <strong>{n.deliveryStats.deliveredCount}</strong> / {n.deliveryStats.targetedHouseholds}
                  </span>
                  <div className="flex items-center gap-2">
                    {nextStep && (
                      <button
                        onClick={() => advanceWorkflow(n)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold text-[11px]"
                      >
                        <span>Move to {nextStep}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                    <button onClick={() => setSelectedNotice(n)} className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] font-semibold">
                      Details
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] space-y-4 text-xs max-h-[88vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#14532D]" />
                <span className="font-bold text-[#14532D]">Gram Informer Dispatch Summary (Demo)</span>
              </div>
              <button onClick={() => setSelectedNotice(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">{selectedNotice.title}</h3>
            <p className="text-[#64748B] leading-relaxed bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0]">{selectedNotice.description}</p>
            <div className="grid grid-cols-2 gap-3 bg-[#DCFCE7]/40 p-3.5 rounded-lg border border-[#166534]/20">
              <div><strong>Target Audience:</strong> {selectedNotice.targetAudience}</div>
              <div><strong>Wards:</strong> {selectedNotice.selectedWards.join(', ')}</div>
              <div><strong>Simulated Delivered:</strong> {selectedNotice.deliveryStats.deliveredCount} households</div>
              <div><strong>Simulated Acknowledged:</strong> {selectedNotice.deliveryStats.acknowledgedCount} households</div>
            </div>
            {selectedNotice.attachmentName && (
              <div className="flex items-center gap-2 text-[#14532D] font-semibold">
                <FileText className="w-4 h-4" /> Attachment Preview: {selectedNotice.attachmentName}
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              {WORKFLOW_STEPS.indexOf(selectedNotice.workflowStatus) < WORKFLOW_STEPS.length - 1 && (
                <button onClick={() => advanceWorkflow(selectedNotice)} className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">
                  Advance Workflow
                </button>
              )}
              <button onClick={() => setSelectedNotice(null)} className="px-4 py-2 rounded-lg border border-[#E2E8F0] font-semibold">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Create Announcement Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-xl w-full p-6 border border-[#E2E8F0] max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><Megaphone className="w-4 h-4 text-[#14532D]" /> Create Gram Informer Announcement</h3>
              <button onClick={() => setShowCreate(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">Title</label>
                <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Announcement headline..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Full announcement message..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value as AnnouncementCategory)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Target Audience</label>
                  <select value={targetAudience} onChange={(e) => setTargetAudience(e.target.value as TargetAudienceType)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {AUDIENCES.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Selected Wards</label>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => (
                    <button
                      type="button"
                      key={w}
                      onClick={() => toggleWard(w)}
                      className={`px-2.5 py-1 rounded font-bold ${
                        selectedWards.includes(w) ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      W{w}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Priority</label>
                  <select value={priority} onChange={(e) => setPriority(e.target.value as Notice['priority'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Publish Date</label>
                  <input type="date" value={publishDate} onChange={(e) => setPublishDate(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Notification Channels (Simulated Demo)</label>
                <div className="flex flex-wrap gap-2">
                  {CHANNELS.map((ch) => (
                    <button
                      type="button"
                      key={ch}
                      onClick={() => toggleChannel(ch)}
                      className={`px-2.5 py-1 rounded-lg border font-semibold ${
                        channels.includes(ch) ? 'bg-[#DCFCE7] border-[#166534]/30 text-[#14532D]' : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Attachment File Name (Demo Preview)</label>
                <input type="file" onChange={(e) => setAttachmentName(e.target.files?.[0]?.name || 'Circular_Attachment.pdf')} className="w-full text-xs" />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">
                  <Send className="w-3.5 h-3.5" /> Save as Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
