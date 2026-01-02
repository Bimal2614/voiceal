import React from "react";
import {
  View,
  Image,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from "react-native";
import { theme } from "../theme";

interface AvatarProps {
  source?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  style?: StyleProp<ViewStyle>;
  status?: "online" | "offline" | "busy";
}

/**
 * Professional Avatar Component
 * Displays user/therapist avatar with online status indicator
 */
export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = "md",
  style,
  status,
}) => {
  const sizeValue = SIZES[size];
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .substring(0, 2)
    : "?";

  return (
    <View
      style={[styles.container, { width: sizeValue, height: sizeValue }, style]}
    >
      {source ? (
        <Image source={{ uri: source }} style={styles.image} />
      ) : (
        <View
          style={[styles.placeholder, { width: sizeValue, height: sizeValue }]}
        >
          <Text style={[styles.initials, { fontSize: sizeValue / 2.5 }]}>
            {initials}
          </Text>
        </View>
      )}

      {status && (
        <View
          style={[
            styles.statusIndicator,
            {
              width: sizeValue / 4,
              height: sizeValue / 4,
              backgroundColor: STATUS_COLORS[status],
            },
          ]}
        />
      )}
    </View>
  );
};

const SIZES = {
  xs: 24,
  sm: 32,
  md: 48,
  lg: 64,
  xl: 96,
};

const STATUS_COLORS = {
  online: theme.colors.success, // Green
  offline: theme.colors.secondary, // Secondary gray
  busy: theme.colors.warning, // Amber
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    borderRadius: 9999,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  initials: {
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.bold,
  },
  statusIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    borderRadius: 9999,
    borderWidth: 2,
    borderColor: theme.colors.background,
  },
});

export default Avatar;
