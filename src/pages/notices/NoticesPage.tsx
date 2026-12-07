import { useState } from 'react';
import { MessageSquareText, Search, Clock, FileText, Users, Download, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { Notice } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

export function NoticesPage() {
  const { notices, setNotices } = useDemoData();
  const { success } = useToast();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [preview, setPreview] = useState<Notice | null>(null);

  const openNotice = (n: Notice) => {
    setPreview(n);
    setNotices((prev) => prev.map((item) => (item.id === n.id ? { ...item, isRead: true } : item)));
  };

  const filtered = notices.filter(
    (n) =>
      (catFilter === 'All' || n.category === catFilter) &&
      (n.title.toLowerCase().includes(search.toLowerCase()) || n.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Village Notices & Circulars"
        description="Published official notices, Gram Sabha announcements, and emergency circulars"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{notices.length} Notices</span>}
        actions={
          <button onClick={() => navigate('/gram-informer')} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <MessageSquareText className="w-4 h-4" /> Manage in Gram Informer
          </button>
        }
      />

      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notices..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
            <option value="All">All Categories</option>
            {Array.from(new Set(notices.map((n) => n.category))).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((n) => (
          <Card key={n.id} hoverEffect className={!n.isRead ? 'border-[#14532D]/40' : ''}>
            <CardContent className="p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <StatusBadge status={n.category} />
                <span className="text-[#64748B] flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {n.targetAudience}</span>
              </div>
              <h3 onClick={() => openNotice(n)} className="text-base font-bold text-[#0F172A] hover:text-[#14532D] cursor-pointer">{n.title}</h3>
              <p className="text-[#64748B] line-clamp-2 leading-relaxed">{n.description}</p>
              <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between">
                <span className="text-[#64748B] flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {n.publishDate}</span>
                <button onClick={() => openNotice(n)} className="px-3 py-1.5 rounded-lg bg-[#DCFCE7] text-[#14532D] font-bold">Read Notice</button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] space-y-4 text-xs">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0]">
              <StatusBadge status={preview.category} />
              <button onClick={() => setPreview(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">{preview.title}</h3>
            <div className="text-[#64748B]">By <strong>{preview.author}</strong> • {preview.publishDate}</div>
            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] leading-relaxed text-[#0F172A]">{preview.description}</div>
            {preview.attachmentName && (
              <div className="p-3 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20 flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold"><FileText className="w-4 h-4 text-[#14532D]" /> {preview.attachmentName}</span>
                <button onClick={() => success('Sample Download', preview.attachmentName)} className="font-bold text-[#14532D] flex items-center gap-1"><Download className="w-3.5 h-3.5" /> Download</button>
              </div>
            )}
            <div className="flex justify-end"><button onClick={() => setPreview(null)} className="px-4 py-2 bg-[#14532D] text-white font-bold rounded-lg">Close</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
