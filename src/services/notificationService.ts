/**
 * Notification Service
 * Handles push notification registration and FCM token management
 */

import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import apiClient from './apiClient';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Register for push notifications and get FCM token
 */
export const registerForPushNotificationsAsync = async (): Promise<string | null> => {
  let token: string | null = null;

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.warn('Failed to get push notification permissions');
      return null;
    }

    try {
      // Get the Expo push token
      token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log('FCM Token:', token);
    } catch (error) {
      console.error('Error getting push token:', error);
    }
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  // Set notification channel for Android
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
};

/**
 * Update FCM token on the backend
 */
export const updateFCMToken = async (fcmToken: string): Promise<void> => {
  try {
    await apiClient.post('/profile/fcm-token', { fcm_token: fcmToken });
    console.log('FCM token updated successfully');
  } catch (error) {
    console.error('Failed to update FCM token:', error);
    throw error;
  }
};

/**
 * Initialize push notifications and update token on backend
 */
export const initializePushNotifications = async (): Promise<void> => {
  try {
    const token = await registerForPushNotificationsAsync();
    if (token) {
      await updateFCMToken(token);
    }
  } catch (error) {
    console.error('Failed to initialize push notifications:', error);
  }
};

/**
 * Add notification received listener
 */
export const addNotificationReceivedListener = (
  callback: (notification: Notifications.Notification) => void
) => {
  return Notifications.addNotificationReceivedListener(callback);
};

/**
 * Add notification response listener (when user taps notification)
 */
export const addNotificationResponseListener = (
  callback: (response: Notifications.NotificationResponse) => void
) => {
  return Notifications.addNotificationResponseReceivedListener(callback);
};

export default {
  registerForPushNotificationsAsync,
  updateFCMToken,
  initializePushNotifications,
  addNotificationReceivedListener,
  addNotificationResponseListener,
};
