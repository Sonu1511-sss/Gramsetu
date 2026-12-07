import { demoImages } from '../assets/demoImages';

export interface SarpanchProfileConfig {
  fullName: string;
  fullNameHindi: string;
  designation: string;
  designationHindi: string;
  gramPanchayat: string;
  accountRole: 'sarpanch';
  platform: string;
  developedBy: string;
  avatar: string;
  contactPhone: string;
  contactEmail: string;
  officeLocation: string;
  officeHours: string;
  about: string;
  responsibilities: string[];
  termLabel: string;
}

export interface VillageConfig {
  websiteName: string;
  websiteNameHindi: string;
  subtitle: string;
  subtitleHindi: string;
  tagline: string;
  taglineHindi: string;
  poweredBy: string;
  villageName: string;
  gramPanchayatName: string;
  block: string;
  district: string;
  state: string;
  pincode: string;
  lgdCode: string;
  email: string;
  phone: string;
  officeAddress: string;
  officeHours: string;
  logoText: string;
  logoUrl?: string;
  heroBannerUrl: string;
  sarpanchProfile: SarpanchProfileConfig;
  sarpanchMessage: string;
  sarpanchMessageHindi: string;
  villageIntro: string;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    lightGreen: string;
    background: string;
  };
  emergencyContacts: {
    id: string;
    label: string;
    number: string;
    department: string;
  }[];
}

export const defaultSarpanchProfile: SarpanchProfileConfig = {
  fullName: 'Nehal T S Gautam',
  fullNameHindi: 'नेहल टी एस गौतम',
  designation: 'Sarpanch',
  designationHindi: 'सरपंच',
  gramPanchayat: 'Jivnara',
  accountRole: 'sarpanch',
  platform: 'Digital Gram Panchayat',
  developedBy: 'TAVQEN Technologies',
  // Initials-based avatar rendered by <Avatar /> unless an actual photo is uploaded
  avatar: '',
  contactPhone: '',
  contactEmail: 'sarpanch.jivnara@demo.portal (Demo)',
  officeLocation: 'Panchayat Bhawan, Village Jivnara, Block Waraseoni, Dist. Balaghat, Madhya Pradesh',
  officeHours: 'Mon – Sat, 10:30 AM – 5:30 PM (Demo)',
  about:
    'Serving as Sarpanch of Gram Panchayat Jivnara on the Digital Gram Panchayat demonstration platform, focused on transparent rural governance, timely citizen grievance redressal, Gram Sabha participation, and village infrastructure development.',
  responsibilities: [
    'Preside over Gram Sabha & Panchayat Standing Committee meetings',
    'Monitor development works, estimates & completion quality across all 10 wards',
    'Supervise citizen grievance redressal & escalation resolution',
    'Ensure public financial transparency & social audit compliance',
    'Coordinate government scheme outreach & digital Gram Informer announcements'
  ],
  termLabel: 'Demo Profile'
};

export const defaultVillageConfig: VillageConfig = {
  websiteName: 'Gram Panchayat Jivnara',
  websiteNameHindi: 'ग्राम पंचायत जिवनारा',
  subtitle: 'Digital Gram Panchayat',
  subtitleHindi: 'डिजिटल ग्राम पंचायत',
  tagline: 'One Village. One Digital Platform. Connected Governance.',
  taglineHindi: 'एक गाँव। एक डिजिटल प्लेटफ़ॉर्म। सशक्त एवं पारदर्शी शासन।',
  poweredBy: 'TAVQEN Technologies',
  villageName: 'Jivnara',
  gramPanchayatName: 'Gram Panchayat Jivnara',
  block: 'Waraseoni',
  district: 'Balaghat',
  state: 'Madhya Pradesh',
  pincode: '481331',
  lgdCode: '234518 (Demo)',
  email: 'contact@jivnara.demo',
  phone: '+91 98XXXXXX01 (Demo)',
  officeAddress: 'Panchayat Bhawan, Village Jivnara, Ward 01, Block Waraseoni, District Balaghat, Madhya Pradesh - 481331',
  officeHours: 'Mon – Sat, 10:30 AM – 5:30 PM',
  logoText: 'GPJ',
  heroBannerUrl: demoImages.village.heroBanner,
  sarpanchProfile: defaultSarpanchProfile,
  sarpanchMessage:
    'Welcome to the Digital Gram Panchayat portal of Gram Panchayat Jivnara. Our focus is transparent village development, timely citizen grievance resolution, active Gram Sabha participation, and connecting our farmers, students, and local entrepreneurs on one platform.',
  sarpanchMessageHindi:
    'ग्राम पंचायत जिवनारा के डिजिटल ग्राम पंचायत पोर्टल में आपका स्वागत है। हमारा उद्देश्य पारदर्शी ग्राम विकास, त्वरित शिकायत निवारण, सक्रिय ग्राम सभा तथा किसानों, विद्यार्थियों और स्थानीय व्यापारियों को एक डिजिटल मंच पर जोड़ना है।',
  villageIntro:
    'Gram Panchayat Jivnara is a rural self-governance body in the Balaghat region of Madhya Pradesh comprising 10 wards, fertile paddy and wheat agricultural lands, community ponds, schools, Anganwadi centres, and health services.',
  theme: {
    primary: '#14532D',
    secondary: '#166534',
    accent: '#F59E0B',
    lightGreen: '#DCFCE7',
    background: '#F8FAFC',
  },
  emergencyContacts: [
    { id: 'em-1', label: 'Panchayat Control Desk', number: '+91 98XXXXXX01 (Demo)', department: 'Panchayat Bhawan, Jivnara' },
    { id: 'em-2', label: 'Police Assistance (Dial 112)', number: '112 (Emergency)', department: 'Waraseoni Police Station' },
    { id: 'em-3', label: 'Ambulance & Primary Health', number: '108 / 102', department: 'Jivnara Health Sub-Centre' },
    { id: 'em-4', label: 'Electricity Fault Helpline', number: '1912', department: 'Rural Feeder Sub-Station' },
    { id: 'em-5', label: 'Water & Handpump Repair Desk', number: '+91 98XXXXXX14 (Demo)', department: 'Nal-Jal & Handpump Team' },
    { id: 'em-6', label: 'Women & Child Helpline', number: '1098 / 181', department: 'Anganwadi & Mahila Desk' },
  ],
};
