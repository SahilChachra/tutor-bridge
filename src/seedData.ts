import { Student, Tutor } from "./types";

export const INITIAL_TUTOR: Tutor = {
  name: "Ananya Rao",
  title: "Private Tutor & Founder, BrightMinds Tutoring",
  location: "Bengaluru, India",
  subjects: ["Mathematics", "Physics", "Chemistry (Grades 8–10)"],
  experience: 7,
  email: "ananya@tutorbridge.app",
  currentPlan: "180-Day Plan",
  avatarInitials: "AR"
};

export const INITIAL_STUDENTS: Student[] = [
  {
    id: "aarav-mehta",
    name: "Aarav Mehta",
    grade: 9,
    age: 14,
    parentName: "Rohit Mehta",
    parentPhone: "+91 98450 11111",
    subjects: ["Mathematics", "Physics"],
    enrolled: "Jan 2025",
    attendance: 92,
    homework: 88,
    trend: "IMPROVING",
    assessmentHistory: [
      { testName: "Unit Test 1 (Math)", score: 68 },
      { testName: "Unit Test 2 (Math)", score: 78 },
      { testName: "Midterm (Math)", score: 84 }
    ],
    strengths: ["Algebra", "Linear Equations"],
    weaknesses: ["Geometry (circle theorems)", "basics of Trigonometry"],
    teacherObservation: "Responds very well to visual explanations. Confidence is clearly improving over the term.",
    aiInsight: "On an upward trajectory. Likely to struggle with upcoming coordinate geometry — revise circle theorems before the next test."
  },
  {
    id: "diya-patel",
    name: "Diya Patel",
    grade: 10,
    age: 15,
    parentName: "Meera Patel",
    parentPhone: "+91 98450 22222",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    enrolled: "Aug 2024",
    attendance: 71,
    homework: 54,
    trend: "AT RISK",
    assessmentHistory: [
      { testName: "Unit Test 1 (Math)", score: 62 },
      { testName: "Unit Test 2 (Math)", score: 58 },
      { testName: "Midterm (Math)", score: 51 }
    ],
    strengths: ["Chemistry (basic organic)"],
    weaknesses: ["Math (quadratic equations)", "Physics (motion numericals)"],
    teacherObservation: "Attendance is dropping and she seems disengaged in Math. Needs motivation and a parent check-in.",
    aiInsight: "Risk flag: scores AND attendance both falling. Recommend a parent conversation and confidence-building work on quadratics this week."
  },
  {
    id: "rohan-gupta",
    name: "Rohan Gupta",
    grade: 8,
    age: 13,
    parentName: "Anil Gupta",
    parentPhone: "+91 98450 33333",
    subjects: ["Mathematics", "Science"],
    enrolled: "Jun 2024",
    attendance: 98,
    homework: 100,
    trend: "EXCELLENT",
    assessmentHistory: [
      { testName: "Unit Test 1", score: 91 },
      { testName: "Unit Test 2", score: 94 },
      { testName: "Midterm", score: 96 }
    ],
    strengths: ["Algebra", "Number Theory", "fast conceptual grasp"],
    weaknesses: ["Minor — occasional careless calculation errors"],
    teacherObservation: "Top performer. Clearly ready for advanced and olympiad-level material.",
    aiInsight: "Under-challenged. Recommend enrichment worksheets and olympiad-level problems to keep him engaged."
  },
  {
    id: "sara-khan",
    name: "Sara Khan",
    grade: 9,
    age: 14,
    parentName: "Imran Khan",
    parentPhone: "+91 98450 44444",
    subjects: ["Mathematics", "Physics"],
    enrolled: "Mar 2025",
    attendance: 84,
    homework: 70,
    trend: "INCONSISTENT",
    assessmentHistory: [
      { testName: "Unit Test 1", score: 55 },
      { testName: "Unit Test 2", score: 72 },
      { testName: "Midterm", score: 60 }
    ],
    strengths: ["Physics (mechanics concepts)"],
    weaknesses: ["Math fundamentals — fractions", "ratios and proportion (gaps from earlier grades)"],
    teacherObservation: "Bright but inconsistent. Foundational arithmetic gaps surface under exam time pressure.",
    aiInsight: "Volatility traced to weak fundamentals. Recommend targeted ratio & proportion revision before the next exam."
  },
  {
    id: "vihaan-reddy",
    name: "Vihaan Reddy",
    grade: 10,
    age: 15,
    parentName: "Lakshmi Reddy",
    parentPhone: "+91 98450 55555",
    subjects: ["Mathematics", "Chemistry"],
    enrolled: "Sep 2024",
    attendance: 89,
    homework: 82,
    trend: "STEADY",
    assessmentHistory: [
      { testName: "Unit Test 1", score: 64 },
      { testName: "Unit Test 2", score: 67 },
      { testName: "Midterm", score: 73 }
    ],
    strengths: ["Chemistry"],
    weaknesses: ["Trigonometry", "Mensuration"],
    teacherObservation: "Steady, reliable worker. Trigonometry is the main blocker holding back higher scores.",
    aiInsight: "Trigonometry identities are a recurring weakness across all three tests. Schedule a focused revision block."
  },
  {
    id: "ishita-nair",
    name: "Ishita Nair",
    grade: 8,
    age: 13,
    parentName: "Priya Nair",
    parentPhone: "+91 98450 66666",
    subjects: ["Mathematics", "Science"],
    enrolled: "Feb 2025",
    attendance: 95,
    homework: 92,
    trend: "RAPID IMPROVEMENT",
    assessmentHistory: [
      { testName: "Unit Test 1", score: 48 },
      { testName: "Unit Test 2", score: 65 },
      { testName: "Midterm", score: 80 }
    ],
    strengths: ["Fractions and decimals (now strong after remediation)"],
    weaknesses: ["Word problems (interpretation of multi-step questions)"],
    teacherObservation: "Remarkable turnaround this term. The remediation plan is clearly working.",
    aiInsight: "Strong improvement momentum. Introduce multi-step word problems to build interpretation skills."
  }
];
