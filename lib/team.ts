/**
 * STERA Pharmacy Team Members
 * Comprehensive professional profiles with credentials, specializations, and achievements
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string[];
  image: string;
  specializations: string[];
  bio: string;
  experience: string;
  education: Education[];
  certifications: string[];
  professionalMemberships: string[];
  languages: string[];
  achievements?: string[];
  availability?: string;
  email?: string;
  phone?: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'sarah-kimani',
    name: 'Dr. Sarah Kimani',
    role: 'Chief Pharmacist & Managing Director',
    credentials: ['BPharm (Hons)', 'RPh', 'MBA Healthcare Management'],
    image: '/attached_assets/stock_images/team_of_pharmacists__de800946.jpg',
    specializations: [
      'Chronic Disease Management',
      'Medication Therapy Optimization',
      'Clinical Pharmacy Services',
      'Pharmaceutical Care',
      'Patient Counseling',
    ],
    bio: 'Dr. Sarah Kimani is the founder and Chief Pharmacist at STERA Pharmacy with over 15 years of dedicated service in community and clinical pharmacy practice. She established STERA Pharmacy with a vision to provide world-class pharmaceutical care that puts patients at the center of everything we do. Her expertise in chronic disease management has helped thousands of patients achieve better health outcomes through optimized medication therapy and personalized care plans.',
    experience: '15+ years in pharmaceutical practice and healthcare management',
    education: [
      {
        degree: 'MBA in Healthcare Management',
        institution: 'Strathmore Business School, Nairobi',
        year: '2020',
      },
      {
        degree: 'Bachelor of Pharmacy (Hons)',
        institution: 'University of Nairobi',
        year: '2009',
      },
    ],
    certifications: [
      'Registered Pharmacist - Pharmacy and Poisons Board of Kenya',
      'Certified Diabetes Care and Education Specialist',
      'Anticoagulation Management Certification',
      'Immunization Delivery Certification',
      'MTM (Medication Therapy Management) Certificate',
    ],
    professionalMemberships: [
      'Pharmaceutical Society of Kenya (PSK) - Senior Member',
      'International Pharmaceutical Federation (FIP)',
      'East African Community Pharmacists Association',
      'Kenya Clinical Pharmacists Society',
    ],
    languages: ['English', 'Swahili', 'Kikuyu'],
    achievements: [
      'PPB Excellence in Pharmaceutical Care Award 2023',
      'Established medication therapy management program serving 500+ patients',
      'Published research on medication adherence in chronic disease patients',
      'Trained over 50 pharmacy interns and students',
    ],
    availability: 'Monday - Friday: 8:00 AM - 6:00 PM, Saturday: 9:00 AM - 2:00 PM',
    email: 'sarah.kimani@sterapharmacy.co.ke',
    phone: '+254 7XX XXX XXX',
  },

  {
    id: 'james-ochieng',
    name: 'James Ochieng',
    role: 'Senior Clinical Pharmacist',
    credentials: ['MPharm', 'Clinical Pharmacy Specialist', 'RPh'],
    image: '/attached_assets/stock_images/professional_pharmac_bd11814d.jpg',
    specializations: [
      'Clinical Pharmacy Practice',
      'Immunization Services',
      'Cardiovascular Disease Management',
      'Antimicrobial Stewardship',
      'Patient Education',
    ],
    bio: 'James Ochieng brings a decade of clinical pharmacy expertise to STERA Pharmacy, specializing in cardiovascular disease management and immunization services. His patient-centered approach combines evidence-based medicine with compassionate care, ensuring each patient receives personalized medication counseling and support. James is passionate about preventive healthcare and has administered over 3,000 vaccinations, helping protect our community from preventable diseases.',
    experience: '10+ years in clinical pharmacy and immunization services',
    education: [
      {
        degree: 'Master of Pharmacy (Clinical Practice)',
        institution: 'Kenyatta University, Nairobi',
        year: '2018',
      },
      {
        degree: 'Bachelor of Pharmacy',
        institution: 'University of Nairobi',
        year: '2014',
      },
    ],
    certifications: [
      'Registered Pharmacist - Pharmacy and Poisons Board of Kenya',
      'Certified Immunization Pharmacist',
      'Advanced Cardiovascular Life Support (ACLS)',
      'Antimicrobial Stewardship Certificate',
      'Hypertension Management Specialist',
      'Lipid Management Certification',
    ],
    professionalMemberships: [
      'Pharmaceutical Society of Kenya (PSK)',
      'International Society of Pharmacovigilance',
      'Kenya Hypertension Society',
    ],
    languages: ['English', 'Swahili', 'Luo'],
    achievements: [
      'Administered 3,000+ vaccinations with zero adverse events',
      'Developed patient education materials used across 5 pharmacies',
      'Led community health screening programs reaching 1,000+ people',
      'Reduced medication errors by 40% through protocol implementation',
    ],
    availability: 'Monday - Friday: 9:00 AM - 7:00 PM, Saturday: 9:00 AM - 4:00 PM',
    email: 'james.ochieng@sterapharmacy.co.ke',
  },

  {
    id: 'grace-wanjiru',
    name: 'Grace Wanjiru',
    role: 'Community Pharmacist & Maternal Health Specialist',
    credentials: ['BPharm', 'RPh', 'Maternal & Child Health Certificate'],
    image: '/attached_assets/stock_images/team_of_pharmacists__c69dec36.jpg',
    specializations: [
      'Maternal Health & Prenatal Care',
      'Pediatric Pharmacy',
      'Women&apos;s Health',
      'Community Health Education',
      'Nutrition & Wellness',
    ],
    bio: 'Grace Wanjiru is STERA Pharmacy&apos;s maternal and child health specialist, dedicated to supporting mothers and children through every stage of development. With 8 years of experience in community pharmacy and a special focus on women&apos;s health, Grace provides expert guidance on prenatal vitamins, infant nutrition, childhood vaccinations, and family planning. Her warm, empathetic approach makes her a trusted advisor for families navigating the complexities of maternal and child healthcare.',
    experience: '8+ years specializing in maternal and child health pharmacy services',
    education: [
      {
        degree: 'Maternal & Child Health Certificate',
        institution: 'Kenya Medical Training College',
        year: '2021',
      },
      {
        degree: 'Bachelor of Pharmacy',
        institution: 'Jomo Kenyatta University of Agriculture and Technology',
        year: '2016',
      },
    ],
    certifications: [
      'Registered Pharmacist - Pharmacy and Poisons Board of Kenya',
      'Certified Lactation Counselor',
      'Pediatric Medication Safety Specialist',
      'Family Planning Counseling Certificate',
      'Nutrition and Wellness Advisor',
    ],
    professionalMemberships: [
      'Pharmaceutical Society of Kenya (PSK)',
      'Kenya Pediatric Association - Associate Member',
      'International Lactation Consultant Association',
    ],
    languages: ['English', 'Swahili', 'Kikuyu'],
    achievements: [
      'Counseled 500+ expectant mothers on prenatal nutrition',
      'Developed infant feeding guidelines for community health program',
      'Conducted 50+ community workshops on child health',
      'Recipient of Community Service Excellence Award 2024',
    ],
    availability: 'Tuesday - Saturday: 8:30 AM - 5:30 PM',
    email: 'grace.wanjiru@sterapharmacy.co.ke',
  },

  {
    id: 'david-mwangi',
    name: 'David Mwangi',
    role: 'Clinical Pharmacist - Diabetes & Endocrinology',
    credentials: ['BPharm', 'RPh', 'Certified Diabetes Educator'],
    image: '/attached_assets/stock_images/professional_pharmac_bd11814d.jpg',
    specializations: [
      'Diabetes Management',
      'Insulin Therapy',
      'Continuous Glucose Monitoring',
      'Endocrine Disorders',
      'Metabolic Syndrome',
    ],
    bio: 'David Mwangi is STERA Pharmacy&apos;s diabetes and endocrinology specialist, helping patients navigate the complexities of blood sugar management and hormonal health. With advanced training in insulin therapy and continuous glucose monitoring, David provides comprehensive diabetes education, personalized treatment plans, and ongoing support. His mission is to empower patients with the knowledge and tools they need to take control of their diabetes and prevent complications.',
    experience: '7 years specializing in diabetes care and endocrine health',
    education: [
      {
        degree: 'Advanced Diabetes Management Certificate',
        institution: 'International Diabetes Federation',
        year: '2022',
      },
      {
        degree: 'Bachelor of Pharmacy',
        institution: 'University of Nairobi',
        year: '2017',
      },
    ],
    certifications: [
      'Registered Pharmacist - Pharmacy and Poisons Board of Kenya',
      'Certified Diabetes Care and Education Specialist (CDCES)',
      'Insulin Pump Therapy Certification',
      'Continuous Glucose Monitoring (CGM) Specialist',
      'Thyroid Disorder Management Certificate',
    ],
    professionalMemberships: [
      'Pharmaceutical Society of Kenya (PSK)',
      'Diabetes Kenya',
      'International Diabetes Federation',
      'Association of Diabetes Care & Education Specialists',
    ],
    languages: ['English', 'Swahili'],
    achievements: [
      'Helped 200+ patients achieve HbA1c targets',
      'Trained 30+ patients on insulin pump technology',
      'Published article on diabetes medication adherence',
      'Conducts monthly diabetes support group sessions',
    ],
    availability: 'Monday - Friday: 10:00 AM - 6:00 PM, alternating Saturdays',
    email: 'david.mwangi@sterapharmacy.co.ke',
  },

  {
    id: 'amina-hassan',
    name: 'Amina Hassan',
    role: 'Pharmacist - Geriatric Care Specialist',
    credentials: ['BPharm', 'RPh', 'Geriatric Pharmacy Certificate'],
    image: '/attached_assets/stock_images/team_of_pharmacists__c69dec36.jpg',
    specializations: [
      'Geriatric Medication Management',
      'Polypharmacy Optimization',
      'Fall Prevention',
      'Cognitive Health',
      'Home Medication Reviews',
    ],
    bio: 'Amina Hassan specializes in geriatric pharmacy, focusing on the unique medication needs of older adults. With expertise in polypharmacy management and medication optimization, Amina helps senior patients navigate complex medication regimens while minimizing side effects and drug interactions. She conducts comprehensive medication reviews, provides home consultations, and works closely with families to ensure safe, effective medication use in elderly populations.',
    experience: '6 years specializing in geriatric pharmaceutical care',
    education: [
      {
        degree: 'Geriatric Pharmacy Practice Certificate',
        institution: 'American Society of Consultant Pharmacists',
        year: '2023',
      },
      {
        degree: 'Bachelor of Pharmacy',
        institution: 'Mount Kenya University',
        year: '2018',
      },
    ],
    certifications: [
      'Registered Pharmacist - Pharmacy and Poisons Board of Kenya',
      'Certified Geriatric Pharmacist (CGP)',
      'Medication Therapy Management Specialist',
      'Dementia Care Certificate',
      'Fall Risk Assessment Certification',
    ],
    professionalMemberships: [
      'Pharmaceutical Society of Kenya (PSK)',
      'HelpAge Kenya - Healthcare Advisory Board',
      'Gerontological Society of Kenya',
    ],
    languages: ['English', 'Swahili', 'Somali'],
    achievements: [
      'Conducted 300+ comprehensive medication reviews for seniors',
      'Reduced inappropriate prescribing by 35% in geriatric patients',
      'Developed medication adherence program for dementia patients',
      'Regular speaker at senior living facilities',
    ],
    availability: 'Monday, Wednesday, Friday: 9:00 AM - 5:00 PM, home visits by appointment',
    email: 'amina.hassan@sterapharmacy.co.ke',
  },

  {
    id: 'peter-omondi',
    name: 'Peter Omondi',
    role: 'Hospital Liaison Pharmacist',
    credentials: ['BPharm', 'RPh', 'Hospital Pharmacy Certificate'],
    image: '/attached_assets/stock_images/professional_pharmac_bd11814d.jpg',
    specializations: [
      'Hospital Discharge Coordination',
      'Transition of Care',
      'Medication Reconciliation',
      'Complex Medication Regimens',
      'Insurance Navigation',
    ],
    bio: 'Peter Omondi serves as STERA Pharmacy&apos;s hospital liaison, ensuring seamless transitions for patients moving between hospital and home care. With experience in both hospital and community pharmacy settings, Peter specializes in medication reconciliation, helping patients understand complex post-discharge medication regimens and coordinating with healthcare teams to prevent readmissions. His expertise in insurance navigation helps patients access necessary medications affordably.',
    experience: '9 years in hospital and community pharmacy practice',
    education: [
      {
        degree: 'Hospital Pharmacy Practice Certificate',
        institution: 'Pharmaceutical Society of Kenya',
        year: '2020',
      },
      {
        degree: 'Bachelor of Pharmacy',
        institution: 'Kenyatta University',
        year: '2015',
      },
    ],
    certifications: [
      'Registered Pharmacist - Pharmacy and Poisons Board of Kenya',
      'Medication Reconciliation Specialist',
      'Transitions of Care Certification',
      'NHIF and Insurance Claims Expert',
      'Anticoagulation Management Certificate',
    ],
    professionalMemberships: [
      'Pharmaceutical Society of Kenya (PSK)',
      'Kenya Hospital Pharmacists Association',
    ],
    languages: ['English', 'Swahili', 'Luo'],
    achievements: [
      'Reduced medication errors at discharge by 60%',
      'Assisted 1,000+ patients with insurance coordination',
      'Developed hospital-pharmacy communication protocol',
      'Named Hospital Liaison Pharmacist of the Year 2023',
    ],
    availability: 'Monday - Friday: 8:00 AM - 4:00 PM',
    email: 'peter.omondi@sterapharmacy.co.ke',
  },
];

export function getTeamMemberById(id: string): TeamMember | undefined {
  return teamMembers.find(member => member.id === id);
}

export function getTeamMembersBySpecialization(specialization: string): TeamMember[] {
  return teamMembers.filter(member =>
    member.specializations.some(spec =>
      spec.toLowerCase().includes(specialization.toLowerCase())
    )
  );
}

export function getAllTeamMembers(): TeamMember[] {
  return teamMembers;
}
