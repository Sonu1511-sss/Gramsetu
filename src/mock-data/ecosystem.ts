import {
  AuditLogEntry,
  BusinessAnnouncement,
  GalleryItem,
  LocalBusiness,
  MentorshipRequest,
  ProfessionalProfile,
  VillageDirectoryEntry
} from '../types';
import { defaultSarpanchProfile } from '../config/villageConfig';
import { demoImages } from '../assets/demoImages';

export const mockProfessionals: ProfessionalProfile[] = [
  {
    id: 'pro-1',
    fullName: 'Rahul Patle',
    photo: '',
    profession: 'Software Engineers',
    title: 'Senior Software Engineer',
    organization: 'Pune Digital Systems Pvt. Ltd.',
    education: 'B.Tech Computer Science, Bhopal',
    currentCity: 'Pune, Maharashtra',
    nativeWard: 1,
    experienceYears: 6,
    skills: ['React', 'TypeScript', 'Cloud Basics', 'Coding Mentorship'],
    mentorshipAvailable: true,
    bio: 'Native of Jivnara Ward 01. Mentors village college students for IT careers, digital literacy, and web development interviews.',
    sampleEmail: 'rahul.patle@demo.jivnara'
  },
  {
    id: 'pro-2',
    fullName: 'Dr. Priya Gautam',
    photo: '',
    profession: 'Doctors',
    title: 'MBBS, Medical Officer',
    organization: 'District Health Services, Balaghat',
    education: 'MBBS, Gandhi Medical College Bhopal',
    currentCity: 'Balaghat, M.P.',
    nativeWard: 3,
    experienceYears: 7,
    skills: ['Preventive Health', 'Maternal Care', 'NEET Guidance'],
    mentorshipAvailable: true,
    bio: 'Supports rural health checkup camps in Jivnara and guides Class 11–12 biology students preparing for NEET.',
    sampleEmail: 'dr.priya.gautam@demo.jivnara'
  },
  {
    id: 'pro-3',
    fullName: 'Suresh Yadav',
    photo: '',
    profession: 'Teachers',
    title: 'Senior Government Teacher',
    organization: 'Govt. High School Jivnara',
    education: 'M.Sc. Mathematics, B.Ed.',
    currentCity: 'Jivnara, Balaghat, M.P.',
    nativeWard: 6,
    experienceYears: 14,
    skills: ['Board Exam Prep', 'Scholarship Guidance', 'Mathematics'],
    mentorshipAvailable: true,
    bio: 'Helps students prepare for board exams, NTSE, and state scholarship applications.',
    sampleEmail: 'suresh.yadav@demo.jivnara'
  },
  {
    id: 'pro-4',
    fullName: 'Nitin Nagpure',
    photo: '',
    profession: 'Civil Engineers',
    title: 'Civil Engineer (Infrastructure)',
    organization: 'Rural Development Works Division',
    education: 'B.E. Civil Engineering, Jabalpur',
    currentCity: 'Waraseoni / Balaghat, M.P.',
    nativeWard: 4,
    experienceYears: 6,
    skills: ['CC Road Estimation', 'Drainage Design', 'SSC JE Prep'],
    mentorshipAvailable: true,
    bio: 'Provides technical guidance on rural road, water tank, and drainage projects and mentors diploma civil students.',
    sampleEmail: 'nitin.nagpure@demo.jivnara'
  },
  {
    id: 'pro-5',
    fullName: 'Pooja Lilhare',
    photo: '',
    profession: 'Other Professionals',
    title: 'Banking Professional (Assistant Manager)',
    organization: 'Central Bank Regional Branch',
    education: 'M.Com, Barkatullah University',
    currentCity: 'Balaghat, M.P.',
    nativeWard: 5,
    experienceYears: 5,
    skills: ['IBPS Banking Exams', 'KCC & Mudra Loans', 'Financial Literacy'],
    mentorshipAvailable: true,
    bio: 'Advises village youth on banking exam preparation and guides SHGs on digital banking and DBT schemes.',
    sampleEmail: 'pooja.lilhare@demo.jivnara'
  },
  {
    id: 'pro-6',
    fullName: 'Deepak Navare',
    photo: '',
    profession: 'Electricians',
    title: 'Electrical Engineer & Solar Specialist',
    organization: 'Rural Energy & Solar Solutions',
    education: 'B.E. Electrical Engineering',
    currentCity: 'Waraseoni, Balaghat, M.P.',
    nativeWard: 3,
    experienceYears: 7,
    skills: ['Solar Streetlights', 'Three-Phase Distribution', 'ITI Electrical Guidance'],
    mentorshipAvailable: true,
    bio: 'Supports solar pump and streetlight maintenance planning and guides ITI Electrician trainees.',
    sampleEmail: 'deepak.navare@demo.jivnara'
  },
  {
    id: 'pro-7',
    fullName: 'Rohit Maneshwar',
    photo: '',
    profession: 'Other Professionals',
    title: 'Mechanical Engineer',
    organization: 'Central Agro & Industrial Works',
    education: 'B.Tech Mechanical Engineering',
    currentCity: 'Nagpur, Maharashtra',
    nativeWard: 2,
    experienceYears: 6,
    skills: ['Farm Machinery Maintenance', 'Polytechnic Prep', 'CAD Basics'],
    mentorshipAvailable: true,
    bio: 'Mentors polytechnic and ITI students in mechanical trades and tractor/pump maintenance.',
    sampleEmail: 'rohit.maneshwar@demo.jivnara'
  },
  {
    id: 'pro-8',
    fullName: 'Neha Patel',
    photo: '',
    profession: 'Chartered Accountants',
    title: 'Chartered Accountant (ACA)',
    organization: 'Patel & Associates Advisory',
    education: 'B.Com, CA (ICAI)',
    currentCity: 'Indore, M.P.',
    nativeWard: 1,
    experienceYears: 5,
    skills: ['GST & Tax Filing', 'Panchayat Social Audit', 'CA/CS Guidance'],
    mentorshipAvailable: true,
    bio: 'Helps village commerce students plan CA/Finance careers and guides small businesses with registration.',
    sampleEmail: 'neha.patel@demo.jivnara'
  },
  {
    id: 'pro-9',
    fullName: 'Anil Gadeshware',
    photo: '',
    profession: 'Other Professionals',
    title: 'Agriculture Specialist & Soil Advisor',
    organization: 'Krishi Vigyan Advisory Unit, Balaghat',
    education: 'M.Sc. Agriculture (Agronomy)',
    currentCity: 'Balaghat, M.P.',
    nativeWard: 7,
    experienceYears: 9,
    skills: ['Paddy & Wheat Yield', 'Soil Health Testing', 'Organic Composting'],
    mentorshipAvailable: true,
    bio: 'Guides Jivnara farmers on Balaghat paddy SRI methods, balanced fertilizer usage, and FPO coordination.',
    sampleEmail: 'anil.gadeshware@demo.jivnara'
  },
  {
    id: 'pro-10',
    fullName: 'Pankaj Daharwal',
    photo: '',
    profession: 'Entrepreneurs',
    title: 'Rural Agro-Processing Entrepreneur',
    organization: 'Daharwal Rice & Pulse Mill',
    education: 'MBA Agribusiness',
    currentCity: 'Waraseoni, M.P.',
    nativeWard: 8,
    experienceYears: 8,
    skills: ['MSME Loans', 'Value-Added Grain Processing', 'Rural Supply Chain'],
    mentorshipAvailable: true,
    bio: 'Mentors young villagers interested in setting up dairy, dal mill, and local retail enterprises.',
    sampleEmail: 'pankaj.daharwal@demo.jivnara'
  },
  {
    id: 'pro-11',
    fullName: 'Kavita Yadav',
    photo: '',
    profession: 'Teachers',
    title: 'Primary & Science Educator',
    organization: 'Govt. Middle School Block',
    education: 'B.Sc., D.El.Ed.',
    currentCity: 'Jivnara, M.P.',
    nativeWard: 6,
    experienceYears: 10,
    skills: ['Navodaya Exam Prep', 'Science Models', 'Girl Education'],
    mentorshipAvailable: true,
    bio: 'Prepares rural students for Jawahar Navodaya Vidyalaya entrance exams.',
    sampleEmail: 'kavita.yadav@demo.jivnara'
  },
  {
    id: 'pro-12',
    fullName: 'Vijay Yadav',
    photo: '',
    profession: 'Lawyers',
    title: 'Advocate (District Court)',
    organization: 'Balaghat District Bar',
    education: 'B.A. LL.B.',
    currentCity: 'Balaghat, M.P.',
    nativeWard: 8,
    experienceYears: 8,
    skills: ['Land Revenue Literacy', 'CLAT Coaching', 'RTI Awareness'],
    mentorshipAvailable: true,
    bio: 'Conducts free legal awareness workshops for village citizens.',
    sampleEmail: 'vijay.yadav@demo.jivnara'
  },
  {
    id: 'pro-13',
    fullName: 'Priya Patle',
    photo: '',
    profession: 'Government Employees',
    title: 'Block Development Officer (MPPSC)',
    organization: 'State Rural Administration',
    education: 'M.A. Public Administration',
    currentCity: 'Seoni, M.P.',
    nativeWard: 1,
    experienceYears: 6,
    skills: ['MPPSC Preparation', 'Panchayat Schemes', 'Interview Prep'],
    mentorshipAvailable: true,
    bio: 'Guides graduate aspirants from Jivnara preparing for MPPSC and state civil services.',
    sampleEmail: 'priya.patle@demo.jivnara'
  },
  {
    id: 'pro-14',
    fullName: 'Kamlesh Daharwal',
    photo: '',
    profession: 'Defence Professionals',
    title: 'Subedar (Retd.) & Physical Trainer',
    organization: 'Army & Police Bharti Guidance Club',
    education: 'B.A.',
    currentCity: 'Jivnara, Balaghat, M.P.',
    nativeWard: 10,
    experienceYears: 15,
    skills: ['SSC GD', 'Agniveer Physical Training', 'MP Police Prep'],
    mentorshipAvailable: true,
    bio: 'Conducts morning running and physical fitness sessions for village youth at the school ground.',
    sampleEmail: 'kamlesh.defence@demo.jivnara'
  },
  {
    id: 'pro-15',
    fullName: 'Neha Nagpure',
    photo: '',
    profession: 'Software Engineers',
    title: 'QA & Automation Engineer',
    organization: 'Indore Tech Solutions',
    education: 'MCA, Indore',
    currentCity: 'Indore, M.P.',
    nativeWard: 4,
    experienceYears: 4,
    skills: ['Software Testing', 'Python Basics', 'Resume Building'],
    mentorshipAvailable: true,
    bio: 'Helps BCA and B.Sc. CS students prepare portfolios and enter IT jobs.',
    sampleEmail: 'neha.nagpure@demo.jivnara'
  },
  {
    id: 'pro-16',
    fullName: 'Santosh Maneshwar',
    photo: '',
    profession: 'Civil Engineers',
    title: 'Site Supervisor & Quantity Surveyor',
    organization: 'Highway & Irrigation Projects',
    education: 'Diploma in Civil Engineering',
    currentCity: 'Seoni, M.P.',
    nativeWard: 5,
    experienceYears: 9,
    skills: ['Billing & Measurement', 'AutoCAD 2D', 'Culvert Layout'],
    mentorshipAvailable: true,
    bio: 'Guides polytechnic students on site supervision and measurement book preparation.',
    sampleEmail: 'santosh.maneshwar@demo.jivnara'
  },
  {
    id: 'pro-17',
    fullName: 'Sangeeta Lilhare',
    photo: '',
    profession: 'Doctors',
    title: 'Ayurvedic Physician (BAMS)',
    organization: 'AYUSH Wellness Clinic, Waraseoni',
    education: 'BAMS, Jabalpur',
    currentCity: 'Waraseoni, M.P.',
    nativeWard: 6,
    experienceYears: 6,
    skills: ['Community Nutrition', 'Medicinal Plants', 'Seasonal Immunity'],
    mentorshipAvailable: false,
    bio: 'Participates in seasonal immunity awareness drives in Jivnara.',
    sampleEmail: 'sangeeta.lilhare@demo.jivnara'
  },
  {
    id: 'pro-18',
    fullName: 'Kiran Patel',
    photo: '',
    profession: 'Government Employees',
    title: 'Revenue Inspector (Patwari)',
    organization: 'Balaghat Revenue Circle',
    education: 'B.Sc., CPCT',
    currentCity: 'Waraseoni, M.P.',
    nativeWard: 2,
    experienceYears: 5,
    skills: ['Patwari & Vyapam Prep', 'Khasra Digitization', 'Computer Typing'],
    mentorshipAvailable: true,
    bio: 'Helps students prepare for MPESB / Vyapam state examinations.',
    sampleEmail: 'kiran.patel@demo.jivnara'
  },
  {
    id: 'pro-19',
    fullName: 'Ganesh Gadeshware',
    photo: '',
    profession: 'Entrepreneurs',
    title: 'Dairy & Cold Storage Promoter',
    organization: 'Balaghat Milk Chilling Hub',
    education: 'B.Com',
    currentCity: 'Waraseoni, M.P.',
    nativeWard: 7,
    experienceYears: 7,
    skills: ['Dairy Entrepreneurship', 'Fodder Management', 'Cold Chain'],
    mentorshipAvailable: true,
    bio: 'Supports village dairy farmers with cattle nutrition and milk collection linkages.',
    sampleEmail: 'ganesh.gadeshware@demo.jivnara'
  },
  {
    id: 'pro-20',
    fullName: 'Vandana Yadav',
    photo: '',
    profession: 'Teachers',
    title: 'English & Career Skills Trainer',
    organization: 'Skill India Rural Center',
    education: 'M.A. English, PGDCA',
    currentCity: 'Balaghat, M.P.',
    nativeWard: 9,
    experienceYears: 6,
    skills: ['Spoken English', 'Scholarship Essays', 'Office Computer Skills'],
    mentorshipAvailable: true,
    bio: 'Conducts weekend communication workshops for rural college students.',
    sampleEmail: 'vandana.yadav@demo.jivnara'
  }
];

export const mockMentorshipRequests: MentorshipRequest[] = [
  {
    id: 'mr-1',
    studentName: 'Rohit Lilhare',
    studentWard: 6,
    studentEducation: 'B.Sc. Computer Science (2nd Year)',
    mentorId: 'pro-1',
    mentorName: 'Rahul Patle',
    mentorProfession: 'Software Engineers',
    requestType: 'Career Guidance',
    topic: 'Roadmap to become a Software Engineer & React projects',
    message:
      'Namaste Bhaiya, main web development seekhna chahta hoon aur IT internship ki taiyari kar raha hoon. Kripya sahi roadmap batayein.',
    status: 'Pending',
    createdAt: '05/12/2026'
  },
  {
    id: 'mr-2',
    studentName: 'Priya Patle',
    studentWard: 7,
    studentEducation: 'Class 12 Biology',
    mentorId: 'pro-2',
    mentorName: 'Dr. Priya Gautam',
    mentorProfession: 'Doctors',
    requestType: 'Career Guidance',
    topic: 'NEET 2027 Preparation Strategy',
    message:
      'Didi, gaon ke school se padhai karte hue Biology aur Physics NCERT revision kaise karein, kripya margdarshan dein.',
    status: 'Accepted',
    createdAt: '02/12/2026',
    mentorReply:
      'Focus 80% on NCERT line-by-line revision and solve 50 MCQs daily. Let us connect this Sunday at 05:00 PM.'
  },
  {
    id: 'mr-3',
    studentName: 'Manoj Patel',
    studentWard: 4,
    studentEducation: 'ITI Electrician',
    mentorId: 'pro-6',
    mentorName: 'Deepak Navare',
    mentorProfession: 'Electricians',
    requestType: 'Contact Request',
    topic: 'Solar Streetlight & Domestic Wiring Practical Training',
    message:
      'Sir, maine ITI Electrician pass kiya hai aur solar inverter installation ka practical experience lena chahta hoon.',
    status: 'Accepted',
    createdAt: '28/11/2026',
    mentorReply: 'Visit Navare Electrical Services near Kranti Chowk on Monday at 10:00 AM.'
  }
];

export const mockBusinesses: LocalBusiness[] = [
  {
    id: 'biz-1',
    businessName: 'Patle Kirana Store',
    ownerName: 'Ramesh Patle',
    category: 'Kirana stores',
    ward: 1,
    location: 'Patel Mohalla Near Panchayat Bhawan, Ward 01',
    openingHours: '07:00 AM – 09:30 PM',
    image: demoImages.businesses.kirana,
    phone: '+91 98XXXXXX31',
    availabilityStatus: 'Open Now',
    description: 'Daily groceries, pulses, rice, mustard oil, spices, and household essentials for Patel Mohalla and Ward 01.',
    products: [
      { id: 'p-1', name: 'Chana Dal & Toor Dal (1 kg)', unitPriceLabel: '₹115 / kg', category: 'Pulses', inStock: true, stockNote: 'In Stock' },
      { id: 'p-2', name: 'Mustard Oil (1 Ltr Pouch)', unitPriceLabel: '₹148 / ltr', category: 'Grocery', inStock: true, stockNote: 'In Stock' },
      { id: 'p-3', name: 'Balaghat Chinoor Rice (25 kg)', unitPriceLabel: '₹1,650 / bag', category: 'Grains', inStock: true, stockNote: 'Fresh Lot' }
    ],
    offers: [
      { id: 'off-1', title: 'Monthly Ration Family Bundle', description: 'Complimentary 1 kg iodized salt on monthly grocery bill above ₹2,000 (Demo).', validUntil: '25/12/2026', createdAt: '02/12/2026' }
    ]
  },
  {
    id: 'biz-2',
    businessName: 'Yadav Krishi Seva Kendra',
    ownerName: 'Vijay Yadav',
    category: 'Agriculture stores',
    ward: 8,
    location: 'Main Bazar Chowk, Ward 08',
    openingHours: '08:00 AM – 08:00 PM',
    image: demoImages.businesses.krishi,
    phone: '+91 98XXXXXX32',
    availabilityStatus: 'Open Now',
    description: 'Certified Rabi & Kharif seeds, fertilizers, micronutrients, drip pipes, and crop protection sprayers.',
    products: [
      { id: 'p-4', name: 'GW-322 Certified Wheat Seed (40 kg)', unitPriceLabel: '₹1,450 / bag', category: 'Seeds', inStock: true, stockNote: '45 Bags Available' },
      { id: 'p-5', name: 'DAP Granular Fertilizer (50 kg)', unitPriceLabel: '₹1,350 / bag', category: 'Fertilizers', inStock: true, stockNote: 'Fresh Stock' },
      { id: 'p-6', name: 'Battery Knapsack Sprayer 16L', unitPriceLabel: '₹2,650 / unit', category: 'Equipment', inStock: true, stockNote: 'Available' }
    ],
    offers: [
      { id: 'off-2', title: 'Rabi Sowing Season Combo', description: 'Free Zinc micronutrient pack with 5+ wheat seed bags (Demo).', validUntil: '28/12/2026', createdAt: '03/12/2026' }
    ]
  },
  {
    id: 'biz-3',
    businessName: 'Nagpure General Store',
    ownerName: 'Mahesh Nagpure',
    category: 'Kirana stores',
    ward: 4,
    location: 'Hanuman Mandir Marg, Ward 04',
    openingHours: '07:30 AM – 09:00 PM',
    image: demoImages.businesses.general,
    phone: '+91 98XXXXXX33',
    availabilityStatus: 'Open Now',
    description: 'Household goods, school notebooks, stationery, toiletries, packaged snacks, and daily utilities.',
    products: [
      { id: 'p-7', name: 'School Register & Stationery Pack', unitPriceLabel: '₹180 / set', category: 'Stationery', inStock: true, stockNote: 'In Stock' },
      { id: 'p-8', name: 'Washing Powder & Soap Combo', unitPriceLabel: '₹140 / pack', category: 'Household', inStock: true, stockNote: 'In Stock' }
    ],
    offers: []
  },
  {
    id: 'biz-4',
    businessName: 'Lilhare MP Online Center',
    ownerName: 'Rohit Lilhare',
    category: 'MP Online centers',
    ward: 6,
    location: 'Near Govt. High School, Ward 06',
    openingHours: '09:00 AM – 07:00 PM',
    image: demoImages.businesses.mponline,
    phone: '+91 98XXXXXX34',
    availabilityStatus: 'Open Now',
    description: 'Scholarship forms, domicile & caste certificates, exam applications, electricity bill payment, and print/scan services.',
    products: [
      { id: 'p-9', name: 'Scholarship / Exam Online Application Desk', unitPriceLabel: 'Govt. Portal Fee', category: 'Digital Services', inStock: true, stockNote: 'Counter Open' },
      { id: 'p-10', name: 'Document Scan & Lamination', unitPriceLabel: '₹20 / sheet', category: 'Documentation', inStock: true, stockNote: 'Instant Service' }
    ],
    offers: []
  },
  {
    id: 'biz-5',
    businessName: 'Patel Dairy',
    ownerName: 'Manoj Patel',
    category: 'Dairy businesses',
    ward: 7,
    location: 'Kisan Colony Cross, Ward 07',
    openingHours: '06:00 AM – 11:00 AM & 05:00 PM – 08:30 PM',
    image: demoImages.businesses.dairy,
    phone: '+91 98XXXXXX35',
    availabilityStatus: 'Open Now',
    description: 'Fresh morning & evening buffalo/cow milk, curd, paneer, pure desi ghee, and cattle feed mineral mixture.',
    products: [
      { id: 'p-11', name: 'Fresh Buffalo Milk (1 Ltr)', unitPriceLabel: '₹62 / ltr', category: 'Dairy', inStock: true, stockNote: 'Morning & Evening Batch' },
      { id: 'p-12', name: 'Fresh Farm Paneer (250 g)', unitPriceLabel: '₹95 / pack', category: 'Dairy', inStock: true, stockNote: 'Fresh Daily' },
      { id: 'p-13', name: 'Pure Desi Ghee (500 ml)', unitPriceLabel: '₹410 / jar', category: 'Dairy', inStock: true, stockNote: 'In Stock' }
    ],
    offers: []
  },
  {
    id: 'biz-6',
    businessName: 'Gautam Medical Store',
    ownerName: 'Deepak Gautam',
    category: 'Medical stores',
    ward: 8,
    location: 'Opposite Health Sub-Centre, Bazar Road, Ward 08',
    openingHours: '08:00 AM – 09:30 PM',
    image: demoImages.businesses.medical,
    phone: '+91 98XXXXXX36',
    availabilityStatus: 'Open Now',
    description: 'Prescription medicines, generic Jan Aushadhi formulations, ORS, first-aid kits, and BP/Sugar checkup.',
    products: [
      { id: 'p-14', name: 'Digital Thermometer & First Aid Kit', unitPriceLabel: '₹220', category: 'Healthcare', inStock: true, stockNote: 'Available' },
      { id: 'p-15', name: 'ORS Hydration & Electrolytes Pack', unitPriceLabel: '₹22 / sachet', category: 'Medicines', inStock: true, stockNote: 'Available' }
    ],
    offers: []
  },
  {
    id: 'biz-7',
    businessName: 'Navare Electrical Services',
    ownerName: 'Anil Navare',
    category: 'Electricians',
    ward: 3,
    location: 'Kranti Chowk, Ward 03',
    openingHours: '09:00 AM – 07:30 PM',
    image: demoImages.businesses.electrical,
    phone: '+91 98XXXXXX37',
    availabilityStatus: 'Open Now',
    description: 'House wiring, submersible motor starter repair, inverter battery setup, ceiling fan & LED streetlight servicing.',
    products: [
      { id: 'p-16', name: 'Agriculture Motor Starter Service', unitPriceLabel: '₹250 onwards', category: 'Repair', inStock: true, stockNote: 'Same-Day Visit' },
      { id: 'p-17', name: '9W / 12W LED Bulbs & Switchgear', unitPriceLabel: '₹85 onwards', category: 'Electrical', inStock: true, stockNote: 'In Stock' }
    ],
    offers: []
  },
  {
    id: 'biz-8',
    businessName: 'Maneshwar Hardware Store',
    ownerName: 'Sunil Maneshwar',
    category: 'Repair services',
    ward: 2,
    location: 'Shanti Nagar Main Road, Ward 02',
    openingHours: '08:30 AM – 07:30 PM',
    image: demoImages.businesses.hardware,
    phone: '+91 98XXXXXX38',
    availabilityStatus: 'Open Now',
    description: 'PVC plumbing pipes, brass taps, handpump spare parts, farm sickles, cement tools, and door fittings.',
    products: [
      { id: 'p-18', name: '1-Inch UPVC Water Pipe (10 ft)', unitPriceLabel: '₹320 / pipe', category: 'Plumbing', inStock: true, stockNote: 'In Stock' },
      { id: 'p-19', name: 'Heavy Duty Farm Tarpaulin (18x24 ft)', unitPriceLabel: '₹1,850', category: 'Farm Tools', inStock: true, stockNote: 'Available' }
    ],
    offers: []
  },
  {
    id: 'biz-9',
    businessName: 'Gadeshware Beej Bhandar',
    ownerName: 'Ganesh Gadeshware',
    category: 'Agriculture stores',
    ward: 9,
    location: 'Talab Para Agriculture Lane, Ward 09',
    openingHours: '08:00 AM – 07:00 PM',
    image: demoImages.businesses.beej,
    phone: '+91 98XXXXXX39',
    availabilityStatus: 'Open Now',
    description: 'Paddy & vegetable seeds, bio-fertilizers, vermicompost bags, and drip irrigation connectors.',
    products: [
      { id: 'p-20', name: 'JG-14 Certified Gram (Chana) Seed (20 kg)', unitPriceLabel: '₹1,520 / bag', category: 'Seeds', inStock: true, stockNote: '30 Bags Left' },
      { id: 'p-21', name: 'Organic Vermicompost (50 kg)', unitPriceLabel: '₹420 / bag', category: 'Organic', inStock: true, stockNote: 'Available' }
    ],
    offers: []
  },
  {
    id: 'biz-10',
    businessName: 'Daharwal CSC Center',
    ownerName: 'Kamlesh Daharwal',
    category: 'CSC centers',
    ward: 1,
    location: 'Opposite Gram Panchayat Bhawan, Ward 01',
    openingHours: '09:30 AM – 06:30 PM',
    image: demoImages.businesses.csc,
    phone: '+91 98XXXXXX40',
    availabilityStatus: 'Open Now',
    description: 'Ayushman card e-KYC, Samagra verification, PM-Kisan check, PAN update, and banking AEPS service.',
    products: [
      { id: 'p-22', name: 'Ayushman Bharat Card & Samagra e-KYC', unitPriceLabel: 'Free / Nominal Fee', category: 'Citizen Desk', inStock: true, stockNote: 'Active Daily' },
      { id: 'p-23', name: 'PM-KISAN & Pension DBT Check', unitPriceLabel: 'Nominal Portal Fee', category: 'Banking', inStock: true, stockNote: 'Available' }
    ],
    offers: []
  },
  {
    id: 'biz-11',
    businessName: 'Patle SHG Masala & Papad Kendra',
    ownerName: 'Sunita Patle',
    category: 'Local vendors',
    ward: 4,
    location: 'SHG Kendra, Ward 04',
    openingHours: '10:00 AM – 05:30 PM',
    image: demoImages.businesses.kirana,
    phone: '+91 98XXXXXX41',
    availabilityStatus: 'Open Now',
    description: 'Women Self-Help Group outlet selling hand-pounded turmeric, chili powder, urad papad, and seasonal pickles.',
    products: [
      { id: 'p-24', name: 'Pure Farm Turmeric Powder (500 g)', unitPriceLabel: '₹120 / pack', category: 'SHG Produce', inStock: true, stockNote: 'Fresh Batch' }
    ],
    offers: []
  },
  {
    id: 'biz-12',
    businessName: 'Yadav Plumbing & Borewell Works',
    ownerName: 'Suresh Yadav',
    category: 'Plumbers',
    ward: 5,
    location: 'Jal Board Lane, Ward 05',
    openingHours: '08:30 AM – 07:00 PM',
    image: demoImages.businesses.hardware,
    phone: '+91 98XXXXXX42',
    availabilityStatus: 'Open Now',
    description: 'Household tap line fitting, overhead tank valve replacement, and borewell motor lowering service.',
    products: [
      { id: 'p-25', name: 'Household Tap Line Repair', unitPriceLabel: '₹150 / visit', category: 'Plumbing', inStock: true, stockNote: 'On Call' }
    ],
    offers: []
  },
  {
    id: 'biz-13',
    businessName: 'Lilhare Tractor & Agro Repair',
    ownerName: 'Dinesh Lilhare',
    category: 'Repair services',
    ward: 10,
    location: 'Naya Jivnara Chowk, Ward 10',
    openingHours: '08:30 AM – 07:30 PM',
    image: demoImages.businesses.krishi,
    phone: '+91 98XXXXXX43',
    availabilityStatus: 'Open Now',
    description: 'Cultivator welding, tractor oil servicing, thresher belt replacement, and diesel pump repair.',
    products: [
      { id: 'p-26', name: 'Cultivator Blade Sharpening & Welding', unitPriceLabel: '₹300 onwards', category: 'Agri Repair', inStock: true, stockNote: 'Open' }
    ],
    offers: []
  },
  {
    id: 'biz-14',
    businessName: 'Patel Provision & Cold Corner',
    ownerName: 'Mukesh Patel',
    category: 'Kirana stores',
    ward: 10,
    location: 'Naya Jivnara Bus Stop, Ward 10',
    openingHours: '06:30 AM – 09:00 PM',
    image: demoImages.businesses.general,
    phone: '+91 98XXXXXX44',
    availabilityStatus: 'Open Now',
    description: 'Daily provisions, tea/biscuits, cold drinks, packaged dairy, and mobile recharge services.',
    products: [
      { id: 'p-27', name: 'Daily Household Ration Pack', unitPriceLabel: 'Custom Pack', category: 'Grocery', inStock: true, stockNote: 'In Stock' }
    ],
    offers: []
  },
  {
    id: 'biz-15',
    businessName: 'Gautam Solar & Electronics Care',
    ownerName: 'Pankaj Gautam',
    category: 'Repair services',
    ward: 3,
    location: 'Kranti Chowk Market, Ward 03',
    openingHours: '09:30 AM – 08:00 PM',
    image: demoImages.businesses.electrical,
    phone: '+91 98XXXXXX45',
    availabilityStatus: 'Open Now',
    description: 'Solar panel cleaning, inverter battery health checkup, fan winding, and LED fixture repair.',
    products: [
      { id: 'p-28', name: 'Solar Inverter & Battery Checkup', unitPriceLabel: '₹120 / check', category: 'Solar Care', inStock: true, stockNote: 'Available' }
    ],
    offers: []
  }
];

export const mockBusinessAnnouncements: BusinessAnnouncement[] = [
  {
    id: 'ba-1',
    businessId: 'biz-2',
    businessName: 'Yadav Krishi Seva Kendra',
    title: 'Fresh Stock of GW-322 Wheat Seeds & DAP Fertilizer Arrived',
    message:
      '45 bags of certified GW-322 wheat seed and fresh DAP fertilizer are available at Main Bazar Chowk. Morning counter opens at 08:00 AM.',
    targetGroup: 'Farmers & Kisan Colony',
    notifiedCount: 192,
    createdAt: '05/12/2026 09:15 AM'
  },
  {
    id: 'ba-2',
    businessId: 'biz-10',
    businessName: 'Daharwal CSC Center',
    title: 'Scholarship & Ayushman e-KYC Counter Extended Till 07:00 PM',
    message:
      'Students and pension beneficiaries can complete biometric e-KYC without queue delays opposite Panchayat Bhawan.',
    targetGroup: 'Students & All Villagers',
    notifiedCount: 248,
    createdAt: '03/12/2026 11:00 AM'
  },
  {
    id: 'ba-3',
    businessId: 'biz-5',
    businessName: 'Patel Dairy',
    title: 'Fresh Morning & Evening Milk, Curd & Paneer Slots Open',
    message:
      'Clean chilled buffalo milk and fresh paneer available daily from 06:00 AM at Kisan Colony Cross.',
    targetGroup: 'All Wards',
    notifiedCount: 145,
    createdAt: '01/12/2026 07:30 AM'
  }
];

export const mockDirectoryEntries: VillageDirectoryEntry[] = [
  {
    id: 'dir-1',
    name: 'Govt. High School Jivnara',
    category: 'Schools',
    ward: 6,
    address: 'Saraswati Nagar, Ward 06, Jivnara',
    contact: '+91 98XXXXXX51',
    openingHours: '10:00 AM – 04:30 PM',
    description: 'Classes 6 to 10 co-educational government school with boundary wall upgrade in progress.',
    inchargeName: 'Suresh Yadav (Senior Teacher)'
  },
  {
    id: 'dir-2',
    name: 'Govt. Primary School Patel Mohalla',
    category: 'Schools',
    ward: 1,
    address: 'Patel Mohalla, Ward 01, Jivnara',
    contact: '+91 98XXXXXX52',
    openingHours: '10:00 AM – 04:00 PM',
    description: 'Primary school Classes 1 to 5 with mid-day meal kitchen.',
    inchargeName: 'Kavita Yadav'
  },
  {
    id: 'dir-3',
    name: 'Govt. Degree College Waraseoni (Nearest)',
    category: 'Colleges',
    ward: 8,
    address: 'Waraseoni Tehsil HQ (6 km from Jivnara)',
    contact: '07633-250XXX (Demo)',
    openingHours: '10:00 AM – 05:00 PM',
    description: 'Undergraduate B.A., B.Sc., B.Com. & Post-Graduate programs.',
    inchargeName: 'Student Helpdesk'
  },
  {
    id: 'dir-4',
    name: 'Civil Hospital Waraseoni',
    category: 'Hospitals',
    ward: 8,
    address: 'Hospital Road, Waraseoni, Dist. Balaghat (6 km)',
    contact: '108 / Emergency',
    openingHours: '24 Hours Emergency',
    description: 'Referral hospital with maternity, X-ray & emergency trauma care.'
  },
  {
    id: 'dir-5',
    name: 'Ayushman Arogya Mandir (Health Sub-Centre)',
    category: 'Health centers',
    ward: 8,
    address: 'Near Bazar Chowk, Ward 08, Jivnara',
    contact: '+91 98XXXXXX53',
    openingHours: '09:00 AM – 04:00 PM',
    description: 'Primary OPD, immunization, maternal checkup, and essential free medicines.',
    inchargeName: 'Dr. Priya Gautam (Visiting MO)'
  },
  {
    id: 'dir-6',
    name: 'Model Anganwadi Centre – 01 & 02',
    category: 'Anganwadi centers',
    ward: 1,
    address: 'Patel Mohalla & Hanuman Mandir Marg',
    contact: '+91 98XXXXXX54',
    openingHours: '09:30 AM – 02:30 PM',
    description: 'Early childhood nutrition, pre-school learning, and maternal nutrition support.',
    inchargeName: 'Sunita Patle (Supervisor Support)'
  },
  {
    id: 'dir-7',
    name: 'Waraseoni Police Station & Jivnara Beat',
    category: 'Police stations',
    ward: 3,
    address: 'Station Road, Waraseoni / Beat Post Ward 03',
    contact: '112 / Helpline',
    openingHours: '24 Hours',
    description: 'Law & order, Dial 112 rapid response, and citizen verification.'
  },
  {
    id: 'dir-8',
    name: 'Gram Panchayat Bhawan Jivnara',
    category: 'Panchayat offices',
    ward: 1,
    address: 'Main Road, Ward 01, Jivnara, Tehsil Waraseoni, Balaghat (M.P.)',
    contact: '+91 98XXXXXX01',
    openingHours: '10:30 AM – 05:30 PM',
    description: 'Office of Sarpanch Nehal T S Gautam & Secretary Mahesh Nagpure, Gram Sabha hall, and public grievance desk.',
    inchargeName: defaultSarpanchProfile.fullName
  },
  {
    id: 'dir-9',
    name: 'Rural Bank Branch & BC Point – Jivnara',
    category: 'Banks',
    ward: 8,
    address: 'Main Bazar Road, Ward 08, Jivnara',
    contact: '+91 98XXXXXX55',
    openingHours: '10:00 AM – 04:00 PM',
    description: 'DBT account opening, Kisan Credit Card, PM-Kisan & pension withdrawals.',
    inchargeName: 'Pooja Lilhare'
  },
  {
    id: 'dir-10',
    name: 'Daharwal CSC Center',
    category: 'CSC centers',
    ward: 1,
    address: 'Opposite Panchayat Bhawan, Ward 01, Jivnara',
    contact: '+91 98XXXXXX40',
    openingHours: '09:30 AM – 06:30 PM',
    description: 'Aadhaar e-KYC, Ayushman cards, PAN, and government portal services.',
    inchargeName: 'Kamlesh Daharwal'
  },
  {
    id: 'dir-11',
    name: 'Lilhare MP Online Center',
    category: 'MP Online centers',
    ward: 6,
    address: 'Near Govt. High School, Ward 06, Jivnara',
    contact: '+91 98XXXXXX34',
    openingHours: '09:00 AM – 07:00 PM',
    description: 'Exam application forms, scholarships, electricity bill payments, and certificates.',
    inchargeName: 'Rohit Lilhare'
  },
  {
    id: 'dir-12',
    name: 'Yadav Krishi Seva Kendra',
    category: 'Agriculture stores',
    ward: 8,
    address: 'Main Bazar Chowk, Ward 08, Jivnara',
    contact: '+91 98XXXXXX32',
    openingHours: '08:00 AM – 08:00 PM',
    description: 'Certified seeds, fertilizers, sprayers, and farming inputs.',
    inchargeName: 'Vijay Yadav'
  },
  {
    id: 'dir-13',
    name: '108 Ambulance & Fire Emergency Desk',
    category: 'Emergency services',
    ward: 1,
    address: 'Waraseoni Tehsil Rapid Response Unit',
    contact: '108 / 101 / 112',
    openingHours: '24 x 7 Active',
    description: 'Emergency medical ambulance, fire brigade, and disaster helpline.'
  }
];

export const mockGalleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Ward 03 CC Road Construction Progress (Illustrative Demo)',
    category: 'Development Works',
    imageUrl: demoImages.projects.ccRoadAfter,
    date: '22/11/2026',
    ward: 3,
    caption: 'Concrete curing completed on main village lane with clean drainage shoulders.'
  },
  {
    id: 'gal-2',
    title: 'Solar Streetlight Commissioning Across Junctions (Illustrative Demo)',
    category: 'Development Works',
    imageUrl: demoImages.projects.solarStreetlight,
    date: '20/10/2026',
    ward: 8,
    caption: '40 dusk-to-dawn LED solar poles installed across Jivnara main road and wards.'
  },
  {
    id: 'gal-3',
    title: 'Gandhi Jayanti Gram Sabha & Social Audit (Illustrative Demo)',
    category: 'Gram Sabha',
    imageUrl: demoImages.village.gramSabha,
    date: '02/10/2026',
    ward: 1,
    caption: 'Citizens gathered at Panchayat Bhawan courtyard for open budget review and resolutions.'
  },
  {
    id: 'gal-4',
    title: 'Anganwadi Building Repair & Learning Campus (Illustrative Demo)',
    category: 'Development Works',
    imageUrl: demoImages.projects.schoolAnganwadi,
    date: '25/09/2026',
    ward: 1,
    caption: 'Repaired building with clean veranda and child-friendly educational walls.'
  },
  {
    id: 'gal-5',
    title: 'Drinking Water Overhead Tank & Pipeline Expansion (Illustrative Demo)',
    category: 'Development Works',
    imageUrl: demoImages.projects.waterTank,
    date: '15/11/2026',
    ward: 5,
    caption: '50,000-litre overhead service tank supplying Nal Jal tap connections.'
  },
  {
    id: 'gal-6',
    title: 'Balaghat Paddy Harvest & Irrigation Fields (Illustrative Demo)',
    category: 'Agriculture',
    imageUrl: demoImages.village.paddyFields,
    date: '18/11/2026',
    ward: 7,
    caption: 'Green agricultural fields and farm bunds around Kisan Colony, Jivnara.'
  },
  {
    id: 'gal-7',
    title: 'Ayushman Arogya Mandir Health Checkup Camp (Illustrative Demo)',
    category: 'Community Events',
    imageUrl: demoImages.village.arogyaMandir,
    date: '10/11/2026',
    ward: 8,
    caption: 'Community maternal & primary health camp hosted with district medical team.'
  },
  {
    id: 'gal-8',
    title: 'Village Pond Renovation & Talab Bund Conservation (Illustrative Demo)',
    category: 'Village Heritage',
    imageUrl: demoImages.village.villagePond,
    date: '12/11/2026',
    ward: 9,
    caption: 'Jivnara Talab water conservation and ghat beautification project.'
  }
];

export const mockAuditLogs: AuditLogEntry[] = [
  {
    id: 'aud-1',
    action: 'Approved Notice',
    module: 'Gram Informer',
    details: 'Published "Gram Sabha Baithak ki Suchna — 15 December 2026" across 10 wards.',
    userName: defaultSarpanchProfile.fullName,
    userRole: 'Sarpanch',
    timestamp: '06/12/2026 04:15 PM'
  },
  {
    id: 'aud-2',
    action: 'Updated Project Progress',
    module: 'Projects',
    details: 'Updated WRK-JIV-2026-03 (Drainage Construction – Ward 02) progress to 96% for final inspection.',
    userName: 'Nitin Nagpure',
    userRole: 'Civil Engineer',
    timestamp: '06/12/2026 02:30 PM'
  },
  {
    id: 'aud-3',
    action: 'Assigned Complaint',
    module: 'Complaints',
    details: 'Assigned #GPJ-2026-00102 (Ward 05 Handpump Kharab) to Prakash Daharwal for urgent repair.',
    userName: 'Mahesh Nagpure',
    userRole: 'Panchayat Secretary',
    timestamp: '06/12/2026 11:20 AM'
  },
  {
    id: 'aud-4',
    action: 'Verified Document',
    module: 'Documents',
    details: 'Uploaded Social Audit Gram Sabha Attendance Register to public digital repository.',
    userName: 'Savita Nagpure',
    userRole: 'Sahayak Secretary',
    timestamp: '05/12/2026 05:10 PM'
  }
];
