import { useRouter } from 'expo-router';
import { Action, Copy, Screen } from '../src/components/ui';

export default function QuickAdd() {
  const router = useRouter();
  return <Screen>
    <Copy variant="title">Hızlı ekle</Copy>
    <Action primary label="Öğün ekle" onPress={() => router.replace({ pathname: '/nutrition', params: { add: '1' } })} />
    <Action label="Su ekle" onPress={() => router.replace({ pathname: '/activity', params: { kind: 'water' } })} />
    <Action label="Kilo ekle" onPress={() => router.replace({ pathname: '/activity', params: { kind: 'weight' } })} />
    <Action label="Kapat" onPress={() => router.canGoBack() ? router.back() : router.replace('/')} />
  </Screen>;
}
