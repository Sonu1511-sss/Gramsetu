import { useState } from 'react';
import { Home, Search, Plus, Droplets, Zap, CheckCircle2, X } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { Household } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Pagination } from '../../components/common/Pagination';

export function HouseholdsPage() {
  const { households, setHouseholds, addAuditLog } = useDemoData();
  const { success } = useToast();

  const [search, setSearch] = useState('');
  const [wardFilter, setWardFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [showAdd, setShowAdd] = useState(false);
  const [headOfFamily, setHeadOfFamily] = useState('');
  const [wardNumber, setWardNumber] = useState(1);
  const [memberCount, setMemberCount] = useState(4);
  const [rationCategory, setRationCategory] = useState<Household['rationCategory']>('APL');
  const [houseType, setHouseType] = useState<Household['houseType']>('Pucca');
  const [mobile, setMobile] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newHH: Household = {
      id: `hh-${Date.now()}`,
      householdRef: `HH-JIV-${100 + households.length + 1}`,
      headOfFamily,
      wardNumber,
      memberCount,
      rationCategory,
      houseType,
      tapWaterConnection: true,
      electricityConnection: true,
      toiletFacility: true,
      mobile,
      address: `Ward ${String(wardNumber).padStart(2, '0')}, Jivnara`
    };
    setHouseholds((prev) => [newHH, ...prev]);
    addAuditLog('Added demo household', 'Households', `${newHH.householdRef} (${headOfFamily})`);
    success('Household Added', `${newHH.householdRef} saved to localStorage.`);
    setShowAdd(false);
    setHeadOfFamily('');
    setMobile('');
  };

  const filtered = households.filter((h) => {
    const q = search.toLowerCase();
    const matchesSearch = h.headOfFamily.toLowerCase().includes(q) || h.householdRef.toLowerCase().includes(q);
    const matchesWard = wardFilter === 'All' || h.wardNumber === Number(wardFilter);
    const matchesCat = catFilter === 'All' || h.rationCategory === catFilter;
    return matchesSearch && matchesWard && matchesCat;
  });

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Household Family Register"
        description="Sample household survey covering housing type, ration card category, water tap & electricity access"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{households.length} Households</span>}
        actions={
          <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Plus className="w-4 h-4" /> Add Household
          </button>
        }
      />

      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search head of family or HH ref..."
              className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs"
            />
          </div>
          <div className="flex gap-2">
            <select value={wardFilter} onChange={(e) => { setWardFilter(e.target.value); setPage(1); }} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All Wards</option>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => (
                <option key={w} value={w}>Ward {String(w).padStart(2, '0')}</option>
              ))}
            </select>
            <select value={catFilter} onChange={(e) => { setCatFilter(e.target.value); setPage(1); }} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
              <option value="All">All Ration Categories</option>
              <option value="APL">APL</option>
              <option value="BPL">BPL</option>
              <option value="Antyodaya">Antyodaya</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3.5">Household Ref</th>
                <th className="px-5 py-3.5">Head of Family</th>
                <th className="px-5 py-3.5">Ward & Members</th>
                <th className="px-5 py-3.5">Housing & Ration</th>
                <th className="px-5 py-3.5">Basic Amenities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {paginated.map((h) => (
                <tr key={h.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5 font-mono font-bold text-[#14532D]">{h.householdRef}</td>
                  <td className="px-5 py-3.5">
                    <div className="font-bold text-[#0F172A]">{h.headOfFamily}</div>
                    <div className="text-[11px] text-[#64748B]">{h.mobile}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="font-semibold">Ward {String(h.wardNumber).padStart(2, '0')}</div>
                    <div className="text-[11px] text-[#64748B]">{h.memberCount} Members</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <StatusBadge status={h.houseType} />
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold">{h.rationCategory}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded ${h.tapWaterConnection ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-red-50 text-red-700'}`}>
                        <Droplets className="w-3 h-3" /> Water
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded ${h.electricityConnection ? 'bg-amber-50 text-amber-800' : 'bg-red-50 text-red-700'}`}>
                        <Zap className="w-3 h-3" /> Power
                      </span>
                      {h.toiletFacility && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-50 text-sky-800">
                          <CheckCircle2 className="w-3 h-3" /> SBM
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        <Pagination currentPage={page} totalItems={filtered.length} pageSize={pageSize} onPageChange={setPage} itemLabel="households" />
      </Card>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><Home className="w-4 h-4 text-[#14532D]" /> Add Demo Household</h3>
              <button onClick={() => setShowAdd(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Head of Family</label>
                <input required value={headOfFamily} onChange={(e) => setHeadOfFamily(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Ward</label>
                  <select value={wardNumber} onChange={(e) => setWardNumber(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => (
                      <option key={w} value={w}>Ward {String(w).padStart(2, '0')}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Family Members</label>
                  <input type="number" min={1} max={20} value={memberCount} onChange={(e) => setMemberCount(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Ration Category</label>
                  <select value={rationCategory} onChange={(e) => setRationCategory(e.target.value as Household['rationCategory'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    <option value="APL">APL</option>
                    <option value="BPL">BPL</option>
                    <option value="Antyodaya">Antyodaya</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">House Type</label>
                  <select value={houseType} onChange={(e) => setHouseType(e.target.value as Household['houseType'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    <option value="Pucca">Pucca</option>
                    <option value="Semi-Pucca">Semi-Pucca</option>
                    <option value="Kutcha">Kutcha</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Mobile Number</label>
                <input required value={mobile} onChange={(e) => setMobile(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Save Household</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
