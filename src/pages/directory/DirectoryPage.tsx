import { useState } from 'react';
import { BookOpen, Search, MapPin, Phone, Clock, Plus, X } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { DirectoryCategory, VillageDirectoryEntry } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';

const DIR_CATEGORIES: DirectoryCategory[] = [
  'Schools',
  'Colleges',
  'Hospitals',
  'Health centers',
  'Anganwadi centers',
  'Police stations',
  'Panchayat offices',
  'Banks',
  'CSC centers',
  'MP Online centers',
  'Agriculture stores',
  'Emergency services'
];

export function DirectoryPage() {
  const { directory, setDirectory, addAuditLog } = useDemoData();
  const { success } = useToast();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<DirectoryCategory>('Schools');
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [openingHours, setOpeningHours] = useState('9:30 AM – 5:30 PM');
  const [description, setDescription] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: VillageDirectoryEntry = {
      id: `dir-${Date.now()}`,
      name,
      category,
      ward: 1,
      address,
      contact,
      openingHours,
      description
    };
    setDirectory((prev) => [entry, ...prev]);
    addAuditLog('Added directory listing', 'Village Directory', name);
    success('Directory Entry Added', `${name} saved.`);
    setShowAdd(false);
    setName('');
    setAddress('');
    setContact('');
    setDescription('');
  };

  const filtered = directory.filter(
    (d) =>
      (catFilter === 'All' || d.category === catFilter) &&
      (d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.description.toLowerCase().includes(search.toLowerCase()) ||
        d.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Village Facilities & Service Directory"
        description="Schools, colleges, health centers, Anganwadi, police, banks, CSC, MP Online, agriculture stores & emergency contacts"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{directory.length} Listings (Demo)</span>}
        actions={
          <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Plus className="w-4 h-4" /> Add Facility
          </button>
        }
      />

      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search school, hospital, bank, CSC..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
            <option value="All">All 12 Categories</option>
            {DIR_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <Card key={item.id} hoverEffect>
            <CardContent className="p-5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D] font-bold text-[10px]">
                  {item.category}
                </span>
                <span className="text-[11px] text-[#64748B]">Ward {String(item.ward).padStart(2, '0')}</span>
              </div>
              <h3 className="text-sm font-bold text-[#0F172A]">{item.name}</h3>
              <p className="text-[#64748B] leading-relaxed">{item.description}</p>
              <div className="pt-2 border-t border-[#F1F5F9] space-y-1.5 text-[#0F172A]">
                <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#14532D]" /> {item.address}</div>
                <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#14532D]" /> {item.contact}</div>
                <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#64748B]" /> {item.openingHours}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0]">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><BookOpen className="w-4 h-4 text-[#14532D]" /> Add Directory Facility</h3>
              <button onClick={() => setShowAdd(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Facility / Service Name</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value as DirectoryCategory)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  {DIR_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Contact (Sample)</label>
                  <input required value={contact} onChange={(e) => setContact(e.target.value)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Opening Hours</label>
                  <input required value={openingHours} onChange={(e) => setOpeningHours(e.target.value)} className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Address</label>
                <input required value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Add Listing</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
