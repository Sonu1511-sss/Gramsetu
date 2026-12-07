import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';

export function RolesPage() {
  const { rolePermissions, setRolePermissions, addAuditLog } = useDemoData();
  const { success } = useToast();

  const togglePerm = (role: string, field: 'canApprove' | 'canEditRecords' | 'canManageUsers') => {
    setRolePermissions((prev) =>
      prev.map((rp) => (rp.role === role ? { ...rp, [field]: !rp[field] } : rp))
    );
    addAuditLog('Updated demo role permission', 'Roles & Permissions', `${role} → toggled ${field}`);
    success('Demo Permission Updated', `Updated ${field} for ${role}.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Roles & Permissions Configuration (Demo)"
        description="Interactive frontend role-based access control matrix across all 15 demo roles"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Frontend Demo Matrix</span>}
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-center gap-2.5 text-xs text-amber-900">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <span>
          These permissions are frontend UI demonstration controls only and do not represent legally verified statutory government powers.
        </span>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3.5">Role Title</th>
                <th className="px-5 py-3.5">Modules & Scope</th>
                <th className="px-5 py-3.5 text-center">Approve</th>
                <th className="px-5 py-3.5 text-center">Edit Records</th>
                <th className="px-5 py-3.5 text-center">Manage Users</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {rolePermissions.map((rp) => (
                <tr key={rp.role} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#14532D]" /> {rp.label}
                    </div>
                    <div className="text-[11px] text-[#64748B]">{rp.scopeDescription}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1 max-w-md">
                      {rp.modules.map((m) => (
                        <span key={m} className="px-2 py-0.5 rounded bg-[#DCFCE7]/60 text-[#14532D] text-[10px] font-semibold">
                          {m}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <input type="checkbox" checked={rp.canApprove} onChange={() => togglePerm(rp.role, 'canApprove')} className="w-4 h-4 accent-[#14532D]" />
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <input type="checkbox" checked={rp.canEditRecords} onChange={() => togglePerm(rp.role, 'canEditRecords')} className="w-4 h-4 accent-[#14532D]" />
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <input type="checkbox" checked={rp.canManageUsers} onChange={() => togglePerm(rp.role, 'canManageUsers')} className="w-4 h-4 accent-[#14532D]" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
