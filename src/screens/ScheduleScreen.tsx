import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Button from "../components/Button";
import Avatar from "../components/Avatar";
import { Therapist } from "../types";

/**
 * Schedule Screen
 * Allows users to schedule therapy sessions with time slots
 */
const ScheduleScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { therapist } = route.params as { therapist: Therapist };

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [sessionType, setSessionType] = useState<"chat" | "audio">("chat");

  // Generate next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  // Sample time slots
  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
  ];

  const handleConfirmSchedule = () => {
    // Schedule confirmation logic
    console.log("Schedule confirmed:", {
      therapist: therapist.id,
      date: selectedDate,
      time: selectedTime,
      type: sessionType,
    });
    navigation.goBack();
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
    };
    return date.toLocaleDateString("en-US", options);
  };

  const getDayName = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { weekday: "short" };
    return date.toLocaleDateString("en-US", options);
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

          <Text variant="h6">Schedule Session</Text>

          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Therapist Info */}
          <Card elevated style={styles.therapistCard}>
            <View style={styles.therapistInfo}>
              <Avatar
                source={therapist.avatar}
                name={therapist.name}
                size="md"
              />
              <View style={styles.therapistDetails}>
                <Text variant="h6">{therapist.name}</Text>
                <Text variant="body2" color="secondary">
                  {therapist.specialty[0]} specialist
                </Text>
              </View>
            </View>
          </Card>

          {/* Session Type */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Session Type
            </Text>

            <View style={styles.sessionTypeContainer}>
              <TouchableOpacity
                style={[
                  styles.sessionTypeButton,
                  sessionType === "chat" && styles.sessionTypeButtonActive,
                ]}
                onPress={() => setSessionType("chat")}
              >
                <Ionicons
                  name="chatbubbles"
                  size={24}
                  color={
                    sessionType === "chat"
                      ? theme.colors.textPrimary
                      : theme.colors.textTertiary
                  }
                />
                <Text
                  variant="body1"
                  color={sessionType === "chat" ? "primary" : "tertiary"}
                  style={styles.sessionTypeText}
                >
                  Text Chat
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.sessionTypeButton,
                  sessionType === "audio" && styles.sessionTypeButtonActive,
                ]}
                onPress={() => setSessionType("audio")}
              >
                <Ionicons
                  name="call"
                  size={24}
                  color={
                    sessionType === "audio"
                      ? theme.colors.textPrimary
                      : theme.colors.textTertiary
                  }
                />
                <Text
                  variant="body1"
                  color={sessionType === "audio" ? "primary" : "tertiary"}
                  style={styles.sessionTypeText}
                >
                  Audio Call
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Date Selection */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Select Date
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.dateScroll}
            >
              {dates.map((date) => (
                <TouchableOpacity
                  key={date.toISOString()}
                  style={[
                    styles.dateButton,
                    selectedDate.toDateString() === date.toDateString() &&
                      styles.dateButtonActive,
                  ]}
                  onPress={() => setSelectedDate(date)}
                >
                  <Text
                    variant="caption"
                    color={
                      selectedDate.toDateString() === date.toDateString()
                        ? "primary"
                        : "tertiary"
                    }
                  >
                    {getDayName(date)}
                  </Text>
                  <Text
                    variant="h6"
                    style={[
                      styles.dateNumber,
                      selectedDate.toDateString() === date.toDateString() &&
                        styles.dateNumberActive,
                    ]}
                  >
                    {date.getDate()}
                  </Text>
                  <Text
                    variant="caption"
                    color={
                      selectedDate.toDateString() === date.toDateString()
                        ? "primary"
                        : "tertiary"
                    }
                  >
                    {formatDate(date).split(" ")[0]}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Time Selection */}
          <View style={styles.section}>
            <Text variant="h6" style={styles.sectionTitle}>
              Select Time
            </Text>

            <View style={styles.timeGrid}>
              {timeSlots.map((time) => (
                <TouchableOpacity
                  key={time}
                  style={[
                    styles.timeSlot,
                    selectedTime === time && styles.timeSlotActive,
                  ]}
                  onPress={() => setSelectedTime(time)}
                >
                  <Text
                    variant="body2"
                    color={selectedTime === time ? "primary" : "secondary"}
                  >
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Session Duration */}
          <Card variant="glass" style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons
                name="time-outline"
                size={20}
                color={theme.colors.primary}
              />
              <Text variant="body2" color="secondary" style={styles.infoText}>
                Session duration: 45-60 minutes
              </Text>
            </View>
          </Card>
        </ScrollView>

        {/* Bottom Action */}
        <View style={styles.bottomAction}>
          <View style={styles.summaryContainer}>
            <Text variant="body2" color="secondary">
              {selectedTime
                ? `${formatDate(selectedDate)} at ${selectedTime}`
                : "Select a time slot"}
            </Text>
          </View>
          <Button
            title="Confirm Booking"
            onPress={handleConfirmSchedule}
            disabled={!selectedTime}
            fullWidth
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
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: 120,
  },
  therapistCard: {
    marginBottom: theme.spacing.lg,
  },
  therapistInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  therapistDetails: {
    marginLeft: theme.spacing.md,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
  },
  sessionTypeContainer: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  sessionTypeButton: {
    flex: 1,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.backgroundElevated,
    borderWidth: 2,
    borderColor: theme.colors.border.default,
    alignItems: "center",
  },
  sessionTypeButtonActive: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}15`,
  },
  sessionTypeText: {
    marginTop: theme.spacing[2],
  },
  dateScroll: {
    gap: theme.spacing[2],
  },
  dateButton: {
    width: 70,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.backgroundElevated,
    borderWidth: 2,
    borderColor: theme.colors.border.default,
    alignItems: "center",
  },
  dateButtonActive: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}15`,
  },
  dateNumber: {
    marginVertical: theme.spacing[1],
  },
  dateNumberActive: {
    color: theme.colors.primary,
  },
  timeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing[2],
  },
  timeSlot: {
    width: "30%",
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.backgroundElevated,
    borderWidth: 2,
    borderColor: theme.colors.border.default,
    alignItems: "center",
  },
  timeSlotActive: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}15`,
  },
  infoCard: {
    marginBottom: theme.spacing.lg,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoText: {
    marginLeft: theme.spacing.md,
  },
  bottomAction: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.backgroundElevated,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.default,
  },
  summaryContainer: {
    marginBottom: theme.spacing.md,
    alignItems: "center",
  },
});

export default ScheduleScreen;
