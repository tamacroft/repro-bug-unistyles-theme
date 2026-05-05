import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ navigation }: Props) {
  return (
    <View style={styles.screen}>
      <View style={styles.panel}>
        <Text style={styles.title}>Details screen</Text>
        <Text style={styles.body}>
          The switch in the header toggles between the registered light and dark Unistyles themes.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => styles.secondaryButton(pressed)}>
          <Text style={styles.secondaryButtonText}>Back home</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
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
  secondaryButton: (pressed: boolean) => ({
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radii.md,
    backgroundColor: pressed ? theme.colors.subtlePressed : theme.colors.subtle,
    borderColor: theme.colors.border,
    borderWidth: StyleSheet.hairlineWidth,
  }),
  secondaryButtonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
}));
