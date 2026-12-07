import { Complaint, ComplaintCategory, ComplaintPriority, ComplaintStatus } from '../types';
import { demoImages } from '../assets/demoImages';

const complaintTemplates: {
  title: string;
  description: string;
  category: ComplaintCategory;
  location: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  photoUrl: string;
  resolvedPhotoUrl?: string;
}[] = [
  {
    title: 'Ward 03 Main Road Par Gadda aur Jal Bharav',
    description:
      'Ward 03 ke mukhya marg par gadda hone se barsat aur nali ka pani bhar raha hai. School jane wale bachchon aur kisanon ko aawajahi mein dikkat ho rahi hai.',
    category: 'Road',
    location: 'Main Road, Ward 03',
    priority: 'High',
    status: 'In Progress',
    photoUrl: demoImages.complaints.roadPuddle,
    resolvedPhotoUrl: demoImages.projects.ccRoadAfter
  },
  {
    title: 'Ward 05 Handpump Kharab Hone ki Shikayat',
    description:
      'Patel Mohalla chowk ka handpump 5 din se kharab hai aur pani nahi nikal raha. Garmi aur rozmarra ke liye peene ke pani ki samasya ho rahi hai.',
    category: 'Water supply',
    location: 'Patel Mohalla Handpump, Ward 05',
    priority: 'Urgent',
    status: 'Assigned',
    photoUrl: demoImages.complaints.handpump,
    resolvedPhotoUrl: demoImages.projects.waterTank
  },
  {
    title: 'Ward 02 Nali Safai na Hone se Gandagi',
    description:
      'Shanti Nagar ki pakki nali mein mitti aur kachra jamne se ganda pani sadak par beh raha hai aur machhar badh rahe hain.',
    category: 'Drainage',
    location: 'Shanti Nagar Lane, Ward 02',
    priority: 'High',
    status: 'Inspected',
    photoUrl: demoImages.complaints.drainage,
    resolvedPhotoUrl: demoImages.projects.drainageChannel
  },
  {
    title: 'Ward 07 Streetlight Band Padne ki Shikayat',
    description:
      'Kisan Colony mod ke paas 3 LED streetlight poles raat ko band rehte hain jisse andhera rehta hai.',
    category: 'Streetlight',
    location: 'Kisan Colony Mod, Ward 07',
    priority: 'Medium',
    status: 'Action Taken',
    photoUrl: demoImages.complaints.streetlight,
    resolvedPhotoUrl: demoImages.projects.solarStreetlight
  },
  {
    title: 'School Road Par Kuda Jama Hone ki Samasya',
    description:
      'Shaskiya school jane wale raste ke kinare kachra jama ho gaya hai. Kachra gaadi ki niyamit safai aur dustbin ki avashyakta hai.',
    category: 'Waste management',
    location: 'School Road, Ward 06',
    priority: 'Medium',
    status: 'Resolved',
    photoUrl: demoImages.complaints.schoolRoad,
    resolvedPhotoUrl: demoImages.projects.sanitationGreen
  },
  {
    title: 'Peene ke Pani ki Pipeline Leakage',
    description:
      'Hanuman Mandir ke paas Nal Jal pipeline ke joint se lagatar peene ka pani beh raha hai, jisse pressure kam ho gaya hai.',
    category: 'Water supply',
    location: 'Hanuman Mandir Marg, Ward 04',
    priority: 'Urgent',
    status: 'In Progress',
    photoUrl: demoImages.complaints.waterTap,
    resolvedPhotoUrl: demoImages.projects.waterTank
  },
  {
    title: 'Anganwadi Kendra ke Paas Kachra Safai',
    description:
      'Anganwadi kendra ke bahar sukha kachra aur jhadiyan jama ho gayi hain. Bachchon ki swachhata ke liye turant safai ki maang ki gayi hai.',
    category: 'Cleanliness',
    location: 'Anganwadi Kendra 01, Ward 01',
    priority: 'Medium',
    status: 'Acknowledged',
    photoUrl: demoImages.complaints.schoolRoad,
    resolvedPhotoUrl: demoImages.projects.sanitationGreen
  },
  {
    title: 'Gram Panchayat Road Par Mitti Girne se Rasta Band',
    description:
      'Bazar culvert ke paas nirman kary ki mitti girne se aawajahi adhi band ho gayi hai. Tractor aur cycle nikalne mein pareshani hai.',
    category: 'Road',
    location: 'Bazar Road Culvert, Ward 08',
    priority: 'High',
    status: 'Submitted',
    photoUrl: demoImages.complaints.roadPuddle,
    resolvedPhotoUrl: demoImages.projects.ccRoadAfter
  },
  {
    title: 'Talab Kinare Safai Evam Ghaat Marammat',
    description:
      'Gaon ke mukhya talab ke ghaat par kachra aur paudhon ki gandagi safai karane tatha sidhiyon ki chhoti marammat ki avashyakta hai.',
    category: 'Public infrastructure',
    location: 'Talab Para Ghaat, Ward 09',
    priority: 'Medium',
    status: 'Assigned',
    photoUrl: demoImages.complaints.pond,
    resolvedPhotoUrl: demoImages.projects.pondRenovation
  },
  {
    title: 'Bazar Chowk Par High Mast Light Kharab',
    description:
      'Main Bazar Chowk par lagi high mast light ka timer aur ek flood lamp 2 din se kharab hai, jisse shaam ko vyapariyon ko dikkat hoti hai.',
    category: 'Electricity',
    location: 'Main Bazar Chowk, Ward 08',
    priority: 'High',
    status: 'Closed',
    photoUrl: demoImages.complaints.streetlight,
    resolvedPhotoUrl: demoImages.projects.solarStreetlight
  }
];

const citizenNames = [
  'Ramesh Patle',
  'Sunita Patle',
  'Suresh Yadav',
  'Kavita Yadav',
  'Rajesh Navare',
  'Anita Navare',
  'Mahesh Nagpure',
  'Savita Nagpure',
  'Dinesh Lilhare',
  'Meena Lilhare',
  'Mukesh Patel',
  'Rekha Patel',
  'Deepak Gautam',
  'Pooja Gautam',
  'Santosh Maneshwar',
  'Seema Maneshwar',
  'Ashok Gadeshware',
  'Asha Gadeshware',
  'Prakash Daharwal',
  'Mamta Daharwal'
];

const officers = [
  { name: 'Prakash Daharwal', designation: 'Mate / Field Supervisor' },
  { name: 'Dinesh Lilhare', designation: 'Gram Rojgar Sahayak' },
  { name: 'Mahesh Nagpure', designation: 'Panchayat Secretary' },
  { name: 'Rekha Patel', designation: 'Ward Panch - Ward 04' },
  { name: 'Nitin Nagpure', designation: 'Civil Engineer / Technical Assistant' }
];

const extraLocations = [
  'Patel Mohalla, Ward 01',
  'Shanti Nagar, Ward 02',
  'Kranti Chowk, Ward 03',
  'Hanuman Mandir Road, Ward 04',
  'Jal Board Basti, Ward 05',
  'Saraswati Nagar, Ward 06',
  'Kisan Colony, Ward 07',
  'Bazar Road, Ward 08',
  'Talab Para, Ward 09',
  'Naya Jivnara, Ward 10'
];

export const mockComplaints: Complaint[] = Array.from({ length: 30 }, (_, i) => {
  const tpl = complaintTemplates[i % complaintTemplates.length];
  const idx = i + 1;
  const ward = i < 10 ? Number(tpl.location.match(/Ward (\d+)/)?.[1] || ((i % 10) + 1)) : (i % 10) + 1;
  const officer = officers[i % officers.length];
  const citizen = citizenNames[i % citizenNames.length];
  const dayNum = Math.max(1, 28 - (i % 24));
  const day = String(dayNum).padStart(2, '0');
  const month = i < 18 ? '11' : '10';
  const expectedDay = String(Math.min(30, dayNum + 3)).padStart(2, '0');
  const resolvedDay = String(Math.min(30, dayNum + 2)).padStart(2, '0');
  const feedbackDay = String(Math.min(30, dayNum + 3)).padStart(2, '0');

  const statusList: ComplaintStatus[] = [
    'Submitted',
    'Acknowledged',
    'Assigned',
    'Inspected',
    'In Progress',
    'Action Taken',
    'Resolved',
    'Closed',
    'Reopened',
    'Assigned'
  ];
  const status = i < 10 ? tpl.status : statusList[i % statusList.length];
  const isResolved = status === 'Resolved' || status === 'Closed';
  const isEscalated = i === 1 || i === 15 || i === 25;

  const submittedDate = `${day}/${month}/2026`;
  const expectedResolutionDate = `${expectedDay}/${month}/2026`;

  return {
    id: `GPJ-2026-${String(100 + idx).padStart(5, '0')}`,
    citizenName: citizen,
    citizenMobile: `+91 98XXXXXX${String(10 + idx).padStart(2, '0')}`,
    ward,
    category: tpl.category,
    priority: tpl.priority,
    status,
    title:
      i >= 10
        ? `${tpl.title} (Ward ${String(ward).padStart(2, '0')})`
        : tpl.title,
    description: tpl.description,
    location: i < 10 ? tpl.location : extraLocations[ward - 1],
    photoUrl: tpl.photoUrl,
    resolvedPhotoUrl: isResolved ? tpl.resolvedPhotoUrl : undefined,
    submittedDate,
    expectedResolutionDate,
    assignedOfficerName: officer.name,
    assignedOfficerDesignation: officer.designation,
    escalatedTo: isEscalated ? 'Janpad Panchayat Waraseoni (Demo)' : undefined,
    departmentReferral:
      tpl.category === 'Electricity' || tpl.category === 'Streetlight'
        ? 'MPPKVVCL Rural Sub-Division (Demo)'
        : tpl.category === 'Water supply'
          ? 'PHE & Gram Jal Samiti (Demo)'
          : undefined,
    remarks: isResolved
      ? 'Sthaliya nirikshan ke baad samasya ka samadhan kar photo upload kar diya gaya hai.'
      : 'Sarpanch karyalaya dwara ward team ko sthaliya janch aur samadhan ke nirdesh diye gaye hain.',
    timeline: [
      {
        id: `tl-${idx}-1`,
        status: 'Submitted',
        timestamp: `${submittedDate} 09:30 AM`,
        note: 'Complaint logged on Gram Panchayat Jivnara Digital Citizen Desk.',
        updatedBy: citizen
      },
      ...(status !== 'Submitted'
        ? [
            {
              id: `tl-${idx}-2`,
              status: 'Acknowledged',
              timestamp: `${submittedDate} 11:15 AM`,
              note: 'Verified at Panchayat Bhawan desk and routed for field action.',
              updatedBy: 'Savita Nagpure (Sahayak Secretary)'
            }
          ]
        : []),
      ...(status === 'Assigned' ||
      status === 'Inspected' ||
      status === 'In Progress' ||
      status === 'Action Taken' ||
      isResolved ||
      status === 'Reopened'
        ? [
            {
              id: `tl-${idx}-3`,
              status: 'Assigned',
              timestamp: `${submittedDate} 02:15 PM`,
              note: `Assigned to ${officer.name} (${officer.designation}) for site verification.`,
              updatedBy: 'Mahesh Nagpure (Secretary)'
            }
          ]
        : []),
      ...(isResolved
        ? [
            {
              id: `tl-${idx}-4`,
              status,
              timestamp: `${resolvedDay}/${month}/2026 04:45 PM`,
              note: 'Field work completed with photo verification and citizen confirmation.',
              updatedBy: officer.name
            }
          ]
        : [])
    ],
    citizenFeedback: isResolved
      ? {
          rating: i % 2 === 0 ? 5 : 4,
          comment: 'Samasya ka samay par samadhan karne ke liye Panchayat team ka dhanyawad.',
          submittedAt: `${feedbackDay}/${month}/2026`
        }
      : undefined
  };
});
