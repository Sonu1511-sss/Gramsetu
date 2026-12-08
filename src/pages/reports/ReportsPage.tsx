import { useState } from 'react';
import { BarChart3, Download, Printer } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { exportToCSV } from '../../utils/csvExport';
import { formatCurrencyINR } from '../../utils/formatters';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';

type ReportType =
  | 'Citizen Registration Report'
  | 'Complaint Report'
  | 'Ward-wise Report'
  | 'Development Work Report'
  | 'Financial Report'
  | 'Gram Sabha Report'
  | 'Notice Delivery Report'
  | 'Field Worker Report';

const REPORT_TYPES: ReportType[] = [
  'Citizen Registration Report',
  'Complaint Report',
  'Ward-wise Report',
  'Development Work Report',
  'Financial Report',
  'Gram Sabha Report',
  'Notice Delivery Report',
  'Field Worker Report'
];

export function ReportsPage({ defaultReport = 'Complaint Report' }: { defaultReport?: ReportType }) {
  const { villageConfig, citizens, complaints, wards, projects, meetings, notices, fieldReports } = useDemoData();
  const { success } = useToast();

  const [reportType, setReportType] = useState<ReportType>(defaultReport);
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('2026-01-01');

  const toComparableTime = (raw: string) => {
    if (!raw) return 0;
    const ddmmyyyy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(raw.trim());
    if (ddmmyyyy) {
      return new Date(Number(ddmmyyyy[3]), Number(ddmmyyyy[2]) - 1, Number(ddmmyyyy[1])).getTime();
    }
    const parsed = new Date(raw).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  const fromTime = toComparableTime(dateFrom);

  const getRows = () => {
    switch (reportType) {
      case 'Citizen Registration Report':
        return citizens
          .filter((c) => toComparableTime(c.registrationDate) >= fromTime && (statusFilter === 'All' || c.verificationStatus === statusFilter))
          .map((c) => ({ ID: c.id, Name: c.fullName, Ward: c.wardNumber, Occupation: c.occupation, Registered: c.registrationDate, Status: c.verificationStatus }));
      case 'Complaint Report':
        return complaints
          .filter((c) => toComparableTime(c.submittedDate) >= fromTime && (statusFilter === 'All' || c.status === statusFilter))
          .map((c) => ({ ID: c.id, Title: c.title, Category: c.category, Ward: c.ward, Date: c.submittedDate, Status: c.status }));
      case 'Ward-wise Report':
        return wards.map((w) => ({
          Ward: w.wardName,
          Panch: w.panchName,
          Population: w.population,
          Households: w.households,
          Complaints: complaints.filter((c) => c.ward === w.wardNumber).length,
          Projects: projects.filter((p) => p.ward === w.wardNumber).length
        }));
      case 'Development Work Report':
        return projects
          .filter((p) => statusFilter === 'All' || p.status === statusFilter)
          .map((p) => ({ WorkID: p.workId, Title: p.title, Ward: p.ward, Scheme: p.scheme, Progress: `${p.progress}%`, Status: p.status }));
      case 'Financial Report':
        return projects.map((p) => ({
          WorkID: p.workId,
          Project: p.title,
          Estimated: formatCurrencyINR(p.estimatedCost),
          Sanctioned: formatCurrencyINR(p.sanctionedAmount),
          Released: formatCurrencyINR(p.releasedAmount),
          Spent: formatCurrencyINR(p.spentAmount)
        }));
      case 'Gram Sabha Report':
        return meetings.map((m) => ({ Title: m.title, Type: m.meetingType, Date: m.date, QuorumReq: m.quorumRequired, Resolutions: m.resolutions.length, Status: m.status }));
      case 'Notice Delivery Report':
        return notices.map((n) => ({
          Title: n.title,
          Category: n.category,
          Audience: n.targetAudience,
          Targeted: n.deliveryStats.targetedHouseholds,
          Delivered_Demo: n.deliveryStats.deliveredCount,
          Status: n.workflowStatus
        }));
      case 'Field Worker Report':
        return fieldReports.map((r) => ({ WorkID: r.workId, Mate: r.mateName, Date: r.date, WorkersPresent: r.workersPresentCount, Progress: `${r.progressReported}%`, Status: r.verificationStatus }));
    }
  };

  const rows = getRows();
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  const chartData = wards.map((w) => ({
    ward: `W${w.wardNumber}`,
    complaints: complaints.filter((c) => c.ward === w.wardNumber).length,
    works: projects.filter((p) => p.ward === w.wardNumber).length
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Governance Analytics"
        description={`Comprehensive downloadable & printable reports for ${villageConfig.websiteName} • Sarpanch: ${villageConfig.sarpanchProfile.fullName} (Sample Demo Data)`}
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">8 Report Modules</span>}
        actions={
          <div className="flex gap-2 no-print">
            <button
              onClick={() => {
                exportToCSV(`${reportType.toLowerCase().replace(/\s+/g, '_')}.csv`, rows as Record<string, unknown>[]);
                success('CSV Exported', `${reportType} downloaded.`);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-bold text-[#0F172A]"
            >
              <Printer className="w-4 h-4" /> Print Layout
            </button>
          </div>
        }
      />

      {/* Report Type Selector */}
      <div className="flex gap-2 flex-wrap no-print">
        {REPORT_TYPES.map((rt) => (
          <button
            key={rt}
            onClick={() => { setReportType(rt); setStatusFilter('All'); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              reportType === rt ? 'bg-[#14532D] text-white' : 'bg-white border border-[#E2E8F0] text-[#64748B]'
            }`}
          >
            {rt}
          </button>
        ))}
      </div>

      {/* Filters */}
      <Card className="no-print">
        <CardContent className="p-4 flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#64748B]">From Date:</span>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#64748B]">Status Filter:</span>
            <input value={statusFilter === 'All' ? '' : statusFilter} onChange={(e) => setStatusFilter(e.target.value || 'All')} placeholder="All statuses..." className="px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
          </div>
        </CardContent>
      </Card>

      {/* Visual Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><BarChart3 className="w-4 h-4 text-[#14532D]" /> Ward-wise Complaints & Projects Overview</CardTitle>
        </CardHeader>
        <CardContent className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="ward" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="complaints" name="Complaints" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="works" name="Dev Works" fill="#14532D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Printable Report Table */}
      <Card>
        <CardHeader>
          <CardTitle>{reportType} ({rows.length} records • Sample Data)</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
              <tr>
                {columns.map((col) => <th key={col} className="px-4 py-3">{col}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {rows.slice(0, 25).map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F8FAFC]">
                  {columns.map((col) => {
                    const val = (row as Record<string, unknown>)[col];
                    return (
                      <td key={col} className="px-4 py-3">
                        {col === 'Status' ? <StatusBadge status={String(val)} /> : String(val)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
