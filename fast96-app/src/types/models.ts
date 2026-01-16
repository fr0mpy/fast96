// Core data models for Fast96

export interface User {
  id: string;
  email: string;
  displayName: string;
  completedFasts: number;
  timezone: string;
  createdAt: string;
}

export interface Fast {
  id: string;
  userId: string;
  startTime: string;
  endTime: string | null;
  targetHours: 96;
  motivation: string;
  isPublic: boolean;
  endNote: string | null;
  status: FastStatus;
  createdAt: string;
}

export type FastStatus = 'active' | 'completed' | 'broken';

export interface PublicFast {
  id: string;
  user: {
    displayName: string;
    completedFasts: number;
  };
  startTime: string;
  dayOfFast: number;
  motivation: string;
}

export interface Message {
  id: string;
  userId: string;
  user: {
    displayName: string;
    completedFasts: number;
    dayOfFast: number;
  };
  content: string;
  createdAt: string;
  reactions: Reaction[];
}

export interface Reaction {
  emoji: string;
  count: number;
  userIds: string[];
}

export interface JournalEntry {
  id: string;
  userId: string;
  fastId: string;
  content: string;
  hourOfFast: number;
  createdAt: string;
}

export interface WaterLog {
  id: string;
  userId: string;
  fastId: string;
  type: 'water' | 'electrolyte';
  amount: number;
  createdAt: string;
}

export interface RefeedMeal {
  id: string;
  userId: string;
  fastId: string;
  foods: string[];
  timing: string;
  notes: string;
  isPublic: boolean;
  createdAt: string;
}

export interface AIPrompt {
  id: string;
  title: string;
  prompt: string;
  category: 'refeed' | 'symptoms' | 'planning' | 'general';
}
