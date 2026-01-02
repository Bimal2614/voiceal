import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated } from "react-native";
import { theme } from "../theme";
import Text from "../components/Text";

/**
 * Professional Splash Screen
 * Displays app branding while checking authentication
 */
const SplashScreen: React.FC = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 20,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🧠</Text>
        </View>

        <Text variant="h1" align="center" style={styles.title}>
          MindAI
        </Text>

        <Text
          variant="body1"
          color="secondary"
          align="center"
          style={styles.subtitle}
        >
          Your AI Mental Health Companion
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
  },
  logoContainer: {
    marginBottom: theme.spacing.xl,
  },
  logo: {
    fontSize: 80,
  },
  title: {
    marginBottom: theme.spacing.md,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    maxWidth: 280,
  },
});

export default SplashScreen;
