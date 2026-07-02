/** Color tokens — GENERATED from Figma. All resolve to CSS custom properties
 * so runtime theming ([data-theme]/[data-accent]) flows through automatically. */

export const base = { white: "var(--ui-white)", black: "var(--ui-black)" } as const;

export const gray = { 10: "var(--ui-gray-10)", 20: "var(--ui-gray-20)", 30: "var(--ui-gray-30)", 40: "var(--ui-gray-40)", 50: "var(--ui-gray-50)", 100: "var(--ui-gray-100)", 200: "var(--ui-gray-200)", 300: "var(--ui-gray-300)", 400: "var(--ui-gray-400)", 500: "var(--ui-gray-500)", 600: "var(--ui-gray-600)", 700: "var(--ui-gray-700)", 800: "var(--ui-gray-800)", 900: "var(--ui-gray-900)", 950: "var(--ui-gray-950)" } as const;
export const ngray = { 50: "var(--ui-ngray-50)", 100: "var(--ui-ngray-100)", 200: "var(--ui-ngray-200)", 300: "var(--ui-ngray-300)", 400: "var(--ui-ngray-400)", 500: "var(--ui-ngray-500)", 600: "var(--ui-ngray-600)", 700: "var(--ui-ngray-700)", 800: "var(--ui-ngray-800)", 900: "var(--ui-ngray-900)", 950: "var(--ui-ngray-950)", 1000: "var(--ui-ngray-1000)", 1050: "var(--ui-ngray-1050)", 1100: "var(--ui-ngray-1100)", 1150: "var(--ui-ngray-1150)" } as const;
export const lgreen = { 50: "var(--ui-lgreen-50)", 100: "var(--ui-lgreen-100)", 200: "var(--ui-lgreen-200)", 300: "var(--ui-lgreen-300)", 400: "var(--ui-lgreen-400)", 500: "var(--ui-lgreen-500)", 600: "var(--ui-lgreen-600)", 700: "var(--ui-lgreen-700)", 800: "var(--ui-lgreen-800)", 900: "var(--ui-lgreen-900)", 950: "var(--ui-lgreen-950)" } as const;
export const lblue = { 50: "var(--ui-lblue-50)", 100: "var(--ui-lblue-100)", 200: "var(--ui-lblue-200)", 300: "var(--ui-lblue-300)", 400: "var(--ui-lblue-400)", 500: "var(--ui-lblue-500)", 600: "var(--ui-lblue-600)", 700: "var(--ui-lblue-700)", 800: "var(--ui-lblue-800)", 900: "var(--ui-lblue-900)", 950: "var(--ui-lblue-950)" } as const;
export const blue = { 50: "var(--ui-blue-50)", 100: "var(--ui-blue-100)", 200: "var(--ui-blue-200)", 300: "var(--ui-blue-300)", 400: "var(--ui-blue-400)", 500: "var(--ui-blue-500)", 600: "var(--ui-blue-600)", 700: "var(--ui-blue-700)", 800: "var(--ui-blue-800)", 900: "var(--ui-blue-900)", 950: "var(--ui-blue-950)" } as const;
export const red = { 50: "var(--ui-red-50)", 100: "var(--ui-red-100)", 200: "var(--ui-red-200)", 300: "var(--ui-red-300)", 400: "var(--ui-red-400)", 500: "var(--ui-red-500)", 600: "var(--ui-red-600)", 700: "var(--ui-red-700)", 800: "var(--ui-red-800)", 900: "var(--ui-red-900)", 950: "var(--ui-red-950)" } as const;
export const green = { 50: "var(--ui-green-50)", 100: "var(--ui-green-100)", 200: "var(--ui-green-200)", 300: "var(--ui-green-300)", 400: "var(--ui-green-400)", 500: "var(--ui-green-500)", 600: "var(--ui-green-600)", 700: "var(--ui-green-700)", 800: "var(--ui-green-800)", 900: "var(--ui-green-900)", 950: "var(--ui-green-950)" } as const;
export const yellow = { 50: "var(--ui-yellow-50)", 100: "var(--ui-yellow-100)", 200: "var(--ui-yellow-200)", 300: "var(--ui-yellow-300)", 400: "var(--ui-yellow-400)", 500: "var(--ui-yellow-500)", 600: "var(--ui-yellow-600)", 700: "var(--ui-yellow-700)", 800: "var(--ui-yellow-800)", 900: "var(--ui-yellow-900)", 950: "var(--ui-yellow-950)" } as const;

export const accent = { 50: "var(--ui-accent-50)", 100: "var(--ui-accent-100)", 200: "var(--ui-accent-200)", 300: "var(--ui-accent-300)", 400: "var(--ui-accent-400)", 500: "var(--ui-accent-500)", 600: "var(--ui-accent-600)", 700: "var(--ui-accent-700)", 800: "var(--ui-accent-800)", 900: "var(--ui-accent-900)" } as const;

export const semantic = {
  surface: {
    bg1: "var(--ui-surface-bg-1)",
    bg2: "var(--ui-surface-bg-2)",
    default: "var(--ui-surface-default)",
    hover: "var(--ui-surface-hover)",
    negative: "var(--ui-surface-negative)",
  },
  border: {
    default: "var(--ui-border-default)",
    hover: "var(--ui-border-hover)",
    pressed: "var(--ui-border-pressed)",
  },
  text: {
    title: "var(--ui-text-title)",
    subtitle: "var(--ui-text-subtitle)",
    body: "var(--ui-text-body)",
    caption: "var(--ui-text-caption)",
    negative: "var(--ui-text-negative)",
    disable: "var(--ui-text-disable)",
    onSolid: "var(--ui-text-on-solid)",
  },
  primary: {
    surfaceDefaultSubtle: "var(--ui-primary-surface-default-subtle)",
    surfaceDefaultLight: "var(--ui-primary-surface-default-light)",
    surfaceDefault: "var(--ui-primary-surface-default)",
    surfaceDefaultDark: "var(--ui-primary-surface-default-dark)",
    borderDefault: "var(--ui-primary-border-default)",
    borderHover: "var(--ui-primary-border-hover)",
    borderDefaultDark: "var(--ui-primary-border-default-dark)",
    textLinkLable: "var(--ui-primary-text-link-lable)",
  },
  secondary: {
    surfaceDefaultSubtle: "var(--ui-secondary-surface-default-subtle)",
    surfaceDefaultLight: "var(--ui-secondary-surface-default-light)",
    surfaceDefault: "var(--ui-secondary-surface-default)",
    surfaceDefaultDark: "var(--ui-secondary-surface-default-dark)",
    borderDefault: "var(--ui-secondary-border-default)",
    borderHover: "var(--ui-secondary-border-hover)",
    borderDefaultDark: "var(--ui-secondary-border-default-dark)",
    textLinkLable: "var(--ui-secondary-text-link-lable)",
  },
  info: {
    surfaceDefaultSubtle: "var(--ui-info-surface-default-subtle)",
    surfaceDefaultLight: "var(--ui-info-surface-default-light)",
    surfaceDefault: "var(--ui-info-surface-default)",
    surfaceDefaultDark: "var(--ui-info-surface-default-dark)",
    borderDefault: "var(--ui-info-border-default)",
    borderHover: "var(--ui-info-border-hover)",
    borderDefaultDark: "var(--ui-info-border-default-dark)",
    textLinkLable: "var(--ui-info-text-link-lable)",
  },
  error: {
    surfaceDefaultSubtle: "var(--ui-error-surface-default-subtle)",
    surfaceDefaultLight: "var(--ui-error-surface-default-light)",
    surfaceDefault: "var(--ui-error-surface-default)",
    surfaceDefaultDark: "var(--ui-error-surface-default-dark)",
    borderDefault: "var(--ui-error-border-default)",
    borderHover: "var(--ui-error-border-hover)",
    borderDefaultDark: "var(--ui-error-border-default-dark)",
    textLinkLable: "var(--ui-error-text-link-lable)",
  },
  warning: {
    surfaceDefaultSubtle: "var(--ui-warning-surface-default-subtle)",
    surfaceDefaultLight: "var(--ui-warning-surface-default-light)",
    surfaceDefault: "var(--ui-warning-surface-default)",
    surfaceDefaultDark: "var(--ui-warning-surface-default-dark)",
    borderDefaultLight: "var(--ui-warning-border-default-light)",
    borderDisable: "var(--ui-warning-border-disable)",
    borderDefaultDark: "var(--ui-warning-border-default-dark)",
    textLinkLable: "var(--ui-warning-text-link-lable)",
  },
  success: {
    surfaceDefaultSubtle: "var(--ui-success-surface-default-subtle)",
    surfaceDefaultLight: "var(--ui-success-surface-default-light)",
    surfaceDefault: "var(--ui-success-surface-default)",
    surfaceDefaultDark: "var(--ui-success-surface-default-dark)",
    borderDefault: "var(--ui-success-border-default)",
    borderHover: "var(--ui-success-border-hover)",
    borderDefaultDark: "var(--ui-success-border-default-dark)",
    textLinkLable: "var(--ui-success-text-link-lable)",
  },
  button: {
    borderHover: "var(--ui-button-border-hover)",
    switchOff: "var(--ui-button-switch-off)",
    borderDefault: "var(--ui-button-border-default)",
    switchOn: "var(--ui-button-switch-on)",
    surfaceDefault: "var(--ui-button-surface-default)",
    surfaceHover: "var(--ui-button-surface-hover)",
  },
  glass: {
    surfaceDefault: "var(--ui-glass-surface-default)",
    surfaceHover: "var(--ui-glass-surface-hover)",
  },
  darkOverlay: {
    "50": "var(--ui-dark-overlay-50)",
    "100": "var(--ui-dark-overlay-100)",
    "200": "var(--ui-dark-overlay-200)",
    "300": "var(--ui-dark-overlay-300)",
    "400": "var(--ui-dark-overlay-400)",
    "500": "var(--ui-dark-overlay-500)",
    "600": "var(--ui-dark-overlay-600)",
    "700": "var(--ui-dark-overlay-700)",
    "800": "var(--ui-dark-overlay-800)",
    "900": "var(--ui-dark-overlay-900)",
    "950": "var(--ui-dark-overlay-950)",
  },
  lightOverlay: {
    "50": "var(--ui-light-overlay-50)",
    "100": "var(--ui-light-overlay-100)",
    "200": "var(--ui-light-overlay-200)",
    "300": "var(--ui-light-overlay-300)",
    "400": "var(--ui-light-overlay-400)",
    "500": "var(--ui-light-overlay-500)",
    "600": "var(--ui-light-overlay-600)",
    "700": "var(--ui-light-overlay-700)",
    "800": "var(--ui-light-overlay-800)",
    "900": "var(--ui-light-overlay-900)",
    "950": "var(--ui-light-overlay-950)",
  },
} as const;

export const colors = { base, gray, ngray, lgreen, lblue, blue, red, green, yellow, accent, semantic } as const;
