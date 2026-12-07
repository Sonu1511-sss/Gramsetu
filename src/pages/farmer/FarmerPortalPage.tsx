import { useState } from 'react';
import { Sprout, Store, Award, AlertCircle, Megaphone, Calendar } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

export function FarmerPortalPage() {
  const { notices, schemes, businesses, complaints } = useDemoData();
  const navigate = useNavigate();
  const [seasonFilter, setSeasonFilter] = useState<'All' | 'Rabi' | 'Inputs'>('All');

  const agriNotices = notices.filter((n) => n.category === 'Agriculture updates' || n.targetAudience === 'Farmers');
  const agriSchemes = schemes.filter((s) => s.category === 'Agriculture');
  const agriStores = businesses.filter((b) => b.category === 'Agriculture stores');
  const agriComplaints = complaints.filter((c) => c.category === 'Electricity' || c.category === 'Water supply').slice(0, 4);

  const seedFertilizerList = [
    { item: 'GW-322 Certified Wheat Seed (40kg)', type: 'Inputs', store: 'Yadav Krishi Seva Kendra', status: 'In Stock (45 Bags)' },
    { item: 'JG-14 Deshi Gram / Chana Seed (25kg)', type: 'Rabi', store: 'Cooperative Society Desk', status: 'Subsidized Stock' },
    { item: 'DAP Granular Fertilizer (50kg)', type: 'Inputs', store: 'Yadav Krishi Seva Kendra', status: 'Fresh Lot Available' },
    { item: 'Neem-Coated Urea (45kg)', type: 'Inputs', store: 'Gadeshware Beej Bhandar', status: 'Available' }
  ].filter((x) => seasonFilter === 'All' || x.type === seasonFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Farmer Information Portal (Krishi Kendra)"
        description="Agriculture announcements, seed & fertilizer stock, agri stores, training sessions, and schemes for Jivnara farmers"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">Kisan Demo Portal</span>}
        actions={
          <button onClick={() => navigate('/complaints')} className="px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            Report Irrigation / Power Issue
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Agriculture Announcements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Megaphone className="w-4 h-4 text-[#14532D]" /> Targeted Agriculture Announcements</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {agriNotices.map((n) => (
              <div key={n.id} className="p-3.5 rounded-lg border border-[#E2E8F0] space-y-1">
                <div className="flex justify-between">
                  <StatusBadge status={n.priority} />
                  <span className="text-[#64748B]">{n.publishDate}</span>
                </div>
                <div className="font-bold text-sm text-[#0F172A]">{n.title}</div>
                <p className="text-[#64748B]">{n.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Seed & Fertilizer Availability */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sprout className="w-4 h-4 text-[#14532D]" /> Seed & Fertilizer Availability (Demo)</CardTitle>
            <select value={seasonFilter} onChange={(e) => setSeasonFilter(e.target.value as any)} className="px-2.5 py-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded text-xs font-semibold">
              <option value="All">All Inputs</option>
              <option value="Rabi">Rabi Seeds</option>
              <option value="Inputs">Fertilizers & Inputs</option>
            </select>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5 text-xs">
            {seedFertilizerList.map((sf) => (
              <div key={sf.item} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-[#0F172A]">{sf.item}</div>
                  <div className="text-[11px] text-[#64748B]">{sf.store}</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#DCFCE7] text-[#14532D] font-bold text-[11px]">{sf.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Local Agriculture Stores & Training */}
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Store className="w-4 h-4 text-[#14532D]" /> Local Agriculture Stores & Training</CardTitle></CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {agriStores.map((b) => (
              <div key={b.id} className="p-3 rounded-lg border border-[#E2E8F0]">
                <div className="flex justify-between font-bold text-[#0F172A]">
                  <span>{b.businessName}</span>
                  <StatusBadge status={b.availabilityStatus} />
                </div>
                <div className="text-[#64748B] mt-0.5">{b.location} • Phone: {b.phone}</div>
              </div>
            ))}
            <div className="p-3.5 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20 space-y-1">
              <div className="font-bold text-[#14532D] flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Upcoming Krishi Training</div>
              <div className="text-[#0F172A]">Organic Vermicompost & Soil Health Testing Session — 17/12/2026 at Panchayat Bhawan.</div>
            </div>
          </CardContent>
        </Card>

        {/* Schemes & Agriculture Complaints */}
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Award className="w-4 h-4 text-[#F59E0B]" /> Farmer Schemes & Utility Complaints</CardTitle></CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            {agriSchemes.map((s) => (
              <div key={s.id} className="p-3 rounded-lg border border-[#E2E8F0]">
                <div className="font-bold text-[#0F172A]">{s.name}</div>
                <div className="text-[11px] text-[#64748B] mt-0.5">{s.benefits}</div>
              </div>
            ))}
            <div className="pt-2 border-t border-[#E2E8F0] space-y-2">
              <div className="font-bold text-[#0F172A] flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5 text-red-600" /> Field Power & Water Complaints</div>
              {agriComplaints.map((c) => (
                <div key={c.id} className="flex justify-between items-center p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="truncate max-w-[70%] font-medium">{c.title}</span>
                  <StatusBadge status={c.status} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
