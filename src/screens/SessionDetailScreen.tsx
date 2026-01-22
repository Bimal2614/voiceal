import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Audio } from "expo-av";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import Button from "../components/Button";
import sessionService, { SessionDetail } from "../services/sessionService";

/**
 * Session Detail Screen
 * Shows full details of a therapy session including transcript, summary, recordings
 */
const SessionDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { sessionId } = route.params as { sessionId: string };

  const [session, setSession] = useState<SessionDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioPosition, setAudioPosition] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  useEffect(() => {
    loadSessionDetail();

    return () => {
      // Cleanup audio on unmount
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sessionId]);

  const loadSessionDetail = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await sessionService.getSessionDetail(sessionId);
      setSession(data);
    } catch (err: any) {
      setError(err.message || "Failed to load session details");
    } finally {
      setIsLoading(false);
    }
  };

  const playPauseAudio = async () => {
    try {
      if (!session?.recording_url) return;

      if (sound) {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      } else {
        // Load and play audio
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
        });

        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: session.recording_url },
          { shouldPlay: true },
          onPlaybackStatusUpdate,
        );
        setSound(newSound);
        setIsPlaying(true);
      }
    } catch (err) {
      console.error("Error playing audio:", err);
    }
  };

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setAudioPosition(status.positionMillis);
      setAudioDuration(status.durationMillis || 0);
      setIsPlaying(status.isPlaying);

      if (status.didJustFinish) {
        setIsPlaying(false);
        setAudioPosition(0);
      }
    }
  };

  const handleDownloadRecording = async () => {
    if (session?.recording_url) {
      try {
        await Linking.openURL(session.recording_url);
      } catch (err) {
        console.error("Error opening recording:", err);
      }
    }
  };

  const formatAudioTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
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

  if (isLoading) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <SafeAreaView style={styles.safeArea}>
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
            <View style={styles.shareButton} />
          </View>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text variant="body2" color="secondary" style={styles.loadingText}>
              Loading session details...
            </Text>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  if (error || !session) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <SafeAreaView style={styles.safeArea}>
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
            <View style={styles.shareButton} />
          </View>
          <View style={styles.errorContainer}>
            <Card variant="glass" style={styles.errorCard}>
              <Ionicons
                name="alert-circle-outline"
                size={48}
                color={theme.colors.error}
              />
              <Text variant="h6" color="secondary" style={styles.errorTitle}>
                Failed to load session
              </Text>
              <Text variant="body2" color="tertiary" align="center">
                {error || "Session not found"}
              </Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={loadSessionDetail}
              >
                <Text
                  variant="body2"
                  style={{ color: theme.colors.textPrimary }}
                >
                  Try Again
                </Text>
              </TouchableOpacity>
            </Card>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  const mockChatMessages = session.messages.map((msg) => ({
    id: msg.id,
    text: msg.content,
    isUser: msg.role === "user",
    timestamp: msg.timestamp,
  }));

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
                source={session.therapist.avatar_url || undefined}
                name={session.therapist.name}
                size="lg"
              />

              <View style={styles.sessionInfo}>
                <Text variant="h6">{session.therapist.name}</Text>
                <View style={styles.sessionMeta}>
                  <Ionicons
                    name={
                      session.session_type === "chat" ? "chatbubbles" : "call"
                    }
                    size={16}
                    color={theme.colors.primary}
                  />
                  <Text
                    variant="body2"
                    color="secondary"
                    style={styles.metaText}
                  >
                    {session.session_type === "chat"
                      ? "Chat Session"
                      : "Voice Call"}
                  </Text>
                </View>
                <Text variant="caption" color="tertiary">
                  {formatDate(session.started_at)} at{" "}
                  {formatTime(session.started_at)}
                </Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text variant="caption" color="tertiary">
                  Duration
                </Text>
                <Text variant="h6" style={styles.statValue}>
                  {session.duration_minutes || 0} min
                </Text>
              </View>

              <View style={styles.statItem}>
                <Text variant="caption" color="tertiary">
                  Status
                </Text>
                <Text variant="h6" style={styles.statValue}>
                  {session.status}
                </Text>
              </View>

              {session.message_count !== null && (
                <View style={styles.statItem}>
                  <Text variant="caption" color="tertiary">
                    Messages
                  </Text>
                  <Text variant="h6" style={styles.statValue}>
                    {session.message_count}
                  </Text>
                </View>
              )}
            </View>
          </Card>

          {/* Summary */}
          {session.summary && (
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
              <Text
                variant="body1"
                color="secondary"
                style={styles.summaryText}
              >
                {session.summary}
              </Text>
            </Card>
          )}

          {/* For Voice Sessions - Recording & Transcript */}
          {session.session_type === "voice" && (
            <>
              {session.recording_url && (
                <Card elevated style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Ionicons
                      name="mic"
                      size={20}
                      color={theme.colors.primary}
                    />
                    <Text variant="h6" style={styles.sectionTitle}>
                      Recording
                    </Text>
                  </View>

                  <View style={styles.audioPlayer}>
                    <TouchableOpacity
                      style={styles.playButton}
                      onPress={playPauseAudio}
                    >
                      <Ionicons
                        name={isPlaying ? "pause" : "play"}
                        size={32}
                        color={theme.colors.textPrimary}
                      />
                    </TouchableOpacity>

                    <View style={styles.audioInfo}>
                      <View style={styles.waveform}>
                        {[...Array(20)].map((_, i) => {
                          const progress = audioDuration
                            ? audioPosition / audioDuration
                            : 0;
                          const isActive = i / 20 < progress;
                          return (
                            <View
                              key={i}
                              style={[
                                styles.waveformBar,
                                {
                                  height: Math.random() * 30 + 10,
                                  backgroundColor: isActive
                                    ? theme.colors.primary
                                    : theme.colors.border.default,
                                },
                              ]}
                            />
                          );
                        })}
                      </View>
                      <View style={styles.audioMeta}>
                        <Text variant="caption" color="tertiary">
                          {formatAudioTime(audioPosition)}
                        </Text>
                        <Text variant="caption" color="tertiary">
                          {audioDuration
                            ? formatAudioTime(audioDuration)
                            : `${session.duration_minutes || 0}:00`}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity onPress={handleDownloadRecording}>
                      <Ionicons
                        name="download-outline"
                        size={24}
                        color={theme.colors.primary}
                      />
                    </TouchableOpacity>
                  </View>
                </Card>
              )}

              {session.transcription && (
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
                      {session.transcription}
                    </Text>
                  </ScrollView>
                </Card>
              )}
            </>
          )}

          {/* For Chat Sessions - Full Chat */}
          {session.session_type === "chat" && mockChatMessages.length > 0 && (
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
                Session Info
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
                  Session completed successfully
                </Text>
              </View>

              {session.therapist.specialization && (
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
                    Therapist specialization: {session.therapist.specialization}
                  </Text>
                </View>
              )}
            </View>
          </Card>

          {/* Actions */}
          {/* <View style={styles.actions}>
            <Button
              title="Book Follow-up Session"
              onPress={() =>
                (navigation as any).navigate("Schedule", {
                  therapistId: session.therapist_id,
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
          </View> */}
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
  },
  loadingText: {
    marginTop: theme.spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: theme.spacing.lg,
  },
  errorCard: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
    width: "100%",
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

export default SessionDetailScreen;
