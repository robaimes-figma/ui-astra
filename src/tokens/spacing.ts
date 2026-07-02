/** Spacing scale — Primitives/Spacing (px). GENERATED from Figma. */
export const spacing = {
  1: "var(--ui-space-1)",
  2: "var(--ui-space-2)",
  4: "var(--ui-space-4)",
  6: "var(--ui-space-6)",
  8: "var(--ui-space-8)",
  12: "var(--ui-space-12)",
  16: "var(--ui-space-16)",
  20: "var(--ui-space-20)",
  24: "var(--ui-space-24)",
  32: "var(--ui-space-32)",
  40: "var(--ui-space-40)",
  48: "var(--ui-space-48)",
  56: "var(--ui-space-56)",
  64: "var(--ui-space-64)",
} as const;

export const spacingPx = {
  1: 1,
  2: 2,
  4: 4,
  6: 6,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  48: 48,
  56: 56,
  64: 64,
} as const;

export type SpacingToken = keyof typeof spacing;
