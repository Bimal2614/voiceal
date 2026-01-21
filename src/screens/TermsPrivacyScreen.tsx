import React, { useState } from "react";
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

/**
 * Terms & Privacy Screen
 * Legal information, terms of service, and privacy policy
 */
const TermsPrivacyScreen: React.FC = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<"terms" | "privacy">("terms");

  const handleContactLegal = () => {
    Linking.openURL("mailto:legal@mindai.app");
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
          <Text variant="h3">Terms & Privacy</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "terms" && styles.activeTab]}
            onPress={() => setActiveTab("terms")}
          >
            <Text
              variant="body1"
              style={[
                styles.tabText,
                activeTab === "terms" && styles.activeTabText,
              ]}
            >
              Terms of Service
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "privacy" && styles.activeTab]}
            onPress={() => setActiveTab("privacy")}
          >
            <Text
              variant="body1"
              style={[
                styles.tabText,
                activeTab === "privacy" && styles.activeTabText,
              ]}
            >
              Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {activeTab === "terms" ? (
            <>
              {/* Terms of Service */}
              <Card variant="glass" style={styles.infoCard}>
                <Text variant="caption" color="tertiary" style={styles.date}>
                  Last Updated: January 1, 2026
                </Text>
              </Card>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  1. Acceptance of Terms
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  By accessing and using MindAI ("the Service"), you agree to be
                  bound by these Terms of Service. If you do not agree to these
                  terms, please do not use the Service.
                </Text>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  2. Service Description
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  MindAI provides mental health support through AI-powered chat,
                  licensed therapists, and secure video/voice communication. The
                  Service is not a substitute for emergency care or crisis
                  intervention.
                </Text>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  3. User Responsibilities
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  You agree to:
                </Text>
                <View style={styles.bulletList}>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Provide accurate and complete information
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Maintain the confidentiality of your account
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Use the Service in compliance with applicable laws
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Respect the rights and dignity of others
                  </Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  4. Professional Services
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  Licensed therapists on MindAI are independent professionals.
                  MindAI facilitates connections but does not provide therapy
                  directly. Therapist-patient relationships are governed by
                  professional standards and applicable laws.
                </Text>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  5. Limitation of Liability
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  MindAI is provided "as is" without warranties. We are not
                  liable for any indirect, incidental, or consequential damages
                  arising from your use of the Service.
                </Text>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  6. Termination
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  We reserve the right to suspend or terminate your access to
                  the Service at any time for violations of these terms or for
                  any other reason.
                </Text>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  7. Changes to Terms
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  We may modify these terms at any time. Continued use of the
                  Service after changes constitutes acceptance of the new terms.
                </Text>
              </View>
            </>
          ) : (
            <>
              {/* Privacy Policy */}
              <Card variant="glass" style={styles.infoCard}>
                <Text variant="caption" color="tertiary" style={styles.date}>
                  Last Updated: January 1, 2026
                </Text>
              </Card>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  1. Information We Collect
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  We collect information you provide directly, including:
                </Text>
                <View style={styles.bulletList}>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Account information (name, email, phone)
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Profile details and preferences
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Communication content with therapists
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Usage data and analytics
                  </Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  2. How We Use Your Information
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  Your information is used to:
                </Text>
                <View style={styles.bulletList}>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Provide and improve our services
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Connect you with appropriate therapists
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Personalize your experience
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Send important notifications
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Comply with legal obligations
                  </Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  3. Data Security
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  We implement industry-standard security measures including:
                </Text>
                <View style={styles.bulletList}>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • End-to-end encryption for all communications
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • HIPAA-compliant data storage
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Regular security audits and updates
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Limited access to sensitive information
                  </Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  4. Information Sharing
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  We do not sell your personal information. We may share data
                  only:
                </Text>
                <View style={styles.bulletList}>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • With therapists to provide services
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • With your explicit consent
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • When required by law
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • To protect safety and security
                  </Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  5. Your Rights
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  You have the right to:
                </Text>
                <View style={styles.bulletList}>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Access your personal information
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Correct inaccurate data
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Request data deletion
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Opt-out of marketing communications
                  </Text>
                  <Text variant="body2" color="secondary" style={styles.bullet}>
                    • Export your data
                  </Text>
                </View>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  6. Data Retention
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  We retain your information for as long as your account is
                  active or as needed to provide services. Health records are
                  retained according to legal requirements and professional
                  standards.
                </Text>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  7. Children's Privacy
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  MindAI is not intended for children under 18. We do not
                  knowingly collect information from children. If you believe we
                  have collected such information, please contact us
                  immediately.
                </Text>
              </View>

              <View style={styles.section}>
                <Text variant="h6" style={styles.sectionTitle}>
                  8. Contact Us
                </Text>
                <Text variant="body2" color="secondary" style={styles.content}>
                  For questions about this privacy policy or to exercise your
                  rights, contact us at privacy@mindai.app
                </Text>
              </View>
            </>
          )}

          {/* Contact Legal Card */}
          <Card elevated style={styles.contactCard}>
            <View style={styles.contactContent}>
              <Ionicons
                name="shield-checkmark"
                size={32}
                color={theme.colors.primary}
              />
              <Text variant="h6" style={styles.contactTitle}>
                Questions about our legal policies?
              </Text>
              <TouchableOpacity
                style={styles.contactButton}
                onPress={handleContactLegal}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={theme.colors.textPrimary}
                />
                <Text variant="body1" style={styles.contactButtonText}>
                  Contact Legal Team
                </Text>
              </TouchableOpacity>
            </View>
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
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    gap: theme.spacing[2],
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.backgroundElevated,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.fontWeights.semibold,
  },
  activeTabText: {
    color: theme.colors.textPrimary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  infoCard: {
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  date: {
    textAlign: "center",
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
    color: theme.colors.primary,
  },
  content: {
    lineHeight: 22,
  },
  bulletList: {
    marginTop: theme.spacing[2],
    gap: theme.spacing[1],
  },
  bullet: {
    lineHeight: 20,
    paddingLeft: theme.spacing[2],
  },
  contactCard: {
    marginTop: theme.spacing.xl,
    padding: theme.spacing.xl,
  },
  contactContent: {
    alignItems: "center",
  },
  contactTitle: {
    marginVertical: theme.spacing.md,
    textAlign: "center",
  },
  contactButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing[2],
    marginTop: theme.spacing.md,
  },
  contactButtonText: {
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.semibold,
  },
});

export default TermsPrivacyScreen;
