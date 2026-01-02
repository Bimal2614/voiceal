import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp } from "react-native";
import { theme } from "../theme";

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  elevated?: boolean;
  variant?: "default" | "outlined" | "glass";
}

/**
 * Professional Card Component
 * Provides consistent card styling across the app
 */
export const Card: React.FC<CardProps> = ({
  children,
  style,
  elevated = false,
  variant = "default",
}) => {
  return (
    <View
      style={[
        styles.card,
        variant === "glass" && styles.glassCard,
        variant === "outlined" && styles.outlinedCard,
        elevated && styles.elevated,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.backgroundElevated,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
  },
  glassCard: {
    backgroundColor: theme.colors.glass.background,
    borderWidth: 1,
    borderColor: theme.colors.glass.border,
  },
  outlinedCard: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },
  elevated: {
    ...theme.shadows.md,
  },
});

export default Card;
