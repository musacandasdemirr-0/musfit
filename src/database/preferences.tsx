import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { getPreferences, type Preferences } from './journal';

type PreferencesContextValue = {
  preferences: Preferences | null;
  error: boolean;
  save: (value: Preferences) => Promise<void>;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: PropsWithChildren) {
  const db = useSQLiteContext();
  const [preferences, setPreferences] = useState<Preferences | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    getPreferences(db).then((value) => {
      if (active) {
        setPreferences(value);
        setError(value === null);
      }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [db]);

  async function save(value: Preferences) {
    await db.runAsync('UPDATE preferences SET target = ?, theme = ? WHERE id = 1', value.target, value.theme);
    setPreferences(value);
    setError(false);
  }

  return <PreferencesContext.Provider value={{ preferences, error, save }}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('PreferencesProvider eksik');
  return context;
}
