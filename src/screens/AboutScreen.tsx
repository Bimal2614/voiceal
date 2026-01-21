import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import ListItem from "../components/ListItem";

/**
 * About Screen
 * App information and version details
 */
const AboutScreen: React.FC = () => {
  const navigation = useNavigation();

  const appVersion = "1.0.0";
  const buildNumber = "100";
  const releaseDate = "January 2026";

  const features = [
    {
      icon: "chatbubbles",
      title: "AI-Powered Chat",
      description: "24/7 mental health support with advanced AI",
    },
    {
      icon: "people",
      title: "Licensed Therapists",
      description: "Connect with certified mental health professionals",
    },
    {
      icon: "videocam",
      title: "Video & Voice Calls",
      description: "Secure, encrypted therapy sessions",
    },
    {
      icon: "shield-checkmark",
      title: "HIPAA Compliant",
      description: "Your privacy and security are our top priority",
    },
  ];

  const handleWebsite = () => {
    Linking.openURL("https://mindai.app");
  };

  const handleEmail = () => {
    Linking.openURL("mailto:info@mindai.app");
  };

  const handleSocial = (platform: string) => {
    const urls: Record<string, string> = {
      twitter: "https://twitter.com/mindai",
      facebook: "https://facebook.com/mindai",
      instagram: "https://instagram.com/mindai",
    };
    Linking.openURL(urls[platform]);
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
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
          <Text variant="h3">About MindAI</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* App Info Card */}
          <Card elevated style={styles.infoCard}>
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Ionicons name="heart" size={48} color={theme.colors.primary} />
              </View>
              <Text variant="h4" style={styles.appName}>
                MindAI
              </Text>
              <Text variant="body2" color="secondary">
                Your Mental Health Companion
              </Text>
              <View style={styles.versionBadge}>
                <Text variant="caption" color="secondary">
                  Version {appVersion} ({buildNumber})
                </Text>
              </View>
            </View>
          </Card>

          {/* About */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              About
            </Text>
            <Card variant="glass" style={styles.descriptionCard}>
              <Text
                variant="body2"
                color="secondary"
                style={styles.description}
              >
                MindAI is a revolutionary mental health platform that combines
                the power of artificial intelligence with the expertise of
                licensed therapists. We believe everyone deserves access to
                quality mental health care, anytime, anywhere.
              </Text>
              <Text
                variant="body2"
                color="secondary"
                style={styles.description}
              >
                Our mission is to make mental wellness accessible, affordable,
                and stigma-free. Whether you need immediate support or ongoing
                therapy, MindAI is here for you.
              </Text>
            </Card>
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Key Features
            </Text>
            {features.map((feature, index) => (
              <Card key={index} variant="glass" style={styles.featureCard}>
                <View style={styles.featureContent}>
                  <View style={styles.featureIcon}>
                    <Ionicons
                      name={feature.icon as any}
                      size={24}
                      color={theme.colors.primary}
                    />
                  </View>
                  <View style={styles.featureText}>
                    <Text variant="body1" style={styles.featureTitle}>
                      {feature.title}
                    </Text>
                    <Text variant="body2" color="secondary">
                      {feature.description}
                    </Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>

          {/* Credits & Legal */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Information
            </Text>

            <ListItem
              title="Website"
              subtitle="Visit mindai.app"
              leftIcon="globe-outline"
              onPress={handleWebsite}
            />

            <ListItem
              title="Contact Us"
              subtitle="info@mindai.app"
              leftIcon="mail-outline"
              onPress={handleEmail}
            />

            <ListItem
              title="Release Date"
              subtitle={releaseDate}
              leftIcon="calendar-outline"
              onPress={() => {}}
            />
          </View>

          {/* Social Media */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Follow Us
            </Text>
            <View style={styles.socialContainer}>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocial("twitter")}
              >
                <Ionicons
                  name="logo-twitter"
                  size={24}
                  color={theme.colors.textPrimary}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocial("facebook")}
              >
                <Ionicons
                  name="logo-facebook"
                  size={24}
                  color={theme.colors.textPrimary}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocial("instagram")}
              >
                <Ionicons
                  name="logo-instagram"
                  size={24}
                  color={theme.colors.textPrimary}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Copyright */}
          <Card variant="glass" style={styles.copyrightCard}>
            <Text
              variant="caption"
              color="tertiary"
              align="center"
              style={styles.copyright}
            >
              © 2026 MindAI. All rights reserved.{"\n"}
              Made with ❤️ for better mental health
            </Text>
          </Card>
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
    height: 40,
    justifyContent: "center",
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  infoCard: {
    marginBottom: theme.spacing.xl,
    overflow: "hidden",
  },
  logoContainer: {
    alignItems: "center",
    padding: theme.spacing.xl,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing.md,
    borderWidth: 2,
    borderColor: `${theme.colors.primary}40`,
  },
  appName: {
    marginBottom: theme.spacing[1],
  },
  versionBadge: {
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing[1],
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.backgroundElevated,
    borderRadius: theme.borderRadius.md,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
    paddingLeft: theme.spacing[2],
  },
  descriptionCard: {
    padding: theme.spacing.lg,
  },
  description: {
    lineHeight: 22,
    marginBottom: theme.spacing.md,
  },
  featureCard: {
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  featureContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.md,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontWeight: theme.typography.fontWeights.semibold,
    marginBottom: theme.spacing[1],
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: theme.spacing.lg,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.backgroundElevated,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: `${theme.colors.primary}40`,
  },
  copyrightCard: {
    padding: theme.spacing.lg,
    marginTop: theme.spacing.lg,
  },
  copyright: {
    lineHeight: 18,
  },
});

export default AboutScreen;
