export const APP_CONFIG = {
  name: 'MindAI',
  version: '1.0.0',
  buildNumber: 1,
} as const;

export const STORAGE_KEYS = {
  USER: '@mindai_user',
  AUTH_TOKEN: '@mindai_auth_token',
  REFRESH_TOKEN: '@mindai_refresh_token',
  ONBOARDING_COMPLETED: '@mindai_onboarding',
  APP_SETTINGS: '@mindai_settings',
} as const;

export const API_CONFIG = {
  baseURL: 'https://api.mindai.com',
  timeout: 30000,
  retryAttempts: 3,
} as const;

export const ANIMATION_DURATION = {
  short: 200,
  medium: 300,
  long: 500,
} as const;

export const THERAPY_SPECIALTIES = [
  'Anxiety & Depression',
  'Relationship Counseling',
  'Trauma & PTSD',
  'Career & Life Coaching',
  'Addiction Recovery',
  'Family Therapy',
  'Stress Management',
  'Sleep Disorders',
] as const;

export const SESSION_DURATIONS = [
  { label: '30 minutes', value: 30 },
  { label: '45 minutes', value: 45 },
  { label: '60 minutes', value: 60 },
  { label: '90 minutes', value: 90 },
] as const;