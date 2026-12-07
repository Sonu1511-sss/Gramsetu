import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Trash2, MessageSquare, Smartphone } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { AppNotification } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

const NOTIF_CATEGORIES: AppNotification['category'][] = [
  'Government notices',
  'Complaint updates',
  'Meeting reminders',
  'Scheme updates',
  'Business updates',
  'Mentorship requests'
];

export function NotificationsPage() {
  const { notifications, setNotifications } = useDemoData();
  const { success } = useToast();
  const navigate = useNavigate();

  const [readFilter, setReadFilter] = useState<'all' | 'unread'>('all');
  const [catFilter, setCatFilter] = useState('All');
  const [prefWhatsApp, setPrefWhatsApp] = useState(true);
  const [prefSms, setPrefSms] = useState(true);
  const [prefInApp, setPrefInApp] = useState(true);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    success('All Marked as Read', 'Notification center updated.');
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n)));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    success('Notification Removed', 'Deleted from demo feed.');
  };

  const filtered = notifications.filter(
    (n) =>
      (readFilter === 'all' || !n.isRead) &&
      (catFilter === 'All' || n.category === catFilter)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notification Center"
        description="Unified feed for government notices, complaints, meetings, schemes, local business updates & simulated WhatsApp/SMS previews"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{unreadCount} Unread</span>}
        actions={
          <button onClick={markAllRead} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <CheckCheck className="w-4 h-4" /> Mark All Read
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          <Card>
            <CardContent className="p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex gap-1.5">
                <button onClick={() => setReadFilter('all')} className={`px-3 py-1.5 rounded-lg font-bold ${readFilter === 'all' ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] text-[#64748B]'}`}>
                  All ({notifications.length})
                </button>
                <button onClick={() => setReadFilter('unread')} className={`px-3 py-1.5 rounded-lg font-bold ${readFilter === 'unread' ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] text-[#64748B]'}`}>
                  Unread ({unreadCount})
                </button>
              </div>
              <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-semibold">
                <option value="All">All Categories</option>
                {NOTIF_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {filtered.map((item) => (
              <Card key={item.id} className={!item.isRead ? 'border-[#14532D]/40 bg-[#DCFCE7]/15' : ''}>
                <CardContent className="p-4 space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <StatusBadge status={item.category} />
                        {!item.isRead && <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">NEW</span>}
                      </div>
                      <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                    </div>
                    <span className="text-[11px] text-[#64748B] shrink-0">{item.timestamp}</span>
                  </div>

                  <p className="text-[#64748B] leading-relaxed">{item.message}</p>

                  {(item.whatsappPreview || item.smsPreview) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {item.whatsappPreview && (
                        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950">
                          <div className="font-bold flex items-center gap-1 mb-0.5"><MessageSquare className="w-3 h-3" /> Simulated WhatsApp Preview</div>
                          {item.whatsappPreview}
                        </div>
                      )}
                      {item.smsPreview && (
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-800">
                          <div className="font-bold flex items-center gap-1 mb-0.5"><Smartphone className="w-3 h-3" /> Simulated SMS Preview</div>
                          {item.smsPreview}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between">
                    <div className="flex gap-3">
                      {item.link && (
                        <button onClick={() => navigate(item.link!)} className="font-bold text-[#14532D] hover:underline">
                          Open Module →
                        </button>
                      )}
                      <button onClick={() => toggleRead(item.id)} className="text-[#64748B] hover:text-[#0F172A]">
                        {item.isRead ? 'Mark Unread' : 'Mark Read'}
                      </button>
                    </div>
                    <button onClick={() => deleteNotification(item.id)} className="text-red-600 hover:bg-red-50 p-1 rounded" title="Delete notification">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Notification Preferences */}
        <Card className="lg:col-span-4 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell className="w-4 h-4 text-[#14532D]" /> Channel Preferences (Demo)</CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4 text-xs">
            <p className="text-[#64748B]">Simulated delivery channels — no external WhatsApp or SMS APIs are connected.</p>
            <label className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
              <span className="font-semibold">In-App Alerts</span>
              <input type="checkbox" checked={prefInApp} onChange={(e) => setPrefInApp(e.target.checked)} className="accent-[#14532D]" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
              <span className="font-semibold">WhatsApp Simulation Preview</span>
              <input type="checkbox" checked={prefWhatsApp} onChange={(e) => setPrefWhatsApp(e.target.checked)} className="accent-[#14532D]" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
              <span className="font-semibold">SMS Simulation Preview</span>
              <input type="checkbox" checked={prefSms} onChange={(e) => setPrefSms(e.target.checked)} className="accent-[#14532D]" />
            </label>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
