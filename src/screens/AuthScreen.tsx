import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../theme";
import { useAuth } from "../context/AuthContext";
import Text from "../components/Text";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";

/**
 * Professional Authentication Screen
 * Features: Email/Password & Google Sign-In
 */
const AuthScreen: React.FC = () => {
  const {
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    isLoading,
    error,
  } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const handleEmailAuth = () => {
    if (isSignUp) {
      signUpWithEmail(email, password, name, phone, dateOfBirth);
    } else {
      signInWithEmail(email, password);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Text style={styles.logo}>🧠</Text>
              </View>
              <Text variant="h2" align="center" style={styles.title}>
                Welcome to MindAI
              </Text>
              <Text
                variant="body1"
                color="secondary"
                align="center"
                style={styles.subtitle}
              >
                Your personal AI therapist for mental wellness
              </Text>
            </View>

            {/* Features Cards */}
            <View style={styles.features}>
              <Card variant="glass" style={styles.featureCard}>
                <Ionicons
                  name="chatbubbles"
                  size={24}
                  color={theme.colors.primary}
                />
                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.featureText}
                >
                  Instant Chat Support
                </Text>
              </Card>

              <Card variant="glass" style={styles.featureCard}>
                <Ionicons name="call" size={24} color={theme.colors.primary} />
                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.featureText}
                >
                  Audio Sessions
                </Text>
              </Card>

              <Card variant="glass" style={styles.featureCard}>
                <Ionicons
                  name="calendar"
                  size={24}
                  color={theme.colors.primary}
                />
                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.featureText}
                >
                  Schedule Appointments
                </Text>
              </Card>
            </View>

            {/* Auth Form */}
            <Card elevated style={styles.authCard}>
              <Text variant="h4" style={styles.authTitle}>
                {isSignUp ? "Create Account" : "Sign In"}
              </Text>

              {isSignUp && (
                <Input
                  label="Full Name"
                  placeholder="Enter your name"
                  value={name}
                  onChangeText={setName}
                  leftIcon="person-outline"
                  autoCapitalize="words"
                />
              )}

              {isSignUp && (
                <Input
                  label="Phone Number"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChangeText={setPhone}
                  leftIcon="call-outline"
                  keyboardType="phone-pad"
                />
              )}

              {isSignUp && (
                <Input
                  label="Date of Birth"
                  placeholder="YYYY-MM-DD"
                  value={dateOfBirth}
                  onChangeText={setDateOfBirth}
                  leftIcon="calendar-outline"
                  keyboardType="numeric"
                />
              )}

              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                leftIcon="mail-outline"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                leftIcon="lock-closed-outline"
                secureTextEntry
              />

              {error && (
                <View style={styles.errorContainer}>
                  <Ionicons
                    name="alert-circle"
                    size={16}
                    color={theme.colors.error}
                  />
                  <Text variant="body2" style={styles.errorText}>
                    {error}
                  </Text>
                </View>
              )}

              <Button
                title={isSignUp ? "Create Account" : "Sign In"}
                onPress={handleEmailAuth}
                loading={isLoading}
                fullWidth
                style={styles.primaryButton}
              />

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text
                  variant="caption"
                  color="tertiary"
                  style={styles.dividerText}
                >
                  OR
                </Text>
                <View style={styles.dividerLine} />
              </View>

              {/* <Button
                title="Continue with Google"
                onPress={signInWithGoogle}
                variant="secondary"
                fullWidth
                leftIcon={
                  <Ionicons
                    name="logo-google"
                    size={20}
                    color={theme.colors.textPrimary}
                  />
                }
              /> */}

              <TouchableOpacity
                onPress={() => setIsSignUp(!isSignUp)}
                style={styles.switchButton}
              >
                <Text variant="body2" color="secondary">
                  {isSignUp
                    ? "Already have an account? "
                    : "Don't have an account? "}
                  <Text variant="body2" style={styles.switchText}>
                    {isSignUp ? "Sign In" : "Sign Up"}
                  </Text>
                </Text>
              </TouchableOpacity>
            </Card>

            {/* Footer */}
            <Text
              variant="caption"
              color="tertiary"
              align="center"
              style={styles.footer}
            >
              By continuing, you agree to our Terms of Service and Privacy
              Policy
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  header: {
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  logoContainer: {
    marginBottom: theme.spacing.md,
  },
  logo: {
    fontSize: 64,
  },
  title: {
    marginBottom: theme.spacing[2],
  },
  subtitle: {
    maxWidth: 280,
  },
  features: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.xl,
  },
  featureCard: {
    flex: 1,
    marginHorizontal: theme.spacing[1],
    paddingVertical: theme.spacing.md,
    alignItems: "center",
  },
  featureText: {
    marginTop: theme.spacing[2],
    textAlign: "center",
  },
  authCard: {
    marginBottom: theme.spacing.lg,
  },
  authTitle: {
    marginBottom: theme.spacing.lg,
  },
  primaryButton: {
    marginTop: theme.spacing.md,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: theme.spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border.default,
  },
  dividerText: {
    marginHorizontal: theme.spacing.md,
  },
  switchButton: {
    marginTop: theme.spacing.lg,
    alignItems: "center",
  },
  switchText: {
    color: theme.colors.primary,
    fontWeight: theme.typography.fontWeights.semibold,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${theme.colors.error}20`,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
  },
  errorText: {
    marginLeft: theme.spacing[2],
    color: theme.colors.error,
    flex: 1,
  },
  footer: {
    marginTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
  },
});

export default AuthScreen;
