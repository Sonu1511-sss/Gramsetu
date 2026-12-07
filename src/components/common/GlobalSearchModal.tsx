import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  FolderGit2,
  AlertCircle,
  Users,
  Calendar,
  Award,
  Store,
  Briefcase,
  UserCheck
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { projects, complaints, members, citizens, meetings, schemes, professionals, businesses } = useDemoData();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const resProjects = q ? projects.filter((p) => p.title.toLowerCase().includes(q) || p.workId.toLowerCase().includes(q)).slice(0, 4) : [];
  const resComplaints = q ? complaints.filter((c) => c.id.toLowerCase().includes(q) || c.title.toLowerCase().includes(q) || c.citizenName.toLowerCase().includes(q)).slice(0, 4) : [];
  const resCitizens = q ? citizens.filter((c) => c.fullName.toLowerCase().includes(q) || c.householdRef.toLowerCase().includes(q)).slice(0, 4) : [];
  const resMembers = q ? members.filter((m) => m.name.toLowerCase().includes(q) || m.designation.toLowerCase().includes(q)).slice(0, 4) : [];
  const resSchemes = q ? schemes.filter((s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)).slice(0, 4) : [];
  const resMeetings = q ? meetings.filter((m) => m.title.toLowerCase().includes(q)).slice(0, 3) : [];
  const resPros = q ? professionals.filter((p) => p.fullName.toLowerCase().includes(q) || p.profession.toLowerCase().includes(q)).slice(0, 4) : [];
  const resBiz = q ? businesses.filter((b) => b.businessName.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)).slice(0, 4) : [];

  const total =
    resProjects.length +
    resComplaints.length +
    resCitizens.length +
    resMembers.length +
    resSchemes.length +
    resMeetings.length +
    resPros.length +
    resBiz.length;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-[#E2E8F0] overflow-hidden flex flex-col max-h-[78vh]">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <Search className="w-5 h-5 text-[#64748B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search citizens, complaints, works, schemes, mentors, shops..."
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-[#64748B] hover:text-[#0F172A]">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="overflow-y-auto p-4 space-y-4 flex-1 text-xs">
          {!q && (
            <div className="py-10 text-center text-[#64748B]">
              <p className="font-bold text-sm text-[#0F172A]">Global Village Search</p>
              <p className="mt-1">Try searching: "Water", "Road", "PMAY", "Software", "Kirana", or "GPJ-2026"</p>
            </div>
          )}

          {q && total === 0 && (
            <div className="py-10 text-center text-[#64748B]">No matching records found for "{query}".</div>
          )}

          {resComplaints.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-600" /> Complaints
              </div>
              {resComplaints.map((c) => (
                <button key={c.id} onClick={() => go('/complaints')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{c.id} — {c.title}</span>
                  <span className="text-[11px] text-[#64748B]">{c.status}</span>
                </button>
              ))}
            </div>
          )}

          {resProjects.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <FolderGit2 className="w-3.5 h-3.5 text-[#14532D]" /> Development Works
              </div>
              {resProjects.map((p) => (
                <button key={p.id} onClick={() => go('/projects')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{p.title}</span>
                  <span className="text-[11px] text-[#14532D] font-bold">{p.progress}%</span>
                </button>
              ))}
            </div>
          )}

          {resCitizens.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-sky-600" /> Citizens
              </div>
              {resCitizens.map((c) => (
                <button key={c.id} onClick={() => go('/citizens')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{c.fullName}</span>
                  <span className="text-[11px] text-[#64748B]">Ward {c.wardNumber} • {c.occupation}</span>
                </button>
              ))}
            </div>
          )}

          {resMembers.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#14532D]" /> Panchayat Members
              </div>
              {resMembers.map((m) => (
                <button key={m.id} onClick={() => go('/members')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{m.name}</span>
                  <span className="text-[11px] text-[#64748B]">{m.designation}</span>
                </button>
              ))}
            </div>
          )}

          {resSchemes.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-600" /> Government Schemes
              </div>
              {resSchemes.map((s) => (
                <button key={s.id} onClick={() => go('/schemes')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{s.name}</span>
                  <span className="text-[11px] text-[#64748B]">{s.category}</span>
                </button>
              ))}
            </div>
          )}

          {resPros.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-indigo-600" /> Village Professionals
              </div>
              {resPros.map((p) => (
                <button key={p.id} onClick={() => go('/professionals')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{p.fullName}</span>
                  <span className="text-[11px] text-[#64748B]">{p.profession}</span>
                </button>
              ))}
            </div>
          )}

          {resBiz.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5 text-emerald-600" /> Local Businesses
              </div>
              {resBiz.map((b) => (
                <button key={b.id} onClick={() => go('/businesses')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{b.businessName}</span>
                  <span className="text-[11px] text-[#64748B]">{b.category}</span>
                </button>
              ))}
            </div>
          )}

          {resMeetings.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase text-[#64748B] mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-purple-600" /> Gram Sabha Meetings
              </div>
              {resMeetings.map((m) => (
                <button key={m.id} onClick={() => go('/meetings')} className="w-full text-left p-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A]">{m.title}</span>
                  <span className="text-[11px] text-[#64748B]">{m.date}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
