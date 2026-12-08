import { useCallback, useState } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { istanbulDay } from './calendar';

export function useToday() {
  const [today, setToday] = useState(istanbulDay);
  useFocusEffect(useCallback(() => {
    const update = () => setToday(istanbulDay());
    update();
    const interval = setInterval(update, 30_000);
    const listener = AppState.addEventListener('change', update);
    return () => {
      clearInterval(interval);
      listener.remove();
    };
  }, []));
  return today;
}
