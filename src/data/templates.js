import codedriftBg from '../assets/codedrift.png';
import uttirnaBg from '../assets/uttirna.png';

export const DOCUMENT_TEMPLATES = [
  // 1. OFFER LETTER
  {
    id: 'offer-letter',
    type: 'letter',
    orientation: 'portrait',
    category: 'letters',
    name: 'Internship Offer Letter',
    badge: 'Official HR Offer Letter',
    subheading: 'Official Uttirna Services LLP internship offer letter with role, duration, stipend & terms',
    title: 'Internship Offer Letter',
    refNo: 'UTR/2026/03/22-15',
    date: '22nd March 2026',
    candidateName: 'Mr. Jayesh Patil',
    candidateEmail: 'jp@gmail.com',
    candidatePhone: '9022104151',
    offerDomain: 'MERN Full Stack Web Development',
    role: 'MERN Full Stack Developer',
    duration: '01st April 2026 to 01st October 2026 (6 Months)',
    stipend: '10,000/-',
    locationMode: 'Nashik ( Offline )',
    companyName: 'UTTIRNA SERVICES LLP',
    signerName: 'Deepakkumar Shivaji Shinde',
    signerTitle: 'Founder',
    themeColor: 'from-blue-600 to-indigo-600',
    borderColor: 'border-blue-500/40 hover:border-blue-400'
  },

  // 1B. CODEDRIFT OFFER LETTER
  {
    id: 'codedrift-offer-letter',
    type: 'letter',
    orientation: 'portrait',
    category: 'letters',
    name: 'CodeDrift Offer Letter',
    badge: 'Official CodeDrift Offer',
    subheading: 'Official CodeDrift internship offer letter with role, duration, stipend & terms',
    title: 'Internship Offer Letter',
    refNo: 'CD/2026/03/22-15',
    date: '22nd March 2026',
    candidateName: 'Mr. Jayesh Patil',
    candidateEmail: 'jp@gmail.com',
    candidatePhone: '9022104151',
    offerDomain: 'MERN Full Stack Web Development',
    role: 'MERN Full Stack Developer',
    duration: '01st April 2026 to 01st October 2026 (6 Months)',
    stipend: '10,000/-',
    locationMode: 'Nashik ( Offline )',
    companyName: 'CODE DRIFT',
    companyEmail: 'admin@codedrift.co',
    signerName: 'Deepakkumar Shivaji Shinde',
    signerTitle: 'Founder',
    themeColor: 'from-pink-600 to-indigo-600',
    borderColor: 'border-pink-500/40 hover:border-pink-400'
  },

  // 2. COMPLETION LETTER
  {
    id: 'completion-letter',
    type: 'letter',
    orientation: 'portrait',
    category: 'letters',
    name: 'Certificate Of Successful Completion',
    badge: 'Internship Completion Letter',
    subheading: 'Official Uttirna Services LLP certificate of successful completion & performance review',
    title: 'Certificate Of Successful Completion',
    refNo: 'UTR/2026/10/02-15',
    date: '2nd October 2026',
    candidateName: 'Mr. Jayesh Patil',
    candidateEmail: 'jp@gmail.com',
    candidatePhone: '9022104151',
    startDate: '01st April 2026',
    endDate: '01st October 2026',
    focusDomain: 'MERN Stack Web development',
    companyName: 'UTTIRNA SERVICES LLP',
    signerName: 'Deepakkumar Shivaji Shinde',
    signerTitle: 'Founder',
    themeColor: 'from-emerald-600 to-teal-600',
    borderColor: 'border-emerald-500/40 hover:border-emerald-400'
  },

  // 2B. CODEDRIFT COMPLETION LETTER
  {
    id: 'codedrift-completion-letter',
    type: 'letter',
    orientation: 'portrait',
    category: 'letters',
    name: 'CodeDrift Completion Letter',
    badge: 'CodeDrift Completion Letter',
    subheading: 'Official CodeDrift certificate of successful completion & performance review',
    title: 'Certificate Of Successful Completion',
    refNo: 'CD/2026/10/02-15',
    date: '2nd October 2026',
    candidateName: 'Mr. Jayesh Patil',
    candidateEmail: 'jp@gmail.com',
    candidatePhone: '9022104151',
    startDate: '01st April 2026',
    endDate: '01st October 2026',
    focusDomain: 'MERN Stack Web development',
    companyName: 'CODE DRIFT',
    companyEmail: 'admin@codedrift.co',
    signerName: 'Deepakkumar Shivaji Shinde',
    signerTitle: 'Founder',
    themeColor: 'from-pink-600 to-rose-600',
    borderColor: 'border-pink-500/40 hover:border-pink-400'
  },

  // 3. CODEDRIFT CERTIFICATE
  {
    id: 'codedrift',
    type: 'certificate',
    orientation: 'landscape',
    category: 'certificates',
    name: 'CodeDrift Certificate',
    badge: 'Hackathon & Competitions',
    subheading: 'Official CodeDrift certificate template with CEO signature & gold seal',
    image: codedriftBg,
    title: 'CERTIFICATE OF PARTICIPATION',
    subtitle: 'This is proudly presented to',
    recipientName: 'Jayesh Patil',
    prefix: 'Successfully participated in an',
    eventName: 'Industry-Level Hackathon 2026',
    reason: "This certificate recognizes the participant's active participation, creativity, teamwork and commitment to developing innovative solutions during the hackathon.",
    certificateId: 'cod_14082026-1',
    issueDate: '14th AUG 2026',
    themeColor: 'from-amber-500 to-orange-600',
    borderColor: 'border-orange-500/40 hover:border-orange-400'
  },

  // 4. UTTIRNA CERTIFICATE
  {
    id: 'uttirna',
    type: 'certificate',
    orientation: 'landscape',
    category: 'certificates',
    name: 'Uttirna Certificate',
    badge: 'Training & Completion',
    subheading: 'Official Uttirna Services certificate template with CEO signature & gold seal',
    image: uttirnaBg,
    title: 'CERTIFICATE OF COMPLETION',
    subtitle: 'This is proudly presented to',
    recipientName: 'Jayesh Patil',
    prefix: 'Successfully participated in an',
    eventName: 'Industry-Level Certification 2026',
    reason: "This certificate recognizes the participant's active participation, creativity, teamwork and commitment to developing innovative solutions during the hackathon.",
    certificateId: 'utt_14082026-1',
    issueDate: '14th AUG 2026',
    themeColor: 'from-indigo-600 to-blue-600',
    borderColor: 'border-indigo-500/40 hover:border-indigo-400'
  }
];

export const CERTIFICATE_TEMPLATES = DOCUMENT_TEMPLATES;
