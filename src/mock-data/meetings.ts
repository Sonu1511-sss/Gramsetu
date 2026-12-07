import { GramSabhaMeeting } from '../types';
import { defaultSarpanchProfile } from '../config/villageConfig';

export const mockMeetings: GramSabhaMeeting[] = [
  {
    id: 'mtg-1',
    title: 'Special Winter Gram Sabha — PMAY-G Priority & Irrigation Plan',
    titleHindi: 'विशेष शीतकालीन ग्राम सभा — आवास प्राथमिकता एवं सिंचाई कार्ययोजना',
    meetingType: 'Special Gram Sabha',
    date: '15/12/2026',
    time: '11:00 AM',
    venue: 'Gram Panchayat Bhawan Courtyard, Jivnara',
    status: 'upcoming',
    chairperson: `${defaultSarpanchProfile.fullName} (Sarpanch)`,
    secretary: 'Mahesh Nagpure (Secretary)',
    quorumRequired: 120,
    actualAttendance: 0,
    agenda: [
      {
        id: 'ag-1',
        order: 1,
        title: 'PMAY-G Awas+ Priority List Verification',
        description: 'Public reading and Gram Sabha verification of pending housing applications across all 10 wards.',
        proposedBy: 'Panchayat Secretary'
      },
      {
        id: 'ag-2',
        order: 2,
        title: 'Rabi Canal & Talab Bund Desilting',
        description: 'MGNREGA convergence proposal for Ward 07 & Ward 09 irrigation channels and pond bund strengthening.',
        proposedBy: 'Up-Sarpanch'
      },
      {
        id: 'ag-3',
        order: 3,
        title: 'Jal Jeevan Mission User Charge Policy',
        description: 'Community consensus on ₹50/month household tap water maintenance fund (Demo Proposal).',
        proposedBy: 'Gram Jal Samiti'
      }
    ],
    discussionPoints: [
      'Verify no eligible kutcha house family is excluded from the Awas+ priority list.',
      'Confirm Kotwar announcement coverage across all 10 wards ahead of meeting.'
    ],
    resolutions: [
      {
        id: 'res-1',
        resolutionNumber: 'RES-DEC-01',
        title: 'Approve 2026-27 Winter MGNREGA Action Plan',
        decision: 'Deferred',
        responsiblePerson: 'Dinesh Lilhare',
        deadline: '15/12/2026',
        status: 'Pending'
      }
    ],
    actionItems: [
      {
        id: 'act-1',
        task: 'Print ward-wise beneficiary list for public courtyard display',
        assignedTo: 'Savita Nagpure',
        deadline: '13/12/2026',
        priority: 'High',
        status: 'In Progress'
      },
      {
        id: 'act-2',
        task: 'Arrange public mic, seating & drinking water at Panchayat courtyard',
        assignedTo: 'Kamlesh Daharwal',
        deadline: '14/12/2026',
        priority: 'Medium',
        status: 'Open'
      }
    ],
    documentName: 'Gram_Sabha_Notice_15Dec2026_Demo.pdf',
    attendeesList: [
      { id: 'at-1', name: defaultSarpanchProfile.fullName, ward: 1, role: 'Sarpanch', attended: true },
      { id: 'at-2', name: 'Rajesh Navare', ward: 7, role: 'Up-Sarpanch', attended: true },
      { id: 'at-3', name: 'Mahesh Nagpure', ward: 1, role: 'Secretary', attended: true },
      { id: 'at-4', name: 'Rekha Patel', ward: 4, role: 'Ward Panch', attended: false },
      { id: 'at-5', name: 'Ramesh Patle', ward: 1, role: 'Farmer Representative', attended: false }
    ]
  },
  {
    id: 'mtg-2',
    title: 'Standing Committee Review — Drainage & Sanitation',
    titleHindi: 'स्थायी समिति बैठक — नाली एवं स्वच्छता समीक्षा',
    meetingType: 'Panchayat Standing Committee',
    date: '22/12/2026',
    time: '02:30 PM',
    venue: 'Panchayat Meeting Hall, Jivnara',
    status: 'upcoming',
    chairperson: 'Rajesh Navare (Up-Sarpanch)',
    secretary: 'Mahesh Nagpure',
    quorumRequired: 15,
    actualAttendance: 0,
    agenda: [
      {
        id: 'ag-4',
        order: 1,
        title: 'Review Ward 02 Covered Drain Inspection',
        description: 'Inspect completion certificate and remaining precast slab finishing.',
        proposedBy: 'Anita Navare'
      },
      {
        id: 'ag-5',
        order: 2,
        title: 'Waste Cart Route Optimization',
        description: 'Assign fixed morning collection timings for all 10 wards.',
        proposedBy: 'Prakash Daharwal'
      }
    ],
    discussionPoints: ['Finalize winter door-to-door waste collection timings for outer wards.'],
    resolutions: [],
    actionItems: [
      {
        id: 'act-3',
        task: 'Prepare ward-wise sanitation cart roster',
        assignedTo: 'Prakash Daharwal',
        deadline: '20/12/2026',
        priority: 'Medium',
        status: 'Open'
      }
    ],
    documentName: 'Standing_Committee_Agenda_22Dec2026_Demo.pdf',
    attendeesList: [
      { id: 'at-6', name: 'Rajesh Navare', ward: 7, role: 'Up-Sarpanch', attended: true },
      { id: 'at-7', name: 'Anita Navare', ward: 2, role: 'Ward Panch', attended: true },
      { id: 'at-8', name: 'Prakash Daharwal', ward: 4, role: 'Mate', attended: false }
    ]
  },
  {
    id: 'mtg-3',
    title: 'Gandhi Jayanti Regular Gram Sabha & Social Audit',
    titleHindi: 'नियमित ग्राम सभा एवं सामाजिक अंकेक्षण',
    meetingType: 'Social Audit',
    date: '02/10/2026',
    time: '10:30 AM',
    venue: 'Panchayat Bhawan Courtyard, Jivnara',
    status: 'completed',
    chairperson: defaultSarpanchProfile.fullName,
    secretary: 'Mahesh Nagpure',
    quorumRequired: 120,
    actualAttendance: 168,
    agenda: [
      {
        id: 'ag-6',
        order: 1,
        title: 'Half-Yearly Expenditure Social Audit',
        description: 'Public verification of 15th FC & MGNREGA measurement bills.',
        proposedBy: 'Social Audit Team'
      },
      {
        id: 'ag-7',
        order: 2,
        title: 'Approval of Ward 03 CC Road & School Wall',
        description: 'Budget allocation for Q3 priority village infrastructure.',
        proposedBy: 'Rekha Patel'
      }
    ],
    discussionPoints: [
      'Citizens appreciated solar streetlight coverage in Bazar Ward and junctions.',
      'Requested faster leak repairs along Ward 05 drinking water pipeline.'
    ],
    resolutions: [
      {
        id: 'res-2',
        resolutionNumber: 'RES-OCT-01',
        title: 'Sanction ₹8.50 Lakh for Ward 03 CC Road Construction (Demo)',
        decision: 'Passed Unanimously',
        responsiblePerson: 'Nitin Nagpure',
        deadline: '28/12/2026',
        status: 'In Progress'
      },
      {
        id: 'res-3',
        resolutionNumber: 'RES-OCT-02',
        title: 'Sanction ₹6.20 Lakh for Government School Boundary Wall (Demo)',
        decision: 'Passed Unanimously',
        responsiblePerson: 'Sunita Patle',
        deadline: '30/01/2027',
        status: 'In Progress'
      }
    ],
    actionItems: [
      {
        id: 'act-4',
        task: 'Upload Social Audit register to Digital Repository',
        assignedTo: 'Savita Nagpure',
        deadline: '10/10/2026',
        priority: 'High',
        status: 'Completed'
      }
    ],
    minutesSummary:
      'Quorum achieved with 168 citizens (including 72 women). Social audit cleared without financial discrepancy; two priority infrastructure resolutions passed unanimously under chairpersonship of Nehal T S Gautam.',
    documentName: 'Minutes_GramSabha_02Oct2026_Demo.pdf',
    attendeesList: [
      { id: 'at-9', name: defaultSarpanchProfile.fullName, ward: 1, role: 'Sarpanch', attended: true },
      { id: 'at-10', name: 'Mahesh Nagpure', ward: 1, role: 'Secretary', attended: true },
      { id: 'at-11', name: 'Rekha Patel', ward: 4, role: 'Ward Panch', attended: true },
      { id: 'at-12', name: 'Deepak Gautam', ward: 3, role: 'Citizen', attended: true }
    ]
  },
  {
    id: 'mtg-4',
    title: 'Independence Day Gram Sabha — Jal Conservation & Plantation',
    titleHindi: 'स्वतंत्रता दिवस ग्राम सभा — जल संरक्षण एवं वृक्षारोपण समीक्षा',
    meetingType: 'Regular Gram Sabha',
    date: '15/08/2026',
    time: '09:30 AM',
    venue: 'Govt. High School Ground, Jivnara',
    status: 'completed',
    chairperson: defaultSarpanchProfile.fullName,
    secretary: 'Mahesh Nagpure',
    quorumRequired: 120,
    actualAttendance: 215,
    agenda: [
      {
        id: 'ag-8',
        order: 1,
        title: 'Rainwater Harvesting & Pond Bund Tree Plantation',
        description: 'Plant 350 saplings around Talab Para and Naya Jivnara road.',
        proposedBy: 'Meena Lilhare'
      }
    ],
    discussionPoints: ['School students and SHG members pledged 100% household waste segregation.'],
    resolutions: [
      {
        id: 'res-4',
        resolutionNumber: 'RES-AUG-01',
        title: 'Approve Village Sanitation Improvement & Compost Shed Work',
        decision: 'Passed Unanimously',
        responsiblePerson: 'Prakash Daharwal',
        deadline: '10/01/2027',
        status: 'In Progress'
      }
    ],
    actionItems: [
      {
        id: 'act-5',
        task: 'Complete 350 sapling plantation around Jivnara Talab & Naya Jivnara',
        assignedTo: 'Dinesh Lilhare',
        deadline: '30/08/2026',
        priority: 'Medium',
        status: 'Completed'
      }
    ],
    minutesSummary:
      'Strong community turnout (215 residents). Approved sanitation compost infrastructure under Swachh Bharat Mission and monsoon green village plantation.',
    documentName: 'Minutes_GramSabha_15Aug2026_Demo.pdf',
    attendeesList: [
      { id: 'at-13', name: defaultSarpanchProfile.fullName, ward: 1, role: 'Sarpanch', attended: true },
      { id: 'at-14', name: 'Meena Lilhare', ward: 9, role: 'Ward Panch', attended: true }
    ]
  },
  {
    id: 'mtg-5',
    title: 'Kharif Agriculture & Monsoon Preparedness Meeting',
    titleHindi: 'खरीफ कृषि एवं मानसून पूर्व तैयारी बैठक',
    meetingType: 'Special Gram Sabha',
    date: '18/06/2026',
    time: '11:00 AM',
    venue: 'Panchayat Bhawan, Jivnara',
    status: 'completed',
    chairperson: 'Rajesh Navare',
    secretary: 'Mahesh Nagpure',
    quorumRequired: 100,
    actualAttendance: 134,
    agenda: [
      {
        id: 'ag-9',
        order: 1,
        title: 'Pre-monsoon Nala Cleaning & Seed Supply',
        description: 'Prevent village waterlogging and ensure certified paddy seed availability.',
        proposedBy: 'Kisan Samiti'
      }
    ],
    discussionPoints: ['Ensured timely Kharif seed distribution via local Cooperative Society.'],
    resolutions: [
      {
        id: 'res-5',
        resolutionNumber: 'RES-JUN-01',
        title: 'Execute Pre-Monsoon Drain Cleaning in All 10 Wards',
        decision: 'Passed by Majority',
        responsiblePerson: 'Prakash Daharwal',
        deadline: '30/06/2026',
        status: 'Implemented'
      }
    ],
    actionItems: [
      {
        id: 'act-6',
        task: 'Clear Bazar culvert silt before July rains',
        assignedTo: 'Prakash Daharwal',
        deadline: '28/06/2026',
        priority: 'High',
        status: 'Completed'
      }
    ],
    minutesSummary: 'All pre-monsoon drainage cleaning targets completed ahead of schedule.',
    documentName: 'Minutes_GramSabha_18Jun2026_Demo.pdf',
    attendeesList: [
      { id: 'at-15', name: 'Rajesh Navare', ward: 7, role: 'Up-Sarpanch', attended: true }
    ]
  }
];
