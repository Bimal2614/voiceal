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

const PersonalInfoScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phoneNumber || "");

  const handleSave = () => {
    // Save logic here
    navigation.goBack();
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
            />

            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              leftIcon="call-outline"
              placeholder="Enter your phone"
              keyboardType="phone-pad"
            />
          </Card>

          <Button title="Save Changes" onPress={handleSave} fullWidth />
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
});

export default PersonalInfoScreen;
