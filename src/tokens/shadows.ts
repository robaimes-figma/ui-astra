/** Shadow, focus, and blur tokens — GENERATED from Figma effect styles. */
export const shadows = { xs: "var(--ui-shadow-xs)", sm: "var(--ui-shadow-sm)", md: "var(--ui-shadow-md)", lg: "var(--ui-shadow-lg)", xl: "var(--ui-shadow-xl)", xxl: "var(--ui-shadow-xxl)" } as const;
export const focusRing = "var(--ui-focus-ring)";
export const blur = { xs: "var(--ui-blur-xs)", sm: "var(--ui-blur-sm)", md: "var(--ui-blur-md)", lg: "var(--ui-blur-lg)", xl: "var(--ui-blur-xl)" } as const;
export type ShadowToken = keyof typeof shadows;
export type BlurToken = keyof typeof blur;
