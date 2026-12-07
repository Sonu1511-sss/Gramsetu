import { useState } from 'react';
import { Image as ImageIcon, Plus, X } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { GalleryItem } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';
import { SafeImage } from '../../components/common/SafeImage';
import { demoImages } from '../../assets/demoImages';
import { formatDate } from '../../utils/formatters';

export function GalleryPage() {
  const { gallery, setGallery, addAuditLog } = useDemoData();
  const { success } = useToast();

  const [catFilter, setCatFilter] = useState('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryItem['category']>('Development Works');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState(demoImages.village.gramSabha);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const item: GalleryItem = {
      id: `gal-${Date.now()}`,
      title,
      category,
      imageUrl,
      date: formatDate(new Date()),
      caption
    };
    setGallery((prev) => [item, ...prev]);
    addAuditLog('Added gallery photo', 'Gallery', title);
    success('Photo Added', `${title} added to village gallery.`);
    setShowAdd(false);
    setTitle('');
    setCaption('');
  };

  const categories = ['All', 'Development Works', 'Gram Sabha', 'Village Heritage', 'Community Events', 'Agriculture'];
  const filtered = catFilter === 'All' ? gallery : gallery.filter((g) => g.category === catFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Village & Development Gallery"
        description="Photo showcase of Gram Panchayat Jivnara development works, Gram Sabha meetings, and community events"
        actions={
          <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-bold">
            <Plus className="w-4 h-4" /> Add Photo Preview
          </button>
        }
      />

      <div className="flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCatFilter(c)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
              catFilter === c ? 'bg-[#14532D] text-white' : 'bg-white border border-[#E2E8F0] text-[#64748B]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((g) => (
          <Card key={g.id} hoverEffect onClick={() => setSelected(g)} className="cursor-pointer overflow-hidden">
            <SafeImage src={g.imageUrl} alt={g.title} ratio="4/3" />
            <CardContent className="p-4 text-xs">
              <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-bold text-[10px]">{g.category}</span>
              <h3 className="font-bold text-[#0F172A] mt-2">{g.title}</h3>
              <p className="text-[#64748B] mt-1 line-clamp-2">{g.caption}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <SafeImage src={selected.imageUrl} alt={selected.title} ratio="16/9" className="max-h-[60vh]" />
              <button onClick={() => setSelected(null)} className="absolute top-3 right-3 p-2 rounded-full bg-white shadow">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 text-xs">
              <div className="font-bold text-[#14532D]">{selected.category} • {selected.date}</div>
              <h3 className="text-base font-bold text-[#0F172A] mt-1">{selected.title}</h3>
              <p className="text-[#64748B] mt-1">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-[#E2E8F0]">
            <div className="flex justify-between items-center pb-3 border-b border-[#E2E8F0] mb-4">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2"><ImageIcon className="w-4 h-4 text-[#14532D]" /> Upload Photo Preview</h3>
              <button onClick={() => setShowAdd(false)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Photo Title" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <select value={category} onChange={(e) => setCategory(e.target.value as GalleryItem['category'])} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                {categories.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <textarea required rows={2} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
              <input type="file" accept="image/*" onChange={handleUpload} className="w-full text-[11px]" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-[#E2E8F0]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Add Photo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
