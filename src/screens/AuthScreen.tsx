import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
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
    isAuthenticated,
    clearError,
  } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState<Date | undefined>(undefined);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const wasAuthenticatedRef = useRef(false);

  // Individual field errors
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordTouched, setPasswordTouched] = useState(false);

  // Clear form fields only on successful authentication
  useEffect(() => {
    if (isAuthenticated && !wasAuthenticatedRef.current) {
      // Clear all form fields
      setEmail("");
      setPassword("");
      setName("");
      setPhone("");
      setDateOfBirth(undefined);
      setEmailError("");
      setPasswordError("");
      setPhoneError("");
      setPasswordTouched(false);
      wasAuthenticatedRef.current = true;
    } else if (!isAuthenticated) {
      wasAuthenticatedRef.current = false;
    }
  }, [isAuthenticated]);

  // Parse backend errors and set field-specific errors
  useEffect(() => {
    if (error) {
      const lowerError = error.toLowerCase();

      // Clear previous field errors
      setEmailError("");
      setPasswordError("");
      setPhoneError("");

      // Map error to specific field
      if (lowerError.includes("email")) {
        setEmailError(error);
      } else if (lowerError.includes("phone")) {
        setPhoneError(error);
      } else if (lowerError.includes("password")) {
        setPasswordError(error);
      }
    }
  }, [error]);

  const validateEmail = (email: string) => {
    if (!email) return "Email is required";
    if (!email.includes("@")) return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password: string, touched: boolean = false) => {
    if (!password && touched) return "Password is required";
    if (password.length > 0 && password.length < 10) {
      return "Password must be at least 10 characters";
    }
    return "";
  };

  const validatePhone = (phone: string) => {
    if (!phone) return "Phone number is required";
    if (!/^\d+$/.test(phone)) return "Phone number must contain only digits";
    if (phone.length < 10) return "Phone number must be at least 10 digits";
    return "";
  };

  const isFormValid = () => {
    if (isSignUp) {
      return (
        name.trim().length > 0 &&
        validateEmail(email) === "" &&
        password.length >= 10 &&
        validatePhone(phone) === "" &&
        dateOfBirth !== undefined
      );
    } else {
      return email.length > 0 && password.length >= 10;
    }
  };

  const handleEmailAuth = () => {
    // Clear previous errors
    clearError();
    setEmailError("");
    setPasswordError("");
    setPhoneError("");

    if (isSignUp) {
      // Validate all fields
      const emailErr = validateEmail(email);
      const passErr = validatePassword(password, true);
      const phoneErr = validatePhone(phone);

      if (emailErr || passErr || phoneErr) {
        if (emailErr) setEmailError(emailErr);
        if (passErr) setPasswordError(passErr);
        if (phoneErr) setPhoneError(phoneErr);
        return;
      }

      // Format date as ISO string for backend (YYYY-MM-DD format)
      const dateString = dateOfBirth ? dateOfBirth.toISOString() : "";
      signUpWithEmail(email, password, name, phone, dateString);
    } else {
      signInWithEmail(email, password);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setDateOfBirth(selectedDate);
    }
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
                <Image
                  source={require("../../logo_bg_removed.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              <Text variant="h2" align="center" style={styles.title}>
                Welcome to aniva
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
                <>
                  <Input
                    label="Phone Number"
                    placeholder="Enter your phone number (digits only)"
                    value={phone}
                    onChangeText={(text) => {
                      // Only allow digits
                      const numericText = text.replace(/[^0-9]/g, "");
                      setPhone(numericText);
                      // Clear error when user types
                      if (phoneError) setPhoneError("");
                    }}
                    onBlur={() => {
                      if (phone) {
                        const err = validatePhone(phone);
                        setPhoneError(err);
                      }
                    }}
                    leftIcon="call-outline"
                    keyboardType="phone-pad"
                    maxLength={15}
                  />
                  {phoneError && (
                    <View style={styles.fieldErrorContainer}>
                      <Ionicons
                        name="alert-circle"
                        size={14}
                        color={theme.colors.error}
                      />
                      <Text variant="caption" style={styles.fieldErrorText}>
                        {phoneError}
                      </Text>
                    </View>
                  )}
                </>
              )}

              {isSignUp && (
                <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                  <Input
                    label="Date of Birth"
                    placeholder="Select your date of birth"
                    value={formatDate(dateOfBirth)}
                    leftIcon="calendar-outline"
                    editable={false}
                    pointerEvents="none"
                  />
                </TouchableOpacity>
              )}

              {isSignUp && showDatePicker && (
                <DateTimePicker
                  value={dateOfBirth || new Date()}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={handleDateChange}
                  maximumDate={(() => {
                    const date = new Date();
                    date.setFullYear(date.getFullYear() - 18);
                    return date;
                  })()}
                  minimumDate={new Date(1900, 0, 1)}
                />
              )}

              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  // Clear error when user types
                  if (emailError) setEmailError("");
                }}
                onBlur={() => {
                  if (email) {
                    const err = validateEmail(email);
                    setEmailError(err);
                  }
                }}
                leftIcon="mail-outline"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {emailError && (
                <View style={styles.fieldErrorContainer}>
                  <Ionicons
                    name="alert-circle"
                    size={14}
                    color={theme.colors.error}
                  />
                  <Text variant="caption" style={styles.fieldErrorText}>
                    {emailError}
                  </Text>
                </View>
              )}

              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  // Clear error when user types
                  if (passwordError) setPasswordError("");
                  // Update validation in real-time if touched
                  if (passwordTouched) {
                    setPasswordError(validatePassword(text, true));
                  }
                }}
                onBlur={() => {
                  setPasswordTouched(true);
                  const err = validatePassword(password, true);
                  setPasswordError(err);
                }}
                leftIcon="lock-closed-outline"
                secureTextEntry
              />
              {isSignUp && !passwordError && (
                <Text
                  variant="caption"
                  color="tertiary"
                  style={styles.helperText}
                >
                  Password must be at least 10 characters long
                </Text>
              )}
              {passwordError && (
                <View style={styles.fieldErrorContainer}>
                  <Ionicons
                    name="alert-circle"
                    size={14}
                    color={theme.colors.error}
                  />
                  <Text variant="caption" style={styles.fieldErrorText}>
                    {passwordError}
                  </Text>
                </View>
              )}

              <Button
                title={isSignUp ? "Create Account" : "Sign In"}
                onPress={handleEmailAuth}
                loading={isLoading}
                disabled={isLoading || (isSignUp && !isFormValid())}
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
    width: 100,
    height: 100,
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
  fieldErrorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: -theme.spacing.md + 4,
    marginBottom: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
  },
  fieldErrorText: {
    marginLeft: theme.spacing.xs,
    color: theme.colors.error,
    fontSize: 12,
  },
  helperText: {
    marginTop: -theme.spacing.md + 4,
    marginBottom: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
    fontSize: 12,
  },
  footer: {
    marginTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
  },
});

export default AuthScreen;
