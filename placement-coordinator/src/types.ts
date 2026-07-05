export interface StudentProfile {
  name: string;
  registerNumber: string;
  department: string;
  year: number; // e.g. 4
  cgpa: number;
  skills: string[];
  programmingLanguages: string[];
  certifications: string[];
  internships: string[];
  projects: { title: string; description: string; technologies: string[] }[];
  resumeStatus: "Not Uploaded" | "Draft" | "Approved" | "Under Review";
  resumeText?: string;
  standingArrears: number;
  graduationYear: number;
}

export interface PlacementDrive {
  id: string;
  companyName: string;
  jobRole: string;
  salaryPackage: string; // CTC, e.g. "12 LPA"
  type: "Full-Time" | "Internship" | "Intern + FTE";
  date: string;
  time: string;
  venue: string;
  mode: "Online" | "Offline";
  registrationDeadline: string;
  eligibilityCriteria: {
    minCgpa: number;
    allowedDepartments: string[];
    maxStandingArrears: number;
    requiredSkills: string[];
    graduationYear: number;
    internshipRequired: boolean;
    certificationRequired: boolean;
  };
}

export interface DriveEligibilityResult {
  eligible: boolean;
  reasons: string[];
}

export interface PlacementStatistics {
  totalEligibleStudents: number;
  registeredStudents: number;
  selectedStudents: number;
  highestPackage: string;
  averagePackage: string;
  departmentWise: { department: string; registered: number; selected: number }[];
  companyWise: { company: string; selected: number; package: string }[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Eligibility" | "Registration" | "Documents" | "Interview" | "General";
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "deadline" | "interview" | "document" | "offer";
  date: string;
  badge?: string;
}

export interface CodingProblem {
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  leetcodeUrl?: string;
  hackerrankUrl?: string;
  geeksforgeeksUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "coordinator";
  text: string;
  timestamp: string;
}
