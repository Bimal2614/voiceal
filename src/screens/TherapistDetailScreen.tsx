import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { Therapist } from "../types";

/**
 * Therapist Detail Screen
 * Shows full therapist profile with bio, experience, and booking options
 */
const TherapistDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { therapist } = route.params as { therapist: Therapist };

  const handleStartChat = () => {
    (navigation as any).navigate("Chat", { therapist });
  };

  const handleSchedule = () => {
    (navigation as any).navigate("Schedule", { therapist });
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

          <Text variant="h6">Therapist Profile</Text>

          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons
              name="heart-outline"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Profile Header */}
          <Card elevated style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <Avatar
                source={therapist.avatar}
                name={therapist.name}
                size="xl"
                status={therapist.isAvailableNow ? "online" : "offline"}
              />

              <View style={styles.profileInfo}>
                <Text variant="h4">{therapist.name}</Text>

                <View style={styles.ratingRow}>
                  <Ionicons
                    name="star"
                    size={18}
                    color={theme.colors.accent.amber}
                  />
                  <Text
                    variant="body1"
                    color="secondary"
                    style={styles.ratingText}
                  >
                    {therapist.rating} ({therapist.totalSessions} sessions)
                  </Text>
                </View>

                <Text
                  variant="body2"
                  color="secondary"
                  style={styles.experience}
                >
                  {therapist.experience} experience
                </Text>

                {therapist.isAvailableNow && (
                  <Badge
                    text="Available Now"
                    variant="success"
                    style={styles.availableBadge}
                  />
                )}
              </View>
            </View>
          </Card>

          {/* Specialties */}
          <Card elevated style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Specialties
            </Text>
            <View style={styles.specialtyList}>
              {therapist.specialty.map((spec) => (
                <Badge
                  key={spec}
                  text={spec.charAt(0).toUpperCase() + spec.slice(1)}
                  variant="primary"
                  style={styles.specialtyBadge}
                />
              ))}
            </View>
          </Card>

          {/* About */}
          <Card elevated style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              About
            </Text>
            <Text variant="body1" color="secondary" style={styles.bio}>
              {therapist.bio}
            </Text>
          </Card>

          {/* Languages */}
          <Card elevated style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Languages
            </Text>
            <View style={styles.languageList}>
              {therapist.languages.map((lang) => (
                <View key={lang} style={styles.languageItem}>
                  <Ionicons
                    name="language"
                    size={20}
                    color={theme.colors.primary}
                  />
                  <Text variant="body1" style={styles.languageText}>
                    {lang}
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Personality Traits */}
          <Card elevated style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Approach
            </Text>
            <View style={styles.traitList}>
              {therapist.personalityTraits.map((trait) => (
                <View key={trait} style={styles.traitItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={theme.colors.success}
                  />
                  <Text variant="body1" style={styles.traitText}>
                    {trait}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button
            title="Schedule Session"
            variant="secondary"
            onPress={handleSchedule}
            leftIcon={
              <Ionicons
                name="calendar"
                size={20}
                color={theme.colors.textPrimary}
              />
            }
            style={styles.scheduleButton}
          />
          <Button
            title={therapist.isAvailableNow ? "Start Chat Now" : "Message"}
            onPress={handleStartChat}
            leftIcon={
              <Ionicons
                name="chatbubble"
                size={20}
                color={theme.colors.textPrimary}
              />
            }
            style={styles.chatButton}
          />
        </View>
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
  },
  favoriteButton: {
    width: 40,
    alignItems: "flex-end",
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: 100,
  },
  profileCard: {
    marginBottom: theme.spacing.md,
  },
  profileHeader: {
    alignItems: "center",
  },
  profileInfo: {
    marginTop: theme.spacing.lg,
    alignItems: "center",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: theme.spacing[1],
  },
  ratingText: {
    marginLeft: theme.spacing[1],
  },
  experience: {
    marginTop: theme.spacing[1],
  },
  availableBadge: {
    marginTop: theme.spacing.md,
  },
  section: {
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
  },
  specialtyList: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  specialtyBadge: {
    marginRight: theme.spacing[2],
    marginBottom: theme.spacing[2],
  },
  bio: {
    lineHeight: 24,
  },
  languageList: {
    gap: theme.spacing.md,
  },
  languageItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  languageText: {
    marginLeft: theme.spacing.md,
  },
  traitList: {
    gap: theme.spacing.md,
  },
  traitItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  traitText: {
    marginLeft: theme.spacing.md,
  },
  bottomActions: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.backgroundElevated,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.default,
    gap: theme.spacing.md,
  },
  scheduleButton: {
    flex: 1,
  },
  chatButton: {
    flex: 1,
  },
});

export default TherapistDetailScreen;
