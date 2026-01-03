import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import sessionService, { SessionSummary } from "../services/sessionService";

/**
 * History Screen
 * Shows past therapy sessions with summaries
 */
const HistoryScreen: React.FC = () => {
  const navigation = useNavigation();
  const [filterTab, setFilterTab] = useState<"all" | "chat" | "voice">("all");
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSessions();
  }, [filterTab]);

  const loadSessions = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const sessionType = filterTab === "all" ? undefined : filterTab;
      const data = await sessionService.getSessions(sessionType);
      setSessions(data);
    } catch (err: any) {
      setError(err.message || "Failed to load sessions");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredSessions = sessions;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const renderSession = (session: SessionSummary) => {
    return (
      <TouchableOpacity
        key={session.id}
        activeOpacity={0.7}
        onPress={() =>
          (navigation as any).navigate("SessionDetail", {
            sessionId: session.id,
          })
        }
      >
        <Card elevated style={styles.sessionCard}>
          <View style={styles.sessionHeader}>
            <View style={styles.sessionHeaderLeft}>
              <Avatar
                source={session.therapist_avatar || undefined}
                name={session.therapist_name}
                size="md"
              />

              <View style={styles.sessionInfo}>
                <Text variant="h6" numberOfLines={1}>
                  {session.therapist_name}
                </Text>
                <View style={styles.sessionMeta}>
                  <Ionicons
                    name={
                      session.session_type === "chat" ? "chatbubbles" : "call"
                    }
                    size={14}
                    color={theme.colors.textTertiary}
                  />
                  <Text
                    variant="caption"
                    color="tertiary"
                    style={styles.metaText}
                  >
                    {formatDate(session.started_at)} •{" "}
                    {session.duration_minutes || 0} min
                  </Text>
                  {session.message_count !== null && (
                    <Text variant="caption" color="tertiary">
                      {" "}
                      • {session.message_count} msgs
                    </Text>
                  )}
                </View>
              </View>
            </View>

            <Badge
              text={session.status}
              variant={session.status === "completed" ? "success" : "neutral"}
              size="sm"
            />
          </View>

          {session.summary && (
            <Text
              variant="body2"
              color="secondary"
              style={styles.summary}
              numberOfLines={2}
            >
              {session.summary}
            </Text>
          )}
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="h3">Session History</Text>
          <TouchableOpacity>
            <Ionicons
              name="filter"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterTabs}>
          <TouchableOpacity
            style={[
              styles.filterTab,
              filterTab === "all" && styles.filterTabActive,
            ]}
            onPress={() => setFilterTab("all")}
          >
            <Text
              variant="body1"
              color={filterTab === "all" ? "primary" : "tertiary"}
              weight="medium"
            >
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterTab,
              filterTab === "chat" && styles.filterTabActive,
            ]}
            onPress={() => setFilterTab("chat")}
          >
            <Ionicons
              name="chatbubbles"
              size={16}
              color={
                filterTab === "chat"
                  ? theme.colors.textPrimary
                  : theme.colors.textTertiary
              }
              style={styles.tabIcon}
            />
            <Text
              variant="body1"
              color={filterTab === "chat" ? "primary" : "tertiary"}
              weight="medium"
            >
              Chat
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterTab,
              filterTab === "voice" && styles.filterTabActive,
            ]}
            onPress={() => setFilterTab("voice")}
          >
            <Ionicons
              name="call"
              size={16}
              color={
                filterTab === "voice"
                  ? theme.colors.textPrimary
                  : theme.colors.textTertiary
              }
              style={styles.tabIcon}
            />
            <Text
              variant="body1"
              color={filterTab === "voice" ? "primary" : "tertiary"}
              weight="medium"
            >
              Voice
            </Text>
          </TouchableOpacity>
        </View>

        {/* Sessions List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text
                variant="body2"
                color="secondary"
                style={styles.loadingText}
              >
                Loading sessions...
              </Text>
            </View>
          ) : error ? (
            <Card variant="glass" style={styles.errorState}>
              <Ionicons
                name="alert-circle-outline"
                size={48}
                color={theme.colors.error}
              />
              <Text variant="h6" color="secondary" style={styles.errorTitle}>
                Failed to load sessions
              </Text>
              <Text variant="body2" color="tertiary" align="center">
                {error}
              </Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={loadSessions}
              >
                <Text variant="body2" color="primary">
                  Try Again
                </Text>
              </TouchableOpacity>
            </Card>
          ) : filteredSessions.length > 0 ? (
            filteredSessions.map(renderSession)
          ) : (
            <Card variant="glass" style={styles.emptyState}>
              <Ionicons
                name="time-outline"
                size={48}
                color={theme.colors.textTertiary}
              />
              <Text variant="h6" color="secondary" style={styles.emptyTitle}>
                No sessions yet
              </Text>
              <Text variant="body2" color="tertiary" align="center">
                Start your first therapy session to see your history here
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
  filterTabs: {
    flexDirection: "row",
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    gap: theme.spacing[2],
  },
  filterTab: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.backgroundElevated,
    borderWidth: 2,
    borderColor: theme.colors.border.default,
  },
  filterTabActive: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}15`,
  },
  tabIcon: {
    marginRight: theme.spacing[1],
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  sessionCard: {
    marginBottom: theme.spacing.md,
  },
  sessionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing.md,
  },
  sessionHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  sessionInfo: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  sessionMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  metaText: {
    marginLeft: theme.spacing[1],
  },
  summary: {
    marginBottom: theme.spacing.md,
    lineHeight: 20,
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
  errorState: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
    marginTop: theme.spacing.xl,
  },
  errorTitle: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing[2],
  },
  retryButton: {
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary,
  },
});

export default HistoryScreen;
