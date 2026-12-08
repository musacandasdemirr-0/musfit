import { Tabs, useRouter } from 'expo-router';
import { Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
import { usePalette } from '../../src/components/ui';
import { dark } from '../../src/theme/palette';

const icons = {
  today: 'M3 12 12 4l9 8M5 11v9h14v-9M10 20v-5h4v5',
  meal: 'M5 3v6a3 3 0 0 0 6 0V3M8 3v18M18 3c-2 3-3 6-3 10h4M19 3v18',
  add: 'M12 5v14M5 12h14',
  activity: 'M3 12h4l3-7 4 14 3-7h4',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 6 0 0 1 16 0',
};

function Icon({ name, color }: { name: keyof typeof icons; color: string }) {
  return <Svg width={24} height={24} viewBox="0 0 24 24" accessible={false}>
    <Path d={icons[name]} stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </Svg>;
}

export default function Navigation() {
  const palette = usePalette();
  const router = useRouter();
  return <>
    <StatusBar style={palette === dark ? 'light' : 'dark'} />
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: palette.accent,
      tabBarInactiveTintColor: palette.muted, tabBarStyle: { backgroundColor: palette.surface, borderTopColor: palette.border } }}>
      <Tabs.Screen name="index" options={{ title: 'Bugün', tabBarIcon: ({ color }) => <Icon name="today" color={typeof color === "string" ? color : palette.muted} /> }} />
      <Tabs.Screen name="nutrition" options={{ title: 'Beslenme', tabBarIcon: ({ color }) => <Icon name="meal" color={typeof color === "string" ? color : palette.muted} /> }} />
      <Tabs.Screen name="action" options={{ title: 'Hızlı ekle', tabBarButton: () =>
        <Pressable accessibilityRole="button" accessibilityLabel="Hızlı ekle" onPress={() => router.push('/quick')}
          style={{ alignSelf: 'center', marginHorizontal: 5, width: 50, height: 50, borderRadius: 25,
            justifyContent: 'center', alignItems: 'center', backgroundColor: '#036FA3' }}>
          <Icon name="add" color="white" />
        </Pressable>,
      }} listeners={{ tabPress: (event) => event.preventDefault() }} />
      <Tabs.Screen name="activity" options={{ title: 'Aktivite', tabBarIcon: ({ color }) => <Icon name="activity" color={typeof color === "string" ? color : palette.muted} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil', tabBarIcon: ({ color }) => <Icon name="profile" color={typeof color === "string" ? color : palette.muted} /> }} />
    </Tabs>
  </>;
}
