import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";

// Import screens
import SplashScreen from "../screens/SplashScreen";
import AuthScreen from "../screens/AuthScreen";
import HomeScreen from "../screens/HomeScreen";
import HistoryScreen from "../screens/HistoryScreen";
import ProfileScreen from "../screens/ProfileScreen";
import TherapistDetailScreen from "../screens/TherapistDetailScreen";
import ScheduleScreen from "../screens/ScheduleScreen";
import ChatScreen from "../screens/ChatScreen";
import VideoCallScreen from "../screens/VideoCallScreen";
import VoiceCallScreen from "../screens/VoiceCallScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import SessionDetailScreen from "../screens/SessionDetailScreen";
import PersonalInfoScreen from "../screens/PersonalInfoScreen";
import NotificationSettingsScreen from "../screens/NotificationSettingsScreen";
import PrivacyScreen from "../screens/PrivacyScreen";
import HelpCenterScreen from "../screens/HelpCenterScreen";
import AboutScreen from "../screens/AboutScreen";
import TermsPrivacyScreen from "../screens/TermsPrivacyScreen";

// Import context
import { useAuth } from "../context/AuthContext";
import { NavigationParamList } from "../types";
import { theme } from "../theme";

const Stack = createStackNavigator<NavigationParamList>();
const Tab = createBottomTabNavigator();

const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => (
  <Ionicons
    name={name as any}
    size={24}
    color={focused ? theme.colors.primary : theme.colors.textSecondary}
  />
);

const MainTabNavigator = () => {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarBackground: () => (
            <BlurView
              intensity={95}
              tint="dark"
              style={styles.tabBarBackground}
            />
          ),
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textTertiary,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "600",
            marginTop: 4,
            marginBottom: 4,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name={focused ? "home" : "home-outline"}
                focused={focused}
              />
            ),
          }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name={focused ? "time" : "time-outline"}
                focused={focused}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name={focused ? "person" : "person-outline"}
                focused={focused}
              />
            ),
          }}
        />
      </Tab.Navigator>{" "}
    </SafeAreaView>
  );
};

const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: theme.colors.background },
      }}
    >
      {!isAuthenticated ? (
        <Stack.Screen name="Auth" component={AuthScreen} />
      ) : (
        <>
          <Stack.Screen name="Main" component={MainTabNavigator} />
          <Stack.Screen
            name="TherapistDetail"
            component={TherapistDetailScreen}
            options={{
              presentation: "modal",
              cardStyleInterpolator: ({ current: { progress } }) => ({
                cardStyle: {
                  opacity: progress,
                },
              }),
            }}
          />
          <Stack.Screen
            name="Schedule"
            component={ScheduleScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen name="Chat" component={ChatScreen} />
          <Stack.Screen
            name="VideoCall"
            component={VideoCallScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="VoiceCall"
            component={VoiceCallScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="SessionDetail"
            component={SessionDetailScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="PersonalInfo"
            component={PersonalInfoScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="Privacy"
            component={PrivacyScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="HelpCenter"
            component={HelpCenterScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="About"
            component={AboutScreen}
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="TermsPrivacy"
            component={TermsPrivacyScreen}
            options={{ presentation: "modal" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    height: 70,
    borderRadius: 35,
    borderTopWidth: 0,
    backgroundColor: "transparent",
    elevation: 0,
    shadowOpacity: 0,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabBarBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 35,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: `${theme.colors.primary}40`,
  },
});

export default AppNavigator;
