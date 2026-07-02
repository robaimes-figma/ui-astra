/** Corner radius — "Corner" collection. Semantic tokens swap per [data-radius]. GENERATED. */
export const corner = {
  "0": "var(--ui-corner-0)",
  "12": "var(--ui-corner-12)",
  "16": "var(--ui-corner-16)",
  "20": "var(--ui-corner-20)",
  "24": "var(--ui-corner-24)",
  "999": "var(--ui-corner-999)",
  "01": "var(--ui-corner-01)",
  "02": "var(--ui-corner-02)",
  "04": "var(--ui-corner-04)",
  "06": "var(--ui-corner-06)",
  "08": "var(--ui-corner-08)",
} as const;

export const radius = {
  "xs": "var(--ui-radius-xs)",
  "sm": "var(--ui-radius-sm)",
  "md": "var(--ui-radius-md)",
  "lg": "var(--ui-radius-lg)",
  "xl": "var(--ui-radius-xl)",
  "2Xl": "var(--ui-radius-2xl)",
  "3Xl": "var(--ui-radius-3xl)",
  "4X": "var(--ui-radius-4x)",
  "5Xl": "var(--ui-radius-5xl)",
  full: "var(--ui-radius-full)",
} as const;

export type RadiusMode = "rounded" | "sharp" | "pill";
