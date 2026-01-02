import React from "react";
import { Text as RNText, TextStyle, StyleSheet, StyleProp } from "react-native";
import { theme } from "../theme";

interface TextProps {
  children: React.ReactNode;
  variant?:
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "body1"
    | "body2"
    | "caption"
    | "overline";
  color?: "primary" | "secondary" | "tertiary" | "muted";
  align?: "left" | "center" | "right";
  weight?: keyof typeof theme.typography.fontWeights;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
}

const Text: React.FC<TextProps> = ({
  children,
  variant = "body1",
  color = "primary",
  align = "left",
  weight,
  style,
  numberOfLines,
}) => {
  const getVariantStyles = (): TextStyle => {
    switch (variant) {
      case "h1":
        return {
          fontSize: theme.typography.fontSizes["5xl"],
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.bold) as any,
          lineHeight:
            theme.typography.lineHeights.tight *
            theme.typography.fontSizes["5xl"],
        };
      case "h2":
        return {
          fontSize: theme.typography.fontSizes["4xl"],
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.bold) as any,
          lineHeight:
            theme.typography.lineHeights.tight *
            theme.typography.fontSizes["4xl"],
        };
      case "h3":
        return {
          fontSize: theme.typography.fontSizes["3xl"],
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.semibold) as any,
          lineHeight:
            theme.typography.lineHeights.normal *
            theme.typography.fontSizes["3xl"],
        };
      case "h4":
        return {
          fontSize: theme.typography.fontSizes["2xl"],
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.semibold) as any,
          lineHeight:
            theme.typography.lineHeights.normal *
            theme.typography.fontSizes["2xl"],
        };
      case "h5":
        return {
          fontSize: theme.typography.fontSizes.xl,
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.medium) as any,
          lineHeight:
            theme.typography.lineHeights.normal * theme.typography.fontSizes.xl,
        };
      case "h6":
        return {
          fontSize: theme.typography.fontSizes.lg,
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.medium) as any,
          lineHeight:
            theme.typography.lineHeights.normal * theme.typography.fontSizes.lg,
        };
      case "body1":
        return {
          fontSize: theme.typography.fontSizes.base,
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.normal) as any,
          lineHeight:
            theme.typography.lineHeights.normal *
            theme.typography.fontSizes.base,
        };
      case "body2":
        return {
          fontSize: theme.typography.fontSizes.sm,
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.normal) as any,
          lineHeight:
            theme.typography.lineHeights.normal * theme.typography.fontSizes.sm,
        };
      case "caption":
        return {
          fontSize: theme.typography.fontSizes.xs,
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.normal) as any,
          lineHeight:
            theme.typography.lineHeights.normal * theme.typography.fontSizes.xs,
        };
      case "overline":
        return {
          fontSize: theme.typography.fontSizes.xs,
          fontWeight: (weight
            ? theme.typography.fontWeights[weight]
            : theme.typography.fontWeights.medium) as any,
          letterSpacing: theme.typography.letterSpacing.wide,
          textTransform: "uppercase",
        };
      default:
        return {};
    }
  };

  const getColorStyles = (): TextStyle => {
    const colorMap = {
      primary: theme.colors.textPrimary,
      secondary: theme.colors.textSecondary,
      tertiary: theme.colors.textTertiary,
      muted: theme.colors.textMuted,
    };
    return {
      color: colorMap[color],
    };
  };

  return (
    <RNText
      style={[
        styles.text,
        getVariantStyles(),
        getColorStyles(),
        { textAlign: align },
        style,
      ]}
      numberOfLines={numberOfLines}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  text: {
    includeFontPadding: false,
    textAlignVertical: "center",
  },
});

export default React.memo(Text);
