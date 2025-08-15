// styles/colors.ts
export const colors = {
  // Primary colors
  primary: "#3498db", // Main brand color (blue)
  primaryDark: "#2980b9", // Darker shade of primary
  primaryLight: "#5dade2", // Lighter shade of primary

  // Secondary colors
  secondary: "#2ecc71", // Green
  secondaryDark: "#27ae60",
  secondaryLight: "#58d68d",

  // Accent colors
  accent: "#e74c3c", // Red
  accentDark: "#c0392b",
  accentLight: "#ec7063",

  // Status colors
  success: "#2ecc71", // Green
  warning: "#f39c12", // Orange
  danger: "#e74c3c", // Red
  info: "#3498db", // Blue

  // Grayscale
  white: "#ffffff",
  lightGray: "#ecf0f1",
  gray: "#bdc3c7",
  darkGray: "#7f8c8d",
  black: "#2c3e50",

  // Text colors
  textPrimary: "#2c3e50", // Dark text
  textSecondary: "#7f8c8d", // Secondary text
  textLight: "#ecf0f1", // Light text
  textInverted: "#ffffff", // Text on dark backgrounds

  // Background colors
  background: "#ffffff", // Main background
  cardBackground: "#f8f9fa", // Card backgrounds
  modalBackground: "rgba(0, 0, 0, 0.5)", // Modal overlay

  // Shadows
  shadow: "#000000", // Shadow color

  // Borders
  border: "#dfe6e9", // Light borders
  borderDark: "#bdc3c7", // Darker borders

  // Social media brand colors (optional)
  facebook: "#3b5998",
  twitter: "#1da1f2",
  google: "#db4437",
  linkedin: "#0077b5",
  youtube: "#ff0000",
  instagram: "#e1306c",

  // Gradients (optional)
  gradientStart: "#3498db",
  gradientEnd: "#2ecc71",
};

// Optional: TypeScript type for colors
export type Colors = typeof colors;
