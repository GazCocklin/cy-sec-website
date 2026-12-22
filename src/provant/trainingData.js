// Course lists for the Provant training page, moved from the legacy training
// pages (HybridCoursesPage, SelfStudyModulesPage, InstructorLedPage,
// CertNexusCertificationsPage). No prices: the hybrid courses carried £1,200 and £600 until
// 22 Dec 2026, when Gaz asked for them to be removed. Courses are enquired about, not priced.

const hybridModulesAll = [
  { name: "CompTIA Network+ (N10-009)", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "network_plus_hybrid" },
  { name: "CompTIA Security+ (SY0-701)", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "security_plus_hybrid" },
  { name: "CompTIA CySA+ (CS0-004)", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "cysa_plus_hybrid" },
  { name: "CompTIA PenTest+ (PT0-003)", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "pentest_plus_hybrid" },
  { name: "CompTIA Cloud+ (CV0-004)", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "cloud_plus_hybrid" },
  { name: "CompTIA SecurityX (CAS-005)", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "securityx_hybrid" },
  { name: "CompTIA AI Essentials", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "ai_essentials_hybrid" },
];

const selfStudyModulesAll = [
  { 
    name: "CompTIA Network+ (N10-009)", 
    features: ["Access to CompTIA CertMaster", "Access to CompTIA eBook", "Access to CompTIA Labs", "Exam Voucher Included"], 
    ctaSource: "network_plus_self_study"
  },
  { 
    name: "CompTIA Security+ (SY0-701)", 
    features: ["Access to CompTIA CertMaster", "Access to CompTIA eBook", "Access to CompTIA Labs", "Exam Voucher Included"], 
    ctaSource: "security_plus_self_study"
  },
  { 
    name: "CompTIA CySA+ (CS0-004)", 
    features: ["Access to CompTIA CertMaster", "Access to CompTIA eBook", "Access to CompTIA Labs", "Exam Voucher Included"], 
    ctaSource: "cysa_plus_self_study"
  },
  { 
    name: "CompTIA Cloud+ (CV0-004)", 
    features: ["Access to CompTIA CertMaster", "Access to CompTIA eBook", "Access to CompTIA Labs", "Exam Voucher Included"], 
    ctaSource: "cloud_plus_self_study"
  },
  { 
    name: "CompTIA AI Essentials", 
    features: ["Access to CompTIA CertMaster", "Access to CompTIA eBook", "Access to CompTIA Labs"], 
    ctaSource: "ai_essentials_self_study" 
  },
];

const instructorLedModulesAll = [
  { name: "CompTIA Network+ (N10-009)", features: ["5-Day Live Instructor-Led Bootcamp", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Exam Voucher Included", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "network_plus_instructor_led" },
  { name: "CompTIA Security+ (SY0-701)", features: ["5-Day Live Instructor-Led Bootcamp", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Exam Voucher Included", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "security_plus_instructor_led" },
  { name: "CompTIA CySA+ (CS0-004)", features: ["5-Day Live Instructor-Led Bootcamp", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Exam Voucher Included", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "cysa_plus_instructor_led" },
  { name: "CompTIA PenTest+ (PT0-003)", features: ["5-Day Live Instructor-Led Bootcamp", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Exam Voucher Included", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "pentest_plus_instructor_led" },
  { name: "CompTIA Cloud+ (CV0-004)", features: ["5-Day Live Instructor-Led Bootcamp", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Exam Voucher Included", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "cloud_plus_instructor_led" },
  { name: "CompTIA SecurityX (CAS-005)", features: ["5-Day Live Instructor-Led Bootcamp", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Exam Voucher Included", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "securityx_instructor_led" },
  { name: "CompTIA AI Essentials", features: ["2-Day Live Instructor-Led Workshop", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "ai_essentials_instructor_led" },
];

export const certNexusCourses = [
  // Self-Study
  { name: "CyberSec First Responder (CFR)", delivery: "self-study", features: ["Official CertNexus Courseware", "Interactive Labs & Exercises", "Exam Voucher Included"], ctaSource: "cfr_self_study" },
  { name: "CyberSec First Responder - Advanced (CFR-A)", delivery: "self-study", features: ["Official CertNexus Courseware", "Advanced Labs & Scenarios", "Exam Voucher Included"], ctaSource: "cfra_self_study" },
  { name: "CyberSAFE", delivery: "self-study", features: ["End-User Security Awareness Training", "Interactive Modules", "Completion Certificate"], ctaSource: "cybersafe_self_study" },
  
  // Instructor-Led
  { name: "CyberSec First Responder (CFR)", delivery: "instructor-led", features: ["Live Instructor-Led Sessions", "Interactive Q&A with Experts", "Structured Class Schedule", "All Self-Study Materials Included"], ctaSource: "cfr_instructor_led", line: "Live instructor-led sessions" },
  { name: "CyberSec First Responder - Advanced (CFR-A)", delivery: "instructor-led", features: ["Live Instructor-Led Sessions", "Advanced Threat Scenarios", "Structured Class Schedule", "All Self-Study Materials Included"], ctaSource: "cfra_instructor_led", line: "Live sessions with advanced threat scenarios" },
  { name: "CyberSAFE", delivery: "instructor-led", features: ["Engaging Live Training for Staff", "Customizable Scenarios", "Q&A with Security Experts"], ctaSource: "cybersafe_instructor_led", line: "Live awareness training for staff" },

  // Hybrid
  { name: "CyberSec First Responder (CFR)", delivery: "hybrid", features: ["Self-Paced Learning with Instructor Support", "On-Demand Videos & Live Workshops", "Dedicated Mentor Access", "All Self-Study Materials Included"], ctaSource: "cfr_hybrid", line: "Self-paced, with live workshops" },
  { name: "CyberSec First Responder - Advanced (CFR-A)", delivery: "hybrid", features: ["Self-Paced Advanced Learning", "Live Expert-Led Workshops", "Dedicated Mentor Access", "All Self-Study Materials Included"], ctaSource: "cfra_hybrid", line: "Self-paced, with live expert-led workshops" },
  { name: "CyberSAFE", delivery: "hybrid", features: ["Flexible Online Modules", "Scheduled Live Q&A Sessions", "Ongoing Security Awareness Support"], ctaSource: "cybersafe_hybrid", line: "Online modules, with live Q&A sessions" },
];

// Courses held off the site. Empty since 22 Dec 2026: Gaz asked for CySA+, PenTest+ and SecurityX
// to be listed under "Courses we teach", which lifts his 20 Dec 2026 hold on CySA+ (it was held
// until CS0-004 courseware exists). PenTest+ and SecurityX were added the same day with the same
// feature lines as the other CompTIA courses. Put a course name here to take it off the page.
const HELD = [];
const live = (courses) => courses.filter((c) => !HELD.includes(c.name));
// One line per course for the compact tiles (22 Dec 2026). What every certification course includes is
// said once above the tiles, on the page, so the long feature lists above are no longer shown there.
const withLine = (courses, line) => courses.map((c) => ({ ...c, line: line(c) }));

export const hybridModules = withLine(live(hybridModulesAll), () => 'Self-paced, with a live session every week');
export const selfStudyModules = live(selfStudyModulesAll);
export const instructorLedModules = withLine(live(instructorLedModulesAll), (c) => (c.name.includes('AI Essentials') ? 'Two-day live workshop' : 'Five-day live bootcamp'));

// The course and delivery format behind a /contact?source=... link, so the
// enquiry form can show and send what the visitor was looking at.
export function courseForSource(source) {
  const lists = [
    [hybridModulesAll, 'hybrid'],
    [selfStudyModulesAll, 'self-study'],
    [instructorLedModulesAll, 'instructor-led'],
  ];
  for (const [courses, format] of lists) {
    const course = courses.find((c) => c.ctaSource === source);
    if (course) return { name: course.name, format };
  }
  const certNexus = certNexusCourses.find((c) => c.ctaSource === source);
  if (certNexus) return { name: certNexus.name, format: certNexus.delivery };
  return null;
}
