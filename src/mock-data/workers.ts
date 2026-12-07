import { FieldReport, FieldWorker } from '../types';
import { demoImages } from '../assets/demoImages';

export const mockFieldWorkers: FieldWorker[] = [
  {
    id: 'fw-1',
    workerCode: 'FW-JIV-01',
    name: 'Prakash Daharwal',
    role: 'Mate',
    ward: 4,
    phone: '+91 98XXXXXX11',
    assignedSiteId: 'prj-1',
    assignedSiteName: 'CC Road Construction – Ward 03',
    todayAttendance: 'Present',
    attendanceRate: 96
  },
  {
    id: 'fw-2',
    workerCode: 'FW-JIV-02',
    name: 'Ashok Gadeshware',
    role: 'MGNREGA Labour',
    ward: 9,
    phone: '+91 98XXXXXX12',
    assignedSiteId: 'prj-6',
    assignedSiteName: 'Village Pond Renovation',
    todayAttendance: 'Present',
    attendanceRate: 92
  },
  {
    id: 'fw-3',
    workerCode: 'FW-JIV-03',
    name: 'Mamta Daharwal',
    role: 'Sanitation Worker',
    ward: 1,
    phone: '+91 98XXXXXX13',
    assignedSiteId: 'prj-11',
    assignedSiteName: 'Village Sanitation Improvement',
    todayAttendance: 'Present',
    attendanceRate: 95
  },
  {
    id: 'fw-4',
    workerCode: 'FW-JIV-04',
    name: 'Kamlesh Daharwal',
    role: 'Water Operator',
    ward: 5,
    phone: '+91 98XXXXXX14',
    assignedSiteId: 'prj-2',
    assignedSiteName: 'Drinking Water Pipeline – Ward 05',
    todayAttendance: 'Present',
    attendanceRate: 98
  },
  {
    id: 'fw-5',
    workerCode: 'FW-JIV-05',
    name: 'Vijay Yadav',
    role: 'Streetlight Technician',
    ward: 3,
    phone: '+91 98XXXXXX15',
    assignedSiteId: 'prj-7',
    assignedSiteName: 'Solar Streetlight Installation',
    todayAttendance: 'Present',
    attendanceRate: 91
  },
  {
    id: 'fw-6',
    workerCode: 'FW-JIV-06',
    name: 'Asha Gadeshware',
    role: 'MGNREGA Labour',
    ward: 9,
    phone: '+91 98XXXXXX16',
    assignedSiteId: 'prj-6',
    assignedSiteName: 'Village Pond Renovation',
    todayAttendance: 'Present',
    attendanceRate: 89
  },
  {
    id: 'fw-7',
    workerCode: 'FW-JIV-07',
    name: 'Sunil Maneshwar',
    role: 'Sanitation Worker',
    ward: 8,
    phone: '+91 98XXXXXX17',
    assignedSiteId: 'prj-3',
    assignedSiteName: 'Drainage Construction – Ward 02',
    todayAttendance: 'Absent',
    attendanceRate: 84
  },
  {
    id: 'fw-8',
    workerCode: 'FW-JIV-08',
    name: 'Manoj Patel',
    role: 'Mate',
    ward: 6,
    phone: '+91 98XXXXXX18',
    assignedSiteId: 'prj-8',
    assignedSiteName: 'Government School Boundary Wall',
    todayAttendance: 'Present',
    attendanceRate: 94
  },
  {
    id: 'fw-9',
    workerCode: 'FW-JIV-09',
    name: 'Seema Maneshwar',
    role: 'Sanitation Worker',
    ward: 2,
    phone: '+91 98XXXXXX19',
    assignedSiteId: 'prj-3',
    assignedSiteName: 'Drainage Construction – Ward 02',
    todayAttendance: 'Present',
    attendanceRate: 93
  },
  {
    id: 'fw-10',
    workerCode: 'FW-JIV-10',
    name: 'Ganesh Gadeshware',
    role: 'MGNREGA Labour',
    ward: 10,
    phone: '+91 98XXXXXX20',
    assignedSiteId: 'prj-12',
    assignedSiteName: 'Plantation and Green Village Development',
    todayAttendance: 'Leave',
    attendanceRate: 88
  }
];

const reportPhotos = [
  demoImages.projects.ccRoadAfter,
  demoImages.projects.waterTank,
  demoImages.projects.drainageChannel,
  demoImages.village.villageSchool,
  demoImages.projects.sanitationGreen,
  demoImages.projects.pondRenovation
];

export const mockFieldReports: FieldReport[] = Array.from({ length: 10 }, (_, i) => {
  const idx = i + 1;
  const siteSamples = [
    { workId: 'WRK-JIV-2026-01', title: 'CC Road Construction – Ward 03', ward: 3, summary: 'Completed 45m concrete curing and compacted side berm gravel.' },
    { workId: 'WRK-JIV-2026-02', title: 'Drinking Water Pipeline – Ward 05', ward: 5, summary: 'Pressure-tested 320m HDPE pipeline trench along Patel Mohalla.' },
    { workId: 'WRK-JIV-2026-03', title: 'Drainage Construction – Ward 02', ward: 2, summary: 'Placed 18 precast inspection slabs and cleared outlet culvert.' },
    { workId: 'WRK-JIV-2026-08', title: 'Government School Boundary Wall', ward: 6, summary: 'Completed brick pillar plastering up to 6 ft lintel level.' },
    { workId: 'WRK-JIV-2026-11', title: 'Village Sanitation Improvement', ward: 9, summary: 'Constructed 4 NADEP compost chambers with ventilation vents.' },
    { workId: 'WRK-JIV-2026-06', title: 'Village Pond Renovation', ward: 9, summary: 'Completed stone pitching and bund leveling with 26 MGNREGA workers.' }
  ];
  const sample = siteSamples[i % siteSamples.length];
  const statuses: FieldReport['verificationStatus'][] = [
    'Pending Verification',
    'Verified',
    'Verified',
    'Pending Verification',
    'Verified',
    'Needs Clarification',
    'Verified',
    'Pending Verification',
    'Verified',
    'Verified'
  ];

  const day = String(Math.max(1, 7 - (i % 6))).padStart(2, '0');

  return {
    id: `fr-${idx}`,
    workId: sample.workId,
    workTitle: sample.title,
    ward: sample.ward,
    mateName: i % 2 === 0 ? 'Prakash Daharwal' : 'Manoj Patel',
    date: `${day}/12/2026`,
    workersPresentCount: 10 + (i % 14),
    progressReported: 40 + ((i * 7) % 55),
    activitySummary: sample.summary,
    inspectionNotes: 'Cement-sand mix ratio checked on site. Safety cones deployed (Demo Inspection Log).',
    photoPreviewUrl: reportPhotos[i % reportPhotos.length],
    verificationStatus: statuses[i],
    verifiedBy: statuses[i] === 'Verified' ? 'Nitin Nagpure (Civil Engineer)' : undefined
  };
});
