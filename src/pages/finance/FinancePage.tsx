import { useState } from 'react';
import { Download, AlertTriangle } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area
} from 'recharts';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { formatCurrencyINR } from '../../utils/formatters';
import { exportToCSV } from '../../utils/csvExport';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';

export function FinancePage() {
  const { projects, wards } = useDemoData();
  const { success } = useToast();

  const [fyFilter, setFyFilter] = useState('All');
  const [wardFilter, setWardFilter] = useState('All');
  const [schemeFilter, setSchemeFilter] = useState('All');

  const schemes = ['All', ...Array.from(new Set(projects.map((p) => p.scheme)))];

  const filtered = projects.filter(
    (p) =>
      (fyFilter === 'All' || p.financialYear === fyFilter) &&
      (wardFilter === 'All' || p.ward === Number(wardFilter)) &&
      (schemeFilter === 'All' || p.scheme === schemeFilter)
  );

  // Separate totals as required in Section 14
  const estimatedTotal = filtered.reduce((s, p) => s + p.estimatedCost, 0);
  const sanctionedTotal = filtered.reduce((s, p) => s + p.sanctionedAmount, 0);
  const releasedTotal = filtered.reduce((s, p) => s + p.releasedAmount, 0);
  const spentTotal = filtered.reduce((s, p) => s + p.spentAmount, 0);
  const utilizationPct = releasedTotal > 0 ? Math.round((spentTotal / releasedTotal) * 100) : 0;

  const schemeChartData = Array.from(new Set(filtered.map((p) => p.scheme))).map((sch) => {
    const items = filtered.filter((p) => p.scheme === sch);
    return {
      scheme: sch.slice(0, 14),
      sanctioned: items.reduce((s, i) => s + i.sanctionedAmount, 0),
      spent: items.reduce((s, i) => s + i.spentAmount, 0)
    };
  });

  const wardSpendData = wards.map((w) => ({
    ward: `W${w.wardNumber}`,
    spent: filtered.filter((p) => p.ward === w.wardNumber).reduce((s, p) => s + p.spentAmount, 0)
  }));

  const fyComparisonData = [
    { fy: 'FY 2024-25', sanctioned: 1950000, spent: 1820000 },
    { fy: 'FY 2025-26', sanctioned: 2680000, spent: 2490000 },
    { fy: 'FY 2026-27 (Sample)', sanctioned: sanctionedTotal, spent: spentTotal }
  ];

  const handleDownloadCSV = () => {
    exportToCSV(
      'jivnara_sample_financial_report.csv',
      filtered.map((p) => ({
        WorkID: p.workId,
        Project: p.title,
        Ward: p.ward,
        Scheme: p.scheme,
        EstimatedCost_Sample: p.estimatedCost,
        SanctionedFunds_Sample: p.sanctionedAmount,
        ReleasedFunds_Sample: p.releasedAmount,
        RecordedExpenditure_Sample: p.spentAmount
      }))
    );
    success('Sample Financial Report Downloaded', 'CSV exported with sample figures.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Transparency Dashboard"
        description="Public accounting of Estimated Project Cost, Sanctioned Funds, Released Funds & Recorded Expenditure (Sample Data)"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Sample Data Only</span>}
        actions={
          <button onClick={handleDownloadCSV} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Download className="w-4 h-4" /> Download Dummy Report (CSV)
          </button>
        }
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-center gap-2.5 text-xs text-amber-900">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <span>All financial figures, grants, releases, and expenditures shown on this dashboard are fictional sample data for demonstration purposes only.</span>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-wrap gap-3 text-xs">
          <select value={fyFilter} onChange={(e) => setFyFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-semibold">
            <option value="All">All Financial Years</option>
            <option value="2026-27">FY 2026-27</option>
          </select>
          <select value={wardFilter} onChange={(e) => setWardFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-semibold">
            <option value="All">All 10 Wards</option>
            {wards.map((w) => <option key={w.id} value={w.wardNumber}>Ward {String(w.wardNumber).padStart(2, '0')}</option>)}
          </select>
          <select value={schemeFilter} onChange={(e) => setSchemeFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-semibold">
            {schemes.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Schemes' : s}</option>)}
          </select>
        </CardContent>
      </Card>

      {/* 4 Separate Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><CardContent className="p-5">
          <div className="text-xs font-bold text-[#64748B] uppercase">Estimated Project Cost (Sample)</div>
          <div className="text-2xl font-black text-[#0F172A] mt-1">{formatCurrencyINR(estimatedTotal)}</div>
          <div className="text-[11px] text-[#64748B] mt-1">Initial DPR Estimates</div>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <div className="text-xs font-bold text-[#64748B] uppercase">Sanctioned Funds (Sample)</div>
          <div className="text-2xl font-black text-[#14532D] mt-1">{formatCurrencyINR(sanctionedTotal)}</div>
          <div className="text-[11px] text-[#166534] mt-1">Approved Budget Ceiling</div>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <div className="text-xs font-bold text-[#64748B] uppercase">Released Funds (Sample)</div>
          <div className="text-2xl font-black text-sky-700 mt-1">{formatCurrencyINR(releasedTotal)}</div>
          <div className="text-[11px] text-[#64748B] mt-1">Disbursed Tranches</div>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <div className="text-xs font-bold text-[#64748B] uppercase">Recorded Expenditure (Sample)</div>
          <div className="text-2xl font-black text-[#166534] mt-1">{formatCurrencyINR(spentTotal)}</div>
          <div className="text-[11px] text-[#14532D] font-bold mt-1">{utilizationPct}% of Released Utilized</div>
        </CardContent></Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Scheme-wise Sanctioned vs Expenditure (Sample)</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={schemeChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="scheme" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip formatter={(v: any) => formatCurrencyINR(v)} />
                <Bar dataKey="sanctioned" name="Sanctioned" fill="#14532D" radius={[4, 4, 0, 0]} />
                <Bar dataKey="spent" name="Spent" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Ward-wise Development Spending (Sample)</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wardSpendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="ward" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip formatter={(v: any) => formatCurrencyINR(v)} />
                <Bar dataKey="spent" name="Spent" fill="#166534" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Financial Year Comparison (Sample Data)</CardTitle></CardHeader>
        <CardContent className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fyComparisonData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="fy" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
              <Tooltip formatter={(v: any) => formatCurrencyINR(v)} />
              <Area type="monotone" dataKey="sanctioned" name="Sanctioned" stroke="#14532D" fill="#DCFCE7" />
              <Area type="monotone" dataKey="spent" name="Spent" stroke="#F59E0B" fill="#FEF3C7" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Project-wise Table */}
      <Card>
        <CardHeader><CardTitle>Project-wise Financial Ledger (Sample Data)</CardTitle></CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3">Work ID & Title</th>
                <th className="px-5 py-3">Estimated</th>
                <th className="px-5 py-3">Sanctioned</th>
                <th className="px-5 py-3">Released</th>
                <th className="px-5 py-3">Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3">
                    <div className="font-mono font-bold text-[#14532D]">{p.workId}</div>
                    <div className="font-semibold text-[#0F172A]">{p.title}</div>
                  </td>
                  <td className="px-5 py-3">{formatCurrencyINR(p.estimatedCost)}</td>
                  <td className="px-5 py-3 font-semibold">{formatCurrencyINR(p.sanctionedAmount)}</td>
                  <td className="px-5 py-3 text-sky-700 font-semibold">{formatCurrencyINR(p.releasedAmount)}</td>
                  <td className="px-5 py-3 text-[#14532D] font-bold">{formatCurrencyINR(p.spentAmount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
