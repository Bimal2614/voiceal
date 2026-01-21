/**
 * Notification API Service
 * Handles notification-related API calls
 */

import apiClient from './apiClient';

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  body: string;
  metadata: Record<string, any> | null;
  is_read: boolean;
  created_at: string;
  updated_at: string | null;
}

export interface NotificationListParams {
  skip?: number;
  limit?: number;
  unread_only?: boolean;
}

/**
 * Get list of notifications for the current user
 */
export const getNotifications = async (
  params: NotificationListParams = {}
): Promise<Notification[]> => {
  const { skip = 0, limit = 50, unread_only = false } = params;
  const response = await apiClient.get('/notifications', {
    params: { skip, limit, unread_only },
  });
  return response.data;
};

/**
 * Get a specific notification by ID
 */
export const getNotification = async (notificationId: string): Promise<Notification> => {
  const response = await apiClient.get(`/notifications/${notificationId}`);
  return response.data;
};

/**
 * Mark a notification as read
 */
export const markNotificationAsRead = async (notificationId: string): Promise<Notification> => {
  const response = await apiClient.post(`/notifications/${notificationId}/read`);
  return response.data;
};

/**
 * Mark all notifications as read
 */
export const markAllNotificationsAsRead = async (): Promise<{ message: string }> => {
  const response = await apiClient.post('/notifications/read-all');
  return response.data;
};

/**
 * Get count of unread notifications
 */
export const getUnreadNotificationsCount = async (): Promise<number> => {
  const response = await apiClient.get('/notifications/unread/count');
  return response.data.unread_count;
};

export default {
  getNotifications,
  getNotification,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  getUnreadNotificationsCount,
};
