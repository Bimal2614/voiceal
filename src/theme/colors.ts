/**
 * Professional Color Palette
 * Designed for mental health therapy app with calming, trustworthy colors
 */
export const colors = {
  // Primary Brand Colors - Calming Teal/Green
  primary: {
    50: '#F0FDF9',
    100: '#CCFBEF',
    200: '#99F6E0',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#14B8A6', // Main brand color
    600: '#0D9488',
    700: '#0F766E',
    800: '#115E59',
    900: '#134E4A',
  },
  
  // Secondary - Warm Earth Tones for Balance
  secondary: {
    50: '#FAFAF9',
    100: '#F5F5F4',
    200: '#E7E5E4',
    300: '#D6D3D1',
    400: '#A8A29E',
    500: '#78716C',
    600: '#57534E',
    700: '#44403C',
    800: '#292524',
    900: '#1C1917',
  },

  // Accent Colors - Professional and Calming
  accent: {
    sage: '#6B8E7F',      // Calming sage green
    amber: '#D97706',     // Warm, inviting
    forest: '#065F46',    // Deep, grounding
    slate: '#475569',     // Professional neutral
    cream: '#FEF3C7',     // Soft, warm highlight
  },

  // Semantic Colors - Clear User Feedback
  semantic: {
    success: '#059669',   // Green
    warning: '#D97706',   // Amber
    error: '#DC2626',     // Red
    info: '#0891B2',      // Cyan (subtle, not bright blue)
  },

  // Text Colors - High Readability
  text: {
    primary: '#FAFAF9',
    secondary: 'rgba(250, 250, 249, 0.85)',
    tertiary: 'rgba(250, 250, 249, 0.65)',
    muted: 'rgba(250, 250, 249, 0.45)',
    inverse: '#1C1917',
  },

  // Background Colors - Dark Theme with Warmth
  background: {
    primary: '#0A0A0A',
    secondary: '#141414',
    tertiary: '#1C1917',
    elevated: '#292524',
    overlay: 'rgba(10, 10, 10, 0.9)',
  },

  // Glass Morphism Effects
  glass: {
    background: 'rgba(41, 37, 36, 0.3)',
    backgroundLight: 'rgba(68, 64, 60, 0.2)',
    border: 'rgba(250, 250, 249, 0.1)',
    borderLight: 'rgba(250, 250, 249, 0.15)',
    shadow: 'rgba(0, 0, 0, 0.3)',
  },

  // Border Colors
  border: {
    default: 'rgba(250, 250, 249, 0.1)',
    focus: '#14B8A6',
    error: '#DC2626',
    subtle: 'rgba(250, 250, 249, 0.05)',
  },

  // Shadow Colors for Depth
  shadow: {
    sm: 'rgba(0, 0, 0, 0.1)',
    md: 'rgba(0, 0, 0, 0.2)',
    lg: 'rgba(0, 0, 0, 0.3)',
    xl: 'rgba(0, 0, 0, 0.4)',
  },
} as const;