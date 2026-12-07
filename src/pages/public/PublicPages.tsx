import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Search,
  Calendar,
  Award,
  FolderGit2,
  Megaphone,
  Users,
  BookOpen,
  Image as ImageIcon,
  X
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { formatCurrencyINR } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Avatar } from '../../components/common/Avatar';
import { SafeImage } from '../../components/common/SafeImage';
import { GalleryItem } from '../../types';

export function PublicAboutPage() {
  const { villageConfig, wards } = useDemoData();
  const totalPop = wards.reduce((s, w) => s + w.population, 0);
  const totalHH = wards.reduce((s, w) => s + w.households, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 space-y-4">
        <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-bold">
          About {villageConfig.websiteName}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
          {villageConfig.gramPanchayatName} — Block {villageConfig.block}, {villageConfig.district} ({villageConfig.state})
        </h1>
        <p className="text-sm text-[#64748B] leading-relaxed">{villageConfig.villageIntro}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-[#64748B]">Population (Demo)</div>
            <div className="text-2xl font-black text-[#14532D] mt-1">{totalPop.toLocaleString('en-IN')}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-[#64748B]">Households (Demo)</div>
            <div className="text-2xl font-black text-[#14532D] mt-1">{totalHH.toLocaleString('en-IN')}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-[#64748B]">Total Wards</div>
            <div className="text-2xl font-black text-[#0F172A] mt-1">{wards.length} Wards</div>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="text-xs text-[#64748B]">LGD / PIN Code</div>
            <div className="text-lg font-black text-[#0F172A] mt-1">{villageConfig.pincode}</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#0F172A]">10 Administrative Wards of Jivnara</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          {wards.map((w) => (
            <div key={w.id} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <div className="font-bold text-[#14532D]">{w.wardName}</div>
              <div className="text-[#64748B]">Panch: {w.panchName}</div>
              <div className="text-[#0F172A] font-semibold">{w.households} Households • {w.population} Residents</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PublicMembersPage() {
  const { members, villageConfig } = useDemoData();
  const [cat, setCat] = useState<'All' | 'Elected' | 'Administrative' | 'Field Staff'>('All');
  const sp = villageConfig.sarpanchProfile;
  const synced = members.map((m) =>
    m.role === 'sarpanch'
      ? { ...m, name: sp.fullName, designation: sp.designation, photo: sp.avatar, responsibilities: sp.responsibilities }
      : m
  );
  const filtered = cat === 'All' ? synced : synced.filter((m) => m.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
            <Users className="w-6 h-6 text-[#14532D]" /> Panchayat Members & Staff
          </h1>
          <p className="text-xs text-[#64748B] mt-1">Elected Panchayat representatives and administrative personnel (Sample Profiles)</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['All', 'Elected', 'Administrative', 'Field Staff'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                cat === c ? 'bg-[#14532D] text-white' : 'bg-white border border-[#E2E8F0] text-[#64748B]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((m) => (
          <div key={m.id} className="bg-white rounded-xl border border-[#E2E8F0] p-5 flex items-start gap-4">
            <Avatar src={m.photo} name={m.name} size="card" className="rounded-full ring-2 ring-[#DCFCE7]" />
            <div className="min-w-0 text-xs space-y-1">
              <div className="font-bold text-sm text-[#0F172A]">{m.name}</div>
              <div className="text-[#166534] font-semibold">{m.designation}</div>
              <div className="text-[#64748B]">{m.ward ? `Ward ${String(m.ward).padStart(2, '0')}` : 'All Wards'} • {m.contact}</div>
              <div className="pt-1 flex flex-wrap gap-1">
                {m.responsibilities.slice(0, 2).map((r) => (
                  <span key={r} className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] text-[#64748B]">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicNoticesPage() {
  const { notices } = useDemoData();
  const [search, setSearch] = useState('');
  const publicNotices = notices.filter(
    (n) =>
      (n.workflowStatus === 'Published' || n.workflowStatus === 'Delivered' || n.workflowStatus === 'Acknowledged' || n.workflowStatus === 'Approved') &&
      (n.title.toLowerCase().includes(search.toLowerCase()) || n.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#14532D]" /> Village Public Notices & Announcements
          </h1>
          <p className="text-xs text-[#64748B] mt-1">Official Gram Panchayat notices, emergency alerts, and public announcements</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notices..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {publicNotices.map((n) => (
          <div key={n.id} className="bg-white rounded-xl border border-[#E2E8F0] p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <StatusBadge status={n.category} />
              <span className="text-xs text-[#64748B]">{n.publishDate}</span>
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">{n.title}</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">{n.description}</p>
            <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-[11px] text-[#64748B]">
              <span>Audience: <strong className="text-[#0F172A]">{n.targetAudience}</strong></span>
              <span>Issued by: {n.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicSchemesPage() {
  const { schemes } = useDemoData();
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? schemes : schemes.filter((s) => s.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
            <Award className="w-6 h-6 text-[#14532D]" /> Government Welfare Schemes
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            Demonstration summary of citizen schemes. Note: Displayed scheme details are sample demonstration content.
          </p>
        </div>
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs font-semibold"
        >
          <option value="All">All Categories</option>
          <option value="Housing">Housing</option>
          <option value="Agriculture">Agriculture</option>
          <option value="Health">Health</option>
          <option value="Pension">Pension</option>
          <option value="Employment">Employment</option>
          <option value="Scholarship">Scholarship</option>
          <option value="Women Welfare">Women Welfare</option>
          <option value="Education">Education</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((s) => (
          <div key={s.id} className="bg-white rounded-xl border border-[#E2E8F0] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-mono text-xs font-bold">{s.code}</span>
              <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">Demo Content</span>
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">{s.name}</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">{s.benefits}</p>
            <div className="text-xs text-[#0F172A] bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
              <strong>Documents:</strong> {s.requiredDocuments.join(', ')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicWorksPage() {
  const { projects } = useDemoData();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
          <FolderGit2 className="w-6 h-6 text-[#14532D]" /> Village Development Works & Transparency
        </h1>
        <p className="text-xs text-[#64748B] mt-1">Public tracking of sanctioned and ongoing village infrastructure works (Sample Data)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => (
          <div key={p.id} className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden flex flex-col justify-between">
            <SafeImage src={p.afterPhoto} alt={p.title} ratio="16/9" />
            <div className="p-5 space-y-3 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#14532D]">{p.workId}</span>
                <StatusBadge status={p.status} />
              </div>
              <h3 className="text-sm font-bold text-[#0F172A]">{p.title}</h3>
              <p className="text-xs text-[#64748B]">{p.location} • {p.scheme}</p>
              <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#F8FAFC] p-2.5 rounded-lg border border-[#E2E8F0]">
                <div>Sanctioned: <strong>{formatCurrencyINR(p.sanctionedAmount)}</strong></div>
                <div>Spent: <strong>{formatCurrencyINR(p.spentAmount)}</strong></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#64748B]">Completion</span>
                  <span className="font-bold text-[#14532D]">{p.progress}%</span>
                </div>
                <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                  <div className="h-full bg-[#166534]" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicGramSabhaPage() {
  const { meetings } = useDemoData();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
          <Calendar className="w-6 h-6 text-[#14532D]" /> Gram Sabha Schedule & Resolutions
        </h1>
        <p className="text-xs text-[#64748B] mt-1">Upcoming village assemblies, agenda items, and passed resolutions (Sample Data)</p>
      </div>

      <div className="space-y-4">
        {meetings.map((m) => (
          <div key={m.id} className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <StatusBadge status={m.status} />
                <span className="text-xs font-semibold text-[#64748B]">{m.meetingType}</span>
              </div>
              <span className="text-xs font-bold text-[#14532D]">{m.date} • {m.time}</span>
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">{m.title}</h3>
            <p className="text-xs text-[#64748B]">Venue: {m.venue} • Chairperson: {m.chairperson}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0] text-xs space-y-1">
                <div className="font-bold text-[#0F172A]">Key Agenda</div>
                {m.agenda.map((a) => (
                  <div key={a.id} className="text-[#64748B]">• {a.order}. {a.title}</div>
                ))}
              </div>
              <div className="bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0] text-xs space-y-1">
                <div className="font-bold text-[#0F172A]">Resolutions / Decisions</div>
                {m.resolutions.length > 0 ? (
                  m.resolutions.map((r) => (
                    <div key={r.id} className="text-[#166534]">• {r.title} ({r.decision})</div>
                  ))
                ) : (
                  <div className="text-[#64748B]">Upcoming meeting — resolutions will be recorded during Gram Sabha.</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicDirectoryPage() {
  const { directory } = useDemoData();
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const categories = ['All', ...Array.from(new Set(directory.map((d) => d.category)))];
  const filtered = directory.filter(
    (d) =>
      (cat === 'All' || d.category === cat) &&
      (d.name.toLowerCase().includes(search.toLowerCase()) || d.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#14532D]" /> Village Public Directory
          </h1>
          <p className="text-xs text-[#64748B] mt-1">Schools, health centers, banks, CSCs, MP Online, and emergency contacts</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search directory..."
            className="px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs"
          />
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs font-semibold"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white rounded-xl border border-[#E2E8F0] p-5 space-y-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D] font-bold text-[10px]">
              {item.category}
            </span>
            <h3 className="text-sm font-bold text-[#0F172A]">{item.name}</h3>
            <p className="text-[#64748B] leading-relaxed">{item.description}</p>
            <div className="pt-2 border-t border-[#F1F5F9] space-y-1 text-[#0F172A]">
              <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#14532D]" /> {item.address}</div>
              <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#14532D]" /> {item.contact}</div>
              <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#64748B]" /> {item.openingHours}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicGalleryPage() {
  const { gallery } = useDemoData();
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-[#14532D]" /> Village Photo Gallery
        </h1>
        <p className="text-xs text-[#64748B] mt-1">Visual documentation of village heritage, Gram Sabha events, and works</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {gallery.map((g) => (
          <div
            key={g.id}
            onClick={() => setSelected(g)}
            className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden cursor-pointer hover:shadow-md transition-all"
          >
            <SafeImage src={g.imageUrl} alt={g.title} ratio="4/3" />
            <div className="p-4">
              <span className="text-[10px] font-bold text-[#14532D] bg-[#DCFCE7] px-2 py-0.5 rounded">{g.category}</span>
              <h3 className="font-bold text-xs text-[#0F172A] mt-2">{g.title}</h3>
              <p className="text-[11px] text-[#64748B] mt-1">{g.date}</p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <SafeImage src={selected.imageUrl} alt={selected.title} ratio="16/9" className="max-h-[60vh]" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white text-[#0F172A] shadow"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <div className="text-xs font-bold text-[#14532D]">{selected.category} • {selected.date}</div>
              <h3 className="text-base font-bold text-[#0F172A] mt-1">{selected.title}</h3>
              <p className="text-xs text-[#64748B] mt-1">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function PublicContactPage() {
  const { villageConfig, addAuditLog } = useDemoData();
  const { success } = useToast();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAuditLog('Public contact inquiry submitted', 'Public Contact', `From ${name} (${mobile})`);
    success('Message Submitted (Demo)', 'Thank you! Your inquiry has been logged in the Panchayat demo desk.');
    setName('');
    setMobile('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
        <h1 className="text-2xl font-extrabold text-[#0F172A]">Contact {villageConfig.websiteName}</h1>
        <p className="text-xs text-[#64748B]">Reach the Panchayat Bhawan helpdesk or send a demonstration inquiry below.</p>
        <div className="space-y-3 text-xs pt-2">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
            <MapPin className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
            <div><strong>Office Address:</strong><br />{villageConfig.officeAddress}</div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
            <Phone className="w-4 h-4 text-[#14532D] shrink-0" />
            <div><strong>Demo Helpline:</strong> {villageConfig.phone}</div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
            <Mail className="w-4 h-4 text-[#14532D] shrink-0" />
            <div><strong>Demo Email:</strong> {villageConfig.email}</div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
            <Clock className="w-4 h-4 text-[#14532D] shrink-0" />
            <div><strong>Office Hours:</strong> {villageConfig.officeHours}</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4 text-xs">
        <h2 className="text-lg font-bold text-[#0F172A]">Send a Public Message (Demo)</h2>
        <div>
          <label className="block font-semibold mb-1">Your Name</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter full name" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
        </div>
        <div>
          <label className="block font-semibold mb-1">Mobile Number</label>
          <input required value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="10-digit mobile" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
        </div>
        <div>
          <label className="block font-semibold mb-1">Message / Suggestion</label>
          <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message for Panchayat office..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
        </div>
        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white font-bold rounded-lg">
          <Send className="w-4 h-4" /> Submit Inquiry
        </button>
      </form>
    </div>
  );
}
