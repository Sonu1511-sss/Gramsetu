import { useState } from 'react';
import { Building, School, HeartPulse, Droplets, Lightbulb } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useDemoData } from '../../context/DemoDataContext';
import { formatNumberIN } from '../../utils/formatters';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { mockVillageProfile } from '../../mock-data/panchayat';

export function VillagePage() {
  const { villageConfig, wards, complaints, projects } = useDemoData();
  const [selectedWard, setSelectedWard] = useState<number>(wards[0]?.wardNumber || 1);

  const totalPopulation = wards.reduce((s, w) => s + w.population, 0);
  const totalHouseholds = wards.reduce((s, w) => s + w.households, 0);
  const totalStreetLights = wards.reduce((s, w) => s + w.streetLights, 0);

  const demographicData = [
    { name: 'Male Adults', value: Math.round(totalPopulation * 0.38), color: '#14532D' },
    { name: 'Female Adults', value: Math.round(totalPopulation * 0.37), color: '#166534' },
    { name: 'Youth & Children', value: Math.round(totalPopulation * 0.15), color: '#F59E0B' },
    { name: 'Senior Citizens', value: Math.round(totalPopulation * 0.10), color: '#0284C7' }
  ];

  const landUseData = [
    { name: 'Agricultural', acres: mockVillageProfile.landUse.agriculturalLandAcres },
    { name: 'Forest Cover', acres: mockVillageProfile.landUse.forestCoverAcres },
    { name: 'Residential', acres: mockVillageProfile.landUse.residentialAcres },
    { name: 'Water Bodies', acres: mockVillageProfile.landUse.waterBodiesAcres }
  ];

  const activeWard = wards.find((w) => w.wardNumber === selectedWard) || wards[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Village Profile — ${villageConfig.websiteName}`}
        description={`Demographics, civic facilities, land use & 10-ward breakdown for ${villageConfig.block}, ${villageConfig.district} (${villageConfig.state})`}
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">Sample Census Data</span>}
      />

      <div className="bg-[#14532D] text-white p-6 rounded-xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
        <div>
          <div className="text-emerald-200 uppercase text-[10px] font-bold">Gram Panchayat</div>
          <div className="text-base font-bold mt-1">{villageConfig.gramPanchayatName}</div>
          <div className="text-[11px] text-emerald-100 mt-0.5">Sarpanch: {villageConfig.sarpanchProfile.fullName}</div>
        </div>
        <div>
          <div className="text-emerald-200 uppercase text-[10px] font-bold">District & State</div>
          <div className="text-base font-bold mt-1">{villageConfig.district}, {villageConfig.state}</div>
        </div>
        <div>
          <div className="text-emerald-200 uppercase text-[10px] font-bold">Population</div>
          <div className="text-2xl font-black text-[#F59E0B] mt-1">{formatNumberIN(totalPopulation)}</div>
        </div>
        <div>
          <div className="text-emerald-200 uppercase text-[10px] font-bold">Households</div>
          <div className="text-2xl font-black text-emerald-300 mt-1">{formatNumberIN(totalHouseholds)}</div>
        </div>
        <div>
          <div className="text-emerald-200 uppercase text-[10px] font-bold">Total Wards</div>
          <div className="text-2xl font-black text-white mt-1">{wards.length}</div>
        </div>
        <div>
          <div className="text-emerald-200 uppercase text-[10px] font-bold">PIN Code</div>
          <div className="text-xl font-bold mt-1">{villageConfig.pincode}</div>
        </div>
      </div>

      {/* Infrastructure Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-xs">
        <Card><CardContent className="p-4 flex items-center gap-3"><School className="w-6 h-6 text-[#14532D]" /><div><div className="text-lg font-bold">{mockVillageProfile.facilities.schools}</div><div className="text-[#64748B]">Schools</div></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><Building className="w-6 h-6 text-[#166534]" /><div><div className="text-lg font-bold">{mockVillageProfile.facilities.anganwadiCentres}</div><div className="text-[#64748B]">Anganwadis</div></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><HeartPulse className="w-6 h-6 text-rose-600" /><div><div className="text-lg font-bold">{mockVillageProfile.facilities.subHealthCentre}</div><div className="text-[#64748B]">Arogya Mandir</div></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><Droplets className="w-6 h-6 text-sky-600" /><div><div className="text-lg font-bold">{mockVillageProfile.facilities.waterTanks} Tanks</div><div className="text-[#64748B]">Water Supply</div></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><Lightbulb className="w-6 h-6 text-[#F59E0B]" /><div><div className="text-lg font-bold">{totalStreetLights}</div><div className="text-[#64748B]">LED Lights</div></div></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Demographic Breakdown (Sample)</CardTitle></CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={demographicData} cx="50%" cy="50%" outerRadius={78} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {demographicData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Geographical Land Use (Acres)</CardTitle></CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={landUseData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="acres" fill="#14532D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {activeWard && (
        <Card>
          <CardHeader><CardTitle>Interactive 10-Ward Selector</CardTitle></CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {wards.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setSelectedWard(w.wardNumber)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedWard === w.wardNumber ? 'border-[#14532D] bg-[#DCFCE7]/50' : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <div className="font-bold text-[#0F172A]">Ward {String(w.wardNumber).padStart(2, '0')}</div>
                  <div className="text-[11px] text-[#64748B] truncate">{w.wardName.split('-')[1]}</div>
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] grid grid-cols-2 md:grid-cols-4 gap-4">
              <div><span className="text-[#64748B]">Ward & Panch:</span><strong className="block text-[#0F172A]">{activeWard.wardName} ({activeWard.panchName})</strong></div>
              <div><span className="text-[#64748B]">Population / HH:</span><strong className="block">{activeWard.population} / {activeWard.households}</strong></div>
              <div><span className="text-[#64748B]">Development Works:</span><strong className="block text-[#14532D]">{projects.filter((p) => p.ward === activeWard.wardNumber).length} Works</strong></div>
              <div><span className="text-[#64748B]">Complaints Logged:</span><strong className="block text-red-600">{complaints.filter((c) => c.ward === activeWard.wardNumber).length} Tickets</strong></div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
