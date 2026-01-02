import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp } from "react-native";
import { BlurView } from "expo-blur";
import { theme } from "../theme";

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  borderRadius?: keyof typeof theme.borderRadius;
  padding?: keyof typeof theme.spacing;
  variant?: "default" | "elevated" | "outlined";
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = 15,
  borderRadius = "xl",
  padding = 5,
  variant = "default",
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case "elevated":
        return {
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          borderWidth: 1.5,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        };
      case "outlined":
        return {
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          borderWidth: 2,
        };
      default:
        return {
          backgroundColor: theme.colors.glass.background,
          borderWidth: 1,
        };
    }
  };

  return (
    <View style={[{ borderRadius: theme.borderRadius[borderRadius] }, style]}>
      <BlurView
        intensity={intensity}
        style={[
          styles.glassCard,
          {
            borderRadius: theme.borderRadius[borderRadius],
            padding: theme.spacing[padding],
            borderColor: theme.colors.glass.border,
          },
          getVariantStyles(),
        ]}
      >
        {children}
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  glassCard: {
    overflow: "hidden",
  },
});

export default React.memo(GlassCard);
