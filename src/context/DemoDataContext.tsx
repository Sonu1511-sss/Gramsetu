import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  AppNotification,
  AuditLogEntry,
  BusinessAnnouncement,
  Citizen,
  Complaint,
  FieldReport,
  FieldWorker,
  GalleryItem,
  GramSabhaMeeting,
  Household,
  LocalBusiness,
  MentorshipRequest,
  Notice,
  PanchayatDocument,
  PanchayatMember,
  ProfessionalProfile,
  Project,
  RolePermissionEntry,
  Scheme,
  VillageDirectoryEntry,
  WardInfo
} from '../types';
import { defaultVillageConfig, VillageConfig } from '../config/villageConfig';
import { mockCitizens, mockHouseholds, mockWards } from '../mock-data/wardsAndCitizens';
import { mockMembers } from '../mock-data/members';
import { mockNotices } from '../mock-data/notices';
import { mockComplaints } from '../mock-data/complaints';
import { mockMeetings } from '../mock-data/meetings';
import { mockSchemes } from '../mock-data/schemes';
import { mockProjects } from '../mock-data/projects';
import { mockFieldReports, mockFieldWorkers } from '../mock-data/workers';
import { mockDocuments } from '../mock-data/documents';
import {
  mockAuditLogs,
  mockBusinessAnnouncements,
  mockBusinesses,
  mockDirectoryEntries,
  mockGalleryItems,
  mockMentorshipRequests,
  mockProfessionals
} from '../mock-data/ecosystem';
import { mockNotifications } from '../mock-data/notifications';
import { initialRolePermissions } from '../mock-data/users';

const STORAGE_PREFIX = 'gpj_demo_v4_';

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore corrupted storage
  }
  return fallback;
}

function saveState<T>(key: string, value: T) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // ignore storage quota errors in demo mode
  }
}

interface DemoDataContextValue {
  villageConfig: VillageConfig;
  setVillageConfig: React.Dispatch<React.SetStateAction<VillageConfig>>;
  wards: WardInfo[];
  setWards: React.Dispatch<React.SetStateAction<WardInfo[]>>;
  citizens: Citizen[];
  setCitizens: React.Dispatch<React.SetStateAction<Citizen[]>>;
  households: Household[];
  setHouseholds: React.Dispatch<React.SetStateAction<Household[]>>;
  members: PanchayatMember[];
  setMembers: React.Dispatch<React.SetStateAction<PanchayatMember[]>>;
  notices: Notice[];
  setNotices: React.Dispatch<React.SetStateAction<Notice[]>>;
  complaints: Complaint[];
  setComplaints: React.Dispatch<React.SetStateAction<Complaint[]>>;
  meetings: GramSabhaMeeting[];
  setMeetings: React.Dispatch<React.SetStateAction<GramSabhaMeeting[]>>;
  schemes: Scheme[];
  setSchemes: React.Dispatch<React.SetStateAction<Scheme[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  fieldWorkers: FieldWorker[];
  setFieldWorkers: React.Dispatch<React.SetStateAction<FieldWorker[]>>;
  fieldReports: FieldReport[];
  setFieldReports: React.Dispatch<React.SetStateAction<FieldReport[]>>;
  documents: PanchayatDocument[];
  setDocuments: React.Dispatch<React.SetStateAction<PanchayatDocument[]>>;
  directory: VillageDirectoryEntry[];
  setDirectory: React.Dispatch<React.SetStateAction<VillageDirectoryEntry[]>>;
  professionals: ProfessionalProfile[];
  setProfessionals: React.Dispatch<React.SetStateAction<ProfessionalProfile[]>>;
  mentorshipRequests: MentorshipRequest[];
  setMentorshipRequests: React.Dispatch<React.SetStateAction<MentorshipRequest[]>>;
  businesses: LocalBusiness[];
  setBusinesses: React.Dispatch<React.SetStateAction<LocalBusiness[]>>;
  businessAnnouncements: BusinessAnnouncement[];
  setBusinessAnnouncements: React.Dispatch<React.SetStateAction<BusinessAnnouncement[]>>;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  auditLogs: AuditLogEntry[];
  addAuditLog: (action: string, module: string, details: string, userName?: string, userRole?: string) => void;
  rolePermissions: RolePermissionEntry[];
  setRolePermissions: React.Dispatch<React.SetStateAction<RolePermissionEntry[]>>;
  resetDemoData: () => void;
}

const DemoDataContext = createContext<DemoDataContextValue | undefined>(undefined);

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [villageConfig, setVillageConfig] = useState<VillageConfig>(() => loadState('villageConfig', defaultVillageConfig));
  const [wards, setWards] = useState<WardInfo[]>(() => loadState('wards', mockWards));
  const [citizens, setCitizens] = useState<Citizen[]>(() => loadState('citizens', mockCitizens));
  const [households, setHouseholds] = useState<Household[]>(() => loadState('households', mockHouseholds));
  const [members, setMembers] = useState<PanchayatMember[]>(() => loadState('members', mockMembers));
  const [notices, setNotices] = useState<Notice[]>(() => loadState('notices', mockNotices));
  const [complaints, setComplaints] = useState<Complaint[]>(() => loadState('complaints', mockComplaints));
  const [meetings, setMeetings] = useState<GramSabhaMeeting[]>(() => loadState('meetings', mockMeetings));
  const [schemes, setSchemes] = useState<Scheme[]>(() => loadState('schemes', mockSchemes));
  const [projects, setProjects] = useState<Project[]>(() => loadState('projects', mockProjects));
  const [fieldWorkers, setFieldWorkers] = useState<FieldWorker[]>(() => loadState('fieldWorkers', mockFieldWorkers));
  const [fieldReports, setFieldReports] = useState<FieldReport[]>(() => loadState('fieldReports', mockFieldReports));
  const [documents, setDocuments] = useState<PanchayatDocument[]>(() => loadState('documents', mockDocuments));
  const [directory, setDirectory] = useState<VillageDirectoryEntry[]>(() => loadState('directory', mockDirectoryEntries));
  const [professionals, setProfessionals] = useState<ProfessionalProfile[]>(() => loadState('professionals', mockProfessionals));
  const [mentorshipRequests, setMentorshipRequests] = useState<MentorshipRequest[]>(() => loadState('mentorshipRequests', mockMentorshipRequests));
  const [businesses, setBusinesses] = useState<LocalBusiness[]>(() => loadState('businesses', mockBusinesses));
  const [businessAnnouncements, setBusinessAnnouncements] = useState<BusinessAnnouncement[]>(() => loadState('businessAnnouncements', mockBusinessAnnouncements));
  const [gallery, setGallery] = useState<GalleryItem[]>(() => loadState('gallery', mockGalleryItems));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => loadState('notifications', mockNotifications));
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => loadState('auditLogs', mockAuditLogs));
  const [rolePermissions, setRolePermissions] = useState<RolePermissionEntry[]>(() => loadState('rolePermissions', initialRolePermissions));

  useEffect(() => saveState('villageConfig', villageConfig), [villageConfig]);
  useEffect(() => saveState('wards', wards), [wards]);
  useEffect(() => saveState('citizens', citizens), [citizens]);
  useEffect(() => saveState('households', households), [households]);
  useEffect(() => saveState('members', members), [members]);
  useEffect(() => saveState('notices', notices), [notices]);
  useEffect(() => saveState('complaints', complaints), [complaints]);
  useEffect(() => saveState('meetings', meetings), [meetings]);
  useEffect(() => saveState('schemes', schemes), [schemes]);
  useEffect(() => saveState('projects', projects), [projects]);
  useEffect(() => saveState('fieldWorkers', fieldWorkers), [fieldWorkers]);
  useEffect(() => saveState('fieldReports', fieldReports), [fieldReports]);
  useEffect(() => saveState('documents', documents), [documents]);
  useEffect(() => saveState('directory', directory), [directory]);
  useEffect(() => saveState('professionals', professionals), [professionals]);
  useEffect(() => saveState('mentorshipRequests', mentorshipRequests), [mentorshipRequests]);
  useEffect(() => saveState('businesses', businesses), [businesses]);
  useEffect(() => saveState('businessAnnouncements', businessAnnouncements), [businessAnnouncements]);
  useEffect(() => saveState('gallery', gallery), [gallery]);
  useEffect(() => saveState('notifications', notifications), [notifications]);
  useEffect(() => saveState('auditLogs', auditLogs), [auditLogs]);
  useEffect(() => saveState('rolePermissions', rolePermissions), [rolePermissions]);

  const addAuditLog = (
    action: string,
    module: string,
    details: string,
    userName = 'Demo User',
    userRole = 'System'
  ) => {
    let activeName = userName;
    let activeRole = userRole;
    try {
      const storedUser = localStorage.getItem('gpj_demo_current_user_v3');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        if (parsed?.name) activeName = parsed.name;
        if (parsed?.designation) activeRole = parsed.designation;
      }
    } catch {
      // ignore
    }

    const now = new Date();
    const dPart = now.toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    const tPart = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).toUpperCase();
    const stamp = `${dPart} ${tPart}`;

    const entry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      action,
      module,
      details,
      userName: activeName,
      userRole: activeRole,
      timestamp: stamp
    };

    setAuditLogs((prev) => [entry, ...prev]);
  };

  const resetDemoData = () => {
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith(STORAGE_PREFIX)) {
        localStorage.removeItem(k);
      }
    });
    setVillageConfig(defaultVillageConfig);
    setWards(mockWards);
    setCitizens(mockCitizens);
    setHouseholds(mockHouseholds);
    setMembers(mockMembers);
    setNotices(mockNotices);
    setComplaints(mockComplaints);
    setMeetings(mockMeetings);
    setSchemes(mockSchemes);
    setProjects(mockProjects);
    setFieldWorkers(mockFieldWorkers);
    setFieldReports(mockFieldReports);
    setDocuments(mockDocuments);
    setDirectory(mockDirectoryEntries);
    setProfessionals(mockProfessionals);
    setMentorshipRequests(mockMentorshipRequests);
    setBusinesses(mockBusinesses);
    setBusinessAnnouncements(mockBusinessAnnouncements);
    setGallery(mockGalleryItems);
    setNotifications(mockNotifications);
    setAuditLogs(mockAuditLogs);
    setRolePermissions(initialRolePermissions);
  };

  return (
    <DemoDataContext.Provider
      value={{
        villageConfig,
        setVillageConfig,
        wards,
        setWards,
        citizens,
        setCitizens,
        households,
        setHouseholds,
        members,
        setMembers,
        notices,
        setNotices,
        complaints,
        setComplaints,
        meetings,
        setMeetings,
        schemes,
        setSchemes,
        projects,
        setProjects,
        fieldWorkers,
        setFieldWorkers,
        fieldReports,
        setFieldReports,
        documents,
        setDocuments,
        directory,
        setDirectory,
        professionals,
        setProfessionals,
        mentorshipRequests,
        setMentorshipRequests,
        businesses,
        setBusinesses,
        businessAnnouncements,
        setBusinessAnnouncements,
        gallery,
        setGallery,
        notifications,
        setNotifications,
        auditLogs,
        addAuditLog,
        rolePermissions,
        setRolePermissions,
        resetDemoData
      }}
    >
      {children}
    </DemoDataContext.Provider>
  );
}

export function useDemoData() {
  const ctx = useContext(DemoDataContext);
  if (!ctx) {
    throw new Error('useDemoData must be used inside DemoDataProvider');
  }
  return ctx;
}
