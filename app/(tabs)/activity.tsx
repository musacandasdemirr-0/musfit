import { useCallback, useRef, useState } from 'react';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { Action, Card, Copy, decimal, Field, Screen } from '../../src/components/ui';
import { getActivity, type Activity, type ActivityKind } from '../../src/database/journal';
import { useToday } from '../../src/database/useDay';

export default function ActivityScreen() {
  const db = useSQLiteContext();
  const day = useToday();
  const params = useLocalSearchParams<{ kind?: string }>();
  const [selection, setSelection] = useState<{ source: string | undefined; kind: ActivityKind } | null>(null);
  const kind = selection && selection.source === params.kind ? selection.kind : params.kind === 'weight' ? 'weight' : 'water';
  const [amount, setAmount] = useState('');
  const [entries, setEntries] = useState<{ day: string; revision: number; records: Activity[] } | null>(null);
  const [notice, setNotice] = useState('');
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const locked = useRef(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    setFailed(false);
    getActivity(db, day).then((records) => { if (active) setEntries({ day, revision, records }); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [db, day, revision]));

  function choose(value: ActivityKind) {
    setSelection({ source: params.kind, kind: value });
    setAmount('');
    setNotice('');
  }

  async function save() {
    if (locked.current) return;
    const value = decimal(amount);
    if (!Number.isFinite(value) || value <= 0 || value > (kind === 'water' ? 10000 : 700)) {
      setNotice('Geçerli bir ölçüm gir.');
      return;
    }
    locked.current = true;
    setSaving(true);
    try {
      await db.runAsync('INSERT INTO activity (day,kind,amount) VALUES (?,?,?)', day, kind, value);
      setAmount('');
      setRevision((current) => current + 1);
      setNotice('Ölçüm kaydedildi.');
    } catch {
      setNotice('Ölçüm kaydedilemedi. Tekrar dene.');
    } finally {
      locked.current = false;
      setSaving(false);
    }
  }

  const records = entries?.day === day && entries.revision === revision ? entries.records : null;
  return <Screen>
    <Copy variant="title">Aktivite</Copy>
    <Card>
      <Copy variant="section">{kind === 'water' ? 'Su kaydı' : 'Kilo kaydı'}</Copy>
      <Action disabled={saving} label={kind === 'water' ? 'Kilo kaydına geç' : 'Su kaydına geç'}
        onPress={() => choose(kind === 'water' ? 'weight' : 'water')} />
      <Field label={kind === 'water' ? 'Su (ml)' : 'Kilo (kg)'} value={amount} onChangeText={setAmount}
        keyboardType="decimal-pad" maxLength={10} editable={!saving} />
      <Action primary disabled={saving} label={saving ? 'Kaydediliyor…' : 'Kaydet'} onPress={() => void save()} />
      {!!notice && <Copy>{notice}</Copy>}
    </Card>
    <Copy variant="section">Bugünkü ölçümler</Copy>
    {failed ? <Action label="Ölçümleri tekrar yükle" onPress={() => setRevision(revision + 1)} />
      : !records ? <Copy variant="muted">Ölçümler yükleniyor…</Copy>
      : records.length === 0 ? <Copy variant="muted">Bugün henüz ölçüm eklenmedi.</Copy>
      : records.map((entry) => <Card key={entry.id}>
        <Copy>{entry.kind === 'water' ? 'Su' : 'Kilo'}</Copy>
        <Copy variant="muted">{entry.amount.toLocaleString('tr-TR')} {entry.kind === 'water' ? 'ml' : 'kg'}</Copy>
      </Card>)}
  </Screen>;
}
