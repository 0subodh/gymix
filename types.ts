
export enum MemberStatus {
  Active = 'Active',
  Pending = 'Pending',
  Frozen = 'Frozen',
  Expired = 'Expired'
}

export enum RiskLevel {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Critical = 'Critical'
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: MemberStatus;
  joinDate: string;
  lastVisit: string;
  plan: string;
  churnRiskScore: number; // 0-100
  riskLevel: RiskLevel;
  outstandingBalance: number;
}

export interface Invoice {
  id: string;
  memberId: string;
  memberName: string;
  amount: number;
  gstAmount: number; // Calculated
  date: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  type: 'Subscription' | 'PT' | 'Merchandise';
}

export interface ClassSession {
  id: string;
  title: string;
  trainer: string;
  time: string;
  duration: number; // minutes
  capacity: number;
  enrolled: number;
  location: string;
  type: 'Group' | 'Personal' | 'HybridStream';
}

export interface ComplianceRecord {
  id: string;
  period: string; // e.g., "Oct 2023"
  type: 'GST' | 'PF' | 'ESI';
  status: 'Filed' | 'Pending' | 'Overdue';
  amount: number;
}

export interface Trainer {
  id: string;
  name: string;
  specialization: string; // e.g. "Yoga", "Strength", "Rehab"
  status: 'Active' | 'On Leave' | 'Busy';
  rating: number; // 0-5
  activeClients: number;
  totalSessions: number;
  imageUrl?: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Supplement' | 'Gear' | 'Snack' | 'Apparel';
  price: number;
  stock: number;
  imageUrl?: string;
  description: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  notes?: string;
  detailedInstructions?: string[];
  videoUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  goal: 'Muscle Building' | 'Weight Loss' | 'General Fitness';
  durationWeeks: number;
  daysPerWeek: number;
  exercises: Exercise[];
  description: string;
}

export interface FoodLogEntry {
  id: string;
  memberId: string;
  timestamp: string; // ISO Date string
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  foodName: string;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  imageUrl?: string; // Base64 or URL
}