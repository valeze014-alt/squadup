// src/theme/layout.ts

/**
 * Layout + Typography system
 * Premium, readable, consistent hierarchy (Batch/Instagram-inspired).
 * Keep this file stable so UI polish doesn’t cause churn.
 */

export const spacing = {
  xxs: 4,
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
};

export const hairline = 1;

/**
 * Font weights:
 * - Use 700/800/900 sparingly; premium UIs rely on contrast + spacing more than bold.
 */
export const fontWeight = {
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
  heavy: "800" as const,
  black: "900" as const,
};

/**
 * Type scale
 * Rules:
 * - Titles should be short and confident (high weight, slightly tighter lineHeight).
 * - Secondary text should breathe (lower weight, higher lineHeight).
 * - Don’t use too many sizes; these cover 95% of screens.
 */
export const type = {
  // Big title (e.g., “Discover” header)
  display: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: fontWeight.black,
    letterSpacing: 0.2,
  },

  // Screen title / large section title
  h1: {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: fontWeight.black,
    letterSpacing: 0.2,
  },

  // Card titles, primary section labels
  h2: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: fontWeight.black,
    letterSpacing: 0.15,
  },

  // Emphasized label (e.g., “Payments”, “People”)
  h3: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: fontWeight.heavy,
    letterSpacing: 0.15,
  },

  // Default body
  body: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: fontWeight.medium,
    letterSpacing: 0.1,
  },

  // Secondary / helper text
  sub: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: fontWeight.medium,
    letterSpacing: 0.1,
  },

  // Metadata (dates, pills, captions)
  meta: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: fontWeight.semibold,
    letterSpacing: 0.2,
  },

  // Tiny labels (rare)
  micro: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: fontWeight.semibold,
    letterSpacing: 0.25,
  },
};

/**
 * Components sizing tokens (optional, but helps consistency)
 */
export const sizes = {
  tabBarHeight: 56,
  minTap: 44, // minimum recommended tap size
  inputHeight: 44,
  pillHeight: 36,
  cardImageHeight: 160,
};

/**
 * Shadows (subtle, premium). Use sparingly in dark UI.
 * iOS uses shadow props; Android uses elevation.
 */
export const shadow = {
  soft: {
    ios: {
      shadowColor: "#000",
      shadowOpacity: 0.18,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 10 },
    },
    android: {
      elevation: 10,
    },
  },
  strong: {
    ios: {
      shadowColor: "#000",
      shadowOpacity: 0.28,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 14 },
    },
    android: {
      elevation: 16,
    },
  },
};

/**
 * Helpers
 */
export function lineClamp(count: number) {
  // convenience; usage: <Text numberOfLines={lineClamp(2)} />
  return Math.max(1, Math.floor(count));
}