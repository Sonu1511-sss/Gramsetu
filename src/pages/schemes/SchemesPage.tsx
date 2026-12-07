import { useState } from 'react';
import { Award, Search, CheckCircle2, FileText, ExternalLink, X, AlertTriangle } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { Scheme } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

export function SchemesPage() {
  const { schemes } = useDemoData();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [selected, setSelected] = useState<Scheme | null>(null);

  const categories = ['All', ...Array.from(new Set(schemes.map((s) => s.category)))];

  const filtered = schemes.filter(
    (s) =>
      (catFilter === 'All' || s.category === catFilter) &&
      (s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.benefits.toLowerCase().includes(search.toLowerCase()) ||
        s.code.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Government Welfare Schemes"
        description="Scheme eligibility, benefits, required documents, application workflow, and official portal references"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Demonstration Content</span>}
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-center gap-2.5 text-xs text-amber-900">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <span>
          <strong>Demonstration Content Notice:</strong> Beneficiary counts, allocations, and scheme summaries displayed below are fictional demonstration content. Verify official eligibility on respective government portals before applying.
        </span>
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search schemes (PMAY, PM Kisan, Ayushman...)" className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCatFilter(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  catFilter === c ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((s) => (
          <Card key={s.id} hoverEffect>
            <CardContent className="p-5 flex flex-col justify-between h-full space-y-4 text-xs">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-[#DCFCE7] text-[#14532D] flex items-center justify-center">
                      <Award className="w-4 h-4" />
                    </span>
                    <span className="font-mono font-bold text-[#14532D]">{s.code}</span>
                  </div>
                  <StatusBadge status={s.category} />
                </div>
                <h3 className="text-base font-bold text-[#0F172A]">{s.name}</h3>
                <p className="text-[#64748B] leading-relaxed">{s.description}</p>
                <div className="p-3 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20 text-[#14532D]">
                  <strong>Benefits:</strong> {s.benefits}
                </div>
                <div className="text-[11px] text-[#64748B]">
                  <strong>Eligibility:</strong> {s.eligibilityCriteria[0]}
                </div>
                <div className="text-[11px] text-[#64748B]">
                  <strong>Required Documents:</strong> {s.requiredDocuments.join(', ')}
                </div>
              </div>

              <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                <a
                  href={s.officialPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setSelected(s)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold"
                >
                  View Details
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] space-y-4 text-xs max-h-[88vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0]">
              <span className="font-mono font-bold text-[#14532D] bg-[#DCFCE7] px-2.5 py-0.5 rounded">{selected.code} • Demo Info</span>
              <button onClick={() => setSelected(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">{selected.name}</h3>
            <p className="text-[#64748B]">{selected.department}</p>
            <div className="p-3.5 rounded-lg bg-[#DCFCE7]/50 border border-[#166534]/20 text-[#14532D]">
              <strong>Key Benefits:</strong> {selected.benefits}
            </div>
            <div>
              <div className="font-bold text-[#0F172A] mb-1.5">Eligibility Criteria</div>
              <ul className="space-y-1">
                {selected.eligibilityCriteria.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-[#64748B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#14532D] shrink-0 mt-0.5" /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-bold text-[#0F172A] mb-1.5">Required Documents</div>
              <ul className="space-y-1">
                {selected.requiredDocuments.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-[#64748B]">
                    <FileText className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <strong>Application Process:</strong> {selected.applicationProcess}
            </div>
            <div className="flex justify-between items-center pt-2">
              <a href={selected.officialPortalUrl} target="_blank" rel="noreferrer" className="text-[#14532D] font-bold flex items-center gap-1 hover:underline">
                Visit Official Website <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button onClick={() => setSelected(null)} className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
