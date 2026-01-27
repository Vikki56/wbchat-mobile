// constants/theme.ts
import { Platform } from "react-native";

export const Colors = {
  dark: {
    background: "#0B1F24",
    surface: "#132E34",

    primary: "#2E7F7F",   // Transformative Teal
    secondary: "#4A7B71", // Smoky Jade
    accent: "#7BBFC9",    // Icy Aqua
    tint: "#7BBFC9",
    text: "#E6F2F2",
    subtext: "#A9C7C7",      // ✅ ADD THIS

    textMuted: "#A7C6C6",

    border: "#244A52",
    error: "#E57373",

    tabIconDefault: "#7FAFB0",
    tabIconSelected: "#7BBFC9",
  },

  light: {
    // (we keep light minimal for now, app is dark-first)
    background: "#EAF4F4",
    surface: "#FFFFFF",

    primary: "#2E7F7F",
    secondary: "#4A7B71",
    accent: "#2E7F7F",
    tint: "#2E7F7F",
    text: "#102A2E",
    subtext: "#64748b",

    textMuted: "#4A6B6E",

    border: "#C7DDDD",
    error: "#C62828",

    tabIconDefault: "#4A7B71",
    tabIconSelected: "#2E7F7F",
  },
};

export const Fonts = {
  regular: "System",
  rounded: "System", // required by Explore screen
  mono: "System",    // required by Explore screen
};