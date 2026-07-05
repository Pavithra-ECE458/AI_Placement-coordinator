import { StudentProfile, PlacementDrive, PlacementStatistics, FAQItem, NotificationItem, CodingProblem } from "./types";

export const initialStudentProfile: StudentProfile = {
  name: "Arun Kumar S",
  registerNumber: "311522104012",
  department: "Computer Science and Engineering",
  year: 4,
  cgpa: 8.25,
  skills: [
    "Data Structures & Algorithms",
    "Web Development (React, Node.js)",
    "Database Systems (SQL, MongoDB)",
    "Object-Oriented Programming"
  ],
  programmingLanguages: ["C++", "Java", "TypeScript", "Python"],
  certifications: [
    "AWS Certified Cloud Practitioner",
    "Meta Front-End Developer Professional Certificate"
  ],
  internships: [
    "Software Engineer Intern at Nexus Tech (3 months) - Developed responsive React interfaces and REST APIs"
  ],
  projects: [
    {
      title: "Campus Connect",
      description: "An event management web app built for college clubs using MERN stack, resulting in a 40% increase in student engagement.",
      technologies: ["React", "Express.js", "MongoDB", "Node.js"]
    },
    {
      title: "AlgoVisualizer",
      description: "An interactive pathfinding and sorting algorithm visualizer built in pure TypeScript to help students study basic algorithmic complexity.",
      technologies: ["TypeScript", "HTML5 Canvas", "CSS3"]
    }
  ],
  resumeStatus: "Draft",
  standingArrears: 0,
  graduationYear: 2026,
  resumeText: `Arun Kumar S
Computer Science and Engineering Student
Register Number: 311522104012
CGPA: 8.25
Graduation Year: 2026

Objective:
Enthusiastic and detail-oriented Computer Science and Engineering senior seeking a Software Engineering role. Experienced in full-stack web development and algorithm implementation.

Education:
- B.E. Computer Science and Engineering, ABC College of Engineering | CGPA: 8.25 | Expected May 2026

Skills:
- Languages: C++, Java, TypeScript, Python, SQL, HTML/CSS
- Frameworks: React, Express, Node.js, Tailwind CSS
- Databases: PostgreSQL, MongoDB, Redis
- Tools & Cloud: AWS, Git, Docker, Linux, Postman

Professional Experience:
- Software Engineer Intern | Nexus Tech (March 2025 – June 2025)
  * Designed and built 15+ reusable React.js components, speeding up UI load times by 20%.
  * Implemented secure Node.js backend routes using JWT authentication.
  * Participated in agile stand-ups and code reviews.

Academic Projects:
1. Campus Connect (MERN Stack)
   * Built a full-stack club portal with real-time push notifications.
   * Leveraged MongoDB aggregation queries for user statistics reports.
2. AlgoVisualizer (TypeScript)
   * Built a web application visualizing Dijkstra and A* pathfinding.

Certifications:
- AWS Certified Cloud Practitioner
- Meta Front-End Developer Professional Certificate`
};

export const sampleDrives: PlacementDrive[] = [
  {
    id: "drive-1",
    companyName: "Google",
    jobRole: "Software Engineering Graduate",
    salaryPackage: "24.5 LPA",
    type: "Full-Time",
    date: "2026-08-15",
    time: "09:00 AM",
    venue: "Main Auditorium & Online Labs",
    mode: "Online",
    registrationDeadline: "2026-07-25",
    eligibilityCriteria: {
      minCgpa: 8.5,
      allowedDepartments: ["Computer Science and Engineering", "Information Technology", "Electronics and Communication Engineering"],
      maxStandingArrears: 0,
      requiredSkills: ["Data Structures & Algorithms", "System Design"],
      graduationYear: 2026,
      internshipRequired: false,
      certificationRequired: false
    }
  },
  {
    id: "drive-2",
    companyName: "Zoho Corporation",
    jobRole: "Member Technical Staff (MTS)",
    salaryPackage: "8.5 LPA",
    type: "Full-Time",
    date: "2026-07-20",
    time: "10:00 AM",
    venue: "Placement Hall 3",
    mode: "Offline",
    registrationDeadline: "2026-07-12",
    eligibilityCriteria: {
      minCgpa: 7.0,
      allowedDepartments: ["Computer Science and Engineering", "Information Technology", "Electronics and Communication Engineering", "Electrical and Electronics Engineering", "Mechanical Engineering", "Civil Engineering"],
      maxStandingArrears: 1,
      requiredSkills: ["Object-Oriented Programming", "Logical Reasoning"],
      graduationYear: 2026,
      internshipRequired: false,
      certificationRequired: false
    }
  },
  {
    id: "drive-3",
    companyName: "Cognizant (CTS)",
    jobRole: "Programmer Analyst Trainee",
    salaryPackage: "4.5 LPA",
    type: "Full-Time",
    date: "2026-07-30",
    time: "08:30 AM",
    venue: "Lab 5 & 6",
    mode: "Online",
    registrationDeadline: "2026-07-18",
    eligibilityCriteria: {
      minCgpa: 6.0,
      allowedDepartments: ["Computer Science and Engineering", "Information Technology", "Electronics and Communication Engineering", "Electrical and Electronics Engineering", "Mechanical Engineering"],
      maxStandingArrears: 2,
      requiredSkills: ["Basic Programming"],
      graduationYear: 2026,
      internshipRequired: false,
      certificationRequired: false
    }
  },
  {
    id: "drive-4",
    companyName: "AWS Cloud Operations",
    jobRole: "Associate Cloud Engineer",
    salaryPackage: "14 LPA",
    type: "Intern + FTE",
    date: "2026-08-05",
    time: "09:30 AM",
    venue: "Online Assessment",
    mode: "Online",
    registrationDeadline: "2026-07-28",
    eligibilityCriteria: {
      minCgpa: 7.5,
      allowedDepartments: ["Computer Science and Engineering", "Information Technology", "Electronics and Communication Engineering"],
      maxStandingArrears: 0,
      requiredSkills: ["Database Systems (SQL, MongoDB)"],
      graduationYear: 2026,
      internshipRequired: false,
      certificationRequired: true // requires Cloud certification
    }
  }
];

export const mockStatistics: PlacementStatistics = {
  totalEligibleStudents: 450,
  registeredStudents: 412,
  selectedStudents: 285,
  highestPackage: "45.0 LPA",
  averagePackage: "7.2 LPA",
  departmentWise: [
    { department: "Computer Science and Engineering", registered: 120, selected: 95 },
    { department: "Information Technology", registered: 110, selected: 82 },
    { department: "Electronics and Communication", registered: 98, selected: 64 },
    { department: "Electrical and Electronics", registered: 48, selected: 28 },
    { department: "Mechanical Engineering", registered: 36, selected: 16 }
  ],
  companyWise: [
    { company: "Google", selected: 3, package: "24.5 LPA" },
    { company: "Amazon", selected: 6, package: "18.0 LPA" },
    { company: "Zoho Corporation", selected: 42, package: "8.5 LPA" },
    { company: "Accenture", selected: 115, package: "4.5 LPA" },
    { company: "Cognizant", selected: 94, package: "4.2 LPA" },
    { company: "L&T Tech", selected: 25, package: "5.0 LPA" }
  ]
};

export const defaultFAQs: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is the dress code for campus placement interviews?",
    answer: "Formal attire is mandatory. For boys, this includes a light-colored full-sleeve shirt, dark trousers, formal leather shoes, and optionally a tie. For girls, a formal salwar suit or standard formal trousers and shirt/blazer is required. Keep hair neat and shoes polished.",
    category: "Interview"
  },
  {
    id: "faq-2",
    question: "What documents must I carry for an offline placement drive?",
    answer: "You must always carry 3 copies of your updated resume, college ID card, government photo ID, original mark sheets of 10th, 12th, and college semesters (with copies), and passport-size photographs. Keep them organized in a professional folder.",
    category: "Documents"
  },
  {
    id: "faq-3",
    question: "How is CGPA eligibility calculated? Does it include current semester arrears?",
    answer: "CGPA eligibility is checked based on the overall CGPA up to the latest officially announced semester results. If you have outstanding standing arrears, you are disqualified from drives that mandate '0 active arrears'. Re-assessments before the recruitment date might be considered depending on the company.",
    category: "Eligibility"
  },
  {
    id: "faq-4",
    question: "Can I register for multiple drives at the same time?",
    answer: "Yes, you can register for multiple upcoming drives. However, once you receive and accept a firm offer letter from a 'Dream' or standard category company, the college placement policy may restrict you from attending other drives, unless the new job is in a higher 'Super Dream' tier (e.g. CTC is 2x of current offer). Check your specific college handbook.",
    category: "Registration"
  },
  {
    id: "faq-5",
    question: "What is the general pattern for placement online aptitude tests?",
    answer: "Most aptitude tests contain three sections: 1) Quantitative Aptitude (Permutations, Probability, Work & Time, Profit/Loss), 2) Logical Reasoning (Puzzles, Blood Relations, Syllogisms, Coding-Decoding), and 3) Verbal Ability (Reading Comprehension, Sentence Correction, Synonyms). The test duration is typically 60 to 90 minutes.",
    category: "Interview"
  }
];

export const recommendedProblems: CodingProblem[] = [
  // Easy
  {
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays & Hashing",
    leetcodeUrl: "https://leetcode.com/problems/two-sum/",
    geeksforgeeksUrl: "https://www.geeksforgeeks.org/check-if-a-pair-with-given-sum-exists-in-array/"
  },
  {
    title: "Valid Parentheses",
    difficulty: "Easy",
    topic: "Stacks",
    leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/",
    hackerrankUrl: "https://www.hackerrank.com/challenges/balanced-brackets/problem"
  },
  {
    title: "Reverse Linked List",
    difficulty: "Easy",
    topic: "Linked Lists",
    leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/",
    geeksforgeeksUrl: "https://www.geeksforgeeks.org/reverse-a-linked-list/"
  },
  // Medium
  {
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    topic: "Sliding Window",
    leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
  },
  {
    title: "Container With Most Water",
    difficulty: "Medium",
    topic: "Two Pointers",
    leetcodeUrl: "https://leetcode.com/problems/container-with-most-water/",
    geeksforgeeksUrl: "https://www.geeksforgeeks.org/container-with-most-water/"
  },
  {
    title: "Kth Largest Element in an Array",
    difficulty: "Medium",
    topic: "Heaps",
    leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    hackerrankUrl: "https://www.hackerrank.com/challenges/find-the-median/problem"
  },
  // Hard
  {
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    topic: "Binary Search",
    leetcodeUrl: "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },
  {
    title: "Trapping Rain Water",
    difficulty: "Hard",
    topic: "Arrays / Monotonic Stack",
    leetcodeUrl: "https://leetcode.com/problems/trapping-rain-water/",
    geeksforgeeksUrl: "https://www.geeksforgeeks.org/trapping-rain-water/"
  },
  {
    title: "Merge k Sorted Lists",
    difficulty: "Hard",
    topic: "Divide and Conquer / Heaps",
    leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/"
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Google Software Engineering Drive",
    message: "Registration deadline is approaching in 21 days! Current profile eligibility checked: CGPA needs update to 8.5+.",
    type: "deadline",
    date: "2026-07-05",
    badge: "Important"
  },
  {
    id: "notif-2",
    title: "Zoho Campus Hiring",
    message: "Zoho Offline recruitment is scheduled on 2026-07-20 in Placement Hall 3. Carry hard copies of your resume.",
    type: "interview",
    date: "2026-07-04",
    badge: "Drive Date"
  },
  {
    id: "notif-3",
    title: "Resume Submission Pending",
    message: "Please complete your digital resume review and set status to Approved before document verification on July 10.",
    type: "document",
    date: "2026-07-03"
  }
];
