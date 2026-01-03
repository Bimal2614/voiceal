// ==================== USER & AUTH ====================
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  googleId?: string;
  phoneNumber?: string;
  preferences?: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  notifications: boolean;
  sessionReminders: boolean;
  preferredTherapistIds: string[];
  timezone: string;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

// ==================== THERAPIST ====================
export interface Therapist {
  id: string;
  name: string;
  avatar: string;
  specialty: string[];
  bio: string;
  experience: string;
  rating: number;
  totalSessions: number;
  languages: string[];
  availability: TherapistAvailability;
  voiceId?: string;
  agent_id?: string;
  personalityTraits: string[];
  isAvailableNow: boolean;
}

export type TherapistSpecialty =
  | 'anxiety'
  | 'depression'
  | 'stress'
  | 'relationships'
  | 'grief'
  | 'trauma'
  | 'self-esteem'
  | 'sleep'
  | 'mindfulness'
  | 'wellness'
  | 'general';

export interface TherapistAvailability {
  isAvailableNow: boolean;
  nextAvailable?: Date;
  schedule: ScheduleSlot[];
}

export interface ScheduleSlot {
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string; // HH:MM format
  endTime: string;
  timezone: string;
}

// ==================== SESSION & APPOINTMENTS ====================
export interface Session {
  id: string;
  userId: string;
  therapistId: string;
  therapist: Therapist;
  type: SessionType;
  status: SessionStatus;
  scheduledAt?: Date;
  startedAt?: Date;
  endedAt?: Date;
  duration: number; // in minutes
  notes?: string;
  summary?: string;
  transcript?: ChatMessage[];
  moodBefore?: number;
  moodAfter?: number;
  tags: string[];
  recording?: SessionRecording;
  createdAt: Date;
  updatedAt: Date;
}

export type SessionType = 'chat' | 'audio' | 'scheduled';
export type SessionStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'missed';

export interface SessionRecording {
  audioUrl?: string;
  duration: number;
  size: number; // in bytes
  transcript: string;
}

export interface Appointment {
  id: string;
  userId: string;
  therapistId: string;
  therapist: Therapist;
  scheduledAt: Date;
  duration: number; // in minutes
  type: SessionType;
  status: 'scheduled' | 'completed' | 'cancelled';
  reminderSent: boolean;
  notes?: string;
  createdAt: Date;
}

// ==================== CHAT & MESSAGES ====================
export interface ChatMessage {
  id: string;
  text: string;
  timestamp: Date;
  isUser: boolean;
  type: 'text' | 'image' | 'audio' | 'system';
  metadata?: MessageMetadata;
}

export interface MessageMetadata {
  sentiment?: 'positive' | 'neutral' | 'negative';
  keywords?: string[];
  aiConfidence?: number;
  emotionDetected?: string[];
  suggestedResponses?: string[];
}

// ==================== INSIGHTS & MOOD ====================
export interface AIInsight {
  id: string;
  type: 'mood_trend' | 'progress_update' | 'recommendation' | 'alert';
  title: string;
  description: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  actionable: boolean;
  metadata?: Record<string, any>;
}

export interface Mood {
  id: string;
  userId: string;
  rating: number; // 1-10 scale
  notes?: string;
  timestamp: Date;
  factors?: string[]; // stress, work, relationships, etc.
}

// ==================== NOTIFICATIONS ====================
export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'session_reminder' | 'mood_check' | 'insight' | 'message';
  timestamp: Date;
  isRead: boolean;
  actionUrl?: string;
  metadata?: Record<string, any>;
}

// ==================== SETTINGS ====================
export interface AppSettings {
  notifications: {
    sessions: boolean;
    moodReminders: boolean;
    insights: boolean;
    marketing: boolean;
  };
  privacy: {
    dataSharing: boolean;
    analytics: boolean;
    crashReporting: boolean;
  };
  preferences: {
    theme: 'light' | 'dark' | 'auto';
    language: string;
    timezone: string;
  };
}

// ==================== NAVIGATION ====================
export type NavigationParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
  Home: undefined;
  TherapistDetail: { therapist: Therapist };
  Schedule: { therapist: Therapist };
  Chat: { therapist: Therapist; sessionId?: string };
  VideoCall: { therapist: Therapist; sessionId?: string; mode?: string };
  VoiceCall: { therapist: Therapist };
  History: undefined;
  SessionDetail: { session: Session };
  Profile: undefined;
  Notifications: undefined;
  PersonalInfo: undefined;
  NotificationSettings: undefined;
  Privacy: undefined;
};

// ==================== API ====================
export interface APIResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  timestamp: Date;
}

export interface APIError {
  code: string;
  message: string;
  details?: Record<string, any>;
}
