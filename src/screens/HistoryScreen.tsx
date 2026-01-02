import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import { Session } from "../types";

/**
 * History Screen
 * Shows past therapy sessions with summaries
 */
const HistoryScreen: React.FC = () => {
  const navigation = useNavigation();
  const [filterTab, setFilterTab] = useState<"all" | "chat" | "audio">("all");

  // Mock session data
  const sessions: Session[] = [
    {
      id: "1",
      userId: "user1",
      therapistId: "therapist1",
      therapist: {
        id: "therapist1",
        name: "Dr. Serena Chen",
        avatar: "https://i.pravatar.cc/150?img=1",
        specialty: ["anxiety", "stress"],
        bio: "",
        experience: "10+ years",
        rating: 4.9,
        totalSessions: 1240,
        languages: ["English"],
        isAvailableNow: true,
        availability: { isAvailableNow: true, schedule: [] },
        personalityTraits: [],
      },
      type: "chat",
      status: "completed",
      startedAt: new Date(2024, 0, 15, 10, 0),
      endedAt: new Date(2024, 0, 15, 10, 45),
      duration: 45,
      summary:
        "Discussed stress management techniques and practiced mindfulness exercises.",
      moodBefore: 4,
      moodAfter: 7,
      tags: ["stress", "mindfulness"],
      createdAt: new Date(2024, 0, 15),
      updatedAt: new Date(2024, 0, 15),
    },
    {
      id: "2",
      userId: "user1",
      therapistId: "therapist2",
      therapist: {
        id: "therapist2",
        name: "Dr. Marcus Thompson",
        avatar: "https://i.pravatar.cc/150?img=2",
        specialty: ["depression"],
        bio: "",
        experience: "8+ years",
        rating: 4.8,
        totalSessions: 980,
        languages: ["English"],
        isAvailableNow: false,
        availability: { isAvailableNow: false, schedule: [] },
        personalityTraits: [],
      },
      type: "audio",
      status: "completed",
      startedAt: new Date(2024, 0, 10, 14, 0),
      endedAt: new Date(2024, 0, 10, 15, 0),
      duration: 60,
      summary:
        "Explored coping strategies for dealing with difficult emotions.",
      moodBefore: 3,
      moodAfter: 6,
      tags: ["emotions", "coping"],
      createdAt: new Date(2024, 0, 10),
      updatedAt: new Date(2024, 0, 10),
    },
  ];

  const filteredSessions = sessions.filter(
    (session) => filterTab === "all" || session.type === filterTab
  );

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getMoodImprovement = (before: number, after: number) => {
    const improvement = after - before;
    if (improvement > 0)
      return { text: `+${improvement}`, color: theme.colors.success };
    if (improvement < 0)
      return { text: `${improvement}`, color: theme.colors.warning };
    return { text: "0", color: theme.colors.textTertiary };
  };

  const renderSession = (session: Session) => {
    const moodChange = getMoodImprovement(
      session.moodBefore || 0,
      session.moodAfter || 0
    );

    return (
      <TouchableOpacity
        key={session.id}
        activeOpacity={0.7}
        onPress={() =>
          (navigation as any).navigate("SessionDetail", { session })
        }
      >
        <Card elevated style={styles.sessionCard}>
          <View style={styles.sessionHeader}>
            <View style={styles.sessionHeaderLeft}>
              <Avatar
                source={session.therapist.avatar}
                name={session.therapist.name}
                size="md"
              />

              <View style={styles.sessionInfo}>
                <Text variant="h6" numberOfLines={1}>
                  {session.therapist.name}
                </Text>
                <View style={styles.sessionMeta}>
                  <Ionicons
                    name={session.type === "chat" ? "chatbubbles" : "call"}
                    size={14}
                    color={theme.colors.textTertiary}
                  />
                  <Text
                    variant="caption"
                    color="tertiary"
                    style={styles.metaText}
                  >
                    {formatDate(session.startedAt!)} • {session.duration} min
                  </Text>
                </View>
              </View>
            </View>

            <Badge text={session.status} variant="success" size="sm" />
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

          {session.tags && session.tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {session.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text variant="caption" color="tertiary">
                    #{tag}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.moodContainer}>
            <View style={styles.moodItem}>
              <Text variant="caption" color="tertiary">
                Mood Before
              </Text>
              <View style={styles.moodValue}>
                <Text variant="h6">{session.moodBefore}/10</Text>
              </View>
            </View>

            <Ionicons
              name="arrow-forward"
              size={20}
              color={theme.colors.textTertiary}
            />

            <View style={styles.moodItem}>
              <Text variant="caption" color="tertiary">
                Mood After
              </Text>
              <View style={styles.moodValue}>
                <Text variant="h6">{session.moodAfter}/10</Text>
                <Text
                  variant="caption"
                  style={[styles.moodChange, { color: moodChange.color }]}
                >
                  {moodChange.text}
                </Text>
              </View>
            </View>
          </View>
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
              filterTab === "audio" && styles.filterTabActive,
            ]}
            onPress={() => setFilterTab("audio")}
          >
            <Ionicons
              name="call"
              size={16}
              color={
                filterTab === "audio"
                  ? theme.colors.textPrimary
                  : theme.colors.textTertiary
              }
              style={styles.tabIcon}
            />
            <Text
              variant="body1"
              color={filterTab === "audio" ? "primary" : "tertiary"}
              weight="medium"
            >
              Audio
            </Text>
          </TouchableOpacity>
        </View>

        {/* Sessions List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {filteredSessions.length > 0 ? (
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
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: theme.spacing.md,
  },
  tag: {
    backgroundColor: theme.colors.backgroundSecondary,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing[1],
    marginBottom: theme.spacing[1],
  },
  moodContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.default,
  },
  moodItem: {
    alignItems: "center",
  },
  moodValue: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: theme.spacing[1],
  },
  moodChange: {
    marginLeft: theme.spacing[1],
    fontWeight: theme.typography.fontWeights.bold,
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

export default HistoryScreen;
