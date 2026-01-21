import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Badge from "../components/Badge";
import notificationApiService, {
  Notification,
} from "../services/notificationApiService";

/**
 * Notifications Screen
 * Displays app notifications and reminders
 */
const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    loadNotifications();
  }, [filter]);

  const loadNotifications = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await notificationApiService.getNotifications({
        unread_only: filter === "unread",
      });
      setNotifications(data);
    } catch (err: any) {
      setError(err.message || "Failed to load notifications");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadNotifications();
    setIsRefreshing(false);
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationApiService.markAllNotificationsAsRead();
      await loadNotifications();
    } catch (err: any) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const handleNotificationPress = async (notification: Notification) => {
    if (!notification.is_read) {
      try {
        await notificationApiService.markNotificationAsRead(notification.id);
        // Update local state
        setNotifications((prevNotifications) =>
          prevNotifications.map((n) =>
            n.id === notification.id ? { ...n, is_read: true } : n,
          ),
        );
      } catch (err: any) {
        console.error("Failed to mark notification as read:", err);
      }
    }
  };

  const getNotificationIcon = (metadata: any) => {
    const type = metadata?.type || "default";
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

  const formatTimestamp = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const renderNotification = (notification: Notification) => (
    <TouchableOpacity
      key={notification.id}
      activeOpacity={0.7}
      onPress={() => handleNotificationPress(notification)}
    >
      <Card
        elevated={!notification.is_read}
        style={[
          styles.notificationCard,
          !notification.is_read && styles.unreadCard,
        ]}
      >
        <View style={styles.notificationContent}>
          <View
            style={[
              styles.iconContainer,
              !notification.is_read && styles.unreadIconContainer,
            ]}
          >
            <Ionicons
              name={getNotificationIcon(notification.metadata) as any}
              size={24}
              color={
                notification.is_read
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
                  !notification.is_read && styles.unreadText,
                ]}
              >
                {notification.title}
              </Text>
              {!notification.is_read && <View style={styles.unreadDot} />}
            </View>

            <Text variant="body2" color="secondary" style={styles.body}>
              {notification.body}
            </Text>

            <Text variant="caption" color="tertiary" style={styles.timestamp}>
              {formatTimestamp(notification.created_at)}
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

          <TouchableOpacity
            style={styles.menuButton}
            onPress={handleMarkAllAsRead}
          >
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
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
            />
          }
        >
          {/* Filter Tabs */}
          <View style={styles.filterContainer}>
            <TouchableOpacity onPress={() => setFilter("all")}>
              <Badge
                text="All"
                variant={filter === "all" ? "primary" : "neutral"}
                style={styles.filterBadge}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setFilter("unread")}>
              <Badge
                text="Unread"
                variant={filter === "unread" ? "primary" : "neutral"}
                style={styles.filterBadge}
              />
            </TouchableOpacity>
          </View>

          {/* Notifications List */}
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text
                variant="body2"
                color="secondary"
                style={styles.loadingText}
              >
                Loading notifications...
              </Text>
            </View>
          ) : error ? (
            <Card variant="glass" style={styles.emptyState}>
              <Ionicons
                name="alert-circle-outline"
                size={48}
                color={theme.colors.error}
              />
              <Text variant="h6" color="secondary" style={styles.emptyTitle}>
                Failed to load notifications
              </Text>
              <Text variant="body2" color="tertiary" align="center">
                {error}
              </Text>
            </Card>
          ) : notifications.length > 0 ? (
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
  loadingContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
    marginTop: theme.spacing.xl,
  },
  loadingText: {
    marginTop: theme.spacing.md,
  },
});

export default NotificationsScreen;
