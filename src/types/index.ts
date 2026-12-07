export type UserRole =
  | 'super_admin'
  | 'sarpanch'
  | 'up_sarpanch'
  | 'panch'
  | 'secretary'
  | 'sahayak_secretary'
  | 'gram_rojgar_sahayak'
  | 'kotwar'
  | 'mate'
  | 'citizen'
  | 'student'
  | 'farmer'
  | 'professional'
  | 'business_owner'
  | 'block_officer';

export interface DemoRoleMeta {
  role: UserRole;
  label: string;
  labelHindi: string;
  description: string;
  badge: string;
  category: 'Administration' | 'Field & Delivery' | 'Community' | 'Oversight';
}

export interface User {
  id: string;
  name: string;
  nameHindi: string;
  mobile: string;
  role: UserRole;
  designation: string;
  designationHindi: string;
  ward?: number;
  avatar: string;
  panchayatName: string;
  district: string;
  state: string;
  email?: string;
}

export interface Citizen {
  id: string;
  photo: string;
  fullName: string;
  fullNameHindi?: string;
  mobile: string;
  wardNumber: number;
  occupation:
    | 'Farmer'
    | 'Student'
    | 'Business Owner'
    | 'Professional'
    | 'Daily Wage Worker'
    | 'Homemaker'
    | 'Government Employee'
    | 'Artisan';
  education: 'Primary' | 'High School' | 'Higher Secondary' | 'Graduate' | 'Post Graduate' | 'Diploma / ITI';
  householdRef: string;
  registrationDate: string;
  verificationStatus: 'Verified' | 'Pending' | 'Needs Update';
  gender: 'Male' | 'Female' | 'Other';
  age: number;
}

export interface Household {
  id: string;
  householdRef: string;
  headOfFamily: string;
  wardNumber: number;
  memberCount: number;
  rationCategory: 'APL' | 'BPL' | 'Antyodaya';
  houseType: 'Pucca' | 'Semi-Pucca' | 'Kutcha';
  tapWaterConnection: boolean;
  electricityConnection: boolean;
  toiletFacility: boolean;
  mobile: string;
  address: string;
}

export interface WardInfo {
  id: string;
  wardNumber: number;
  wardName: string;
  panchName: string;
  panchContact: string;
  population: number;
  households: number;
  activeProjects: number;
  openComplaints: number;
  streetLights: number;
  waterPoints: number;
}

export interface PanchayatMember {
  id: string;
  name: string;
  nameHindi: string;
  designation: string;
  designationHindi: string;
  category: 'Elected' | 'Administrative' | 'Field Staff';
  role: UserRole;
  ward?: number;
  contact: string;
  email?: string;
  photo: string;
  attendanceRate: number;
  status: 'active' | 'on_leave' | 'inactive';
  responsibilities: string[];
  assignedProjectsCount: number;
  joinedDate: string;
  qualification?: string;
  address?: string;
}

export type AnnouncementCategory =
  | 'General announcements'
  | 'Emergency notices'
  | 'Gram Sabha'
  | 'Government schemes'
  | 'Agriculture updates'
  | 'Health camps'
  | 'Education updates'
  | 'Water supply'
  | 'Electricity'
  | 'Village events';

export type TargetAudienceType =
  | 'All villagers'
  | 'Selected wards'
  | 'Farmers'
  | 'Students'
  | 'Professionals'
  | 'Business owners'
  | 'Women and SHG members';

export type NotificationChannelType =
  | 'In-app'
  | 'WhatsApp'
  | 'SMS'
  | 'Push notification'
  | 'Kotwar-assisted delivery';

export type AnnouncementWorkflowStatus =
  | 'Draft'
  | 'Review'
  | 'Approved'
  | 'Published'
  | 'Delivered'
  | 'Acknowledged';

export interface Notice {
  id: string;
  title: string;
  titleHindi: string;
  category: AnnouncementCategory;
  description: string;
  publishDate: string;
  validUntil: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetAudience: TargetAudienceType;
  selectedWards: number[];
  channels: NotificationChannelType[];
  workflowStatus: AnnouncementWorkflowStatus;
  attachmentName?: string;
  attachmentSize?: string;
  isRead?: boolean;
  author: string;
  authorRole: string;
  deliveryStats: {
    targetedHouseholds: number;
    deliveredCount: number;
    acknowledgedCount: number;
    kotwarAssigned?: string;
  };
}

export type ComplaintCategory =
  | 'Road'
  | 'Water supply'
  | 'Drainage'
  | 'Streetlight'
  | 'Cleanliness'
  | 'Waste management'
  | 'Electricity'
  | 'Ration'
  | 'Public infrastructure'
  | 'Other';

export type ComplaintPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type ComplaintStatus =
  | 'Submitted'
  | 'Acknowledged'
  | 'Assigned'
  | 'Inspected'
  | 'In Progress'
  | 'Action Taken'
  | 'Resolved'
  | 'Closed'
  | 'Reopened';

export interface ComplaintTimeline {
  id: string;
  status: ComplaintStatus | string;
  timestamp: string;
  note: string;
  updatedBy: string;
}

export interface Complaint {
  id: string; // e.g., GPJ-2026-00101
  citizenName: string;
  citizenMobile: string;
  ward: number;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  title: string;
  description: string;
  location: string;
  photoUrl?: string;
  resolvedPhotoUrl?: string;
  submittedDate: string;
  expectedResolutionDate: string;
  assignedOfficerName: string;
  assignedOfficerDesignation: string;
  escalatedTo?: string;
  departmentReferral?: string;
  remarks?: string;
  timeline: ComplaintTimeline[];
  citizenFeedback?: {
    rating: number;
    comment: string;
    submittedAt: string;
  };
}

export interface GramSabhaMeeting {
  id: string;
  title: string;
  titleHindi: string;
  meetingType: 'Regular Gram Sabha' | 'Special Gram Sabha' | 'Panchayat Standing Committee' | 'Social Audit';
  date: string;
  time: string;
  venue: string;
  status: 'upcoming' | 'completed' | 'draft';
  chairperson: string;
  secretary: string;
  quorumRequired: number;
  actualAttendance?: number;
  agenda: {
    id: string;
    order: number;
    title: string;
    description: string;
    proposedBy: string;
  }[];
  discussionPoints: string[];
  resolutions: {
    id: string;
    resolutionNumber: string;
    title: string;
    decision: 'Passed Unanimously' | 'Passed by Majority' | 'Deferred' | 'Rejected';
    responsiblePerson: string;
    deadline: string;
    status: 'In Progress' | 'Implemented' | 'Pending';
  }[];
  actionItems: {
    id: string;
    task: string;
    assignedTo: string;
    deadline: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'Open' | 'In Progress' | 'Completed';
  }[];
  minutesSummary?: string;
  documentName?: string;
  attendeesList?: {
    id: string;
    name: string;
    ward: number;
    role: string;
    attended: boolean;
  }[];
}

export interface Scheme {
  id: string;
  code: string;
  name: string;
  nameHindi: string;
  category:
    | 'Housing'
    | 'Agriculture'
    | 'Health'
    | 'Pension'
    | 'Employment'
    | 'Scholarship'
    | 'Women Welfare'
    | 'Education'
    | 'Rural Development';
  department: string;
  description: string;
  benefits: string;
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  applicationProcess: string;
  officialPortalUrl: string;
  enrolledBeneficiaries: number;
  pendingApplications: number;
  sanctionedAmount: string;
  deadlineDate?: string;
  isNew?: boolean;
  isDemoContent: boolean;
}

export type ProjectCategory =
  | 'Road construction'
  | 'Water supply'
  | 'Drainage'
  | 'Streetlight installation'
  | 'School development'
  | 'Anganwadi development'
  | 'Community buildings'
  | 'Sanitation'
  | 'Public infrastructure';

export type ProjectStatus =
  | 'Pending Approval'
  | 'Work Order Issued'
  | 'In Progress'
  | 'Inspection'
  | 'Completed'
  | 'Delayed';

export interface ProjectTimelineItem {
  id: string;
  stage: string;
  date: string;
  completed: boolean;
  remarks?: string;
  officer?: string;
}

export interface Project {
  id: string;
  workId: string;
  title: string;
  titleHindi: string;
  category: ProjectCategory;
  ward: number;
  location: string;
  scheme: string;
  implementingAgency: string;
  financialYear: string;
  estimatedCost: number;
  sanctionedAmount: number;
  releasedAmount: number;
  spentAmount: number;
  progress: number;
  startDate: string;
  completionDate: string;
  status: ProjectStatus;
  description: string;
  supervisor: string;
  workersEngaged: number;
  beneficiariesCount: number;
  beforePhoto: string;
  afterPhoto: string;
  timeline: ProjectTimelineItem[];
  supportingDocuments: string[];
  approvalOrderNo: string;
}

export interface FieldWorker {
  id: string;
  workerCode: string;
  name: string;
  role: 'Mate' | 'Sanitation Worker' | 'Water Operator' | 'Streetlight Technician' | 'MGNREGA Labour';
  ward: number;
  phone: string;
  assignedSiteId: string;
  assignedSiteName: string;
  todayAttendance: 'Present' | 'Absent' | 'Leave';
  attendanceRate: number;
}

export interface FieldReport {
  id: string;
  workId: string;
  workTitle: string;
  ward: number;
  mateName: string;
  date: string;
  workersPresentCount: number;
  progressReported: number;
  activitySummary: string;
  inspectionNotes: string;
  photoPreviewUrl: string;
  verificationStatus: 'Pending Verification' | 'Verified' | 'Needs Clarification';
  verifiedBy?: string;
}

export interface PanchayatDocument {
  id: string;
  documentName: string;
  category:
    | 'Official notices'
    | 'Gram Sabha records'
    | 'Meeting minutes'
    | 'Development documents'
    | 'Financial reports'
    | 'Sanction documents'
    | 'Inspection reports'
    | 'Completion reports';
  uploadedBy: string;
  uploadedRole: string;
  date: string;
  fileSize: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'IMAGE';
  version: string;
  verificationStatus: 'Verified' | 'Pending Review';
  visibility: 'Public' | 'Private';
  description?: string;
}

export type DirectoryCategory =
  | 'Schools'
  | 'Colleges'
  | 'Hospitals'
  | 'Health centers'
  | 'Anganwadi centers'
  | 'Police stations'
  | 'Panchayat offices'
  | 'Banks'
  | 'CSC centers'
  | 'MP Online centers'
  | 'Agriculture stores'
  | 'Emergency services';

export interface VillageDirectoryEntry {
  id: string;
  name: string;
  category: DirectoryCategory;
  ward: number;
  address: string;
  contact: string;
  openingHours: string;
  description: string;
  inchargeName?: string;
}

export type ProfessionalCategory =
  | 'Software Engineers'
  | 'Doctors'
  | 'Teachers'
  | 'Civil Engineers'
  | 'Lawyers'
  | 'Government Employees'
  | 'Entrepreneurs'
  | 'Defence Professionals'
  | 'Chartered Accountants'
  | 'Electricians'
  | 'Other Professionals';

export interface ProfessionalProfile {
  id: string;
  fullName: string;
  photo: string;
  profession: ProfessionalCategory;
  title: string;
  organization: string;
  education: string;
  currentCity: string;
  nativeWard: number;
  experienceYears: number;
  skills: string[];
  mentorshipAvailable: boolean;
  bio: string;
  sampleEmail: string;
}

export interface MentorshipRequest {
  id: string;
  studentName: string;
  studentWard: number;
  studentEducation: string;
  mentorId: string;
  mentorName: string;
  mentorProfession: string;
  requestType: 'Career Guidance' | 'Contact Request';
  topic: string;
  message: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  createdAt: string;
  mentorReply?: string;
}

export type BusinessCategory =
  | 'Kirana stores'
  | 'Agriculture stores'
  | 'Medical stores'
  | 'Dairy businesses'
  | 'CSC centers'
  | 'MP Online centers'
  | 'Local vendors'
  | 'Repair services'
  | 'Electricians'
  | 'Plumbers';

export interface BusinessProduct {
  id: string;
  name: string;
  unitPriceLabel: string;
  category: string;
  inStock: boolean;
  stockNote: string;
}

export interface BusinessOffer {
  id: string;
  title: string;
  description: string;
  validUntil: string;
  createdAt: string;
}

export interface LocalBusiness {
  id: string;
  businessName: string;
  ownerName: string;
  category: BusinessCategory;
  ward: number;
  location: string;
  openingHours: string;
  image: string;
  phone: string;
  availabilityStatus: 'Open Now' | 'Closed' | 'By Appointment';
  description: string;
  products: BusinessProduct[];
  offers: BusinessOffer[];
}

export interface BusinessAnnouncement {
  id: string;
  businessId: string;
  businessName: string;
  title: string;
  message: string;
  targetGroup: string;
  notifiedCount: number;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Development Works' | 'Gram Sabha' | 'Village Heritage' | 'Community Events' | 'Agriculture';
  imageUrl: string;
  date: string;
  ward?: number;
  caption: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category:
    | 'Government notices'
    | 'Complaint updates'
    | 'Meeting reminders'
    | 'Scheme updates'
    | 'Business updates'
    | 'Mentorship requests';
  timestamp: string;
  isRead: boolean;
  link?: string;
  smsPreview?: string;
  whatsappPreview?: string;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  module: string;
  details: string;
  userName: string;
  userRole: string;
  timestamp: string;
}

export interface RolePermissionEntry {
  role: UserRole;
  label: string;
  modules: string[];
  canApprove: boolean;
  canEditRecords: boolean;
  canManageUsers: boolean;
  scopeDescription: string;
}

export interface VillageProfile {
  name: string;
  gramPanchayat: string;
  block: string;
  district: string;
  state: string;
  pincode: string;
  sarpanchName: string;
  secretaryName: string;
  totalPopulation: number;
  totalHouseholds: number;
  malePopulation: number;
  femalePopulation: number;
  childrenPopulation: number;
  seniorCitizens: number;
  totalWards: number;
  literacyRate: number;
  bplHouseholds: number;
  facilities: {
    schools: number;
    anganwadiCentres: number;
    subHealthCentre: number;
    veterinaryClinic: number;
    communityHalls: number;
    waterTanks: number;
    tubeWells: number;
    pavedRoadKm: number;
    streetLights: number;
    wasteSegregationSheds: number;
  };
  landUse: {
    agriculturalLandAcres: number;
    forestCoverAcres: number;
    residentialAcres: number;
    waterBodiesAcres: number;
  };
  wardDetails: {
    wardNumber: number;
    wardName: string;
    panchName: string;
    households: number;
    population: number;
    activeProjects: number;
    openComplaints: number;
  }[];
}
