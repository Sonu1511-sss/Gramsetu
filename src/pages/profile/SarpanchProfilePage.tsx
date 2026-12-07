import { useState } from 'react';
import {
  Camera,
  Building2,
  Mail,
  Phone,
  Clock,
  MapPin,
  CheckCircle2,
  History,
  Save,
  UserCheck
} from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useToast } from '../../hooks/useToast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Avatar } from '../../components/common/Avatar';

export function SarpanchProfilePage() {
  const { villageConfig, setVillageConfig, auditLogs, addAuditLog } = useDemoData();
  const { success } = useToast();
  const sp = villageConfig.sarpanchProfile;

  const [contactPhone, setContactPhone] = useState(sp.contactPhone);
  const [contactEmail, setContactEmail] = useState(sp.contactEmail);
  const [officeLocation, setOfficeLocation] = useState(sp.officeLocation);
  const [officeHours, setOfficeHours] = useState(sp.officeHours);
  const [about, setAbout] = useState(sp.about);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const nextUrl = reader.result;
        setVillageConfig((prev) => ({
          ...prev,
          sarpanchProfile: { ...prev.sarpanchProfile, avatar: nextUrl }
        }));
        addAuditLog('Updated Sarpanch profile photo', 'Sarpanch Profile', sp.fullName, sp.fullName, sp.designation);
        success('Profile Photo Updated', 'Photo preview saved in localStorage.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setVillageConfig((prev) => ({
      ...prev,
      sarpanchProfile: {
        ...prev.sarpanchProfile,
        contactPhone,
        contactEmail,
        officeLocation,
        officeHours,
        about
      }
    }));
    addAuditLog('Updated Sarpanch profile details', 'Sarpanch Profile', sp.fullName, sp.fullName, sp.designation);
    success('Profile Saved', 'Sarpanch profile details updated.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sarpanch Profile"
        description={`${sp.designation}, Gram Panchayat ${sp.gramPanchayat} • ${sp.platform}`}
        badge={
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#DCFCE7] text-[#14532D]">
            {sp.termLabel}
          </span>
        }
      />

      {/* Top Identity Summary Card */}
      <Card>
        <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative w-24 h-24 shrink-0">
              <Avatar
                src={sp.avatar}
                name={sp.fullName}
                size="detail"
                className="rounded-xl"
              />
              <label
                className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white flex items-center justify-center cursor-pointer shadow-xs transition-colors"
                title="Upload profile photo preview"
              >
                <Camera className="w-3.5 h-3.5" />
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-semibold text-[#0F172A]">{sp.fullName}</h2>
                <StatusBadge status="Active" />
              </div>
              <div className="text-xs font-medium text-[#166534]">
                {sp.designation} • Gram Panchayat {sp.gramPanchayat}
              </div>
              <div className="text-xs text-[#64748B]">
                {villageConfig.block}, {villageConfig.district} ({villageConfig.state}) • {sp.platform}
              </div>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#DCFCE7]/50 text-xs font-medium text-[#0F172A] cursor-pointer shrink-0 transition-colors">
            <Camera className="w-3.5 h-3.5 text-[#14532D]" />
            <span>Change Photo Preview</span>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Contact, Office & About */}
        <div className="lg:col-span-7 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <UserCheck className="w-4 h-4 text-[#14532D]" />
                <span>Contact, Office & About Sarpanch</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 sm:p-6">
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-[#64748B] mb-1">Full Name</label>
                    <input
                      disabled
                      value={sp.fullName}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-[#64748B] mb-1">Designation & Panchayat</label>
                    <input
                      disabled
                      value={`${sp.designation}, Gram Panchayat ${sp.gramPanchayat}`}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-[#0F172A] mb-1 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#14532D]" /> Contact Phone (Demo / Optional)
                    </label>
                    <input
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Not provided (Demo)"
                      className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A]"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-[#0F172A] mb-1 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#14532D]" /> Official Demo Email
                    </label>
                    <input
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Demo email"
                      className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-[#0F172A] mb-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#14532D]" /> Office Location
                    </label>
                    <input
                      value={officeLocation}
                      onChange={(e) => setOfficeLocation(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A]"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-[#0F172A] mb-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#14532D]" /> Office Hours (Demo)
                    </label>
                    <input
                      value={officeHours}
                      onChange={(e) => setOfficeHours(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-medium text-[#0F172A] mb-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#14532D]" /> About Sarpanch
                  </label>
                  <textarea
                    rows={3}
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] leading-relaxed"
                  />
                </div>

                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[11px] text-[#64748B]">
                    Developed by {sp.developedBy} • Stored in browser localStorage
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-semibold transition-colors"
                  >
                    <Save className="w-3.5 h-3.5" /> Save Profile
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Responsibilities & Recent Activities */}
        <div className="lg:col-span-5 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Assigned Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-2.5 text-xs">
              {sp.responsibilities.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                  <span className="text-[#0F172A]">{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <History className="w-4 h-4 text-[#14532D]" />
                <span>Recent Activities (Demo Log)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-[#F1F5F9] text-xs">
              {auditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="px-5 py-3 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#0F172A]">{log.action}</span>
                    <span className="text-[10px] text-[#64748B] shrink-0">{log.timestamp}</span>
                  </div>
                  <div className="text-[11px] text-[#64748B] truncate">{log.details}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
