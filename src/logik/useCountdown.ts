import { useEffect, useState } from 'react';

/** Restsekunden bis `ende` (Zeitstempel in ms), aktualisiert jede Viertelsekunde. */
export function useCountdown(ende: number | null) {
  const [jetzt, setJetzt] = useState(() => Date.now());
  useEffect(() => {
    if (ende === null) return;
    const t = setInterval(() => setJetzt(Date.now()), 250);
    return () => clearInterval(t);
  }, [ende]);
  if (ende === null) return { rest: 0, jetzt };
  return { rest: Math.max(0, Math.ceil((ende - jetzt) / 1000)), jetzt };
}

export const mmss = (sek: number) =>
  `${Math.floor(sek / 60)}:${String(sek % 60).padStart(2, '0')}`;
