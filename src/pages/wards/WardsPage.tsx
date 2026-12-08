import { useState } from 'react';
import { Grid, Users, Home, AlertCircle, FolderGit2, Edit3, Eye, X, Plus } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { WardInfo } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';

export function WardsPage() {
  const { wards, setWards, complaints, projects, addAuditLog } = useDemoData();
  const { success } = useToast();

  const [selectedWard, setSelectedWard] = useState<WardInfo | null>(null);
  const [editingWard, setEditingWard] = useState<WardInfo | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [wardName, setWardName] = useState('');
  const [panchName, setPanchName] = useState('');
  const [panchContact, setPanchContact] = useState('');
  const [population, setPopulation] = useState(400);
  const [households, setHouseholds] = useState(95);

  const openEdit = (w: WardInfo) => {
    setEditingWard(w);
    setWardName(w.wardName);
    setPanchName(w.panchName);
    setPanchContact(w.panchContact);
    setPopulation(w.population);
    setHouseholds(w.households);
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingWard) {
      setWards((prev) =>
        prev.map((w) =>
          w.id === editingWard.id
            ? { ...w, wardName, panchName, panchContact, population, households }
            : w
        )
      );
      addAuditLog('Updated ward info', 'Wards', wardName);
      success('Ward Updated', `${wardName} updated.`);
    } else {
      const nextNum = wards.length + 1;
      const newWard: WardInfo = {
        id: `ward-${Date.now()}`,
        wardNumber: nextNum,
        wardName: wardName || `Ward ${String(nextNum).padStart(2, '0')} - New Locality`,
        panchName,
        panchContact,
        population,
        households,
        activeProjects: 0,
        openComplaints: 0,
        streetLights: 10,
        waterPoints: 3
      };
      setWards((prev) => [...prev, newWard]);
      addAuditLog('Added new demo ward', 'Wards', newWard.wardName);
      success('Ward Added', `${newWard.wardName} created.`);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ward Management (10 Wards)"
        description="Population, households, assigned Panch member, open complaints, and development works across Jivnara"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{wards.length} Wards</span>}
        actions={
          <button
            onClick={() => {
              setEditingWard(null);
              setWardName('');
              setPanchName('');
              setPanchContact('');
              setShowModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold"
          >
            <Plus className="w-4 h-4" /> Add Ward
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {wards.map((w) => {
          const liveComplaints = complaints.filter((c) => c.ward === w.wardNumber && c.status !== 'Resolved' && c.status !== 'Closed').length;
          const liveWorks = projects.filter((p) => p.ward === w.wardNumber).length;
          return (
            <Card key={w.id} hoverEffect>
              <CardContent className="p-5 space-y-3 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-bold text-[10px]">
                      Ward {String(w.wardNumber).padStart(2, '0')}
                    </span>
                    <h3 className="text-base font-bold text-[#0F172A] mt-1.5">{w.wardName}</h3>
                    <div className="text-[#64748B] mt-0.5">Panch: <strong className="text-[#0F172A]">{w.panchName}</strong></div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => setSelectedWard(w)} className="p-1.5 rounded-lg hover:bg-[#F8FAFC] text-[#64748B]" title="View Ward">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => openEdit(w)} className="p-1.5 rounded-lg hover:bg-[#F8FAFC] text-[#64748B]" title="Edit Ward">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#14532D]" />
                    <div>
                      <div className="font-bold text-[#0F172A]">{w.population}</div>
                      <div className="text-[10px] text-[#64748B]">Population</div>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2">
                    <Home className="w-4 h-4 text-sky-700" />
                    <div>
                      <div className="font-bold text-[#0F172A]">{w.households}</div>
                      <div className="text-[10px] text-[#64748B]">Households</div>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <div>
                      <div className="font-bold text-[#0F172A]">{liveComplaints}</div>
                      <div className="text-[10px] text-[#64748B]">Open Complaints</div>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-[#166534]" />
                    <div>
                      <div className="font-bold text-[#0F172A]">{liveWorks}</div>
                      <div className="text-[10px] text-[#64748B]">Dev Works</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedWard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0] space-y-4 text-xs">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0]">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><Grid className="w-4 h-4 text-[#14532D]" /> {selectedWard.wardName}</h3>
              <button onClick={() => setSelectedWard(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <div className="space-y-2">
              <div><strong>Assigned Panch:</strong> {selectedWard.panchName} ({selectedWard.panchContact})</div>
              <div><strong>Population / Households:</strong> {selectedWard.population} residents / {selectedWard.households} households</div>
              <div><strong>LED Streetlights:</strong> {selectedWard.streetLights} Poles</div>
              <div><strong>Drinking Water Points:</strong> {selectedWard.waterPoints} Tanks / Handpumps</div>
            </div>
            <div className="flex justify-end"><button onClick={() => setSelectedWard(null)} className="px-4 py-2 bg-[#14532D] text-white font-bold rounded-lg">Close</button></div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A]">{editingWard ? 'Edit Ward' : 'Add Ward'}</h3>
              <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Ward Name</label>
                <input required value={wardName} onChange={(e) => setWardName(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Assigned Panch</label>
                  <input required value={panchName} onChange={(e) => setPanchName(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Contact</label>
                  <input required value={panchContact} onChange={(e) => setPanchContact(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Population</label>
                  <input type="number" value={population} onChange={(e) => setPopulation(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Households</label>
                  <input type="number" value={households} onChange={(e) => setHouseholds(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-[#E2E8F0] rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#14532D] text-white font-bold rounded-lg">Save Ward</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
