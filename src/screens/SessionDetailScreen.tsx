import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { Session } from "../types";

/**
 * Session Detail Screen
 * Shows full details of a therapy session including transcript, summary, recordings
 */
const SessionDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { session } = route.params as { session: Session };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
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

  const mockChatMessages = [
    {
      id: "1",
      text: "Hello, I've been feeling quite anxious lately.",
      isUser: true,
      timestamp: new Date(2024, 0, 15, 10, 0),
    },
    {
      id: "2",
      text: "I understand. Can you tell me more about what's been making you feel anxious?",
      isUser: false,
      timestamp: new Date(2024, 0, 15, 10, 1),
    },
    {
      id: "3",
      text: "It's mainly work-related stress. I have a big project coming up.",
      isUser: true,
      timestamp: new Date(2024, 0, 15, 10, 2),
    },
  ];

  const mockTranscript = `
[00:00] Patient: Hello, I've been feeling quite anxious lately about my upcoming work project.

[00:15] Therapist: I understand that work stress can be overwhelming. Let's explore what specifically about the project is causing you anxiety.

[00:45] Patient: I'm worried about meeting the deadline and the expectations from my manager.

[01:10] Therapist: Those are valid concerns. Let's work on some coping strategies together. Have you tried breaking down the project into smaller, manageable tasks?

[01:45] Patient: Not really, I've been looking at it as one big overwhelming thing.

[02:20] Therapist: That's a common pattern. Let's practice a technique called "chunking" - breaking large tasks into smaller pieces. This can make things feel more manageable.
  `;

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

          <Text variant="h6">Session Details</Text>

          <TouchableOpacity style={styles.shareButton}>
            <Ionicons
              name="share-outline"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Session Info Card */}
          <Card elevated style={styles.sessionCard}>
            <View style={styles.sessionHeader}>
              <Avatar
                source={session.therapist.avatar}
                name={session.therapist.name}
                size="lg"
              />

              <View style={styles.sessionInfo}>
                <Text variant="h6">{session.therapist.name}</Text>
                <View style={styles.sessionMeta}>
                  <Ionicons
                    name={session.type === "chat" ? "chatbubbles" : "call"}
                    size={16}
                    color={theme.colors.primary}
                  />
                  <Text
                    variant="body2"
                    color="secondary"
                    style={styles.metaText}
                  >
                    {session.type === "chat" ? "Chat Session" : "Voice Call"}
                  </Text>
                </View>
                <Text variant="caption" color="tertiary">
                  {formatDate(session.startedAt!)} at{" "}
                  {formatTime(session.startedAt!)}
                </Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text variant="caption" color="tertiary">
                  Duration
                </Text>
                <Text variant="h6" style={styles.statValue}>
                  {session.duration} min
                </Text>
              </View>

              <View style={styles.statItem}>
                <Text variant="caption" color="tertiary">
                  Mood Before
                </Text>
                <Text variant="h6" style={styles.statValue}>
                  {session.moodBefore}/10
                </Text>
              </View>

              <View style={styles.statItem}>
                <Text variant="caption" color="tertiary">
                  Mood After
                </Text>
                <Text
                  variant="h6"
                  style={[styles.statValue, { color: theme.colors.success }]}
                >
                  {session.moodAfter}/10
                </Text>
              </View>
            </View>
          </Card>

          {/* Summary */}
          <Card elevated style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons
                name="document-text"
                size={20}
                color={theme.colors.primary}
              />
              <Text variant="h6" style={styles.sectionTitle}>
                Session Summary
              </Text>
            </View>
            <Text variant="body1" color="secondary" style={styles.summaryText}>
              {session.summary}
            </Text>

            {session.tags && session.tags.length > 0 && (
              <View style={styles.tagsContainer}>
                {session.tags.map((tag) => (
                  <Badge
                    key={tag}
                    text={`#${tag}`}
                    variant="neutral"
                    size="sm"
                    style={styles.tag}
                  />
                ))}
              </View>
            )}
          </Card>

          {/* For Audio Sessions - Recording & Transcript */}
          {session.type === "audio" && (
            <>
              <Card elevated style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="mic" size={20} color={theme.colors.primary} />
                  <Text variant="h6" style={styles.sectionTitle}>
                    Recording
                  </Text>
                </View>

                <View style={styles.audioPlayer}>
                  <TouchableOpacity style={styles.playButton}>
                    <Ionicons
                      name="play"
                      size={32}
                      color={theme.colors.textPrimary}
                    />
                  </TouchableOpacity>

                  <View style={styles.audioInfo}>
                    <View style={styles.waveform}>
                      {[...Array(20)].map((_, i) => (
                        <View
                          key={i}
                          style={[
                            styles.waveformBar,
                            { height: Math.random() * 30 + 10 },
                          ]}
                        />
                      ))}
                    </View>
                    <View style={styles.audioMeta}>
                      <Text variant="caption" color="tertiary">
                        0:00
                      </Text>
                      <Text variant="caption" color="tertiary">
                        {session.duration}:00
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity>
                    <Ionicons
                      name="download-outline"
                      size={24}
                      color={theme.colors.primary}
                    />
                  </TouchableOpacity>
                </View>
              </Card>

              <Card elevated style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Ionicons
                    name="list"
                    size={20}
                    color={theme.colors.primary}
                  />
                  <Text variant="h6" style={styles.sectionTitle}>
                    Transcript
                  </Text>
                </View>
                <ScrollView style={styles.transcriptScroll}>
                  <Text
                    variant="body2"
                    color="secondary"
                    style={styles.transcript}
                  >
                    {mockTranscript}
                  </Text>
                </ScrollView>
              </Card>
            </>
          )}

          {/* For Chat Sessions - Full Chat */}
          {session.type === "chat" && (
            <Card elevated style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons
                  name="chatbubbles"
                  size={20}
                  color={theme.colors.primary}
                />
                <Text variant="h6" style={styles.sectionTitle}>
                  Full Conversation
                </Text>
              </View>

              <View style={styles.chatContainer}>
                {mockChatMessages.map((message) => (
                  <View
                    key={message.id}
                    style={[
                      styles.messageBubble,
                      message.isUser
                        ? styles.userMessage
                        : styles.therapistMessage,
                    ]}
                  >
                    <Text
                      variant="body2"
                      color={message.isUser ? "primary" : "secondary"}
                      style={styles.messageText}
                    >
                      {message.text}
                    </Text>
                    <Text
                      variant="caption"
                      color="tertiary"
                      style={styles.messageTime}
                    >
                      {formatTime(message.timestamp)}
                    </Text>
                  </View>
                ))}
              </View>
            </Card>
          )}

          {/* Key Insights */}
          <Card elevated style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons
                name="bulb"
                size={20}
                color={theme.colors.accent.amber}
              />
              <Text variant="h6" style={styles.sectionTitle}>
                Key Insights
              </Text>
            </View>

            <View style={styles.insightsList}>
              <View style={styles.insightItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={theme.colors.success}
                />
                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.insightText}
                >
                  Learned coping strategies for managing work-related stress
                </Text>
              </View>

              <View style={styles.insightItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={theme.colors.success}
                />
                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.insightText}
                >
                  Practiced mindfulness breathing exercises
                </Text>
              </View>

              <View style={styles.insightItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={theme.colors.success}
                />
                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.insightText}
                >
                  Mood improvement of +
                  {(session.moodAfter || 0) - (session.moodBefore || 0)} points
                </Text>
              </View>
            </View>
          </Card>

          {/* Actions */}
          <View style={styles.actions}>
            <Button
              title="Book Follow-up Session"
              onPress={() =>
                (navigation as any).navigate("Schedule", {
                  therapist: session.therapist,
                })
              }
              fullWidth
              leftIcon={
                <Ionicons
                  name="calendar"
                  size={20}
                  color={theme.colors.textPrimary}
                />
              }
            />
          </View>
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
  shareButton: {
    width: 40,
    alignItems: "flex-end",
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
    marginBottom: theme.spacing.lg,
  },
  sessionInfo: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  sessionMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  metaText: {
    marginLeft: theme.spacing[1],
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.default,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    marginTop: theme.spacing[1],
    color: theme.colors.primary,
  },
  section: {
    marginBottom: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    marginLeft: theme.spacing[2],
  },
  summaryText: {
    lineHeight: 24,
    marginBottom: theme.spacing.md,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing[1],
  },
  tag: {
    marginBottom: theme.spacing[1],
  },
  audioPlayer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  audioInfo: {
    flex: 1,
  },
  waveform: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 40,
    marginBottom: theme.spacing[1],
  },
  waveformBar: {
    width: 3,
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
  },
  audioMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  transcriptScroll: {
    maxHeight: 300,
  },
  transcript: {
    lineHeight: 22,
    fontFamily: "monospace",
  },
  chatContainer: {
    gap: theme.spacing.md,
  },
  messageBubble: {
    maxWidth: "80%",
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: theme.colors.primary,
    borderBottomRightRadius: 4,
  },
  therapistMessage: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.backgroundElevated,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    lineHeight: 20,
  },
  messageTime: {
    marginTop: theme.spacing[1],
  },
  insightsList: {
    gap: theme.spacing.md,
  },
  insightItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  insightText: {
    marginLeft: theme.spacing.md,
    flex: 1,
    lineHeight: 20,
  },
  actions: {
    marginTop: theme.spacing.md,
  },
});

export default SessionDetailScreen;
