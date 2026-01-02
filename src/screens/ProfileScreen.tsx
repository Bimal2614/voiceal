import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import { useAuth } from "../context/AuthContext";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import ListItem from "../components/ListItem";
import Button from "../components/Button";

/**
 * Profile Screen
 * User profile with settings and account management
 */
const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="h3">Profile</Text>
          <TouchableOpacity>
            <Ionicons
              name="settings-outline"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* User Info Card */}
          <Card elevated style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <Avatar source={user?.avatar} name={user?.name} size="xl" />

              <Text variant="h4" style={styles.userName}>
                {user?.name || "User"}
              </Text>

              <Text variant="body2" color="secondary">
                {user?.email}
              </Text>

              <Button
                title="Edit Profile"
                variant="secondary"
                size="sm"
                onPress={() => {}}
                style={styles.editButton}
              />
            </View>
          </Card>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <Card variant="glass" style={styles.statCard}>
              <Text variant="h4" style={styles.statValue}>
                12
              </Text>
              <Text variant="caption" color="tertiary">
                Total Sessions
              </Text>
            </Card>

            <Card variant="glass" style={styles.statCard}>
              <Text variant="h4" style={styles.statValue}>
                8.5
              </Text>
              <Text variant="caption" color="tertiary">
                Avg Mood
              </Text>
            </Card>

            <Card variant="glass" style={styles.statCard}>
              <Text variant="h4" style={styles.statValue}>
                45
              </Text>
              <Text variant="caption" color="tertiary">
                Days Active
              </Text>
            </Card>
          </View>

          {/* Account Settings */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Account
            </Text>

            <ListItem
              title="Personal Information"
              subtitle="Update your profile details"
              leftIcon="person-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Notifications"
              subtitle="Manage notification preferences"
              leftIcon="notifications-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Privacy & Security"
              subtitle="Control your data and privacy"
              leftIcon="shield-checkmark-outline"
              onPress={() => {}}
            />
          </View>

          {/* Preferences */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Preferences
            </Text>

            <ListItem
              title="Language"
              subtitle="English"
              leftIcon="language-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Reminders"
              subtitle="Set session reminders"
              leftIcon="alarm-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Appearance"
              subtitle="Theme and display settings"
              leftIcon="color-palette-outline"
              onPress={() => {}}
            />
          </View>

          {/* Support */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Support
            </Text>

            <ListItem
              title="Help Center"
              subtitle="Get help and support"
              leftIcon="help-circle-outline"
              onPress={() => {}}
            />

            <ListItem
              title="About MindAI"
              subtitle="App version 1.0.0"
              leftIcon="information-circle-outline"
              onPress={() => {}}
            />

            <ListItem
              title="Terms & Privacy"
              subtitle="Legal information"
              leftIcon="document-text-outline"
              onPress={() => {}}
            />
          </View>

          {/* Sign Out */}
          <TouchableOpacity
            style={styles.signOutButton}
            onPress={handleSignOut}
          >
            <Text variant="body1" style={styles.signOutText}>
              Sign Out
            </Text>
          </TouchableOpacity>

          <Text
            variant="caption"
            color="tertiary"
            align="center"
            style={styles.version}
          >
            MindAI v1.0.0
          </Text>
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
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  profileCard: {
    marginBottom: theme.spacing.lg,
  },
  profileHeader: {
    alignItems: "center",
  },
  userName: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing[1],
  },
  editButton: {
    marginTop: theme.spacing.md,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.xl,
    gap: theme.spacing[2],
  },
  statCard: {
    flex: 1,
    padding: theme.spacing.lg,
    alignItems: "center",
  },
  statValue: {
    marginBottom: theme.spacing[1],
    color: theme.colors.primary,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
    paddingLeft: theme.spacing[2],
  },
  signOutButton: {
    backgroundColor: theme.colors.backgroundElevated,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.lg,
    alignItems: "center",
    marginTop: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.error,
  },
  signOutText: {
    color: theme.colors.error,
    fontWeight: theme.typography.fontWeights.semibold,
  },
  version: {
    marginTop: theme.spacing.xl,
  },
});

export default ProfileScreen;
