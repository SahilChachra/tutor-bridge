export interface Assessment {
  testName: string;
  score: number;
}

export type StudentTrend = "IMPROVING" | "EXCELLENT" | "INCONSISTENT" | "STEADY" | "AT RISK" | "RAPID IMPROVEMENT";

export interface Student {
  id: string;
  name: string;
  grade: number;
  age: number;
  parentName: string;
  parentPhone: string;
  subjects: string[];
  enrolled: string;
  attendance: number;
  homework: number;
  trend: StudentTrend;
  assessmentHistory: Assessment[];
  strengths: string[];
  weaknesses: string[];
  teacherObservation: string;
  aiInsight: string;
}

export interface Tutor {
  name: string;
  title: string;
  location: string;
  subjects: string[];
  experience: number;
  email: string;
  currentPlan: string;
  avatarInitials: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}
