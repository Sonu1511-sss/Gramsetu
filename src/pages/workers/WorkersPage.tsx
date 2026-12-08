import { useState } from 'react';
import { HardHat, Plus, CheckCircle2, Clock, Camera, X, AlertCircle } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { FieldReport } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SafeImage } from '../../components/common/SafeImage';
import { demoImages } from '../../assets/demoImages';
import { formatDate } from '../../utils/formatters';

export function WorkersPage() {
  const { fieldWorkers, setFieldWorkers, fieldReports, setFieldReports, projects, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [tab, setTab] = useState<'reports' | 'workers' | 'sites'>('reports');
  const [showSubmit, setShowSubmit] = useState(false);

  // Daily report form
  const [workId, setWorkId] = useState(projects[0]?.workId || 'WRK-JIV-2026-01');
  const [workersPresentCount, setWorkersPresentCount] = useState(14);
  const [progressReported, setProgressReported] = useState(75);
  const [activitySummary, setActivitySummary] = useState('');
  const [inspectionNotes, setInspectionNotes] = useState('');
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState(demoImages.projects.ccRoadAfter);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const toggleAttendance = (id: string, status: 'Present' | 'Absent' | 'Leave') => {
    setFieldWorkers((prev) => prev.map((w) => (w.id === id ? { ...w, todayAttendance: status } : w)));
    addAuditLog('Updated field attendance (demo)', 'Field Workers', `${id} → ${status}`);
    success('Demo Attendance Updated', `Status set to ${status}.`);
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const project = projects.find((p) => p.workId === workId) || projects[0];
    const newReport: FieldReport = {
      id: `fr-${Date.now()}`,
      workId: project.workId,
      workTitle: project.title,
      ward: project.ward,
      mateName: currentUser.name,
      date: formatDate(new Date()),
      workersPresentCount,
      progressReported,
      activitySummary,
      inspectionNotes: inspectionNotes || 'Site checked and photo evidence captured.',
      photoPreviewUrl,
      verificationStatus: 'Pending Verification'
    };
    setFieldReports((prev) => [newReport, ...prev]);
    addAuditLog('Submitted daily site report', 'Field Workers', `${project.workId} (${progressReported}%)`);
    success('Daily Field Report Submitted', 'Added locally for supervisor verification.');
    setShowSubmit(false);
    setActivitySummary('');
    setInspectionNotes('');
  };

  const verifyReport = (id: string, status: FieldReport['verificationStatus']) => {
    setFieldReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, verificationStatus: status, verifiedBy: currentUser.name } : r))
    );
    addAuditLog(`Field report ${status}`, 'Field Workers', id);
    success('Verification Updated', `Report marked ${status}.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mate & Field Worker Management"
        description="Assigned work sites, daily attendance demonstration, site inspection logs & progress reporting"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Demo Progress Tracking Only</span>}
        actions={
          <button onClick={() => setShowSubmit(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Plus className="w-4 h-4" /> Submit Site Report
          </button>
        }
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2 text-xs text-amber-900">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
        <span>This module is a frontend field-progress demonstration. No official government wage approval or biometric muster integration is connected.</span>
      </div>

      <div className="flex gap-2 flex-wrap">
        {([
          { id: 'reports', label: `Daily Site & Inspection Reports (${fieldReports.length})` },
          { id: 'workers', label: `Field Worker Attendance Demo (${fieldWorkers.length})` },
          { id: 'sites', label: `Assigned Work Sites (${projects.length})` }
        ] as const).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-xs font-bold ${
              tab === t.id ? 'bg-[#14532D] text-white' : 'bg-white border border-[#E2E8F0] text-[#64748B]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {fieldReports.map((r) => (
            <Card key={r.id} hoverEffect>
              <SafeImage src={r.photoPreviewUrl} alt={r.workTitle} ratio="4/3" className="rounded-t-xl" />
              <CardContent className="p-5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-[#14532D]">{r.workId}</span>
                  <StatusBadge status={r.verificationStatus} />
                </div>
                <h3 className="font-bold text-sm text-[#0F172A]">{r.workTitle}</h3>
                <p className="text-[#64748B] leading-relaxed">{r.activitySummary}</p>
                <div className="bg-[#F8FAFC] p-2.5 rounded-lg border border-[#E2E8F0] text-[11px] space-y-1">
                  <div><strong>Mate:</strong> {r.mateName} • <strong>Date:</strong> {r.date}</div>
                  <div><strong>Workers Present:</strong> {r.workersPresentCount} • <strong>Reported Progress:</strong> {r.progressReported}%</div>
                </div>
                {r.verificationStatus === 'Pending Verification' && (
                  <div className="flex gap-2 pt-2">
                    <button onClick={() => verifyReport(r.id, 'Verified')} className="flex-1 py-1.5 rounded-lg bg-[#14532D] text-white font-bold">
                      Verify Report
                    </button>
                    <button onClick={() => verifyReport(r.id, 'Needs Clarification')} className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] font-semibold">
                      Clarify
                    </button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === 'workers' && (
        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-5 py-3.5">Worker & Code</th>
                  <th className="px-5 py-3.5">Role & Ward</th>
                  <th className="px-5 py-3.5">Assigned Site</th>
                  <th className="px-5 py-3.5">Demo Attendance Toggle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {fieldWorkers.map((w) => (
                  <tr key={w.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-[#0F172A]">{w.name}</div>
                      <div className="font-mono text-[11px] text-[#64748B]">{w.workerCode} • {w.phone}</div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="font-semibold">{w.role}</div>
                      <div className="text-[11px] text-[#64748B]">Ward {String(w.ward).padStart(2, '0')}</div>
                    </td>
                    <td className="px-5 py-3.5 text-[#0F172A]">{w.assignedSiteName}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex gap-1.5">
                        {(['Present', 'Absent', 'Leave'] as const).map((st) => (
                          <button
                            key={st}
                            onClick={() => toggleAttendance(w.id, st)}
                            className={`px-2.5 py-1 rounded font-bold text-[11px] ${
                              w.todayAttendance === st ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {tab === 'sites' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p) => (
            <Card key={p.id}>
              <CardContent className="p-4 text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-[#14532D]">{p.workId}</span>
                  <StatusBadge status={p.status} />
                </div>
                <div className="font-bold text-sm text-[#0F172A]">{p.title}</div>
                <div className="text-[#64748B]">Ward {p.ward} • Workers Engaged: {p.workersEngaged} • Progress: {p.progress}%</div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {showSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><HardHat className="w-4 h-4 text-[#14532D]" /> Submit Daily Field Report</h3>
              <button onClick={() => setShowSubmit(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleSubmitReport} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Work Site</label>
                <select value={workId} onChange={(e) => setWorkId(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  {projects.map((p) => <option key={p.id} value={p.workId}>{p.workId} — {p.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Workers Present</label>
                  <input type="number" min={1} value={workersPresentCount} onChange={(e) => setWorkersPresentCount(Number(e.target.value))} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Progress (%)</label>
                  <input type="number" min={0} max={100} value={progressReported} onChange={(e) => setProgressReported(Number(e.target.value))} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Daily Activity Summary</label>
                <textarea required rows={3} value={activitySummary} onChange={(e) => setActivitySummary(e.target.value)} placeholder="Work completed today..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block font-semibold mb-1 flex items-center gap-1"><Camera className="w-3.5 h-3.5" /> Photo Evidence Preview</label>
                <input type="file" accept="image/*" onChange={handlePhotoChange} className="w-full text-[11px]" />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button type="button" onClick={() => setShowSubmit(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Submit Report</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
