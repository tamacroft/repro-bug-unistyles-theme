import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { theme } = useUnistyles();

  return (
    <View style={styles.screen}>
      <View style={styles.panel}>
        <Text style={styles.eyebrow}>Expo 55</Text>
        <Text style={styles.title}>React Navigation with Unistyles</Text>
        <Text style={styles.body}>
          This screen uses the active Unistyles theme for spacing, colors, borders, and typography.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Details')}
          style={({ pressed }) => styles.button(pressed)}>
          <Text style={styles.buttonText}>Open details</Text>
        </Pressable>
      </View>

      <View style={styles.themeCard}>
        <Text style={styles.cardLabel}>Current theme</Text>
        <Text style={styles.themeName}>{theme.name}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    gap: theme.spacing.lg,
    justifyContent: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  panel: {
    gap: theme.spacing.md,
    padding: theme.spacing.xl,
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: StyleSheet.hairlineWidth,
  },
  eyebrow: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    color: theme.colors.text,
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
  },
  body: {
    color: theme.colors.muted,
    fontSize: 16,
    lineHeight: 24,
  },
  button: (pressed: boolean) => ({
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radii.md,
    backgroundColor: pressed ? theme.colors.primaryPressed : theme.colors.primary,
  }),
  buttonText: {
    color: theme.colors.onPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  themeCard: {
    gap: theme.spacing.xs,
    padding: theme.spacing.lg,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.subtle,
    borderColor: theme.colors.border,
    borderWidth: StyleSheet.hairlineWidth,
  },
  cardLabel: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  themeName: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
}));
