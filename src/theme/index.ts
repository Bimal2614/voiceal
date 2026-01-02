import { colors } from './colors';
import { typography, flatTypography } from './typography';
import { spacing, borderRadius } from './spacing';

/**
 * Main theme object - Production-ready theme system
 */
export const theme = {
  colors: {
    // Primary brand colors
    primary: colors.primary[500],
    primaryLight: colors.primary[400],
    primaryDark: colors.primary[700],
    
    // Secondary colors
    secondary: colors.secondary[500],
    secondaryLight: colors.secondary[400],
    secondaryDark: colors.secondary[700],
    
    // Accent colors
    accent: colors.accent,
    
    // Semantic colors
    success: colors.semantic.success,
    warning: colors.semantic.warning,
    error: colors.semantic.error,
    info: colors.semantic.info,
    
    // Text colors
    textPrimary: colors.text.primary,
    textSecondary: colors.text.secondary,
    textTertiary: colors.text.tertiary,
    textMuted: colors.text.muted,
    textInverse: colors.text.inverse,
    
    // Background colors
    background: colors.background.primary,
    backgroundSecondary: colors.background.secondary,
    backgroundTertiary: colors.background.tertiary,
    backgroundElevated: colors.background.elevated,
    backgroundOverlay: colors.background.overlay,
    
    // Glass effects
    glass: colors.glass,
    
    // Border colors
    border: colors.border,
    
    // Shadow colors
    shadow: colors.shadow,
    
    // Full nested structures for advanced usage
    palette: colors,
  },
  
  typography: {
    ...flatTypography,
    fontSizes: typography.fontSizes,
    fontWeights: typography.fontWeights,
    lineHeights: typography.lineHeights,
    letterSpacing: typography.letterSpacing,
  },
  
  spacing,
  borderRadius,
  
  // Shadow presets
  shadows: {
    sm: {
      shadowColor: colors.shadow.sm,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 1,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: colors.shadow.md,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: colors.shadow.lg,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 8,
    },
    xl: {
      shadowColor: colors.shadow.xl,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 1,
      shadowRadius: 16,
      elevation: 16,
    },
  },
} as const;

export * from './colors';
export * from './typography';
export * from './spacing';

export type Theme = typeof theme;