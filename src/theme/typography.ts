export const typography = {
  fontSizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
  },
  fontWeights: {
    light: '300' as '300',
    normal: '400' as '400',
    medium: '500' as '500',
    semibold: '600' as '600',
    bold: '700' as '700',
    extrabold: '800' as '800',
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
} as const;

// Flat typography exports for component usage
export const flatTypography = {
  h1: {
    fontSize: typography.fontSizes['4xl'],
    fontWeight: '700' as '700',
    lineHeight: typography.fontSizes['4xl'] * typography.lineHeights.tight,
  },
  h2: {
    fontSize: typography.fontSizes['3xl'],
    fontWeight: '700' as '700',
    lineHeight: typography.fontSizes['3xl'] * typography.lineHeights.tight,
  },
  h3: {
    fontSize: typography.fontSizes['2xl'],
    fontWeight: '600' as '600',
    lineHeight: typography.fontSizes['2xl'] * typography.lineHeights.normal,
  },
  h4: {
    fontSize: typography.fontSizes.xl,
    fontWeight: '600' as '600',
    lineHeight: typography.fontSizes.xl * typography.lineHeights.normal,
  },
  h5: {
    fontSize: typography.fontSizes.lg,
    fontWeight: '500' as '500',
    lineHeight: typography.fontSizes.lg * typography.lineHeights.normal,
  },
  h6: {
    fontSize: typography.fontSizes.base,
    fontWeight: '500' as '500',
    lineHeight: typography.fontSizes.base * typography.lineHeights.normal,
  },
  body: {
    fontSize: typography.fontSizes.base,
    fontWeight: '400' as '400',
    lineHeight: typography.fontSizes.base * typography.lineHeights.normal,
  },
  caption: {
    fontSize: typography.fontSizes.sm,
    fontWeight: '400' as '400',
    lineHeight: typography.fontSizes.sm * typography.lineHeights.normal,
  },
  button: {
    fontSize: typography.fontSizes.base,
    fontWeight: '600' as '600',
    lineHeight: typography.fontSizes.base * typography.lineHeights.normal,
  },
} as const;

export type Typography = typeof typography;
export type FlatTypography = typeof flatTypography;