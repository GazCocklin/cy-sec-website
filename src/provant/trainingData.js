// Course lists for the Provant training page, moved from the legacy training
// pages (HybridCoursesPage, SelfStudyModulesPage, InstructorLedPage,
// CertNexusCertificationsPage). Prices are exactly as published there.

const hybridModulesAll = [
  { name: "CompTIA Network+ (N10-009)", price: "£1200 exc VAT", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "network_plus_hybrid" },
  { name: "CompTIA Security+ (SY0-701)", price: "£1200 exc VAT", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "security_plus_hybrid" },
  { name: "CompTIA CySA+ (CS0-004)", price: "£1200 exc VAT", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "cysa_plus_hybrid" },
  { name: "CompTIA Cloud+ (CV0-004)", price: "£1200 exc VAT", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Exam Voucher Included", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "cloud_plus_hybrid" },
  { name: "CompTIA AI Essentials", price: "£600 exc VAT", features: ["CertMaster Platform Access", "eBook & Study Materials", "Interactive Labs", "Weekly Live Instructor Sessions", "Dedicated Tutor Support"], ctaSource: "ai_essentials_hybrid" },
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
  { name: "CompTIA Cloud+ (CV0-004)", features: ["5-Day Live Instructor-Led Bootcamp", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Exam Voucher Included", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "cloud_plus_instructor_led" },
  { name: "CompTIA AI Essentials", features: ["2-Day Live Instructor-Led Workshop", "Official CompTIA eBook & Materials", "Hands-On Interactive Labs", "Post-Course Instructor Support", "Peer Collaboration Opportunities"], ctaSource: "ai_essentials_instructor_led" },
];

export const certNexusCourses = [
  // Self-Study
  { name: "CyberSec First Responder (CFR)", delivery: "self-study", features: ["Official CertNexus Courseware", "Interactive Labs & Exercises", "Exam Voucher Included"], ctaSource: "cfr_self_study" },
  { name: "CyberSec First Responder - Advanced (CFR-A)", delivery: "self-study", features: ["Official CertNexus Courseware", "Advanced Labs & Scenarios", "Exam Voucher Included"], ctaSource: "cfra_self_study" },
  { name: "CyberSAFE", delivery: "self-study", features: ["End-User Security Awareness Training", "Interactive Modules", "Completion Certificate"], ctaSource: "cybersafe_self_study" },
  
  // Instructor-Led
  { name: "CyberSec First Responder (CFR)", delivery: "instructor-led", features: ["Live Instructor-Led Sessions", "Interactive Q&A with Experts", "Structured Class Schedule", "All Self-Study Materials Included"], ctaSource: "cfr_instructor_led" },
  { name: "CyberSec First Responder - Advanced (CFR-A)", delivery: "instructor-led", features: ["Live Instructor-Led Sessions", "Advanced Threat Scenarios", "Structured Class Schedule", "All Self-Study Materials Included"], ctaSource: "cfra_instructor_led" },
  { name: "CyberSAFE", delivery: "instructor-led", features: ["Engaging Live Training for Staff", "Customizable Scenarios", "Q&A with Security Experts"], ctaSource: "cybersafe_instructor_led" },

  // Hybrid
  { name: "CyberSec First Responder (CFR)", delivery: "hybrid", features: ["Self-Paced Learning with Instructor Support", "On-Demand Videos & Live Workshops", "Dedicated Mentor Access", "All Self-Study Materials Included"], ctaSource: "cfr_hybrid" },
  { name: "CyberSec First Responder - Advanced (CFR-A)", delivery: "hybrid", features: ["Self-Paced Advanced Learning", "Live Expert-Led Workshops", "Dedicated Mentor Access", "All Self-Study Materials Included"], ctaSource: "cfra_hybrid" },
  { name: "CyberSAFE", delivery: "hybrid", features: ["Flexible Online Modules", "Scheduled Live Q&A Sessions", "Ongoing Security Awareness Support"], ctaSource: "cybersafe_hybrid" },
];

// Courses held off the site for now. CySA+ stays out of the training page until
// CS0-004 courseware exists (Gaz, 20 Dec 2026). The entries above are kept so the
// course can be restored by removing its name from this list. This does not
// affect the CySA+ labs product page.
const HELD = ['CompTIA CySA+ (CS0-004)'];
const live = (courses) => courses.filter((c) => !HELD.includes(c.name));

export const hybridModules = live(hybridModulesAll);
export const selfStudyModules = live(selfStudyModulesAll);
export const instructorLedModules = live(instructorLedModulesAll);
