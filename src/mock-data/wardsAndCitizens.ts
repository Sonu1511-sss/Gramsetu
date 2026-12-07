import { Citizen, Household, WardInfo } from '../types';

export const mockWards: WardInfo[] = [
  { id: 'ward-1', wardNumber: 1, wardName: 'Ward 01 - Patel Mohalla', panchName: 'Ramesh Patle', panchContact: '+91 98XXXXXX01', population: 410, households: 96, activeProjects: 2, openComplaints: 3, streetLights: 14, waterPoints: 4 },
  { id: 'ward-2', wardNumber: 2, wardName: 'Ward 02 - Shanti Nagar', panchName: 'Anita Navare', panchContact: '+91 98XXXXXX02', population: 435, households: 102, activeProjects: 1, openComplaints: 2, streetLights: 16, waterPoints: 5 },
  { id: 'ward-3', wardNumber: 3, wardName: 'Ward 03 - Kranti Chowk', panchName: 'Mukesh Patel', panchContact: '+91 98XXXXXX03', population: 390, households: 91, activeProjects: 1, openComplaints: 4, streetLights: 15, waterPoints: 4 },
  { id: 'ward-4', wardNumber: 4, wardName: 'Ward 04 - Ambedkar Ward', panchName: 'Rekha Patel', panchContact: '+91 93XXXXXX04', population: 465, households: 108, activeProjects: 2, openComplaints: 4, streetLights: 18, waterPoints: 5 },
  { id: 'ward-5', wardNumber: 5, wardName: 'Ward 05 - Nal-Jal Basti', panchName: 'Ashok Gadeshware', panchContact: '+91 98XXXXXX05', population: 420, households: 98, activeProjects: 2, openComplaints: 3, streetLights: 12, waterPoints: 6 },
  { id: 'ward-6', wardNumber: 6, wardName: 'Ward 06 - School Para', panchName: 'Meena Lilhare', panchContact: '+91 98XXXXXX06', population: 380, households: 89, activeProjects: 1, openComplaints: 1, streetLights: 14, waterPoints: 4 },
  { id: 'ward-7', wardNumber: 7, wardName: 'Ward 07 - Kisan Mohalla', panchName: 'Rajesh Navare', panchContact: '+91 94XXXXXX07', population: 450, households: 105, activeProjects: 1, openComplaints: 3, streetLights: 15, waterPoints: 5 },
  { id: 'ward-8', wardNumber: 8, wardName: 'Ward 08 - Bazar Chowk', panchName: 'Deepak Gautam', panchContact: '+91 98XXXXXX08', population: 475, households: 112, activeProjects: 1, openComplaints: 4, streetLights: 20, waterPoints: 5 },
  { id: 'ward-9', wardNumber: 9, wardName: 'Ward 09 - Talab Para', panchName: 'Sunita Patle', panchContact: '+91 98XXXXXX09', population: 365, households: 85, activeProjects: 1, openComplaints: 2, streetLights: 11, waterPoints: 4 },
  { id: 'ward-10', wardNumber: 10, wardName: 'Ward 10 - Naya Jivnara', panchName: 'Manoj Patel', panchContact: '+91 98XXXXXX10', population: 395, households: 92, activeProjects: 1, openComplaints: 2, streetLights: 13, waterPoints: 4 }
];

const maleNames = [
  'Ramesh Patle', 'Suresh Yadav', 'Rajesh Navare', 'Mahesh Nagpure', 'Dinesh Lilhare',
  'Mukesh Patel', 'Deepak Gautam', 'Santosh Maneshwar', 'Ashok Gadeshware', 'Prakash Daharwal',
  'Rahul Patle', 'Nitin Nagpure', 'Rohit Lilhare', 'Vijay Yadav', 'Anil Navare',
  'Manoj Patel', 'Sunil Maneshwar', 'Ganesh Gadeshware', 'Kamlesh Daharwal', 'Pankaj Gautam'
];

const femaleNames = [
  'Sunita Patle', 'Kavita Yadav', 'Anita Navare', 'Savita Nagpure', 'Meena Lilhare',
  'Rekha Patel', 'Pooja Gautam', 'Seema Maneshwar', 'Asha Gadeshware', 'Mamta Daharwal',
  'Priya Patle', 'Neha Nagpure', 'Sangeeta Lilhare', 'Vandana Yadav', 'Kiran Patel'
];

const localFirstMale = ['Ramesh', 'Suresh', 'Rajesh', 'Mahesh', 'Dinesh', 'Mukesh', 'Deepak', 'Santosh', 'Ashok', 'Prakash', 'Rahul', 'Nitin', 'Rohit', 'Vijay', 'Anil', 'Manoj', 'Sunil', 'Ganesh', 'Kamlesh', 'Pankaj'];
const localFirstFemale = ['Sunita', 'Kavita', 'Anita', 'Savita', 'Meena', 'Rekha', 'Pooja', 'Seema', 'Asha', 'Mamta', 'Priya', 'Neha', 'Sangeeta', 'Vandana', 'Kiran'];
const localSurnames = ['Patle', 'Yadav', 'Navare', 'Nagpure', 'Lilhare', 'Patel', 'Gautam', 'Maneshwar', 'Gadeshware', 'Daharwal'];

const occupations: Citizen['occupation'][] = [
  'Farmer', 'Student', 'Business Owner', 'Professional', 'Daily Wage Worker', 'Homemaker', 'Government Employee', 'Artisan'
];

const educations: Citizen['education'][] = [
  'Primary', 'High School', 'Higher Secondary', 'Graduate', 'Post Graduate', 'Diploma / ITI'
];

const houseTypes: Household['houseType'][] = ['Pucca', 'Semi-Pucca', 'Kutcha'];
const rationCats: Household['rationCategory'][] = ['APL', 'BPL', 'Antyodaya'];

// Generate 40 fictional households in Jivnara, Waraseoni, Balaghat, Madhya Pradesh
export const mockHouseholds: Household[] = Array.from({ length: 40 }, (_, i) => {
  const idx = i + 1;
  const wardNumber = (i % 10) + 1;
  const fullName =
    i < 20
      ? maleNames[i]
      : i < 35
      ? femaleNames[i - 20]
      : `${localFirstMale[i % localFirstMale.length]} ${localSurnames[(i + 3) % localSurnames.length]}`;

  return {
    id: `hh-${idx}`,
    householdRef: `HH-JIV-${String(100 + idx)}`,
    headOfFamily: fullName,
    wardNumber,
    memberCount: 3 + (i % 4),
    rationCategory: rationCats[i % rationCats.length],
    houseType: houseTypes[i % houseTypes.length],
    tapWaterConnection: i % 5 !== 0,
    electricityConnection: i % 15 !== 0,
    toiletFacility: i % 10 !== 0,
    mobile: `+91 9${7 + (i % 3)}XXXXXX${String(10 + (idx % 89)).padStart(2, '0')}`,
    address: `Jivnara, Ward ${String(wardNumber).padStart(2, '0')}, Waraseoni, Balaghat, Madhya Pradesh`
  };
});

// Generate 100 fictional citizens using only authentic Balaghat names & surnames
// Photo is left empty so Avatar renders unique deterministic initials badges with zero repeated face photos
export const mockCitizens: Citizen[] = Array.from({ length: 100 }, (_, i) => {
  const idx = i + 1;
  const isFemale = i % 2 === 1;
  let fullName = '';
  if (i < 20 && !isFemale) {
    fullName = maleNames[i % maleNames.length];
  } else if (i < 30 && isFemale) {
    fullName = femaleNames[i % femaleNames.length];
  } else if (isFemale) {
    fullName = `${localFirstFemale[(i * 3) % localFirstFemale.length]} ${localSurnames[(i * 7 + 1) % localSurnames.length]}`;
  } else {
    fullName = `${localFirstMale[(i * 5) % localFirstMale.length]} ${localSurnames[(i * 3 + 2) % localSurnames.length]}`;
  }

  const household = mockHouseholds[i % mockHouseholds.length];
  const occ = occupations[i % occupations.length];
  const age = occ === 'Student' ? 17 + (i % 7) : 22 + ((i * 3) % 45);
  const edu =
    occ === 'Professional'
      ? 'Graduate'
      : occ === 'Student'
      ? 'Higher Secondary'
      : educations[i % educations.length];

  const verStatuses: Citizen['verificationStatus'][] = ['Verified', 'Verified', 'Verified', 'Pending', 'Needs Update'];
  const month = String(1 + (i % 11)).padStart(2, '0');
  const day = String(1 + (i % 27)).padStart(2, '0');

  return {
    id: `cit-${idx}`,
    photo: '',
    fullName,
    mobile: `+91 9${7 + (i % 3)}XXXXXX${String(10 + (idx % 89)).padStart(2, '0')}`,
    wardNumber: household.wardNumber,
    occupation: occ,
    education: edu,
    householdRef: household.householdRef,
    registrationDate: `${day}/${month}/2026`,
    verificationStatus: verStatuses[i % verStatuses.length],
    gender: isFemale ? 'Female' : 'Male',
    age
  };
});
