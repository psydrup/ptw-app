import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { lesen, schreiben } from './speicher';

/**
 * Liest einen gespeicherten Wert und hält ihn im Zustand.
 * `geladen` ist false, solange der Speicher noch gelesen wird.
 * Der Wert wird neu gelesen, sobald die Seite wieder sichtbar wird.
 */
export function useGespeichert<T>(schluessel: string, standard: T) {
  const [wert, setWert] = useState<T>(standard);
  const [geladen, setGeladen] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let aktiv = true;
      lesen<T>(schluessel).then((gelesen) => {
        if (!aktiv) return;
        if (gelesen !== null) setWert(gelesen);
        setGeladen(true);
      });
      return () => {
        aktiv = false;
      };
    }, [schluessel]),
  );

  const setzen = useCallback(
    async (neu: T) => {
      setWert(neu);
      await schreiben(schluessel, neu);
    },
    [schluessel],
  );

  return { wert, setzen, geladen };
}
