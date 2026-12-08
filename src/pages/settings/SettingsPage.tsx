import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Palette, Globe, User, RotateCcw, Save, Bell } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { useToast } from '../../hooks/useToast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { Avatar } from '../../components/common/Avatar';
import { SafeImage } from '../../components/common/SafeImage';

export function SettingsPage() {
  const { villageConfig, setVillageConfig, resetDemoData, addAuditLog } = useDemoData();
  const { currentUser } = useAuth();
  const { lang, changeLanguage } = useLanguage();
  const { success } = useToast();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'branding' | 'profile' | 'prefs'>('branding');
  const [confirmReset, setConfirmReset] = useState(false);

  // Editable centralized village config states
  const [websiteName, setWebsiteName] = useState(villageConfig.websiteName);
  const [subtitle, setSubtitle] = useState(villageConfig.subtitle);
  const [tagline, setTagline] = useState(villageConfig.tagline);
  const [district, setDistrict] = useState(villageConfig.district);
  const [stateName, setStateName] = useState(villageConfig.state);
  const [block, setBlock] = useState(villageConfig.block);
  const [phone, setPhone] = useState(villageConfig.phone);
  const [email, setEmail] = useState(villageConfig.email);
  const [logoText, setLogoText] = useState(villageConfig.logoText);
  const [heroBannerUrl, setHeroBannerUrl] = useState(villageConfig.heroBannerUrl);

  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    setVillageConfig((prev) => ({
      ...prev,
      websiteName,
      gramPanchayatName: websiteName,
      subtitle,
      tagline,
      district,
      state: stateName,
      block,
      phone,
      email,
      logoText,
      heroBannerUrl
    }));
    addAuditLog('Updated village branding & config', 'Settings', `${websiteName} (${district}, ${stateName})`);
    success('Village Branding Updated', 'All sidebars, public pages, and headers updated immediately!');
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setHeroBannerUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Village Branding & System Settings"
        description="Centralized village configuration (name, logo, banner, district, contact details, language) & Reset Demo Data"
        actions={
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        }
      />

      <div className="flex gap-2 flex-wrap">
        {([
          { id: 'branding', label: 'Village Branding & Contact', icon: Building2 },
          { id: 'profile', label: 'Active User Profile', icon: User },
          { id: 'prefs', label: 'Language, Theme & Alerts', icon: Palette }
        ] as const).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold ${
                tab === item.id ? 'bg-[#14532D] text-white' : 'bg-white border border-[#E2E8F0] text-[#64748B]'
              }`}
            >
              <Icon className="w-4 h-4" /> {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'branding' && (
        <Card className="max-w-3xl">
          <CardHeader>
            <CardTitle>Centralized Village Configuration (Multi-Village Demo Ready)</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSaveBranding} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Website / Gram Panchayat Name</label>
                  <input value={websiteName} onChange={(e) => setWebsiteName(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Logo Monogram</label>
                  <input maxLength={4} value={logoText} onChange={(e) => setLogoText(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-semibold uppercase" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Subtitle</label>
                  <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Tagline</label>
                  <input value={tagline} onChange={(e) => setTagline(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Block / Tehsil</label>
                  <input value={block} onChange={(e) => setBlock(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">District</label>
                  <input value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">State</label>
                  <input value={stateName} onChange={(e) => setStateName(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Contact Phone</label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Contact Email</label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Hero Banner Preview</label>
                <SafeImage src={heroBannerUrl} alt="Banner Preview" ratio="16/9" className="h-32 rounded-lg border border-[#E2E8F0] mb-2" />
                <input type="file" accept="image/*" onChange={handleBannerUpload} className="text-[11px]" />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold">
                <Save className="w-4 h-4" /> Save Village Branding
              </button>
            </form>
          </CardContent>
        </Card>
      )}

      {tab === 'profile' && (
        <Card className="max-w-2xl">
          <CardContent className="p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <Avatar
                  src={currentUser.role === 'sarpanch' ? villageConfig.sarpanchProfile.avatar : currentUser.avatar}
                  name={currentUser.role === 'sarpanch' ? villageConfig.sarpanchProfile.fullName : currentUser.name}
                  size="card"
                  className="rounded-xl"
                />
                <div>
                  <div className="text-lg font-semibold text-[#0F172A]">
                    {currentUser.role === 'sarpanch' ? villageConfig.sarpanchProfile.fullName : currentUser.name}
                  </div>
                  <div className="text-[#166534] font-medium">
                    {currentUser.role === 'sarpanch'
                      ? `${villageConfig.sarpanchProfile.designation}, Gram Panchayat ${villageConfig.sarpanchProfile.gramPanchayat}`
                      : currentUser.designation}
                  </div>
                  <div className="text-[#64748B] mt-0.5">
                    {villageConfig.websiteName} • {villageConfig.sarpanchProfile.platform}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className="px-3.5 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-semibold"
              >
                Open Full Sarpanch Profile
              </button>
            </div>
          </CardContent>
        </Card>
      )}

      {tab === 'prefs' && (
        <Card className="max-w-2xl">
          <CardContent className="p-6 space-y-5 text-xs">
            <div>
              <div className="font-bold text-sm text-[#0F172A] flex items-center gap-2 mb-2"><Globe className="w-4 h-4 text-[#14532D]" /> Interface Language</div>
              <div className="flex gap-3">
                <button
                  onClick={() => { changeLanguage('en'); success('Language Switched', 'English interface active'); }}
                  className={`px-4 py-2 rounded-lg font-bold ${lang === 'en' ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0]'}`}
                >
                  English
                </button>
                <button
                  onClick={() => { changeLanguage('hi'); success('भाषा बदली गई', 'हिंदी इंटरफ़ेस सक्रिय'); }}
                  className={`px-4 py-2 rounded-lg font-bold ${lang === 'hi' ? 'bg-[#14532D] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0]'}`}
                >
                  हिंदी (Hindi)
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <div className="font-bold text-sm text-[#0F172A] flex items-center gap-2 mb-2"><Bell className="w-4 h-4 text-[#14532D]" /> Active Government Theme Palette</div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#14532D]" title="Primary #14532D" />
                <span className="w-8 h-8 rounded-lg bg-[#166534]" title="Secondary #166534" />
                <span className="w-8 h-8 rounded-lg bg-[#F59E0B]" title="Accent #F59E0B" />
                <span className="w-8 h-8 rounded-lg bg-[#DCFCE7] border border-[#E2E8F0]" title="Light Green #DCFCE7" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <ConfirmDialog
        isOpen={confirmReset}
        title="Reset All Demo Data?"
        message="This restores all citizens, complaints, projects, notices, and custom village branding in localStorage back to initial demonstration values."
        confirmLabel="Reset Everything"
        variant="primary"
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
          success('Demo Data Restored', 'All datasets reset to initial sample state.');
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
}
