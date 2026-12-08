import { useRef, useState } from 'react';
import { Action, Card, Copy, decimal, Field, Screen } from '../../src/components/ui';
import type { Preferences } from '../../src/database/journal';
import { usePreferences } from '../../src/database/preferences';

const themes = [['system', 'Sistem'], ['light', 'Açık'], ['dark', 'Koyu']] as const;

export default function Profile() {
  const { preferences, error, save } = usePreferences();
  const [targetDraft, setTarget] = useState<string | null>(null);
  const [themeDraft, setTheme] = useState<Preferences['theme'] | null>(null);
  const target = targetDraft ?? String(preferences?.target ?? '');
  const theme = themeDraft ?? preferences?.theme ?? 'system';
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const locked = useRef(false);

  async function apply() {
    if (!preferences || locked.current) return;
    const value = target.trim() ? decimal(target) : null;
    if (value !== null && (!Number.isFinite(value) || value <= 0 || value > 20000)) {
      setNotice('Pozitif bir hedef gir veya alanı boş bırak.');
      return;
    }
    locked.current = true;
    setSaving(true);
    try {
      await save({ target: value, theme });
      setTarget(null);
      setTheme(null);
      setNotice('Tercihler kaydedildi.');
    } catch {
      setNotice('Tercihler kaydedilemedi. Tekrar dene.');
    } finally {
      setSaving(false);
      locked.current = false;
    }
  }

  const disabled = !preferences || saving;
  return <Screen>
    <Copy variant="title">Profil</Copy>
    <Copy variant="muted">Yerel günlük · Kayıtlar bu cihazda tutulur.</Copy>
    <Card>
      <Copy variant="section">Günlük hedef</Copy>
      <Copy variant="muted">Varsa kendi belirlediğin hedefi gir. Hedefsiz takip için alanı boş bırak.</Copy>
      <Field label="Kalori hedefi (kcal)" value={target} onChangeText={setTarget} keyboardType="decimal-pad"
        maxLength={8} editable={!disabled} />
    </Card>
    <Card>
      <Copy variant="section">Görünüm</Copy>
      {themes.map(([key, label]) => <Action key={key} label={theme === key ? `${label} · seçili` : label}
        primary={theme === key} onPress={() => setTheme(key)} disabled={disabled} />)}
    </Card>
    {error && <Copy>Tercihler okunamadı. Uygulamayı yeniden aç.</Copy>}
    <Action primary disabled={disabled} label={saving ? 'Kaydediliyor…' : 'Tercihleri kaydet'} onPress={() => void apply()} />
    {!!notice && <Copy>{notice}</Copy>}
  </Screen>;
}
