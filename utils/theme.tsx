import { ColorSchemeName, useColorScheme } from "react-native";

export type ThemeColors = {
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceElevated: string;
  surfaceSolid: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;
  border: string;
  cardBorder: string;
  qrBorder: string;
  qrBackground: string;
  accentPrimary: string;
  accentSecondary: string;
  accentSoft: string;
  accentWarm: string;
  accentGold: string;
  active: string;
  timerBackground: string;
  timerText: string;
  error: string;
  shadow: string;
  orbWarm: string;
  orbCool: string;
};

export type Theme = {
  dark: boolean;
  colors: ThemeColors;
  gradients: {
    primary: string[];
    background: string[];
  };
  blurTint: "light" | "dark";
  statusBarStyle: "light" | "dark";
};

const lightTheme: Theme = {
  dark: false,
  colors: {
    background: "#0F1112",
    backgroundAlt: "#171A1C",
    surface: "rgba(23, 26, 28, 0.96)",
    surfaceElevated: "#1C1F22",
    surfaceSolid: "#181B1E",
    textPrimary: "#F5F5F5",
    textSecondary: "#C9C9C9",
    textMuted: "#8F9296",
    textOnPrimary: "#0F1112",
    border: "#2B2F33",
    cardBorder: "#32373C",
    qrBorder: "#C9A24A",
    qrBackground: "#F7F6F2",
    accentPrimary: "#C9A24A",
    accentSecondary: "#8B6C2F",
    accentSoft: "#23262A",
    accentWarm: "#D5B15C",
    accentGold: "#D9B35E",
    active: "#008000",
    timerBackground: "#C9A24A",
    timerText: "#0F1112",
    error: "#D36B5B",
    shadow: "#000000",
    orbWarm: "#22262A",
    orbCool: "#1A1E21",
  },
  gradients: {
    primary: ["#C9A24A", "#8B6C2F"],
    background: ["#0F1112", "#171A1C"],
  },
  blurTint: "dark",
  statusBarStyle: "light",
};

const darkTheme: Theme = {
  dark: true,
  colors: {
    background: "#0C0E0F",
    backgroundAlt: "#14171A",
    surface: "rgba(20, 23, 26, 0.94)",
    surfaceElevated: "#171A1D",
    surfaceSolid: "#121417",
    textPrimary: "#F2F2F2",
    textSecondary: "#C3C6C9",
    textMuted: "#8A8F95",
    textOnPrimary: "#0C0E0F",
    border: "#262A2F",
    cardBorder: "#2D3238",
    qrBorder: "#B88E3D",
    qrBackground: "#F2F1ED",
    accentPrimary: "#B88E3D",
    accentSecondary: "#7C5E2B",
    accentSoft: "#1F2226",
    accentWarm: "#CDA650",
    accentGold: "#D1AA56",
    active: "#008000",
    timerBackground: "#B88E3D",
    timerText: "#0C0E0F",
    error: "#E07C6F",
    shadow: "#000000",
    orbWarm: "#202428",
    orbCool: "#171A1E",
  },
  gradients: {
    primary: ["#B88E3D", "#7C5E2B"],
    background: ["#0C0E0F", "#14171A"],
  },
  blurTint: "dark",
  statusBarStyle: "light",
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

export const getTheme = (scheme?: ColorSchemeName): Theme => {
  if (scheme === "dark") {
    return themes.dark;
  }
  return themes.light;
};

export const useTheme = (): Theme => getTheme(useColorScheme());
