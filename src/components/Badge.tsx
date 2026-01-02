import React from "react";
import { View, Text, StyleSheet, ViewStyle, StyleProp } from "react-native";
import { theme } from "../theme";

interface BadgeProps {
  text: string;
  variant?: "primary" | "success" | "warning" | "error" | "neutral";
  size?: "sm" | "md";
  style?: StyleProp<ViewStyle>;
}

/**
 * Badge Component
 * For tags, status indicators, counts, etc.
 */
export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = "neutral",
  size = "md",
  style,
}) => {
  return (
    <View
      style={[
        styles.badge,
        styles[variant],
        size === "sm" && styles.small,
        style,
      ]}
    >
      <Text style={[styles.text, size === "sm" && styles.smallText]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing[1],
    borderRadius: theme.borderRadius.full,
    alignSelf: "flex-start",
  },
  small: {
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[0],
  },
  text: {
    fontSize: theme.typography.fontSizes.sm,
    fontWeight: theme.typography.fontWeights.medium,
    color: theme.colors.textPrimary,
  },
  smallText: {
    fontSize: theme.typography.fontSizes.xs,
  },
  primary: {
    backgroundColor: `${theme.colors.primary}33`,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  success: {
    backgroundColor: `${theme.colors.success}33`,
    borderWidth: 1,
    borderColor: theme.colors.success,
  },
  warning: {
    backgroundColor: `${theme.colors.warning}33`,
    borderWidth: 1,
    borderColor: theme.colors.warning,
  },
  error: {
    backgroundColor: `${theme.colors.error}33`,
    borderWidth: 1,
    borderColor: theme.colors.error,
  },
  neutral: {
    backgroundColor: `${theme.colors.secondary}33`,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },
});

export default Badge;
