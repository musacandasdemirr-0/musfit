import { useCallback, useRef, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { Action, Card, Copy, decimal, Field, Screen } from '../../src/components/ui';
import { formatDay } from '../../src/database/calendar';
import { addMeal, getMeals, type Meal } from '../../src/database/journal';
import { useToday } from '../../src/database/useDay';
import { portion } from '../../src/features/nutrition/metrics';

const fields = [
  ['grams', 'Porsiyon (g)'],
  ['kcal', 'Enerji (kcal / 100 g)'],
  ['protein', 'Protein (g / 100 g)'],
  ['carbs', 'Karbonhidrat (g / 100 g)'],
  ['fat', 'Yağ (g / 100 g)'],
] as const;
const initial = { name: '', grams: '100', kcal: '', protein: '', carbs: '', fat: '' };

export default function Nutrition() {
  const db = useSQLiteContext();
  const today = useToday();
  const params = useLocalSearchParams<{ day?: string; add?: string }>();
  const givenDay = typeof params.day === 'string' ? params.day : '';
  const parsed = new Date(`${givenDay}T12:00:00Z`);
  const day = /^\d{4}-\d{2}-\d{2}$/.test(givenDay) && Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === givenDay && givenDay <= today ? givenDay : today;
  const [form, setForm] = useState(initial);
  const [search, setSearch] = useState('');
  const router = useRouter();
  const [manualAdd, setManualAdd] = useState(false);
  const adding = manualAdd || params.add === '1';
  function closeForm() {
    setManualAdd(false);
    if (params.add === '1') router.setParams({ add: '0' });
  }
  const [records, setRecords] = useState<{ day: string; revision: number; meals: Meal[] } | null>(null);
  const [notice, setNotice] = useState('');
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const locked = useRef(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    setFailed(false);
    getMeals(db, day).then((meals) => { if (active) setRecords({ day, revision, meals }); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [db, day, revision]));

  async function save() {
    if (locked.current) return;
    const { name } = form;
    const [grams, kcal, protein, carbs, fat] = fields.map(([key]) => decimal(form[key])) as
      [number, number, number, number, number];
    if (!name.trim() || !Number.isFinite(grams) || grams <= 0 || grams > 10000 ||
        !Number.isFinite(kcal) || kcal < 0 || kcal > 1000 ||
        [protein, carbs, fat].some((value) => !Number.isFinite(value) || value < 0 || value > 100)) {
      setNotice('Yemek adını ve etiket değerlerini kontrol et. Ondalık değerlerde virgül kullanabilirsin.');
      return;
    }
    locked.current = true;
    setSaving(true);
    try {
      await addMeal(db, day, { name: name.trim(), grams, ...portion({ kcal, protein, carbs, fat }, grams) });
      setRevision((value) => value + 1);
      setNotice('Öğün kaydedildi.');
      setForm(initial);
      setSearch('');
      closeForm();
    } catch {
      setNotice('Öğün kaydedilemedi. Tekrar dene.');
    } finally {
      locked.current = false;
      setSaving(false);
    }
  }

  const meals = records?.day === day && records.revision === revision ? records.meals : null;
  const shown = meals?.filter((meal) => meal.name.toLocaleLowerCase('tr-TR').includes(search.trim().toLocaleLowerCase('tr-TR')));
  return <Screen>
    <Copy variant="title">Beslenme</Copy>
    <Copy variant="muted">{formatDay(day, { weekday: 'long', day: 'numeric', month: 'long' })}</Copy>
    {!adding ? <Action primary label="Öğün ekle" onPress={() => { setNotice(''); setManualAdd(true); }} /> :
      <Card>
        <Copy variant="section">Etiketten öğün ekle</Copy>
        <Copy variant="muted">Porsiyonu tart. Enerji ve makrolar için etiketin 100 g sütununu kullan.</Copy>
        <Field label="Yemek adı" value={form.name} maxLength={100} editable={!saving}
          onChangeText={(name) => setForm((current) => ({ ...current, name }))} />
        {fields.map(([key, label]) => <Field key={key} label={label} value={form[key]} keyboardType="decimal-pad"
          editable={!saving} maxLength={10} onChangeText={(value) => setForm((current) => ({ ...current, [key]: value }))} />)}
        <Action primary disabled={saving} label={saving ? 'Kaydediliyor…' : 'Kaydet'} onPress={() => void save()} />
        <Action disabled={saving} label="Vazgeç" onPress={() => { closeForm(); setNotice(''); setForm(initial); }} />
      </Card>}
    {!!notice && <Copy>{notice}</Copy>}
    <Copy variant="section">Öğün günlüğü</Copy>
    {failed ? <Card><Copy>Öğünler okunamadı.</Copy><Action label="Tekrar dene" onPress={() => setRevision(revision + 1)} /></Card>
      : !shown ? <Copy variant="muted">Öğünler yükleniyor…</Copy>
      : !meals?.length ? <Copy variant="muted">Bu gün için öğün kaydı bulunmuyor.</Copy>
      : <>
        <Field label="Günlükte ara" value={search} onChangeText={setSearch} />
        {shown.length === 0 && <Copy variant="muted">Eşleşen öğün bulunamadı.</Copy>}
        {shown.map((item) => <Card key={item.id}>
          <Copy>{item.name}</Copy>
          <Copy variant="muted">{item.grams.toLocaleString('tr-TR')} g · {Math.round(item.kcal).toLocaleString('tr-TR')} kcal</Copy>
        </Card>)}
      </>}
  </Screen>;
}
