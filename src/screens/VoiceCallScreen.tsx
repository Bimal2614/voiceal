import React, { useState, useEffect, useRef } from "react";
import { View, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useNavigation, useRoute } from "@react-navigation/native";
import { WebView } from "react-native-webview";
import { theme } from "../theme";
import Text from "../components/Text";
import { Therapist } from "../types";
import {
  retellService,
  CallRegistrationResponse,
} from "../services/retellService";

/**
 * Voice Call Screen
 * Real-time voice call with therapist using Retell AI WebView
 * Uses web interface to avoid React Native WebRTC compatibility issues
 */
const VoiceCallScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { therapist } = route.params as { therapist: Therapist };

  const webViewRef = useRef<WebView>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWebReady, setIsWebReady] = useState(false);
  const [callData, setCallData] = useState<CallRegistrationResponse | null>(
    null
  );

  // Replace with your deployed Vercel URL
  const WEB_CALL_URL = "https://euphonious-lollipop-a1ea02.netlify.app/"; // Change to https://your-app.vercel.app

  // Register call and get access token
  useEffect(() => {
    const registerCall = async () => {
      console.log("Starting call with therapist:", therapist.name);
      console.log("Therapist details:", therapist);

      if (!therapist.agent_id) {
        Alert.alert(
          "Not Available",
          "Voice calling is not available for this therapist.",
          [{ text: "OK", onPress: () => navigation.goBack() }]
        );
        return;
      }

      try {
        const registerCallResponse = await retellService.registerCall(
          therapist.agent_id
        );

        if (registerCallResponse.call_id && registerCallResponse.accessToken) {
          console.log(
            "Call registered successfully:",
            registerCallResponse.call_id
          );
          setCallData(registerCallResponse);
        }
      } catch (error: any) {
        console.error("Failed to register call:", error);
        Alert.alert(
          "Call Failed",
          error.message || "Failed to register the call. Please try again.",
          [{ text: "OK", onPress: () => navigation.goBack() }]
        );
      }
    };

    registerCall();
  }, [therapist, navigation]);

  // Send call data to WebView when both are ready
  useEffect(() => {
    if (isWebReady && callData && webViewRef.current) {
      const message = JSON.stringify({
        type: "INIT_CALL_DATA",
        payload: {
          agentId: therapist.agent_id,
          accessToken: callData.accessToken,
          therapist: {
            name: therapist.name,
            avatar:
              therapist.avatar || `https://i.pravatar.cc/300?u=${therapist.id}`,
            specialty: therapist.specialty?.[0] || "Therapist",
            agent_id: therapist.agent_id,
          },
        },
      });

      console.log("Sending data to WebView:", message);
      webViewRef.current.postMessage(message);
    }
  }, [isWebReady, callData, therapist]);

  const handleWebViewMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      console.log("Message from WebView:", data);

      if (data.type === "WEB_READY") {
        console.log("WebView is ready");
        setIsWebReady(true);
      } else if (data.type === "CALL_ENDED") {
        navigation.goBack();
      }
    } catch (error) {
      console.error("Error parsing WebView message:", error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text variant="body1" style={styles.loadingText}>
              Loading voice call...
            </Text>
          </View>
        )}

        <WebView
          ref={webViewRef}
          source={{ uri: WEB_CALL_URL }}
          style={styles.webview}
          onMessage={handleWebViewMessage}
          onLoadEnd={() => setIsLoading(false)}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback={true}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            console.error("WebView error:", nativeEvent);
            Alert.alert(
              "Error",
              "Failed to load voice call interface. Please try again.",
              [{ text: "OK", onPress: () => navigation.goBack() }]
            );
          }}
        />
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
  webview: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
    zIndex: 1,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
  },
});

export default VoiceCallScreen;
