import { useState } from 'react';
import {
  FileText,
  Search,
  Upload,
  Download,
  Eye,
  Trash2,
  Grid,
  List,
  Lock,
  Globe,
  X
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { PanchayatDocument } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

const DOC_CATEGORIES: PanchayatDocument['category'][] = [
  'Official notices',
  'Gram Sabha records',
  'Meeting minutes',
  'Development documents',
  'Financial reports',
  'Sanction documents',
  'Inspection reports',
  'Completion reports'
];

export function DocumentsPage() {
  const { documents, setDocuments, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [previewDoc, setPreviewDoc] = useState<PanchayatDocument | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PanchayatDocument | null>(null);

  const [docName, setDocName] = useState('');
  const [category, setCategory] = useState<PanchayatDocument['category']>('Official notices');
  const [visibility, setVisibility] = useState<PanchayatDocument['visibility']>('Public');
  const [fileType, setFileType] = useState<PanchayatDocument['fileType']>('PDF');
  const [description, setDescription] = useState('');

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const doc: PanchayatDocument = {
      id: `doc-${Date.now()}`,
      documentName: docName,
      category,
      uploadedBy: currentUser.name,
      uploadedRole: currentUser.designation,
      date: new Date().toISOString().split('T')[0],
      fileSize: '1.8 MB',
      fileType,
      version: 'v1.0',
      verificationStatus: 'Pending Review',
      visibility,
      description
    };
    setDocuments((prev) => [doc, ...prev]);
    addAuditLog('Uploaded document', 'Documents', `${docName} (${visibility})`);
    success('Document Uploaded (Demo)', `${docName} added to repository.`);
    setShowUpload(false);
    setDocName('');
    setDescription('');
  };

  const toggleVisibility = (doc: PanchayatDocument) => {
    const next: PanchayatDocument['visibility'] = doc.visibility === 'Public' ? 'Private' : 'Public';
    setDocuments((prev) => prev.map((d) => (d.id === doc.id ? { ...d, visibility: next } : d)));
    success('Visibility Updated', `${doc.documentName} is now ${next}.`);
  };

  const toggleVerification = (doc: PanchayatDocument) => {
    const next: PanchayatDocument['verificationStatus'] =
      doc.verificationStatus === 'Verified' ? 'Pending Review' : 'Verified';
    setDocuments((prev) => prev.map((d) => (d.id === doc.id ? { ...d, verificationStatus: next } : d)));
    success('Verification Updated', `${doc.documentName} → ${next}`);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setDocuments((prev) => prev.filter((d) => d.id !== deleteTarget.id));
    addAuditLog('Deleted demo document', 'Documents', deleteTarget.documentName);
    success('Document Deleted', `${deleteTarget.documentName} removed.`);
    setDeleteTarget(null);
  };

  const downloadSample = (doc: PanchayatDocument) => {
    const content = `GRAM PANCHAYAT JIVNARA (SAMPLE DEMO DOCUMENT)\nTitle: ${doc.documentName}\nCategory: ${doc.category}\nUploaded By: ${doc.uploadedBy}\nDate: ${doc.date}\nStatus: ${doc.verificationStatus}\n\n${doc.description || ''}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.documentName.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 30)}_sample.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    success('Sample Document Downloaded', doc.documentName);
  };

  const filtered = documents.filter(
    (d) =>
      (catFilter === 'All' || d.category === catFilter) &&
      (d.documentName.toLowerCase().includes(search.toLowerCase()) ||
        d.uploadedBy.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Panchayat Document Management"
        description="Digital repository across 8 governance categories with verification status, visibility control & sample downloads"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{documents.length} Documents</span>}
        actions={
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
              <button onClick={() => setViewMode('table')} className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 ${viewMode === 'table' ? 'bg-[#14532D] text-white' : 'text-[#64748B]'}`}>
                <List className="w-3.5 h-3.5" /> Table
              </button>
              <button onClick={() => setViewMode('cards')} className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 ${viewMode === 'cards' ? 'bg-[#14532D] text-white' : 'text-[#64748B]'}`}>
                <Grid className="w-3.5 h-3.5" /> Cards
              </button>
            </div>
            <button onClick={() => setShowUpload(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
              <Upload className="w-4 h-4" /> Upload Document
            </button>
          </div>
        }
      />

      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search document name or uploader..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
            <option value="All">All 8 Categories</option>
            {DOC_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </CardContent>
      </Card>

      {viewMode === 'table' ? (
        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold uppercase border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-5 py-3.5">Document</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Verification</th>
                  <th className="px-5 py-3.5">Visibility</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filtered.map((doc) => (
                  <tr key={doc.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-[#0F172A]">{doc.documentName}</div>
                      <div className="text-[11px] text-[#64748B]">{doc.fileType} • {doc.fileSize} • {doc.date}</div>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#14532D]">{doc.category}</td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => toggleVerification(doc)} title="Toggle verification">
                        <StatusBadge status={doc.verificationStatus} />
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => toggleVisibility(doc)} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] font-semibold">
                        {doc.visibility === 'Public' ? <Globe className="w-3 h-3 text-[#14532D]" /> : <Lock className="w-3 h-3 text-amber-600" />}
                        {doc.visibility}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-1">
                        <button onClick={() => setPreviewDoc(doc)} className="p-1.5 rounded hover:bg-[#DCFCE7]" title="View"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => downloadSample(doc)} className="p-1.5 rounded hover:bg-sky-50" title="Download"><Download className="w-4 h-4" /></button>
                        <button onClick={() => setDeleteTarget(doc)} className="p-1.5 rounded hover:bg-red-50 text-red-600" title="Delete"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((doc) => (
            <Card key={doc.id} hoverEffect>
              <CardContent className="p-5 space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <StatusBadge status={doc.verificationStatus} />
                  <span className="text-[11px] font-semibold text-[#64748B]">{doc.visibility}</span>
                </div>
                <h3 className="font-bold text-sm text-[#0F172A]">{doc.documentName}</h3>
                <div className="text-[#64748B]">{doc.category} • {doc.fileType} ({doc.fileSize})</div>
                <div className="pt-2 border-t border-[#F1F5F9] flex justify-between items-center">
                  <button onClick={() => setPreviewDoc(doc)} className="font-bold text-[#14532D]">Preview</button>
                  <div className="flex gap-2">
                    <button onClick={() => downloadSample(doc)} className="px-2.5 py-1 rounded bg-[#DCFCE7] text-[#14532D] font-bold">Download</button>
                    <button onClick={() => setDeleteTarget(doc)} className="px-2.5 py-1 rounded bg-red-50 text-red-600 font-bold">Delete</button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] space-y-4 text-xs">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0]">
              <StatusBadge status={previewDoc.category} />
              <button onClick={() => setPreviewDoc(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">{previewDoc.documentName}</h3>
            <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <div><strong>Uploaded By:</strong> {previewDoc.uploadedBy} ({previewDoc.uploadedRole})</div>
              <div><strong>Date & Version:</strong> {previewDoc.date} • {previewDoc.version}</div>
              <div><strong>Visibility:</strong> {previewDoc.visibility} • <strong>Status:</strong> {previewDoc.verificationStatus}</div>
            </div>
            <p className="text-[#64748B]">{previewDoc.description}</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => downloadSample(previewDoc)} className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" /> Download Sample
              </button>
            </div>
          </div>
        </div>
      )}

      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0]">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><FileText className="w-4 h-4 text-[#14532D]" /> Upload Document Preview</h3>
              <button onClick={() => setShowUpload(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleUpload} className="space-y-3 text-xs">
              <input required value={docName} onChange={(e) => setDocName(e.target.value)} placeholder="Document Title" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <select value={category} onChange={(e) => setCategory(e.target.value as PanchayatDocument['category'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                {DOC_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <select value={fileType} onChange={(e) => setFileType(e.target.value as PanchayatDocument['fileType'])} className="p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  <option value="PDF">PDF</option>
                  <option value="DOCX">DOCX</option>
                  <option value="XLSX">XLSX</option>
                </select>
                <select value={visibility} onChange={(e) => setVisibility(e.target.value as PanchayatDocument['visibility'])} className="p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                  <option value="Public">Public</option>
                  <option value="Private">Private</option>
                </select>
              </div>
              <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Summary notes..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowUpload(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Upload Preview</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Demo Document"
        message={`Remove "${deleteTarget?.documentName}" from the demo repository?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
