import { Suspense } from 'react';
import { Stack, type ErrorBoundaryProps } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { initializeJournal } from '../src/database/journal';
import { PreferencesProvider } from '../src/database/preferences';

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 18 }}>
    <Text accessibilityRole="alert">MUSFİT günlüğü açılamadı.</Text>
    <Pressable accessibilityRole="button" style={{ minHeight: 48 }} onPress={() => void retry()}>
      <Text>Yeniden dene</Text>
    </Pressable>
  </View>;
}

export default function Layout() {
  return <Suspense fallback={<ActivityIndicator accessibilityLabel="Günlük açılıyor" style={{ flex: 1 }} />}>
    <SQLiteProvider databaseName="musfit.db" onInit={initializeJournal} useSuspense>
      <PreferencesProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="quick" options={{ presentation: 'modal' }} />
        </Stack>
      </PreferencesProvider>
    </SQLiteProvider>
  </Suspense>;
}
