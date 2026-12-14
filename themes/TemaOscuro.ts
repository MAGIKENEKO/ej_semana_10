import { MD3DarkTheme, MD3Theme } from "react-native-paper";

export const TemaOscuro: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#2979FF",
    onPrimary: "#FFFFFF",
  },
};
