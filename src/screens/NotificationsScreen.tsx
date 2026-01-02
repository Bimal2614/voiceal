import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Badge from "../components/Badge";

/**
 * Notifications Screen
 * Displays app notifications and reminders
 */
const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();

  const notifications = [
    {
      id: "1",
      title: "Session Reminder",
      body: "Your session with Dr. Serena Chen starts in 30 minutes",
      type: "session_reminder",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      isRead: false,
    },
    {
      id: "2",
      title: "Mood Check-In",
      body: "How are you feeling today? Take a moment to reflect",
      type: "mood_check",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isRead: false,
    },
    {
      id: "3",
      title: "New Insight Available",
      body: "Your weekly progress report is ready to view",
      type: "insight",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isRead: true,
    },
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "session_reminder":
        return "calendar";
      case "mood_check":
        return "heart";
      case "insight":
        return "analytics";
      case "message":
        return "chatbubble";
      default:
        return "notifications";
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const renderNotification = (notification: (typeof notifications)[0]) => (
    <TouchableOpacity key={notification.id} activeOpacity={0.7}>
      <Card
        elevated={!notification.isRead}
        style={[
          styles.notificationCard,
          !notification.isRead && styles.unreadCard,
        ]}
      >
        <View style={styles.notificationContent}>
          <View
            style={[
              styles.iconContainer,
              !notification.isRead && styles.unreadIconContainer,
            ]}
          >
            <Ionicons
              name={getNotificationIcon(notification.type) as any}
              size={24}
              color={
                notification.isRead
                  ? theme.colors.textTertiary
                  : theme.colors.primary
              }
            />
          </View>

          <View style={styles.textContainer}>
            <View style={styles.headerRow}>
              <Text
                variant="body1"
                weight="semibold"
                style={[
                  styles.title,
                  !notification.isRead && styles.unreadText,
                ]}
              >
                {notification.title}
              </Text>
              {!notification.isRead && <View style={styles.unreadDot} />}
            </View>

            <Text variant="body2" color="secondary" style={styles.body}>
              {notification.body}
            </Text>

            <Text variant="caption" color="tertiary" style={styles.timestamp}>
              {formatTimestamp(notification.timestamp)}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text variant="h4">Notifications</Text>

          <TouchableOpacity style={styles.menuButton}>
            <Ionicons
              name="checkmark-done"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Filter Tabs */}
          <View style={styles.filterContainer}>
            <Badge text="All" variant="primary" style={styles.filterBadge} />
            <Badge text="Unread" variant="neutral" style={styles.filterBadge} />
            <Badge
              text="Sessions"
              variant="neutral"
              style={styles.filterBadge}
            />
          </View>

          {/* Notifications List */}
          {notifications.length > 0 ? (
            notifications.map(renderNotification)
          ) : (
            <Card variant="glass" style={styles.emptyState}>
              <Ionicons
                name="notifications-outline"
                size={48}
                color={theme.colors.textTertiary}
              />
              <Text variant="h6" color="secondary" style={styles.emptyTitle}>
                No notifications
              </Text>
              <Text variant="body2" color="tertiary" align="center">
                You're all caught up! Check back later for updates.
              </Text>
            </Card>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  backButton: {
    width: 40,
  },
  menuButton: {
    width: 40,
    alignItems: "flex-end",
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  filterContainer: {
    flexDirection: "row",
    marginBottom: theme.spacing.lg,
    gap: theme.spacing[2],
  },
  filterBadge: {
    marginRight: 0,
  },
  notificationCard: {
    marginBottom: theme.spacing.md,
  },
  unreadCard: {
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.primary,
  },
  notificationContent: {
    flexDirection: "row",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.md,
  },
  unreadIconContainer: {
    backgroundColor: `${theme.colors.primary}20`,
  },
  textContainer: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[1],
  },
  title: {
    flex: 1,
  },
  unreadText: {
    color: theme.colors.textPrimary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginLeft: theme.spacing[2],
  },
  body: {
    marginBottom: theme.spacing[1],
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 11,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
    marginTop: theme.spacing.xl,
  },
  emptyTitle: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing[2],
  },
});

export default NotificationsScreen;
