import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import { useAuth } from "../context/AuthContext";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { Therapist } from "../types";

const { width } = Dimensions.get("window");

/**
 * Home Screen - Therapist Selection
 * Main screen showcasing available AI therapists with search and filters
 */
const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  // Mock therapist data
  const therapists: Therapist[] = [
    {
      id: "1",
      name: "Dr. Serena Chen",
      avatar: "https://i.pravatar.cc/150?img=1",
      specialty: ["anxiety", "stress", "general"],
      bio: "Specialized in cognitive behavioral therapy with 10+ years of experience helping people manage anxiety and stress.",
      experience: "10+ years",
      rating: 4.9,
      totalSessions: 1240,
      languages: ["English", "Mandarin"],
      isAvailableNow: true,
      availability: {
        isAvailableNow: true,
        schedule: [],
      },
      personalityTraits: ["Empathetic", "Patient", "Understanding"],
    },
    {
      id: "2",
      name: "Dr. Marcus Thompson",
      avatar: "https://i.pravatar.cc/150?img=2",
      specialty: ["depression", "grief", "relationships"],
      bio: "Compassionate therapist specializing in depression and grief counseling. Here to help you through difficult times.",
      experience: "8+ years",
      rating: 4.8,
      totalSessions: 980,
      languages: ["English", "Spanish"],
      isAvailableNow: false,
      availability: {
        isAvailableNow: false,
        schedule: [],
      },
      personalityTraits: ["Supportive", "Calm", "Insightful"],
    },
    {
      id: "3",
      name: "Dr. Aisha Patel",
      avatar: "https://i.pravatar.cc/150?img=3",
      specialty: ["self-esteem", "trauma", "stress"],
      bio: "Expert in trauma-informed care and building self-esteem. Creating a safe space for healing and growth.",
      experience: "12+ years",
      rating: 5.0,
      totalSessions: 1560,
      languages: ["English", "Hindi", "Gujarati"],
      isAvailableNow: true,
      availability: {
        isAvailableNow: true,
        schedule: [],
      },
      personalityTraits: ["Warm", "Professional", "Encouraging"],
    },
  ];

  const filters = [
    { id: "all", label: "All", icon: "apps" },
    { id: "available", label: "Available Now", icon: "checkmark-circle" },
    { id: "anxiety", label: "Anxiety", icon: "heart" },
    { id: "depression", label: "Depression", icon: "rainy" },
    { id: "stress", label: "Stress", icon: "flash" },
  ];

  const handleTherapistPress = (therapist: Therapist) => {
    (navigation as any).navigate("TherapistDetail", { therapist });
  };

  const handleStartChat = (therapist: Therapist) => {
    (navigation as any).navigate("Chat", { therapist });
  };

  const renderTherapistCard = (therapist: Therapist) => (
    <TouchableOpacity
      key={therapist.id}
      onPress={() => handleTherapistPress(therapist)}
      activeOpacity={0.7}
    >
      <Card elevated style={styles.therapistCard}>
        <View style={styles.therapistHeader}>
          <Avatar
            source={therapist.avatar}
            name={therapist.name}
            size="lg"
            status={therapist.isAvailableNow ? "online" : "offline"}
          />

          <View style={styles.therapistInfo}>
            <Text variant="h6" numberOfLines={1}>
              {therapist.name}
            </Text>
            <View style={styles.ratingContainer}>
              <Ionicons
                name="star"
                size={16}
                color={theme.colors.accent.amber}
              />
              <Text variant="body2" color="secondary" style={styles.rating}>
                {therapist.rating} • {therapist.totalSessions} sessions
              </Text>
            </View>
          </View>

          {therapist.isAvailableNow && (
            <Badge text="Available" variant="success" size="sm" />
          )}
        </View>

        <Text
          variant="body2"
          color="secondary"
          style={styles.bio}
          numberOfLines={2}
        >
          {therapist.bio}
        </Text>

        <View style={styles.specialtyContainer}>
          {therapist.specialty.slice(0, 3).map((spec) => (
            <Badge
              key={spec}
              text={spec.charAt(0).toUpperCase() + spec.slice(1)}
              variant="neutral"
              size="sm"
              style={styles.specialtyBadge}
            />
          ))}
        </View>

        <View style={styles.therapistActions}>
          <Button
            title="View Profile"
            variant="ghost"
            size="sm"
            onPress={() => handleTherapistPress(therapist)}
            style={styles.actionButton}
          />
          <Button
            title={therapist.isAvailableNow ? "Start Chat" : "Schedule"}
            size="sm"
            onPress={() =>
              therapist.isAvailableNow
                ? handleStartChat(therapist)
                : (navigation as any).navigate("Schedule", { therapist })
            }
            leftIcon={
              <Ionicons
                name={therapist.isAvailableNow ? "chatbubble" : "calendar"}
                size={16}
                color={theme.colors.textPrimary}
              />
            }
            style={styles.actionButton}
          />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text variant="body2" color="secondary">
              Good{" "}
              {new Date().getHours() < 12
                ? "morning"
                : new Date().getHours() < 18
                ? "afternoon"
                : "evening"}
            </Text>
            <Text variant="h3">
              {user?.name?.split(" ")[0] || "Welcome"} 👋
            </Text>
          </View>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => navigation.navigate("Notifications" as never)}
          >
            <Ionicons
              name="notifications-outline"
              size={24}
              color={theme.colors.textPrimary}
            />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={20}
              color={theme.colors.textMuted}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search therapists or specialties..."
              placeholderTextColor={theme.colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Filter Pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterContainer}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter.id}
                style={[
                  styles.filterPill,
                  selectedFilter === filter.id && styles.filterPillActive,
                ]}
                onPress={() => setSelectedFilter(filter.id)}
              >
                <Ionicons
                  name={filter.icon as any}
                  size={16}
                  color={
                    selectedFilter === filter.id
                      ? theme.colors.textPrimary
                      : theme.colors.textTertiary
                  }
                />
                <Text
                  variant="body2"
                  color={selectedFilter === filter.id ? "primary" : "tertiary"}
                  style={styles.filterLabel}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Card variant="glass" style={styles.quickActionCard}>
              <Ionicons
                name="chatbubbles"
                size={28}
                color={theme.colors.primary}
              />
              <Text variant="body2" style={styles.quickActionText}>
                Instant Chat
              </Text>
            </Card>

            <Card variant="glass" style={styles.quickActionCard}>
              <Ionicons name="call" size={28} color={theme.colors.primary} />
              <Text variant="body2" style={styles.quickActionText}>
                Audio Call
              </Text>
            </Card>

            <Card variant="glass" style={styles.quickActionCard}>
              <Ionicons
                name="calendar"
                size={28}
                color={theme.colors.primary}
              />
              <Text variant="body2" style={styles.quickActionText}>
                Schedule
              </Text>
            </Card>
          </View>

          {/* Section Header */}
          <View style={styles.sectionHeader}>
            <Text variant="h5">Available Therapists</Text>
            <Text variant="body2" color="secondary">
              {therapists.length} therapists
            </Text>
          </View>

          {/* Therapists List */}
          {therapists.map(renderTherapistCard)}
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
  notificationButton: {
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: theme.colors.error,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationCount: {
    fontSize: 10,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.backgroundElevated,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },
  searchIcon: {
    marginRight: theme.spacing[2],
  },
  searchInput: {
    flex: 1,
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.textPrimary,
    paddingVertical: theme.spacing.md,
  },
  filterScroll: {
    marginBottom: theme.spacing.lg,
  },
  filterContainer: {
    paddingRight: theme.spacing.lg,
  },
  filterPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing[2],
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.backgroundElevated,
    marginRight: theme.spacing[2],
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },
  filterPillActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterLabel: {
    marginLeft: theme.spacing[1],
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.xl,
  },
  quickActionCard: {
    flex: 1,
    marginHorizontal: theme.spacing[1],
    paddingVertical: theme.spacing.lg,
    alignItems: "center",
  },
  quickActionText: {
    marginTop: theme.spacing[2],
    textAlign: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  therapistCard: {
    marginBottom: theme.spacing.md,
  },
  therapistHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  therapistInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  rating: {
    marginLeft: theme.spacing[1],
  },
  bio: {
    marginBottom: theme.spacing.md,
    lineHeight: 20,
  },
  specialtyContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: theme.spacing.md,
  },
  specialtyBadge: {
    marginRight: theme.spacing[1],
    marginBottom: theme.spacing[1],
  },
  therapistActions: {
    flexDirection: "row",
    gap: theme.spacing[2],
  },
  actionButton: {
    flex: 1,
  },
});

export default HomeScreen;
