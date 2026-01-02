import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import therapistService, { Therapist } from "../services/therapistService";

/**
 * Therapists Screen
 * Browse and select from available AI therapists
 */
const TherapistsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [filteredTherapists, setFilteredTherapists] = useState<Therapist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTherapists();
  }, []);

  useEffect(() => {
    filterTherapists();
  }, [searchQuery, therapists]);

  const loadTherapists = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await therapistService.getTherapists();
      setTherapists(data);
    } catch (err: any) {
      setError(err.message || "Failed to load therapists");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadTherapists();
    setIsRefreshing(false);
  };

  const filterTherapists = () => {
    if (!searchQuery.trim()) {
      setFilteredTherapists(therapists);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = therapists.filter(
      (therapist) =>
        therapist.name.toLowerCase().includes(query) ||
        therapist.specialization?.toLowerCase().includes(query) ||
        therapist.title?.toLowerCase().includes(query)
    );
    setFilteredTherapists(filtered);
  };

  const handleTherapistPress = (therapist: Therapist) => {
    navigation.navigate("TherapistDetail" as never, { therapist } as never);
  };

  const renderTherapist = ({ item }: { item: Therapist }) => (
    <TouchableOpacity
      onPress={() => handleTherapistPress(item)}
      activeOpacity={0.7}
    >
      <Card variant="elevated" style={styles.therapistCard}>
        <View style={styles.therapistHeader}>
          <Avatar
            source={item.avatar_url || undefined}
            name={item.name}
            size="lg"
            status="online"
          />

          <View style={styles.therapistInfo}>
            <Text variant="body1" weight="semibold">
              {item.name}
            </Text>
            <Text variant="caption" color="secondary" numberOfLines={1}>
              {item.title}
            </Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color={theme.colors.accent} />
              <Text variant="caption" color="secondary" style={styles.ratingText}>
                {item.rating.toFixed(1)} · {item.sessions_count} sessions
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.specializations}>
          <Badge label={item.specialization || "General"} size="sm" />
          {item.experience_years > 0 && (
            <Badge label={`${item.experience_years}+ years`} size="sm" />
          )}
        </View>

        {item.languages && item.languages.length > 0 && (
          <View style={styles.languages}>
            <Ionicons
              name="language"
              size={14}
              color={theme.colors.textSecondary}
              style={styles.languageIcon}
            />
            <Text variant="caption" color="secondary">
              {item.languages.join(", ")}
            </Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );

  if (isLoading && !isRefreshing) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <SafeAreaView style={styles.centerContent}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text variant="body2" color="secondary" style={styles.loadingText}>
            Loading therapists...
          </Text>
        </SafeAreaView>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <SafeAreaView style={styles.centerContent}>
          <Ionicons
            name="alert-circle"
            size={48}
            color={theme.colors.error}
            style={styles.errorIcon}
          />
          <Text variant="body1" color="secondary" align="center">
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
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="h3" weight="bold">
            Therapists
          </Text>
          <Text variant="body2" color="secondary" style={styles.subtitle}>
            Find your perfect match
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Card variant="glass" style={styles.searchCard}>
            <Ionicons
              name="search"
              size={20}
              color={theme.colors.textMuted}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by name or specialization..."
              placeholderTextColor={theme.colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color={theme.colors.textMuted}
                />
              </TouchableOpacity>
            )}
          </Card>
        </View>

        {/* Therapists List */}
        <FlatList
          data={filteredTherapists}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderTherapist}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={theme.colors.primary}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons
                name="people-outline"
                size={64}
                color={theme.colors.textMuted}
                style={styles.emptyIcon}
              />
              <Text variant="body1" color="secondary" align="center">
                No therapists found
              </Text>
              <Text variant="caption" color="tertiary" align="center">
                Try adjusting your search
              </Text>
            </View>
          }
        />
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
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.xl,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  subtitle: {
    marginTop: theme.spacing[1],
  },
  searchContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing[2],
  },
  searchIcon: {
    marginRight: theme.spacing[2],
  },
  searchInput: {
    flex: 1,
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.textPrimary,
  },
  listContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  therapistCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
  },
  therapistHeader: {
    flexDirection: "row",
    marginBottom: theme.spacing.md,
  },
  therapistInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
    justifyContent: "center",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: theme.spacing[1],
  },
  ratingText: {
    marginLeft: theme.spacing[1],
  },
  specializations: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing[2],
    marginBottom: theme.spacing[2],
  },
  languages: {
    flexDirection: "row",
    alignItems: "center",
  },
  languageIcon: {
    marginRight: theme.spacing[1],
  },
  loadingText: {
    marginTop: theme.spacing.md,
  },
  errorIcon: {
    marginBottom: theme.spacing.md,
  },
  retryButton: {
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing.xxl,
  },
  emptyIcon: {
    marginBottom: theme.spacing.md,
  },
});

export default TherapistsScreen;
