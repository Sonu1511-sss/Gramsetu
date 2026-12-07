import { AppNotification } from '../types';

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Gram Sabha Baithak ki Suchna — 15/12/2026',
    message: 'Gram Sabha meeting scheduled at 11:00 AM at Panchayat Bhawan Courtyard, chaired by Sarpanch Nehal T S Gautam.',
    category: 'Meeting reminders',
    timestamp: '20 mins ago',
    isRead: false,
    link: '/meetings',
    whatsappPreview:
      '📢 *Gram Panchayat Jivnara*: 15/12/2026 ko subah 11:00 AM par Gram Sabha baithak hai. Samagra ID ke sath avashya padharein. (Demo Preview)',
    smsPreview: 'GP Jivnara: Gram Sabha on 15/12/2026 11:00 AM at Panchayat Bhawan. - Sarpanch & Sachiv (Demo)'
  },
  {
    id: 'notif-2',
    title: 'Complaint #GPJ-2026-00101 Marked In Progress',
    message: 'Ward 03 Main Road Par Gadda aur Jal Bharav repair initiated by Mate Prakash Daharwal.',
    category: 'Complaint updates',
    timestamp: '1 hour ago',
    isRead: false,
    link: '/complaints',
    smsPreview: 'GP Jivnara: Ticket GPJ-2026-00101 is now IN PROGRESS. Field supervisor deployed. (Demo)'
  },
  {
    id: 'notif-3',
    title: 'Urgent Weather Alert for Jivnara Farmers',
    message: 'Light rainfall expected over next 48 hrs. Cover harvested paddy stacks immediately.',
    category: 'Government notices',
    timestamp: '2 hours ago',
    isRead: false,
    link: '/gram-informer',
    whatsappPreview:
      '⚠️ *Weather Advisory - GP Jivnara*: Agle 48 ghante mein halki barish ki sambhavna hai. Kisan bhai khalihaan ki dhan fasal surakshit dhak lein. (Demo)',
    smsPreview: 'ALERT GP Jivnara: Light rain expected in 48 hrs. Farmers advised to cover harvested crops. (Demo)'
  },
  {
    id: 'notif-4',
    title: 'New Student Mentorship Request Received',
    message: 'Rohit Lilhare (Ward 06) requested career guidance from Software Engineer Rahul Patle.',
    category: 'Mentorship requests',
    timestamp: '3 hours ago',
    isRead: false,
    link: '/professionals'
  },
  {
    id: 'notif-5',
    title: 'Fresh Stock Update: Yadav Krishi Seva Kendra',
    message: '45 bags of certified GW-322 wheat seeds and DAP fertilizer arrived at Main Bazar Chowk.',
    category: 'Business updates',
    timestamp: '4 hours ago',
    isRead: false,
    link: '/businesses'
  },
  {
    id: 'notif-6',
    title: 'Ayushman Card & Pension e-KYC Camp Reminder',
    message: 'Free CSC verification desk active daily 09:30 AM to 06:30 PM at Daharwal CSC Center.',
    category: 'Scheme updates',
    timestamp: '6 hours ago',
    isRead: false,
    link: '/schemes'
  },
  {
    id: 'notif-7',
    title: 'Complaint #GPJ-2026-00105 Resolved & Verified',
    message: 'School Road waste clearance and sanitation cart schedule restored in Ward 06.',
    category: 'Complaint updates',
    timestamp: '1 day ago',
    isRead: true,
    link: '/complaints'
  },
  {
    id: 'notif-8',
    title: 'Post-Matric Chhatravritti Application Window Open',
    message: 'Eligible students can complete applications at Lilhare MP Online Center with teacher guidance.',
    category: 'Scheme updates',
    timestamp: '1 day ago',
    isRead: true,
    link: '/career-guidance'
  },
  {
    id: 'notif-9',
    title: 'Peyjal Aapurti & Tank Cleaning Notice (Wards 04 & 05)',
    message: 'Scheduled tank chlorination 10:00 AM – 03:00 PM. Kotwar Kamlesh Daharwal delivery 95% acknowledged.',
    category: 'Government notices',
    timestamp: '1 day ago',
    isRead: true,
    link: '/notices'
  },
  {
    id: 'notif-10',
    title: 'Standing Committee Review Meeting on 22/12/2026',
    message: 'Drainage inspection and sanitation cart roster review at Panchayat Meeting Hall.',
    category: 'Meeting reminders',
    timestamp: '2 days ago',
    isRead: true,
    link: '/meetings'
  },
  {
    id: 'notif-11',
    title: 'Dr. Priya Gautam Accepted Mentorship Request',
    message: 'NEET 2027 guidance session scheduled for Sunday 05:00 PM for Ward 07 student.',
    category: 'Mentorship requests',
    timestamp: '2 days ago',
    isRead: true,
    link: '/career-guidance'
  },
  {
    id: 'notif-12',
    title: 'Lilhare MP Online Center Extended Hours for Exam Forms',
    message: 'Open till 07:00 PM all week near Govt. High School, Ward 06.',
    category: 'Business updates',
    timestamp: '2 days ago',
    isRead: true,
    link: '/businesses'
  },
  {
    id: 'notif-13',
    title: 'Field Inspection Submitted for Ward 02 Drainage',
    message: 'Civil Engineer Nitin Nagpure uploaded precast slab inspection report.',
    category: 'Government notices',
    timestamp: '3 days ago',
    isRead: true,
    link: '/workers'
  },
  {
    id: 'notif-14',
    title: 'Complaint #GPJ-2026-00102 Escalated for Handpump Parts',
    message: 'Ward 05 handpump cylinder replacement assigned to Kamlesh Daharwal.',
    category: 'Complaint updates',
    timestamp: '3 days ago',
    isRead: true,
    link: '/complaints'
  },
  {
    id: 'notif-15',
    title: 'PM-KISAN 18th Installment e-KYC Verification List',
    message: '14 farmers in Jivnara advised to complete Aadhaar bank seeding check at CSC.',
    category: 'Scheme updates',
    timestamp: '4 days ago',
    isRead: true,
    link: '/farmer-portal'
  },
  {
    id: 'notif-16',
    title: 'Gram Swachhata Abhiyan Volunteer Call',
    message: 'Community cleanliness drive around Talab Para this Sunday at 07:30 AM.',
    category: 'Government notices',
    timestamp: '4 days ago',
    isRead: true,
    link: '/notices'
  },
  {
    id: 'notif-17',
    title: 'Fresh Milk & Farm Paneer Available – Patel Dairy',
    message: 'Morning (06:00 AM) and evening (05:00 PM) fresh batches at Kisan Colony Cross.',
    category: 'Business updates',
    timestamp: '5 days ago',
    isRead: true,
    link: '/businesses'
  },
  {
    id: 'notif-18',
    title: 'Deepak Navare Accepted Solar Training Request',
    message: 'ITI Electrician practical session confirmed for Monday 10:00 AM.',
    category: 'Mentorship requests',
    timestamp: '5 days ago',
    isRead: true,
    link: '/professionals'
  },
  {
    id: 'notif-19',
    title: 'Soil Health Card & Composting Workshop',
    message: 'Agriculture specialist Anil Gadeshware training session at Panchayat Bhawan.',
    category: 'Meeting reminders',
    timestamp: '6 days ago',
    isRead: true,
    link: '/farmer-portal'
  },
  {
    id: 'notif-20',
    title: 'Q3 Financial Cashbook Demo Ledger Published',
    message: 'Sample expenditure abstract updated by Secretary Mahesh Nagpure.',
    category: 'Government notices',
    timestamp: '1 week ago',
    isRead: true,
    link: '/finance'
  }
];
