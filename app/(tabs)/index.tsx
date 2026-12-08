import { useCallback, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { Action, Card, Copy, Screen, usePalette } from '../../src/components/ui';
import { formatDay, offsetDay } from '../../src/database/calendar';
import { getActivity, getMeals, type Activity, type Meal } from '../../src/database/journal';
import { usePreferences } from '../../src/database/preferences';
import { useToday } from '../../src/database/useDay';
import { calorieProgress, sumNutrients } from '../../src/features/nutrition/metrics';
import { brand } from '../../src/theme/palette';

const number = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 });
const circleLength = 2 * Math.PI * 88;

export default function Today() {
  const colors = usePalette();
  const db = useSQLiteContext();
  const router = useRouter();
  const today = useToday();
  const [selected, setSelected] = useState<string | null>(null);
  const day = selected ?? today;
  const [journal, setJournal] = useState<{ day: string; reload: number; meals: Meal[]; activity: Activity[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  const { preferences, error } = usePreferences();

  useFocusEffect(useCallback(() => {
    let active = true;
    setFailed(false);
    Promise.all([getMeals(db, day), getActivity(db, day)]).then(([meals, activity]) => {
      if (active) setJournal({ day, reload, meals, activity });
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [db, day, reload]));

  const records = journal?.day === day && journal.reload === reload ? journal : null;
  const totals = sumNutrients(records?.meals ?? []);
  const target = preferences?.target ?? null;
  const progress = calorieProgress(totals.kcal, target);
  const water = records?.activity.filter((entry) => entry.kind === 'water').reduce((sum, entry) => sum + entry.amount, 0);
  const weight = records?.activity.find((entry) => entry.kind === 'weight')?.amount;

  return <Screen>
    <Text style={{ color: colors.accent, fontWeight: '900', letterSpacing: 2 }}>MUSFİT</Text>
    <View style={{ gap: 4 }}>
      <Copy variant="title">Bugün</Copy>
      <Copy variant="muted">{formatDay(day, { weekday: 'long', day: 'numeric', month: 'long' })}</Copy>
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
      {Array.from({ length: 7 }, (_, index) => offsetDay(today, index - 6)).map((date) =>
        <Pressable key={date} accessibilityRole="button" accessibilityState={{ selected: date === day }}
          accessibilityLabel={formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}
          onPress={() => setSelected(date === today ? null : date)}
          style={{ minWidth: 48, minHeight: 57, padding: 7, alignItems: 'center', justifyContent: 'center',
            borderRadius: 13, backgroundColor: date === day ? colors.tint : colors.surface }}>
          <Text style={{ color: colors.muted, fontSize: 12 }}>{formatDay(date, { weekday: 'short' })}</Text>
          <Text style={{ color: date === day ? colors.accent : colors.text, fontWeight: '800' }}>{Number(date.slice(-2))}</Text>
        </Pressable>)}
    </ScrollView>
    {day !== today && <Action label="Bugüne dön" onPress={() => setSelected(null)} />}
    {failed ? <Card><Copy>Günlük okunamadı.</Copy><Action label="Tekrar dene" onPress={() => setReload(reload + 1)} /></Card>
      : !records ? <Copy variant="muted">Günlük yükleniyor…</Copy> : <>
      <LinearGradient colors={[brand.ink, '#153248', '#101F2D']}
        style={{ borderRadius: 28, padding: 20, gap: 14, overflow: 'hidden' }}>
        <Text style={{ color: '#F8FAFC', fontWeight: '800', fontSize: 17 }}>Günlük kalori</Text>
        <View style={{ alignSelf: 'center', width: '100%', maxWidth: 220, minHeight: 220,
          justifyContent: 'center', alignItems: 'center', padding: 25 }}>
          <View pointerEvents="none" style={{ position: 'absolute', width: '100%', height: '100%' }}>
            <Svg width="100%" height="100%" viewBox="0 0 200 200" accessible={false}>
              <Circle cx={100} cy={100} r={88} stroke="#294459" strokeWidth={9} fill="none" />
              {progress.fraction > 0 && <G rotation={-90} origin="100, 100">
                <Circle cx={100} cy={100} r={88} fill="none" stroke={brand.sky} strokeWidth={9}
                  strokeLinecap="round" strokeDasharray={[circleLength, circleLength]}
                  strokeDashoffset={circleLength * (1 - progress.fraction)} />
              </G>}
            </Svg>
          </View>
          <Text style={{ color: '#F8FAFC', fontSize: 39, fontWeight: '800', fontVariant: ['tabular-nums'] }}
            adjustsFontSizeToFit numberOfLines={1}>{number.format(progress.remaining ?? totals.kcal)}</Text>
          <Text style={{ color: '#B5C9DA', textAlign: 'center' }}>{target === null ? 'Alınan kcal' : 'Kalan kcal'}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <Text style={{ color: '#E5F1FA' }}>Alınan · {number.format(totals.kcal)} kcal</Text>
          <Text style={{ color: '#E5F1FA' }}>Hedef · {target === null ? '—' : number.format(target) + ' kcal'}</Text>
        </View>
        {!!progress.over && <Text style={{ color: '#B5C9DA' }}>Hedefin {number.format(progress.over)} kcal üzerinde</Text>}
      </LinearGradient>
      {error ? <Copy>Tercihler yüklenemedi.</Copy> : !target && <Action label="Kalori hedefini ayarla" onPress={() => router.push('/profile')} />}
      <Copy variant="section">Makro besinler</Copy>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {([
          ['Protein', totals.protein, brand.protein], ['Karbonhidrat', totals.carbs, brand.carbs],
          ['Yağ', totals.fat, brand.fat],
        ] as const).map(([label, value, color]) => <View key={label} style={{ flexGrow: 1, flexBasis: 85 }}>
          <Card>
            <View style={{ width: 18, height: 3, backgroundColor: color, borderRadius: 3 }} />
            <Copy variant="muted">{label}</Copy>
            <Copy>{number.format(value)} g</Copy>
          </Card>
        </View>)}
      </View>
      <Copy variant="section">Günün kayıtları</Copy>
      <Card>
        <Copy>{records.meals.length} öğün · {number.format(water ?? 0)} ml su</Copy>
        {weight !== undefined && <Copy variant="muted">Son ölçüm · {number.format(weight)} kg</Copy>}
        {records.meals.map((meal) => <Copy key={meal.id} variant="muted">{meal.name} · {number.format(meal.kcal)} kcal</Copy>)}
        <Action primary label="Öğün ekle" onPress={() => router.push({ pathname: '/nutrition', params: { day, add: '1' } })} />
      </Card>
    </>}
  </Screen>;
}
