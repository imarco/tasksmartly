/**
 * Shared constants.
 */

export const APP_NAME = 'TaskSmartly';
export const APP_VERSION = '0.1.0';

// API endpoints
export const API_ENDPOINTS = {
  HEALTH: '/health',
  TASKS: '/api/tasks',
  CHAT: '/api/chat',
  AUTH: '/api/auth',
} as const;

// Redis stream keys
export const REDIS_STREAMS = {
  TASK_EVENTS: 'tasksmartly:tasks:events',
  AI_REQUESTS: 'tasksmartly:ai:requests',
  NOTIFICATIONS: 'tasksmartly:notifications',
} as const;

// Task status labels
export const TASK_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

// Task priority labels
export const TASK_PRIORITY_LABELS: Record<string, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

// Default pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
