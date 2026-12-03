export type Role = 'student' | 'teacher';

export interface Student {
  id: string;
  name: string;
  avatar: string;
  class: string;
  chestnuts: number;
  points: number;
  rank: 'Đồng' | 'Bạc' | 'Vàng' | 'Bạch kim';
  riskLevel: 'green' | 'yellow' | 'red';
  selfTrialRate: number; // percentage e.g. 85
  proactiveRate: number; // percentage e.g. 90
  submittedStepsCount: number;
  streakDays: number;
  lastActive: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  isSolutionUnlocked?: boolean;
}

export interface GiftItem {
  id: string;
  name: string;
  cost: number;
  category: string;
  image: string;
  description: string;
  stock: number;
}

export interface WeeklyGoal {
  title: string;
  current: number;
  target: number;
  unit: string;
  rewardChestnuts: number;
  completed: boolean;
}
