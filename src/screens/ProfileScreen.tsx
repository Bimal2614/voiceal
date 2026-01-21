import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { theme } from "../theme";
import { useAuth } from "../context/AuthContext";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import ListItem from "../components/ListItem";
import Button from "../components/Button";
import profileService, { UserStats } from "../services/profileService";

/**
 * Profile Screen
 * User profile with settings and account management
 */
const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user, signOut, updateUser } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    loadProfileImage();
  }, [user?.id]);

  // Reload stats when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadStats();
    }, []),
  );

  const loadProfileImage = async () => {
    try {
      if (user?.id) {
        const savedImage = await AsyncStorage.getItem(
          `profile_image_${user.id}`,
        );
        if (savedImage) {
          setProfileImage(savedImage);
        }
      }
    } catch (error) {
      console.error("Error loading profile image:", error);
    }
  };

  const loadStats = async () => {
    try {
      setIsLoadingStats(true);
      const userStats = await profileService.getStats();
      setStats(userStats);
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setIsLoadingStats(false);
    }
  };

  const handlePickImage = async () => {
    try {
      // Request permissions
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        Alert.alert(
          "Permission Required",
          "Please grant permission to access your photos.",
        );
        return;
      }

      // Pick image
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const imageUri = result.assets[0].uri;

        // Save to local storage
        if (user?.id) {
          await AsyncStorage.setItem(`profile_image_${user.id}`, imageUri);
          setProfileImage(imageUri);

          // Update user context with local image reference
          updateUser({
            ...user,
            avatar_url: imageUri,
          });

          Alert.alert("Success", "Profile image updated!");
        }
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert("Error", "Failed to update profile image. Please try again.");
    }
  };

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
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* User Info Card */}
          <Card elevated style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <TouchableOpacity onPress={handlePickImage}>
                <Avatar
                  source={profileImage || user?.avatar_url || undefined}
                  name={user?.full_name || user?.email || "User"}
                  size="xl"
                />
                <View style={styles.editIconContainer}>
                  <Ionicons
                    name="camera"
                    size={16}
                    color={theme.colors.textPrimary}
                  />
                </View>
              </TouchableOpacity>

              <Text variant="h4" style={styles.userName}>
                {user?.full_name || "User"}
              </Text>

              <Text variant="body2" color="secondary">
                {user?.email}
              </Text>

              <Button
                title="Edit Profile"
                variant="secondary"
                size="sm"
                onPress={() => (navigation as any).navigate("PersonalInfo")}
                style={styles.editButton}
              />
            </View>
          </Card>

          {/* Stats */}
          <View style={styles.statsContainer}>
            {/* <Card variant="glass" style={styles.statCard}>
              {isLoadingStats ? (
                <ActivityIndicator size="small" color={theme.colors.primary} />
              ) : (
                <>
                  <Text variant="h4" style={styles.statValue}>
                    {stats?.total_sessions || 0}
                  </Text>
                  <Text variant="caption" color="tertiary">
                    Total Sessions
                  </Text>
                </>
              )}
            </Card> */}

            <Card variant="glass" style={styles.statCard}>
              {isLoadingStats ? (
                <ActivityIndicator size="small" color={theme.colors.primary} />
              ) : (
                <>
                  <Text variant="h4" style={styles.statValue}>
                    {stats?.total_chats || 0}
                  </Text>
                  <Text variant="caption" color="tertiary">
                    Total Chats
                  </Text>
                </>
              )}
            </Card>

            <Card variant="glass" style={styles.statCard}>
              {isLoadingStats ? (
                <ActivityIndicator size="small" color={theme.colors.primary} />
              ) : (
                <>
                  <Text variant="h4" style={styles.statValue}>
                    {stats?.days_active || 0}
                  </Text>
                  <Text variant="caption" color="tertiary">
                    Days Active
                  </Text>
                </>
              )}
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
              onPress={() => (navigation as any).navigate("PersonalInfo")}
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
              onPress={() => (navigation as any).navigate("HelpCenter")}
            />

            <ListItem
              title="About MindAI"
              subtitle="App version 1.0.0"
              leftIcon="information-circle-outline"
              onPress={() => (navigation as any).navigate("About")}
            />

            <ListItem
              title="Terms & Privacy"
              subtitle="Legal information"
              leftIcon="document-text-outline"
              onPress={() => (navigation as any).navigate("TermsPrivacy")}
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
  editIconContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: theme.colors.backgroundElevated,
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
