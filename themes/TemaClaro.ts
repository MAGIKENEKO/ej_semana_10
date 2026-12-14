import { MD3DarkTheme, MD3LightTheme, MD3Theme } from "react-native-paper";

export const temaClaro: MD3Theme = {
  ...MD3LightTheme,
  roundness: 2,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#2196f3",
    secondary: "#2196f3",
    background: "#f0f2f5",
    surface: "#f8fafc",
    onSurfaceDisabled: "#90a4ae",
    outlineVariant: "#e3edf7",
  },
};

export const temaOscuro: MD3Theme = {
  ...MD3DarkTheme,
  roundness: 2,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#64b5f6",
    secondary: "#42a5f5",
    background: "#151b23",
    surface: "#202b38",
    onSurfaceDisabled: "#718096",
    outlineVariant: "#344454",
  },
};
