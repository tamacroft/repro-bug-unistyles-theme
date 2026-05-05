import './src/styles/unistyles';

import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Switch } from 'react-native';
import { UnistylesRuntime } from 'react-native-unistyles';

import type { RootStackParamList } from '@/navigation/types';
import { DetailsScreen } from '@/screens/details-screen';
import { HomeScreen } from '@/screens/home-screen';
import { appThemes } from '@/styles/unistyles';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const themeName = isDark ? 'dark' : 'light';

  const navigationTheme = useMemo(() => {
    const baseTheme = isDark ? DarkTheme : DefaultTheme;
    const appTheme = appThemes[themeName];

    return {
      ...baseTheme,
      dark: isDark,
      colors: {
        ...baseTheme.colors,
        background: appTheme.colors.background,
        border: appTheme.colors.border,
        card: appTheme.colors.surface,
        primary: appTheme.colors.primary,
        text: appTheme.colors.text,
      },
    };
  }, [isDark, themeName]);

  const toggleTheme = () => {
    const nextThemeName = isDark ? 'light' : 'dark';

    UnistylesRuntime.setTheme(nextThemeName);
    setIsDark(nextThemeName === 'dark');
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack.Navigator
        screenOptions={{
          // try to change this value to none, so this will fix the bug
          inactiveBehavior: 'pause', // pause is default value
          headerRight: () => (
            <Switch
              accessibilityLabel="Toggle dark theme"
              onValueChange={toggleTheme}
              value={isDark}
            />
          ),
        }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
