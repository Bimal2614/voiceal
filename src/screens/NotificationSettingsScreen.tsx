import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import ListItem from "../components/ListItem";

const NotificationSettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [sessionReminders, setSessionReminders] = useState(true);
  const [messages, setMessages] = useState(true);
  const [insights, setInsights] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);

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
          <Text variant="h6">Notifications</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Card elevated style={styles.card}>
            <View style={styles.setting}>
              <View style={styles.settingInfo}>
                <Text variant="body1">Push Notifications</Text>
                <Text variant="caption" color="tertiary">
                  Receive notifications on this device
                </Text>
              </View>
              <Switch
                value={pushEnabled}
                onValueChange={setPushEnabled}
                trackColor={{
                  false: theme.colors.border.default,
                  true: theme.colors.primary,
                }}
                thumbColor={theme.colors.textPrimary}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.setting}>
              <View style={styles.settingInfo}>
                <Text variant="body1">Session Reminders</Text>
                <Text variant="caption" color="tertiary">
                  Get notified before your sessions
                </Text>
              </View>
              <Switch
                value={sessionReminders}
                onValueChange={setSessionReminders}
                trackColor={{
                  false: theme.colors.border.default,
                  true: theme.colors.primary,
                }}
                thumbColor={theme.colors.textPrimary}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.setting}>
              <View style={styles.settingInfo}>
                <Text variant="body1">Message Notifications</Text>
                <Text variant="caption" color="tertiary">
                  New messages from therapists
                </Text>
              </View>
              <Switch
                value={messages}
                onValueChange={setMessages}
                trackColor={{
                  false: theme.colors.border.default,
                  true: theme.colors.primary,
                }}
                thumbColor={theme.colors.textPrimary}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.setting}>
              <View style={styles.settingInfo}>
                <Text variant="body1">Insights & Tips</Text>
                <Text variant="caption" color="tertiary">
                  Wellness insights and tips
                </Text>
              </View>
              <Switch
                value={insights}
                onValueChange={setInsights}
                trackColor={{
                  false: theme.colors.border.default,
                  true: theme.colors.primary,
                }}
                thumbColor={theme.colors.textPrimary}
              />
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
    marginBottom: theme.spacing.lg,
  },
  setting: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
  },
  settingInfo: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border.default,
  },
});

export default NotificationSettingsScreen;
