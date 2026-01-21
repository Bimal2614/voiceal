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
 * Help Center Screen
 * Provides support information and FAQs
 */
const HelpCenterScreen: React.FC = () => {
  const navigation = useNavigation();

  const faqs = [
    {
      question: "How do I schedule a session?",
      answer:
        "Browse therapists on the home screen, select one, and tap 'Schedule Session' to choose a date and time that works for you.",
    },
    {
      question: "Can I chat with a therapist anytime?",
      answer:
        "Yes! Use the AI chat feature available 24/7 for immediate support. Schedule sessions for more personalized care.",
    },
    {
      question: "How do voice and video calls work?",
      answer:
        "After scheduling, you'll receive a notification when it's time. Join the call directly from the app with one tap.",
    },
    {
      question: "Is my data secure and private?",
      answer:
        "Absolutely. We use end-to-end encryption and comply with HIPAA standards to ensure your privacy and security.",
    },
    {
      question: "How do I update my profile?",
      answer:
        "Go to Profile > Personal Information to update your details, including name, email, and profile picture.",
    },
  ];

  const handleContactSupport = () => {
    Linking.openURL("mailto:support@mindai.app?subject=Support Request");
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
          <Text variant="h3">Help Center</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Contact Support Card */}
          <Card elevated style={styles.contactCard}>
            <View style={styles.contactContent}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="headset"
                  size={32}
                  color={theme.colors.primary}
                />
              </View>
              <Text variant="h5" style={styles.contactTitle}>
                Need More Help?
              </Text>
              <Text
                variant="body2"
                color="secondary"
                align="center"
                style={styles.contactSubtitle}
              >
                Our support team is here to help you 24/7
              </Text>
              <TouchableOpacity
                style={styles.contactButton}
                onPress={handleContactSupport}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={theme.colors.textPrimary}
                />
                <Text variant="body1" style={styles.contactButtonText}>
                  Contact Support
                </Text>
              </TouchableOpacity>
            </View>
          </Card>

          {/* Quick Links */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Quick Links
            </Text>

            <ListItem
              title="Getting Started Guide"
              subtitle="Learn how to use MindAI"
              leftIcon="book-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Account & Billing"
              subtitle="Manage your subscription"
              leftIcon="card-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Technical Support"
              subtitle="Troubleshoot app issues"
              leftIcon="construct-outline"
              onPress={() => {}}
            />
          </View>

          {/* FAQs */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Frequently Asked Questions
            </Text>

            {faqs.map((faq, index) => (
              <Card key={index} variant="glass" style={styles.faqCard}>
                <View style={styles.faqHeader}>
                  <Ionicons
                    name="help-circle"
                    size={20}
                    color={theme.colors.primary}
                  />
                  <Text variant="body1" style={styles.faqQuestion}>
                    {faq.question}
                  </Text>
                </View>
                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.faqAnswer}
                >
                  {faq.answer}
                </Text>
              </Card>
            ))}
          </View>

          {/* Emergency Resources */}
          <Card variant="glass" style={styles.emergencyCard}>
            <View style={styles.emergencyContent}>
              <Ionicons name="warning" size={24} color={theme.colors.error} />
              <Text variant="h6" style={styles.emergencyTitle}>
                In Crisis?
              </Text>
              <Text
                variant="body2"
                color="secondary"
                align="center"
                style={styles.emergencyText}
              >
                If you're experiencing a mental health emergency, please call
                988 (Suicide & Crisis Lifeline) or go to your nearest emergency
                room.
              </Text>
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
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  contactCard: {
    marginBottom: theme.spacing.xl,
    overflow: "hidden",
  },
  contactContent: {
    alignItems: "center",
    padding: theme.spacing.lg,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  contactTitle: {
    marginBottom: theme.spacing[2],
  },
  contactSubtitle: {
    marginBottom: theme.spacing.lg,
  },
  contactButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing[2],
  },
  contactButtonText: {
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.semibold,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
    paddingLeft: theme.spacing[2],
  },
  faqCard: {
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  faqHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[2],
    marginBottom: theme.spacing[2],
  },
  faqQuestion: {
    flex: 1,
    fontWeight: theme.typography.fontWeights.semibold,
  },
  faqAnswer: {
    paddingLeft: 28,
    lineHeight: 20,
  },
  emergencyCard: {
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: `${theme.colors.error}40`,
  },
  emergencyContent: {
    alignItems: "center",
  },
  emergencyTitle: {
    marginVertical: theme.spacing.md,
    color: theme.colors.error,
  },
  emergencyText: {
    lineHeight: 20,
  },
});

export default HelpCenterScreen;
