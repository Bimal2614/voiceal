import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import ListItem from "../components/ListItem";

const PrivacyScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons
              name="arrow-back"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
          <Text variant="h6">Privacy & Security</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Card elevated style={styles.card}>
            <ListItem
              title="Data & Privacy"
              subtitle="Manage your data and privacy"
              leftIcon="document-lock-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Session History"
              subtitle="View and delete your session data"
              leftIcon="time-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Blocked Contacts"
              subtitle="Manage blocked therapists"
              leftIcon="ban-outline"
              onPress={() => {}}
            />
          </Card>

          <Card elevated style={styles.card}>
            <Text variant="h6" style={styles.sectionTitle}>
              Security
            </Text>

            <ListItem
              title="Change Password"
              subtitle="Update your account password"
              leftIcon="key-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Two-Factor Authentication"
              subtitle="Add an extra layer of security"
              leftIcon="shield-checkmark-outline"
              onPress={() => {}}
            />
          </Card>

          <Card variant="glass" style={styles.infoCard}>
            <Ionicons
              name="lock-closed"
              size={24}
              color={theme.colors.primary}
            />
            <View style={styles.infoText}>
              <Text variant="body2" weight="medium">
                Your privacy is important
              </Text>
              <Text variant="caption" color="secondary">
                All sessions are encrypted end-to-end and HIPAA compliant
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
  content: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  card: {
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
  },
  infoText: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
});

export default PrivacyScreen;
