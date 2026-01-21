import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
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
import { Therapist } from "../types";
import therapistService from "../services/therapistService";

/**
 * Home Screen - AI Therapist Selection
 * Showcasing AI therapists available 24/7 for instant sessions
 */
const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTherapists();
  }, []);

  const loadTherapists = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await therapistService.getTherapists();
      // Transform API data to match frontend interface
      const transformedData = data.map((therapist: any) => ({
        id: therapist.id,
        name: therapist.name,
        avatar: therapist.avatar_url || "https://i.pravatar.cc/150?img=1",
        specialty: therapist.specialization ? [therapist.specialization] : [],
        bio: therapist.bio || "",
        agent_id: therapist.agent_id,
        experience: `${therapist.experience_years || 0} years experience`,
        rating: therapist.rating,
        totalSessions: therapist.sessions_count,
        languages: therapist.languages || [],
        availability: {
          isAvailableNow: therapist.is_active,
          schedule: [],
        },
        personalityTraits: [],
        isAvailableNow: therapist.is_active,
      }));
      setTherapists(transformedData);
    } catch (err: any) {
      setError(err.message || "Failed to load therapists");
    } finally {
      setIsLoading(false);
    }
  };

  const filters = [
    { id: "all", label: "All Therapists", icon: "apps" },
    { id: "anxiety", label: "Anxiety", icon: "heart" },
    { id: "depression", label: "Depression", icon: "rainy" },
    { id: "stress", label: "Stress", icon: "flash" },
    { id: "trauma", label: "Trauma", icon: "shield" },
  ];

  const filteredTherapists =
    selectedFilter === "all"
      ? therapists
      : therapists.filter((t) => t.specialty.includes(selectedFilter as any));

  const handleTherapistPress = (therapist: Therapist) => {
    (navigation as any).navigate("TherapistDetail", { therapist });
  };

  const handleStartChat = (therapist: Therapist) => {
    (navigation as any).navigate("Chat", { therapist });
  };

  const handleStartCall = (therapist: Therapist) => {
    (navigation as any).navigate("VoiceCall", { therapist });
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
            status="online"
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

          <Badge text="Available" variant="success" size="sm" />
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
          <TouchableOpacity
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              handleStartChat(therapist);
            }}
          >
            <Ionicons
              name="chatbubble"
              size={20}
              color={theme.colors.primary}
            />
            <Text variant="body2" color="primary" style={styles.actionText}>
              Chat
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              handleStartCall(therapist);
            }}
          >
            <Ionicons name="call" size={20} color={theme.colors.primary} />
            <Text variant="body2" color="primary" style={styles.actionText}>
              Voice Call
            </Text>
          </TouchableOpacity>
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
              {user?.full_name?.split(" ")[0] ||
                user?.email?.split("@")[0] ||
                "Welcome"}{" "}
              👋
            </Text>
          </View>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => (navigation as any).navigate("Notifications")}
          >
            <Ionicons
              name="notifications-outline"
              size={24}
              color={theme.colors.textPrimary}
            />
            {/* <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View> */}
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Info Banner */}
          <Card variant="glass" style={styles.infoBanner}>
            <Ionicons
              name="information-circle"
              size={24}
              color={theme.colors.primary}
            />
            <View style={styles.bannerText}>
              <Text variant="body2" weight="medium">
                All therapists are AI-powered
              </Text>
              <Text variant="caption" color="secondary">
                Available 24/7 for instant chat or voice sessions
              </Text>
            </View>
          </Card>

          {/* Filter Pills */}
          {/* <ScrollView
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
          </ScrollView> */}

          {/* Therapists List */}
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text
                variant="body2"
                color="secondary"
                style={styles.loadingText}
              >
                Loading therapists...
              </Text>
            </View>
          ) : error ? (
            <Card variant="glass" style={styles.errorState}>
              <Ionicons
                name="alert-circle-outline"
                size={48}
                color={theme.colors.error}
              />
              <Text variant="h6" color="secondary" style={styles.errorTitle}>
                Failed to load therapists
              </Text>
              <Text variant="body2" color="tertiary" align="center">
                {error}
              </Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={loadTherapists}
              >
                <Text variant="body2" color="primary">
                  Try Again
                </Text>
              </TouchableOpacity>
            </Card>
          ) : filteredTherapists.length > 0 ? (
            filteredTherapists.map(renderTherapistCard)
          ) : (
            <Card variant="glass" style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={48}
                color={theme.colors.textTertiary}
              />
              <Text variant="h6" color="secondary" style={styles.emptyTitle}>
                No therapists found
              </Text>
              <Text variant="body2" color="tertiary" align="center">
                Try adjusting your filter
              </Text>
            </Card>
          )}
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
  infoBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  bannerText: {
    marginLeft: theme.spacing.md,
    flex: 1,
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
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.default,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: `${theme.colors.primary}15`,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  actionText: {
    marginLeft: theme.spacing[1],
    fontWeight: theme.typography.fontWeights.semibold,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
    marginTop: theme.spacing.xl,
  },
  emptyTitle: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing[2],
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
    marginTop: theme.spacing.xl,
  },
  loadingText: {
    marginTop: theme.spacing.md,
  },
  errorState: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
    marginTop: theme.spacing.xl,
  },
  errorTitle: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing[2],
  },
  retryButton: {
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary,
  },
});

export default HomeScreen;
