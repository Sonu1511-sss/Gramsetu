import { useState } from 'react';
import { History, Download, Search } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { exportToCSV } from '../../utils/csvExport';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';

export function AuditLogsPage() {
  const { auditLogs } = useDemoData();
  const { success } = useToast();
  const [search, setSearch] = useState('');

  const filtered = auditLogs.filter(
    (log) =>
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.module.toLowerCase().includes(search.toLowerCase()) ||
      log.details.toLowerCase().includes(search.toLowerCase()) ||
      log.userRole.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Simulated Activity & Audit Logs"
        description="Chronological log of frontend actions including complaints, notices, Gram Sabha, projects, and citizen updates"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{auditLogs.length} Events</span>}
        actions={
          <button
            onClick={() => {
              exportToCSV('jivnara_audit_logs.csv', filtered.map((l) => ({ Action: l.action, Module: l.module, Details: l.details, User: l.userName, Role: l.userRole, Timestamp: l.timestamp })));
              success('Audit Log Exported', 'CSV downloaded.');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        }
      />

      <Card>
        <CardContent className="p-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search actions, modules, roles..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3.5">Action & Details</th>
                <th className="px-5 py-3.5">Module</th>
                <th className="px-5 py-3.5">User & Role</th>
                <th className="px-5 py-3.5">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                      <History className="w-3.5 h-3.5 text-[#14532D]" /> {log.action}
                    </div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">{log.details}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-bold text-[10px]">{log.module}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-[#0F172A]">{log.userName}</div>
                    <div className="text-[11px] text-[#64748B]">{log.userRole}</div>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[#64748B]">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
