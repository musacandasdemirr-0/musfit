import type { PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { dark, light } from '../theme/palette';
import { usePreferences } from '../database/preferences';

export function usePalette() {
  const system = useColorScheme();
  const { preferences } = usePreferences();
  const mode = preferences?.theme === 'system' || !preferences ? system : preferences.theme;
  return mode === 'dark' ? dark : light;
}

export function Screen({ children }: PropsWithChildren) {
  const colors = usePalette();
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
        <View style={styles.content}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function Copy({ children, variant = 'body' }: PropsWithChildren<{ variant?: 'title' | 'section' | 'body' | 'muted' }>) {
  const colors = usePalette();
  return <Text accessibilityRole={variant === 'title' || variant === 'section' ? 'header' : undefined}
    style={[styles[variant], { color: variant === 'muted' ? colors.muted : colors.text }]}>{children}</Text>;
}

export function Card({ children }: PropsWithChildren) {
  const colors = usePalette();
  return <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>{children}</View>;
}

export function Action({ label, onPress, primary = false, disabled = false }: {
  label: string; onPress: () => void; primary?: boolean; disabled?: boolean;
}) {
  const colors = usePalette();
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled}
    onPress={onPress} style={({ pressed }) => [styles.button, {
      backgroundColor: primary ? '#036FA3' : colors.tint, opacity: disabled ? 0.55 : pressed ? 0.75 : 1,
    }]}>
    <Text style={{ color: primary ? '#FFFFFF' : colors.accent, fontSize: 15, fontWeight: '700' }}>{label}</Text>
  </Pressable>;
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  const colors = usePalette();
  return <View style={{ gap: 6 }}>
    <Copy>{label}</Copy>
    <TextInput {...props} accessibilityLabel={label} placeholderTextColor={colors.muted}
      style={[styles.field, { color: colors.text, borderColor: colors.border }]} />
  </View>;
}

export function decimal(value: string) {
  const normalized = value.trim().replace(',', '.');
  return /^\d+(?:\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
}

const styles = StyleSheet.create({
  scroll: { padding: 20, paddingBottom: 32, alignItems: 'center' },
  content: { width: '100%', maxWidth: 640, gap: 16 },
  title: { fontSize: 34, fontWeight: '800', letterSpacing: -1.3 },
  section: { fontSize: 20, fontWeight: '700', letterSpacing: -0.35 },
  body: { fontSize: 16, fontWeight: '500' },
  muted: { fontSize: 14, lineHeight: 20 },
  card: { borderRadius: 22, padding: 16, gap: 12, borderWidth: 1 },
  field: { borderWidth: 1, borderRadius: 12, minHeight: 48, paddingHorizontal: 12, fontSize: 16 },
  button: { minHeight: 48, paddingHorizontal: 14, paddingVertical: 10, justifyContent: 'center',
    alignItems: 'center', borderRadius: 14 },
});
