import { StyleSheet } from 'react-native-unistyles';

const shared = {
  radii: {
    md: 8,
    lg: 12,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 20,
    xl: 28,
  },
};

const lightTheme = {
  ...shared,
  name: 'light',
  colors: {
    background: '#F7F8FA',
    border: '#D8DDE6',
    muted: '#5F6876',
    onPrimary: '#FFFFFF',
    primary: '#1F6FEB',
    primaryPressed: '#185ABD',
    subtle: '#E9EDF5',
    subtlePressed: '#DCE3EE',
    surface: '#FFFFFF',
    text: '#161B22',
  },
} as const;

const darkTheme = {
  ...shared,
  name: 'dark',
  colors: {
    background: '#101318',
    border: '#303844',
    muted: '#A9B2C0',
    onPrimary: '#FFFFFF',
    primary: '#4C8DFF',
    primaryPressed: '#3977DB',
    subtle: '#1D2430',
    subtlePressed: '#283241',
    surface: '#171C24',
    text: '#F2F5F8',
  },
} as const;

export const appThemes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

declare module 'react-native-unistyles' {
  export interface UnistylesThemes {
    light: typeof lightTheme;
    dark: typeof darkTheme;
  }
}

StyleSheet.configure({
  settings: {
    initialTheme: 'light',
  },
  themes: appThemes,
});
