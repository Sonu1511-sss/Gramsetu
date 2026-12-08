import { useState } from 'react';
import {
  UserCheck,
  Search,
  Plus,
  Download,
  Eye,
  Edit3,
  Trash2,
  X,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { Citizen } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Pagination } from '../../components/common/Pagination';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { exportToCSV } from '../../utils/csvExport';
import { Avatar } from '../../components/common/Avatar';
import { formatDate } from '../../utils/formatters';

export function CitizensPage() {
  const { citizens, setCitizens, addAuditLog } = useDemoData();
  const { success } = useToast();

  const [search, setSearch] = useState('');
  const [wardFilter, setWardFilter] = useState('All');
  const [occupationFilter, setOccupationFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [viewCitizen, setViewCitizen] = useState<Citizen | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingCitizen, setEditingCitizen] = useState<Citizen | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Citizen | null>(null);

  // Form fields
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [wardNumber, setWardNumber] = useState(1);
  const [occupation, setOccupation] = useState<Citizen['occupation']>('Farmer');
  const [education, setEducation] = useState<Citizen['education']>('High School');
  const [householdRef, setHouseholdRef] = useState('HH-JIV-101');
  const [verificationStatus, setVerificationStatus] = useState<Citizen['verificationStatus']>('Verified');
  const [gender, setGender] = useState<Citizen['gender']>('Male');
  const [age, setAge] = useState(32);

  const openCreate = () => {
    setEditingCitizen(null);
    setFullName('');
    setMobile('');
    setWardNumber(1);
    setOccupation('Farmer');
    setEducation('High School');
    setHouseholdRef('HH-JIV-101');
    setVerificationStatus('Verified');
    setGender('Male');
    setAge(32);
    setShowFormModal(true);
  };

  const openEdit = (c: Citizen) => {
    setEditingCitizen(c);
    setFullName(c.fullName);
    setMobile(c.mobile);
    setWardNumber(c.wardNumber);
    setOccupation(c.occupation);
    setEducation(c.education);
    setHouseholdRef(c.householdRef);
    setVerificationStatus(c.verificationStatus);
    setGender(c.gender);
    setAge(c.age);
    setShowFormModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCitizen) {
      setCitizens((prev) =>
        prev.map((c) =>
          c.id === editingCitizen.id
            ? { ...c, fullName, mobile, wardNumber, occupation, education, householdRef, verificationStatus, gender, age }
            : c
        )
      );
      addAuditLog('Updated citizen record', 'Citizens', `${fullName} (Ward ${wardNumber})`);
      success('Citizen Updated', `${fullName}'s profile updated in localStorage.`);
    } else {
      const newCit: Citizen = {
        id: `cit-${Date.now()}`,
        photo: '',
        fullName,
        mobile,
        wardNumber,
        occupation,
        education,
        householdRef,
        registrationDate: formatDate(new Date()),
        verificationStatus,
        gender,
        age
      };
      setCitizens((prev) => [newCit, ...prev]);
      addAuditLog('Added demo citizen', 'Citizens', `${fullName} (Ward ${wardNumber})`);
      success('Citizen Added', `${fullName} added to demo registry.`);
    }
    setShowFormModal(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setCitizens((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    addAuditLog('Deleted demo citizen', 'Citizens', deleteTarget.fullName);
    success('Citizen Removed', `${deleteTarget.fullName} deleted from demo registry.`);
    setDeleteTarget(null);
  };

  const toggleVerification = (c: Citizen) => {
    const nextStatus: Citizen['verificationStatus'] =
      c.verificationStatus === 'Verified'
        ? 'Pending'
        : c.verificationStatus === 'Pending'
        ? 'Needs Update'
        : 'Verified';
    setCitizens((prev) =>
      prev.map((item) => (item.id === c.id ? { ...item, verificationStatus: nextStatus } : item))
    );
    addAuditLog('Changed citizen verification', 'Citizens', `${c.fullName} → ${nextStatus}`);
    success('Verification Status Updated', `${c.fullName} marked as ${nextStatus}`);
  };

  const filtered = citizens.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch =
      c.fullName.toLowerCase().includes(q) ||
      c.mobile.includes(q) ||
      c.householdRef.toLowerCase().includes(q);
    const matchesWard = wardFilter === 'All' || c.wardNumber === Number(wardFilter);
    const matchesOcc = occupationFilter === 'All' || c.occupation === occupationFilter;
    return matchesSearch && matchesWard && matchesOcc;
  });

  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleExportCSV = () => {
    exportToCSV(
      'jivnara_demo_citizens.csv',
      filtered.map((c) => ({
        ID: c.id,
        FullName: c.fullName,
        Mobile: c.mobile,
        Ward: c.wardNumber,
        Occupation: c.occupation,
        Education: c.education,
        HouseholdRef: c.householdRef,
        RegistrationDate: c.registrationDate,
        VerificationStatus: c.verificationStatus
      }))
    );
    success('Dummy CSV Exported', `${filtered.length} sample citizen records downloaded.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Citizen Management Registry"
        description="Fictional demo citizen records across 10 wards with household mapping, verification workflow, and CSV export"
        badge={
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">
            {citizens.length} Demo Citizens
          </span>
        }
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-bold text-[#0F172A]"
            >
              <Download className="w-4 h-4 text-[#14532D]" />
              <span>Export Dummy CSV</span>
            </button>
            <button
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white text-xs font-bold shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Citizen</span>
            </button>
          </div>
        }
      />

      {/* Search & Filters */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name, mobile, household ref..."
              className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <select
              value={wardFilter}
              onChange={(e) => {
                setWardFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold"
            >
              <option value="All">All Wards (10)</option>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => (
                <option key={w} value={w}>Ward {String(w).padStart(2, '0')}</option>
              ))}
            </select>

            <select
              value={occupationFilter}
              onChange={(e) => {
                setOccupationFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold"
            >
              <option value="All">All Occupations</option>
              {['Farmer', 'Student', 'Business Owner', 'Professional', 'Daily Wage Worker', 'Homemaker', 'Government Employee', 'Artisan'].map((occ) => (
                <option key={occ} value={occ}>{occ}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Citizens Table */}
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3.5">Citizen Profile</th>
                <th className="px-5 py-3.5">Ward & Household</th>
                <th className="px-5 py-3.5">Occupation & Education</th>
                <th className="px-5 py-3.5">Registered</th>
                <th className="px-5 py-3.5">Verification</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {paginated.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar src={c.photo} name={c.fullName} size="table" className="rounded-full" />
                      <div>
                        <div className="font-bold text-[#0F172A]">{c.fullName}</div>
                        <div className="text-[11px] text-[#64748B] flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {c.mobile}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-[#14532D]">Ward {String(c.wardNumber).padStart(2, '0')}</div>
                    <div className="text-[11px] font-mono text-[#64748B]">{c.householdRef}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-[#0F172A]">{c.occupation}</div>
                    <div className="text-[11px] text-[#64748B]">{c.education}</div>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[#64748B]">{c.registrationDate}</td>
                  <td className="px-5 py-3.5">
                    <button onClick={() => toggleVerification(c)} title="Click to toggle status">
                      <StatusBadge status={c.verificationStatus} />
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => setViewCitizen(c)} className="p-1.5 rounded-lg text-[#64748B] hover:text-[#14532D] hover:bg-[#DCFCE7]" title="View Details">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg text-[#64748B] hover:text-sky-700 hover:bg-sky-50" title="Edit Citizen">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(c)} className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50" title="Delete Demo Citizen">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        <Pagination currentPage={currentPage} totalItems={filtered.length} pageSize={pageSize} onPageChange={setCurrentPage} itemLabel="citizens" />
      </Card>

      {/* View Citizen Modal */}
      {viewCitizen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl border border-[#E2E8F0] max-w-md w-full p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <h3 className="text-base font-bold text-[#0F172A]">Citizen Profile Details</h3>
              <button onClick={() => setViewCitizen(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <div className="flex items-center gap-4">
              <Avatar src={viewCitizen.photo} name={viewCitizen.fullName} size="card" className="rounded-full ring-2 ring-[#14532D]" />
              <div>
                <div className="text-base font-bold text-[#0F172A]">{viewCitizen.fullName}</div>
                <div className="text-[#64748B]">{viewCitizen.gender}, {viewCitizen.age} yrs • {viewCitizen.occupation}</div>
                <div className="mt-1"><StatusBadge status={viewCitizen.verificationStatus} /></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0]">
              <div><span className="text-[#64748B]">Mobile:</span> <strong className="block">{viewCitizen.mobile}</strong></div>
              <div><span className="text-[#64748B]">Ward:</span> <strong className="block">Ward {String(viewCitizen.wardNumber).padStart(2, '0')}</strong></div>
              <div><span className="text-[#64748B]">Education:</span> <strong className="block">{viewCitizen.education}</strong></div>
              <div><span className="text-[#64748B]">Household Ref:</span> <strong className="block font-mono">{viewCitizen.householdRef}</strong></div>
              <div><span className="text-[#64748B]">Registered Date:</span> <strong className="block">{viewCitizen.registrationDate}</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => toggleVerification(viewCitizen)} className="px-3.5 py-2 rounded-lg bg-[#DCFCE7] text-[#14532D] font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Toggle Verification
              </button>
              <button onClick={() => setViewCitizen(null)} className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Citizen Modal */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl border border-[#E2E8F0] max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A]">{editingCitizen ? 'Edit Demo Citizen' : 'Add New Demo Citizen'}</h3>
              <button onClick={() => setShowFormModal(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">Full Name</label>
                <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Mobile Number</label>
                  <input required value={mobile} onChange={(e) => setMobile(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Ward Number</label>
                  <select value={wardNumber} onChange={(e) => setWardNumber(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => (
                      <option key={w} value={w}>Ward {String(w).padStart(2, '0')}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Occupation</label>
                  <select value={occupation} onChange={(e) => setOccupation(e.target.value as Citizen['occupation'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {['Farmer', 'Student', 'Business Owner', 'Professional', 'Daily Wage Worker', 'Homemaker', 'Government Employee', 'Artisan'].map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Education</label>
                  <select value={education} onChange={(e) => setEducation(e.target.value as Citizen['education'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    {['Primary', 'High School', 'Higher Secondary', 'Graduate', 'Post Graduate', 'Diploma / ITI'].map((ed) => (
                      <option key={ed} value={ed}>{ed}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Household Ref</label>
                  <input required value={householdRef} onChange={(e) => setHouseholdRef(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-mono" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Age</label>
                  <input type="number" min={1} max={110} value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Verification</label>
                  <select value={verificationStatus} onChange={(e) => setVerificationStatus(e.target.value as Citizen['verificationStatus'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                    <option value="Needs Update">Needs Update</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button type="button" onClick={() => setShowFormModal(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0] font-semibold">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Save Citizen</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Demo Citizen"
        message={`Are you sure you want to remove ${deleteTarget?.fullName} from the sample citizen list?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
