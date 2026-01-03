import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Easing,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Audio } from "expo-av";
import { registerGlobals } from "react-native-webrtc";
import { theme } from "../theme";
import Text from "../components/Text";
import GlassCard from "../components/GlassCard";
import Avatar from "../components/Avatar";
import { Therapist } from "../types";
import {
  retellService,
  TranscriptUpdate,
  CallRegistrationResponse,
} from "../services/retellService";

// Register WebRTC globals for Retell AI
registerGlobals();

/**
 * Voice Call Screen
 * Real-time voice call with therapist using Retell AI
 */
const VoiceCallScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { therapist } = route.params as { therapist: Therapist };

  const [isCalling, setIsCalling] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [transcript, setTranscript] = useState<
    Array<{ role: string; content: string }>
  >([]);
  const [lastProcessedUpdate, setLastProcessedUpdate] =
    useState<TranscriptUpdate | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Animation values for wave effect
  const wave1 = useRef(new Animated.Value(0)).current;
  const wave2 = useRef(new Animated.Value(0)).current;
  const wave3 = useRef(new Animated.Value(0)).current;
  const wave4 = useRef(new Animated.Value(0)).current;

  // Request microphone permissions
  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "Microphone access is required for voice calls.",
          [{ text: "OK", onPress: () => navigation.goBack() }]
        );
      } else {
        // Configure audio mode
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });
      }
    } catch (err) {
      console.error("Error requesting permissions:", err);
      setError("Failed to request microphone permissions");
    }
  };

  // Animate waves
  useEffect(() => {
    if (isCalling) {
      const animateWave = (wave: Animated.Value, delay: number) => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(wave, {
              toValue: 1,
              duration: 1000,
              delay,
              easing: Easing.ease,
              useNativeDriver: true,
            }),
            Animated.timing(wave, {
              toValue: 0,
              duration: 1000,
              easing: Easing.ease,
              useNativeDriver: true,
            }),
          ])
        ).start();
      };

      animateWave(wave1, 0);
      animateWave(wave2, 200);
      animateWave(wave3, 400);
      animateWave(wave4, 600);
    }
  }, [isCalling]);

  // Handle transcript updates
  const updateTranscript = useCallback(
    (update: TranscriptUpdate) => {
      if (!update.transcript || update === lastProcessedUpdate) return;
      setTranscript(update.transcript);
      setLastProcessedUpdate(update);
    },
    [lastProcessedUpdate]
  );

  // Setup Retell event listeners
  useEffect(() => {
    const retellClient = retellService.getClient();

    retellClient.on("call_started", () => {
      console.log("Call started");
      setIsCalling(true);
      setIsConnecting(false);
    });

    retellClient.on("call_ended", () => {
      console.log("Call ended");
      setIsCalling(false);
      setCallDuration(0);
      setIsConnecting(false);
    });

    retellClient.on("error", (error: any) => {
      console.error("An error occurred:", error);
      setIsCalling(false);
      setCallDuration(0);
      setIsConnecting(false);
      setError("Call error occurred. Please try again.");
    });

    retellClient.on("update", updateTranscript);

    return () => {
      retellClient.off("update", updateTranscript);
    };
  }, [updateTranscript]);

  // Call duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isCalling) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCalling]);

  const startCall = async () => {
    console.log("Starting call with therapist:", therapist.name);
    console.log("Therapist details:", therapist);
    if (!therapist.agent_id) {
      Alert.alert(
        "Not Available",
        "Voice calling is not available for this therapist."
      );
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      // Register the call first
      const registerCallResponse: CallRegistrationResponse =
        await retellService.registerCall(therapist.agent_id);

      if (registerCallResponse.call_id && registerCallResponse.accessToken) {
        // Start the actual call
        await retellService.startCall(registerCallResponse.accessToken);
        setTranscript([]);
      }
    } catch (error: any) {
      console.error("Failed to start call:", error);
      setIsConnecting(false);
      setError(error.message || "Failed to start call");
      Alert.alert(
        "Call Failed",
        error.message || "Failed to start the call. Please try again."
      );
    }
  };

  const endCall = () => {
    retellService.stopCall();
    setIsCalling(false);
    setCallDuration(0);
    navigation.goBack();
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const getWaveScale = (wave: Animated.Value) => {
    return wave.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 1.5],
    });
  };

  const getWaveOpacity = (wave: Animated.Value) => {
    return wave.interpolate({
      inputRange: [0, 1],
      outputRange: [0.6, 0.1],
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            disabled={isCalling || isConnecting}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={
                isCalling || isConnecting
                  ? theme.colors.textTertiary
                  : theme.colors.textPrimary
              }
            />
          </TouchableOpacity>

          <Text variant="h6">Voice Call</Text>

          <View style={styles.placeholder} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Therapist Info */}
          <View style={styles.therapistInfo}>
            <Avatar source={therapist.avatar} size="xl" style={styles.avatar} />
            <Text variant="h4" style={styles.therapistName}>
              {therapist.name}
            </Text>
            <Text variant="body2" style={styles.therapistTitle}>
              {therapist.specialty?.[0] || "Therapist"}
            </Text>

            {/* Call Status */}
            {isConnecting && (
              <View style={styles.statusContainer}>
                <Text variant="body2" style={styles.statusText}>
                  Connecting...
                </Text>
              </View>
            )}

            {isCalling && (
              <View style={styles.statusContainer}>
                <View style={styles.liveIndicator} />
                <Text variant="h5" style={styles.durationText}>
                  {formatDuration(callDuration)}
                </Text>
              </View>
            )}
          </View>

          {/* Voice Wave Animation */}
          {isCalling && (
            <View style={styles.waveContainer}>
              <Animated.View
                style={[
                  styles.wave,
                  {
                    transform: [{ scale: getWaveScale(wave1) }],
                    opacity: getWaveOpacity(wave1),
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.wave,
                  styles.wave2,
                  {
                    transform: [{ scale: getWaveScale(wave2) }],
                    opacity: getWaveOpacity(wave2),
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.wave,
                  styles.wave3,
                  {
                    transform: [{ scale: getWaveScale(wave3) }],
                    opacity: getWaveOpacity(wave3),
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.wave,
                  styles.wave4,
                  {
                    transform: [{ scale: getWaveScale(wave4) }],
                    opacity: getWaveOpacity(wave4),
                  },
                ]}
              />
            </View>
          )}

          {/* Error Display */}
          {error && (
            <GlassCard style={styles.errorCard}>
              <Ionicons
                name="warning-outline"
                size={20}
                color={theme.colors.error}
              />
              <Text variant="body2" style={styles.errorText}>
                {error}
              </Text>
            </GlassCard>
          )}

          {/* Transcript */}
          {transcript.length > 0 && (
            <GlassCard style={styles.transcriptCard}>
              <View style={styles.transcriptHeader}>
                <Ionicons
                  name="document-text-outline"
                  size={20}
                  color={theme.colors.primary}
                />
                <Text variant="h6" style={styles.transcriptTitle}>
                  Live Transcript
                </Text>
              </View>

              <ScrollView
                style={styles.transcriptScroll}
                showsVerticalScrollIndicator={false}
              >
                {transcript.map((item, index) => (
                  <View
                    key={index}
                    style={[
                      styles.transcriptItem,
                      item.role === "user" && styles.userTranscriptItem,
                    ]}
                  >
                    <Text
                      variant="caption"
                      style={[
                        styles.transcriptRole,
                        item.role === "user" && styles.userTranscriptRole,
                      ]}
                    >
                      {item.role === "user" ? "You" : therapist.name}
                    </Text>
                    <Text
                      variant="body2"
                      style={[
                        styles.transcriptContent,
                        item.role === "user" && styles.userTranscriptContent,
                      ]}
                    >
                      {item.content}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </GlassCard>
          )}

          {/* Call Controls */}
          <View style={styles.controls}>
            {!isCalling && !isConnecting && (
              <TouchableOpacity
                style={styles.startButton}
                onPress={startCall}
                activeOpacity={0.8}
              >
                <Ionicons name="call" size={32} color="#FFFFFF" />
                <Text variant="h6" style={styles.startButtonText}>
                  Start Voice Call
                </Text>
              </TouchableOpacity>
            )}

            {(isCalling || isConnecting) && (
              <TouchableOpacity
                style={styles.endButton}
                onPress={endCall}
                activeOpacity={0.8}
              >
                <Ionicons name="call" size={32} color="#FFFFFF" />
                <Text variant="h6" style={styles.endButtonText}>
                  {isConnecting ? "Cancel" : "End Call"}
                </Text>
              </TouchableOpacity>
            )}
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  backButton: {
    padding: theme.spacing.sm,
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
  },
  therapistInfo: {
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  avatar: {
    marginBottom: theme.spacing.md,
  },
  therapistName: {
    marginBottom: theme.spacing.xs,
  },
  therapistTitle: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  statusText: {
    color: theme.colors.textSecondary,
  },
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.error,
  },
  durationText: {
    color: theme.colors.primary,
    fontVariant: ["tabular-nums"],
  },
  waveContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 200,
    marginBottom: theme.spacing.xl,
    position: "relative",
  },
  wave: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.primary,
  },
  wave2: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  wave3: {
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  wave4: {
    width: 180,
    height: 180,
    borderRadius: 90,
  },
  errorCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
  },
  errorText: {
    flex: 1,
    color: theme.colors.error,
  },
  transcriptCard: {
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    maxHeight: 300,
  },
  transcriptHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  transcriptTitle: {
    flex: 1,
  },
  transcriptScroll: {
    maxHeight: 200,
  },
  transcriptItem: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.sm,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: theme.spacing.sm,
  },
  userTranscriptItem: {
    backgroundColor: "rgba(124, 58, 237, 0.1)",
  },
  transcriptRole: {
    color: theme.colors.textTertiary,
    marginBottom: theme.spacing.xs,
    fontWeight: "600",
  },
  userTranscriptRole: {
    color: theme.colors.primary,
  },
  transcriptContent: {
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  userTranscriptContent: {
    color: theme.colors.textPrimary,
  },
  controls: {
    gap: theme.spacing.md,
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: 50,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  startButtonText: {
    color: "#FFFFFF",
  },
  endButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.error,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: 50,
    shadowColor: theme.colors.error,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  endButtonText: {
    color: "#FFFFFF",
  },
});

export default VoiceCallScreen;
