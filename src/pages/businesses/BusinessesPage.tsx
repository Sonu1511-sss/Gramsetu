import { useState } from 'react';
import { Store, Search, MapPin, Phone, Clock, Plus, Tag, Megaphone, X, Package } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { BusinessCategory, LocalBusiness } from '../../types';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SafeImage } from '../../components/common/SafeImage';

const BIZ_CATEGORIES: BusinessCategory[] = [
  'Kirana stores',
  'Agriculture stores',
  'Medical stores',
  'Dairy businesses',
  'CSC centers',
  'MP Online centers',
  'Local vendors',
  'Repair services',
  'Electricians',
  'Plumbers'
];

export function BusinessesPage() {
  const {
    businesses,
    setBusinesses,
    businessAnnouncements,
    setBusinessAnnouncements,
    setNotifications,
    addAuditLog
  } = useDemoData();
  const { currentUser } = useAuth();
  const { success } = useToast();

  const [viewTab, setViewTab] = useState<'directory' | 'owner'>(
    currentUser.role === 'business_owner' ? 'owner' : 'directory'
  );
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [selectedBiz, setSelectedBiz] = useState<LocalBusiness | null>(null);

  // Business Owner Console states (manage shop 0 or selected)
  const [managedBizId, setManagedBizId] = useState(businesses[0]?.id || 'biz-1');
  const managedBiz = businesses.find((b) => b.id === managedBizId) || businesses[0];

  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStockNote, setProdStockNote] = useState('Fresh Stock Available');

  const [offerTitle, setOfferTitle] = useState('');
  const [offerDesc, setOfferDesc] = useState('');

  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annTarget, setAnnTarget] = useState('Interested Farmers & Villagers');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!managedBiz) return;
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === managedBiz.id
          ? {
              ...b,
              products: [
                ...b.products,
                {
                  id: `p-${Date.now()}`,
                  name: prodName,
                  unitPriceLabel: prodPrice || 'Contact Shop',
                  category: b.category,
                  inStock: true,
                  stockNote: prodStockNote
                }
              ]
            }
          : b
      )
    );
    addAuditLog('Added shop product (demo)', 'Local Business', `${managedBiz.businessName}: ${prodName}`);
    success('Product Added', `${prodName} listed in ${managedBiz.businessName}.`);
    setProdName('');
    setProdPrice('');
  };

  const toggleProductStock = (bizId: string, prodId: string) => {
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === bizId
          ? {
              ...b,
              products: b.products.map((p) =>
                p.id === prodId
                  ? { ...p, inStock: !p.inStock, stockNote: !p.inStock ? 'In Stock' : 'Out of Stock' }
                  : p
              )
            }
          : b
      )
    );
    success('Stock Status Updated', 'Inventory availability updated locally.');
  };

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!managedBiz) return;
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === managedBiz.id
          ? {
              ...b,
              offers: [
                {
                  id: `off-${Date.now()}`,
                  title: offerTitle,
                  description: offerDesc,
                  validUntil: '2026-12-31',
                  createdAt: new Date().toISOString().split('T')[0]
                },
                ...b.offers
              ]
            }
          : b
      )
    );
    success('Offer Published', `${offerTitle} added to shop card.`);
    setOfferTitle('');
    setOfferDesc('');
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!managedBiz) return;
    const newAnn = {
      id: `ba-${Date.now()}`,
      businessId: managedBiz.id,
      businessName: managedBiz.businessName,
      title: annTitle,
      message: annMessage,
      targetGroup: annTarget,
      notifiedCount: 165,
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
    };
    setBusinessAnnouncements((prev) => [newAnn, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-biz-${Date.now()}`,
        title: `Shop Update: ${managedBiz.businessName}`,
        message: `${annTitle} — ${annMessage}`,
        category: 'Business updates',
        timestamp: 'Just now',
        isRead: false,
        link: '/businesses'
      },
      ...prev
    ]);
    addAuditLog('Business product availability posted', 'Local Business', `${managedBiz.businessName}: ${annTitle}`);
    success('Simulated Notification Sent', 'Interested villagers notified in Business Updates feed (Separate from Official Panchayat Notices).');
    setAnnTitle('');
    setAnnMessage('');
  };

  const filtered = businesses.filter(
    (b) =>
      (catFilter === 'All' || b.category === catFilter) &&
      (b.businessName.toLowerCase().includes(search.toLowerCase()) ||
        b.ownerName.toLowerCase().includes(search.toLowerCase()) ||
        b.products.some((p) => p.name.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Local Village Business Network"
        description="Discover village shops, agri stores, dairies, CSCs & technicians. No online payment — purely local discovery & stock updates."
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#14532D]">{businesses.length} Local Businesses</span>}
        actions={
          <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
            <button onClick={() => setViewTab('directory')} className={`px-3.5 py-1.5 rounded-md text-xs font-bold ${viewTab === 'directory' ? 'bg-[#14532D] text-white' : 'text-[#64748B]'}`}>
              Village Shops ({businesses.length})
            </button>
            <button onClick={() => setViewTab('owner')} className={`px-3.5 py-1.5 rounded-md text-xs font-bold ${viewTab === 'owner' ? 'bg-[#14532D] text-white' : 'text-[#64748B]'}`}>
              Business Owner Console
            </button>
          </div>
        }
      />

      {viewTab === 'directory' ? (
        <>
          <Card>
            <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#64748B]" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search shop name, seeds, dairy, CSC..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs" />
              </div>
              <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold">
                <option value="All">All 10 Categories</option>
                {BIZ_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </CardContent>
          </Card>

          {/* Commercial Promotions Banner (Explicitly Separate from Official Panchayat Notices) */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Megaphone className="w-4 h-4 text-[#F59E0B]" />
                <span>Local Shop Availability Updates (Separate from Official Panchayat Notices)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {businessAnnouncements.slice(0, 4).map((ba) => (
                <div key={ba.id} className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-amber-950">{ba.businessName}</span>
                    <span className="text-[10px] text-amber-800 font-semibold">{ba.notifiedCount} villagers notified (Demo)</span>
                  </div>
                  <div className="font-bold text-[#0F172A]">{ba.title}</div>
                  <p className="text-[#64748B]">{ba.message}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((b) => (
              <Card key={b.id} hoverEffect>
                <SafeImage src={b.image} alt={b.businessName} ratio="16/9" className="rounded-t-xl" />
                <CardContent className="p-5 flex flex-col justify-between space-y-3 text-xs">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-bold text-[10px]">{b.category}</span>
                      <StatusBadge status={b.availabilityStatus} />
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A]">{b.businessName}</h3>
                    <div className="text-[#64748B]">Owner: <strong className="text-[#0F172A]">{b.ownerName}</strong></div>
                    <div className="space-y-1 text-[#64748B]">
                      <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#14532D]" /> {b.location}</div>
                      <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#64748B]" /> {b.openingHours}</div>
                    </div>
                    <div className="pt-1 space-y-1">
                      {b.products.slice(0, 2).map((p) => (
                        <div key={p.id} className="flex justify-between bg-[#F8FAFC] px-2.5 py-1.5 rounded border border-[#E2E8F0]">
                          <span className="truncate max-w-[65%]">{p.name}</span>
                          <span className={`font-bold ${p.inStock ? 'text-[#14532D]' : 'text-red-600'}`}>
                            {p.inStock ? 'In Stock' : 'Out'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedBiz(b)}
                    className="w-full py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold"
                  >
                    View Details & Products
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : (
        /* Business Owner Dashboard Console */
        <div className="space-y-6 text-xs">
          <Card>
            <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm text-[#0F172A]">Manage Business Profile & Stock</div>
                <p className="text-[#64748B]">Select a shop to manage products, offers & simulated villager stock alerts</p>
              </div>
              <select value={managedBizId} onChange={(e) => setManagedBizId(e.target.value)} className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-bold">
                {businesses.map((b) => <option key={b.id} value={b.id}>{b.businessName}</option>)}
              </select>
            </CardContent>
          </Card>

          {managedBiz && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Products & Stock */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Package className="w-4 h-4 text-[#14532D]" /> Products & Stock Availability</CardTitle>
                </CardHeader>
                <CardContent className="p-5 space-y-4">
                  <div className="space-y-2">
                    {managedBiz.products.map((p) => (
                      <div key={p.id} className="p-3 rounded-lg border border-[#E2E8F0] flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-[#0F172A]">{p.name}</div>
                          <div className="text-[11px] text-[#64748B]">{p.unitPriceLabel} • {p.stockNote}</div>
                        </div>
                        <button
                          onClick={() => toggleProductStock(managedBiz.id, p.id)}
                          className={`px-3 py-1 rounded-lg font-bold ${p.inStock ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-red-50 text-red-700'}`}
                        >
                          {p.inStock ? 'In Stock (Toggle)' : 'Out of Stock'}
                        </button>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddProduct} className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
                    <div className="font-bold text-[#0F172A]">Add New Product / Service</div>
                    <input required value={prodName} onChange={(e) => setProdName(e.target.value)} placeholder="e.g. Hybrid Paddy Seed 25kg Bag" className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                    <div className="grid grid-cols-2 gap-2">
                      <input value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} placeholder="Indicative price e.g. ₹1,200" className="p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                      <input value={prodStockNote} onChange={(e) => setProdStockNote(e.target.value)} placeholder="Stock note" className="p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                    </div>
                    <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">
                      <Plus className="w-3.5 h-3.5" /> Add Product
                    </button>
                  </form>
                </CardContent>
              </Card>

              {/* Offers & Availability Update */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Megaphone className="w-4 h-4 text-[#F59E0B]" /> Create Availability Update (Notifies Villagers)</CardTitle>
                  </CardHeader>
                  <CardContent className="p-5">
                    <form onSubmit={handlePostAnnouncement} className="space-y-3">
                      <input required value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="e.g. New Lot of Urea & Wheat Seeds Arrived" className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                      <textarea required rows={2} value={annMessage} onChange={(e) => setAnnMessage(e.target.value)} placeholder="Message for villagers..." className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                      <input value={annTarget} onChange={(e) => setAnnTarget(e.target.value)} placeholder="Target group" className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                      <button type="submit" className="w-full py-2.5 rounded-lg bg-[#14532D] text-white font-bold">
                        Post Update & Notify Interested Villagers (Demo)
                      </button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Tag className="w-4 h-4 text-[#14532D]" /> Create Shop Offer</CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 space-y-3">
                    <form onSubmit={handleCreateOffer} className="space-y-2.5">
                      <input required value={offerTitle} onChange={(e) => setOfferTitle(e.target.value)} placeholder="Offer title" className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                      <input required value={offerDesc} onChange={(e) => setOfferDesc(e.target.value)} placeholder="Offer details" className="w-full p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                      <button type="submit" className="px-4 py-2 rounded-lg bg-[#F59E0B] text-[#0F172A] font-extrabold">Publish Offer</button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Business Details Modal */}
      {selectedBiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 border border-[#E2E8F0] space-y-4 text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start pb-3 border-b border-[#E2E8F0]">
              <div>
                <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D] font-bold">{selectedBiz.category}</span>
                <h3 className="text-lg font-bold text-[#0F172A] mt-1">{selectedBiz.businessName}</h3>
                <div className="text-[#64748B]">Owner: {selectedBiz.ownerName} • <Phone className="w-3 h-3 inline" /> {selectedBiz.phone}</div>
              </div>
              <button onClick={() => setSelectedBiz(null)}><X className="w-5 h-5 text-[#64748B]" /></button>
            </div>
            <p className="text-[#64748B]">{selectedBiz.description}</p>
            <div className="space-y-2">
              <div className="font-bold text-[#0F172A]">Available Products & Services (No Online Checkout)</div>
              {selectedBiz.products.map((p) => (
                <div key={p.id} className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center">
                  <div>
                    <div className="font-bold text-[#0F172A]">{p.name}</div>
                    <div className="text-[11px] text-[#64748B]">{p.unitPriceLabel}</div>
                  </div>
                  <StatusBadge status={p.inStock ? 'Open Now' : 'Closed'} />
                </div>
              ))}
            </div>
            {selectedBiz.offers.length > 0 && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                <div className="font-bold text-amber-950">Current Offers:</div>
                {selectedBiz.offers.map((o) => (
                  <div key={o.id} className="mt-1"><strong>{o.title}:</strong> {o.description}</div>
                ))}
              </div>
            )}
            <div className="flex justify-end"><button onClick={() => setSelectedBiz(null)} className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold">Close</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
