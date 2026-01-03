import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../theme";
import { useAuth } from "../context/AuthContext";
import Text from "../components/Text";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import authService from "../services/auth";

const PersonalInfoScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.full_name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Update profile via API
      const updatedUser = await authService.updateProfile({
        full_name: name,
        phone: phone,
      });

      // Update user in context
      updateUser(updatedUser);

      navigation.goBack();
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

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
          <Text variant="h6">Personal Information</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Card elevated style={styles.card}>
            <Input
              label="Full Name"
              value={name}
              onChangeText={setName}
              leftIcon="person-outline"
              placeholder="Enter your name"
            />

            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              leftIcon="mail-outline"
              placeholder="Enter your email"
              keyboardType="email-address"
              editable={false} // Email shouldn't be editable
            />

            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              leftIcon="call-outline"
              placeholder="Enter your phone"
              keyboardType="phone-pad"
            />

            {error && (
              <View style={styles.errorContainer}>
                <Ionicons
                  name="alert-circle"
                  size={16}
                  color={theme.colors.error}
                />
                <Text variant="body2" style={styles.errorText}>
                  {error}
                </Text>
              </View>
            )}
          </Card>

          <Button
            title="Save Changes"
            onPress={handleSave}
            fullWidth
            loading={isLoading}
          />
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
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: theme.spacing.md,
    padding: theme.spacing.sm,
    backgroundColor: `${theme.colors.error}15`,
    borderRadius: theme.borderRadius.md,
  },
  errorText: {
    marginLeft: theme.spacing.sm,
    color: theme.colors.error,
  },
});

export default PersonalInfoScreen;
