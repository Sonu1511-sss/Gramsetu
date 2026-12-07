import { Scheme } from '../types';

export const mockSchemes: Scheme[] = [
  {
    id: 'sch-1',
    code: 'PMAY-G',
    name: 'Pradhan Mantri Awas Yojana – Gramin',
    nameHindi: 'प्रधानमंत्री आवास योजना – ग्रामीण',
    category: 'Housing',
    department: 'Ministry of Rural Development (Demo Info)',
    description: 'Financial assistance for eligible rural families living in kutcha or dilapidated houses to construct a pucca home with basic amenities.',
    benefits: '₹1,20,000 financial grant in plain areas (DBT in 3 installments) + 90 days MGNREGA wage convergence + ₹12,000 toilet assistance.',
    eligibilityCriteria: [
      'Family listed in SECC / Awas+ priority verification list',
      'Living in kutcha wall and kutcha roof shelter or zero-room house',
      'No adult member owns a pucca house anywhere in India'
    ],
    requiredDocuments: ['Aadhaar Card', 'Samagra Family ID', 'Bank Passbook (DBT linked)', 'MGNREGA Job Card'],
    applicationProcess: 'Gram Sabha priority verification followed by CSC/Panchayat Secretary portal geo-tagging and sanction.',
    officialPortalUrl: 'https://pmayg.nic.in',
    enrolledBeneficiaries: 164,
    pendingApplications: 22,
    sanctionedAmount: '₹1,96,80,000 (Demo)',
    isNew: true,
    isDemoContent: true
  },
  {
    id: 'sch-2',
    code: 'PM-KISAN',
    name: 'PM Kisan Samman Nidhi Yojana',
    nameHindi: 'प्रधानमंत्री किसान सम्मान निधि योजना',
    category: 'Agriculture',
    department: 'Ministry of Agriculture & Farmers Welfare (Demo Info)',
    description: 'Direct annual income support for small and marginal landholding farmer families to meet crop input expenses.',
    benefits: '₹6,000 per year transferred directly to farmer bank accounts in three equal ₹2,000 installments (+ ₹4,000 state top-up where applicable).',
    eligibilityCriteria: [
      'Cultivable landholding family registered in revenue Khasra records',
      'Aadhaar e-KYC and land seeding completed',
      'Non-institutional taxpayer exclusion criteria satisfied'
    ],
    requiredDocuments: ['Land Record (Khasra / B1)', 'Aadhaar Card', 'Bank Account Passbook', 'Registered Mobile Number'],
    applicationProcess: 'Apply via CSC / Patwari verification and online e-KYC on PM-Kisan portal.',
    officialPortalUrl: 'https://pmkisan.gov.in',
    enrolledBeneficiaries: 482,
    pendingApplications: 14,
    sanctionedAmount: '₹28,92,000 / yr (Demo)',
    isDemoContent: true
  },
  {
    id: 'sch-3',
    code: 'AYUSHMAN',
    name: 'Ayushman Bharat – PM Jan Arogya Yojana',
    nameHindi: 'आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना',
    category: 'Health',
    department: 'National Health Authority (Demo Info)',
    description: 'Cashless secondary and tertiary hospitalization health coverage for economically vulnerable families.',
    benefits: 'Up to ₹5,00,000 cashless medical coverage per family per year across empanelled public and private hospitals.',
    eligibilityCriteria: [
      'SECC / Ration Card (BPL / Antyodaya) eligible households',
      'Senior citizens 70+ under expanded coverage guidelines'
    ],
    requiredDocuments: ['Aadhaar Card', 'Ration Card / Samagra ID', 'Registered Mobile OTP'],
    applicationProcess: 'Visit Panchayat CSC or Health Sub-Centre for instant biometric Golden Card generation.',
    officialPortalUrl: 'https://beneficiary.nha.gov.in',
    enrolledBeneficiaries: 690,
    pendingApplications: 28,
    sanctionedAmount: 'Health Cover ₹5L/Family (Demo)',
    isDemoContent: true
  },
  {
    id: 'sch-4',
    code: 'PENSION',
    name: 'Indira Gandhi National Old Age & Widow Pension',
    nameHindi: 'सामाजिक सुरक्षा वृद्धावस्था एवं विधवा पेंशन योजना',
    category: 'Pension',
    department: 'Social Justice & Empowerment Dept (Demo Info)',
    description: 'Monthly social security pension for senior citizens (60+), widows, and differently-abled residents from BPL families.',
    benefits: '₹600 – ₹1,000 monthly pension credited directly into beneficiary bank account.',
    eligibilityCriteria: [
      'Resident of Gram Panchayat Jivnara aged 60+ (or eligible widow/divyang)',
      'Listed under BPL / Social Security Samagra portal'
    ],
    requiredDocuments: ['Age Proof / Aadhaar', 'BPL / Samagra Card', 'Bank Passbook', '2 Passport Photos'],
    applicationProcess: 'Submit application at Gram Panchayat Bhawan for Secretary verification & Janpad sanction.',
    officialPortalUrl: 'https://nsap.nic.in',
    enrolledBeneficiaries: 138,
    pendingApplications: 7,
    sanctionedAmount: '₹9,93,600 / yr (Demo)',
    isDemoContent: true
  },
  {
    id: 'sch-5',
    code: 'MGNREGA',
    name: 'Mahatma Gandhi National Rural Employment Guarantee',
    nameHindi: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी योजना',
    category: 'Employment',
    department: 'Department of Rural Development (Demo Info)',
    description: 'Guaranteed wage employment up to 100 days per financial year to rural households for unskilled manual work on village assets.',
    benefits: 'Guaranteed daily wages via DBT plus creation of durable village roads, ponds, and irrigation structures.',
    eligibilityCriteria: [
      'Adult members (18+) of rural households willing to perform unskilled manual work',
      'Valid Panchayat Job Card holder'
    ],
    requiredDocuments: ['Aadhaar Card', 'Bank Account Details', 'Passport Photo', 'Family Samagra ID'],
    applicationProcess: 'Apply for Job Card through Gram Rojgar Sahayak (GRS) at Panchayat Bhawan.',
    officialPortalUrl: 'https://nrega.nic.in',
    enrolledBeneficiaries: 410,
    pendingApplications: 19,
    sanctionedAmount: '₹42,50,000 Wages (Demo)',
    isDemoContent: true
  },
  {
    id: 'sch-6',
    code: 'POST-MATRIC',
    name: 'State Post-Matric & Merit Student Scholarship',
    nameHindi: 'पोस्ट-मैट्रिक एवं मेधावी छात्रवृत्ति योजना',
    category: 'Scholarship',
    department: 'Tribal / Higher Education Dept (Demo Info)',
    description: 'Tuition fee reimbursement and annual academic stipend for village students pursuing Class 11–12, ITI, Diploma, or Graduation.',
    benefits: '₹3,500 – ₹18,000 annual scholarship support directly into student bank account.',
    eligibilityCriteria: [
      'Permanent resident enrolled in recognized school/college/ITI',
      'Minimum 75% attendance & family income criteria as per state norms'
    ],
    requiredDocuments: ['Previous Marksheet', 'Bonafide Certificate', 'Income & Caste Certificate', 'Aadhaar-linked Bank Account'],
    applicationProcess: 'Online registration on State Scholarship Portal verified by institution.',
    officialPortalUrl: 'https://scholarships.gov.in',
    enrolledBeneficiaries: 192,
    pendingApplications: 15,
    sanctionedAmount: '₹14,40,000 (Demo)',
    isNew: true,
    isDemoContent: true
  },
  {
    id: 'sch-7',
    code: 'LADLI-BEHNA',
    name: 'Mukhyamantri Ladli Behna & SHG Empowerment',
    nameHindi: 'मुख्यमंत्री लाड़ली बहना एवं महिला स्व-सहायता समूह योजना',
    category: 'Women Welfare',
    department: 'Women & Child Development Dept (Demo Info)',
    description: 'Monthly economic independence transfer and low-interest SHG livelihood credit support for women residents.',
    benefits: '₹1,250 monthly direct bank transfer + Self-Help Group revolving fund support.',
    eligibilityCriteria: [
      'Local resident married/widow woman aged 21–60 years',
      'Family annual income below ₹2.5 Lakh and DBT-enabled bank account'
    ],
    requiredDocuments: ['Samagra ID (e-KYC completed)', 'Aadhaar Card', 'DBT-Enabled Bank Account'],
    applicationProcess: 'Verification at Panchayat CSC Desk & Gram Sabha enrollment camp.',
    officialPortalUrl: 'https://cmladlibahna.mp.gov.in',
    enrolledBeneficiaries: 518,
    pendingApplications: 11,
    sanctionedAmount: '₹77,70,000 / yr (Demo)',
    isDemoContent: true
  },
  {
    id: 'sch-8',
    code: 'SOIL-CROP',
    name: 'Krishi Sinchai, Soil Health & Seed Subsidy Scheme',
    nameHindi: 'कृषि सिंचाई, मृदा स्वास्थ्य एवं बीज अनुदान योजना',
    category: 'Agriculture',
    department: 'Agriculture & Farmers Welfare (Demo Info)',
    description: 'Subsidized sprinkler/drip irrigation kits, free soil testing cards, and high-yield certified seeds.',
    benefits: 'Up to 50% subsidy on micro-irrigation kits & ₹400/quintal certified seed assistance.',
    eligibilityCriteria: [
      'Registered farmer with valid Khasra & Kisan Credit Card / Bank Account',
      'Priority for small & marginal farmers'
    ],
    requiredDocuments: ['Khasra B1 Copy', 'Aadhaar Card', 'Bank Passbook', 'Quotation from Approved Dealer'],
    applicationProcess: 'Online application via MP Krishi / Farmer Welfare portal or Block Agriculture Officer.',
    officialPortalUrl: 'https://farmer.mp.gov.in',
    enrolledBeneficiaries: 265,
    pendingApplications: 18,
    sanctionedAmount: '₹18,20,000 (Demo)',
    isDemoContent: true
  },
  {
    id: 'sch-9',
    code: 'SKILL-INDIA',
    name: 'Rural Youth Digital & Technical Skill Mission',
    nameHindi: 'ग्रामीण युवा डिजिटल एवं तकनीकी कौशल प्रशिक्षण योजना',
    category: 'Education',
    department: 'Skill Development & Entrepreneurship (Demo Info)',
    description: 'Free 3-month certified vocational training in Electrician, Solar Technician, Tally/Computer Operator, and Tailoring.',
    benefits: 'Free training + government certificate + placement assistance at Block/District level.',
    eligibilityCriteria: [
      'Village youth aged 18–32 years',
      'Minimum 8th / 10th pass depending on trade'
    ],
    requiredDocuments: ['Aadhaar Card', 'School Marksheet', 'Passport Photos'],
    applicationProcess: 'Register at Panchayat Skill Desk or Career Guidance module on this portal.',
    officialPortalUrl: 'https://www.skillindiadigital.gov.in',
    enrolledBeneficiaries: 84,
    pendingApplications: 21,
    sanctionedAmount: 'Free Certification (Demo)',
    isNew: true,
    isDemoContent: true
  },
  {
    id: 'sch-10',
    code: 'JJM-NALJAL',
    name: 'Jal Jeevan Mission – Har Ghar Jal',
    nameHindi: 'जल जीवन मिशन – हर घर नल से जल',
    category: 'Rural Development',
    department: 'Public Health Engineering Dept (Demo Info)',
    description: 'Functional household tap water connection (FHTC) providing clean metered drinking water to every household.',
    benefits: 'Assured 55 LPCD treated tap water supply to every home in all 10 wards.',
    eligibilityCriteria: [
      'All permanent households in Gram Panchayat Jivnara',
      'Monthly Gram Jal Samiti maintenance contribution compliance'
    ],
    requiredDocuments: ['Household Ref ID', 'Aadhaar Card of Head of Family'],
    applicationProcess: 'Automatic ward-wise coverage through Gram Panchayat Jal Samiti.',
    officialPortalUrl: 'https://jaljeevanmission.gov.in',
    enrolledBeneficiaries: 810,
    pendingApplications: 42,
    sanctionedAmount: '₹64,00,000 Infra (Demo)',
    isDemoContent: true
  }
];
