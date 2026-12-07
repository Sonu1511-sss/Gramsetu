import { useState } from 'react';
import { Users, Search, Plus, Phone, Mail, Eye, Edit3, X } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { PanchayatMember } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Avatar } from '../../components/common/Avatar';
import { formatDate } from '../../utils/formatters';

export function MembersPage({ defaultFilter = 'All' }: { defaultFilter?: 'All' | 'Elected' | 'Administrative' | 'Field Staff' }) {
  const { members, setMembers, villageConfig, addAuditLog } = useDemoData();
  const { success } = useToast();
  const sp = villageConfig.sarpanchProfile;

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<'All' | 'Elected' | 'Administrative' | 'Field Staff'>(defaultFilter);
  const [viewMember, setViewMember] = useState<PanchayatMember | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<PanchayatMember | null>(null);

  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [category, setCategory] = useState<PanchayatMember['category']>('Elected');
  const [ward, setWard] = useState<number>(1);
  const [contact, setContact] = useState('');
  const [responsibilities, setResponsibilities] = useState('');

  const openCreate = () => {
    setEditing(null);
    setName('');
    setDesignation('Ward Panch');
    setCategory(defaultFilter === 'All' ? 'Elected' : defaultFilter);
    setWard(1);
    setContact('');
    setResponsibilities('Ward supervision, citizen coordination');
    setShowModal(true);
  };

  const openEdit = (m: PanchayatMember) => {
    setEditing(m);
    setName(m.name);
    setDesignation(m.designation);
    setCategory(m.category);
    setWard(m.ward || 1);
    setContact(m.contact);
    setResponsibilities(m.responsibilities.join(', '));
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const respArr = responsibilities.split(',').map((s) => s.trim()).filter(Boolean);
    if (editing) {
      setMembers((prev) =>
        prev.map((m) =>
          m.id === editing.id
            ? { ...m, name, designation, category, ward, contact, responsibilities: respArr }
            : m
        )
      );
      addAuditLog('Updated Panchayat member', 'Members & Staff', name);
      success('Member Updated', `${name} updated.`);
    } else {
      const newMem: PanchayatMember = {
        id: `mem-${Date.now()}`,
        name,
        nameHindi: name,
        designation,
        designationHindi: designation,
        category,
        role: category === 'Field Staff' ? 'mate' : category === 'Administrative' ? 'sahayak_secretary' : 'panch',
        ward,
        contact,
        photo: '',
        attendanceRate: 95,
        status: 'active',
        responsibilities: respArr,
        assignedProjectsCount: 1,
        joinedDate: formatDate(new Date())
      };
      setMembers((prev) => [newMem, ...prev]);
      addAuditLog('Added Panchayat member/staff', 'Members & Staff', `${name} (${designation})`);
      success('Member Added', `${name} added to Panchayat directory.`);
    }
    setShowModal(false);
  };

  const syncedMembers = members.map((m) =>
    m.role === 'sarpanch'
      ? {
          ...m,
          name: sp.fullName,
          nameHindi: sp.fullNameHindi,
          designation: sp.designation,
          photo: sp.avatar,
          contact: sp.contactPhone || 'Office Desk (Demo)',
          email: sp.contactEmail,
          responsibilities: sp.responsibilities
        }
      : m
  );

  const filtered = syncedMembers.filter((m) => {
    const q = search.toLowerCase();
    const matchesSearch = m.name.toLowerCase().includes(q) || m.designation.toLowerCase().includes(q) || m.contact.includes(q);
    const matchesCat = catFilter === 'All' || m.category === catFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title={defaultFilter === 'Administrative' || defaultFilter === 'Field Staff' ? 'Panchayat Staff & Field Team' : 'Panchayat Members & Staff'}
        description="Sarpanch, Up-Sarpanch, Secretary, Sahayak Secretary, Panch members, Gram Rojgar Sahayak, Kotwar, Mate & technical team"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{members.length} Officials</span>}
        actions={
          <button onClick={openCreate} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Plus className="w-4 h-4" /> Add Member / Staff
          </button>
        }
      />

      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, designation, mobile..."
              className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {(['All', 'Elected', 'Administrative', 'Field Staff'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  catFilter === cat ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((m) => (
          <Card key={m.id} hoverEffect>
            <CardContent className="p-5 space-y-3 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar src={m.photo} name={m.name} size="card" className="rounded-full ring-2 ring-[#DCFCE7]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">{m.name}</h3>
                    <div className="text-[#166534] font-semibold">{m.designation}</div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">
                      {m.category} {m.ward ? `• Ward ${String(m.ward).padStart(2, '0')}` : ''}
                    </div>
                  </div>
                </div>
                <StatusBadge status={m.status} />
              </div>

              <div className="space-y-1 text-[#64748B] bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                <div className="flex items-center gap-1.5 text-[#0F172A]"><Phone className="w-3.5 h-3.5 text-[#14532D]" /> {m.contact}</div>
                {m.email && <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#64748B]" /> {m.email}</div>}
                <div className="pt-1 flex flex-wrap gap-1">
                  {m.responsibilities.map((r) => (
                    <span key={r} className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[10px]">{r}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                <span className="text-[#64748B]">Attendance: <strong className="text-[#14532D]">{m.attendanceRate}%</strong></span>
                <div className="flex gap-1.5">
                  <button onClick={() => setViewMember(m)} className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-[#E2E8F0] font-semibold hover:bg-[#DCFCE7] inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> View
                  </button>
                  <button onClick={() => openEdit(m)} className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-[#E2E8F0] font-semibold hover:bg-sky-50 inline-flex items-center gap-1">
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {viewMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0] space-y-4 text-xs">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0]">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><Users className="w-4 h-4 text-[#14532D]" /> Official Profile</h3>
              <button onClick={() => setViewMember(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <div className="flex items-center gap-3">
              <Avatar src={viewMember.photo} name={viewMember.name} size="detail" className="rounded-full" />
              <div>
                <div className="text-base font-bold">{viewMember.name}</div>
                <div className="text-[#166534] font-semibold">{viewMember.designation}</div>
                <div className="text-[#64748B]">{viewMember.address}</div>
              </div>
            </div>
            <div className="space-y-1.5 bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0]">
              <div><strong>Contact:</strong> {viewMember.contact}</div>
              <div><strong>Qualification:</strong> {viewMember.qualification || 'Verified Official'}</div>
              <div><strong>Joined Date:</strong> {viewMember.joinedDate}</div>
              <div><strong>Responsibilities:</strong> {viewMember.responsibilities.join(', ')}</div>
            </div>
            <div className="flex justify-end"><button onClick={() => setViewMember(null)} className="px-4 py-2 bg-[#14532D] text-white font-bold rounded-lg">Close</button></div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0]">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A]">{editing ? 'Edit Member / Staff' : 'Add Member / Staff'}</h3>
              <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Full Name</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Designation</label>
                  <input required value={designation} onChange={(e) => setDesignation(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value as PanchayatMember['category'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                    <option value="Elected">Elected</option>
                    <option value="Administrative">Administrative</option>
                    <option value="Field Staff">Field Staff</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Ward (optional)</label>
                  <input type="number" min={1} max={10} value={ward} onChange={(e) => setWard(Number(e.target.value))} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Contact</label>
                  <input required value={contact} onChange={(e) => setContact(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Responsibilities (comma separated)</label>
                <input value={responsibilities} onChange={(e) => setResponsibilities(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-[#E2E8F0] rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#14532D] text-white font-bold rounded-lg">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
