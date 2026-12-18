import { useState } from 'react';

import { atmenZuZweit as inhalt } from '@/content';
import { farben } from '@/design';
import { mmss, useCountdown } from '@/logik/useCountdown';
import { aktivitaetMerken } from '@/storage';
import { Atemkreis, Button, Card, Screen, Text } from '@/ui';

const DAUER = 2 * 60 * 1000;

/** Zwei Minuten gemeinsam atmen, Rhythmus 4 ein / 6 aus. */
export default function AtmenSeite() {
  const [ende, setEnde] = useState<number | null>(null);
  const { rest } = useCountdown(ende);
  const laeuft = ende !== null && rest > 0;
  const fertig = ende !== null && rest === 0;

  function starten() {
    setEnde(Date.now() + DAUER);
    aktivitaetMerken('atmen');
  }

  return (
    <Screen>
      {!laeuft ? (
        <>
          <Text>{inhalt.einleitung}</Text>
          <Card>
            {inhalt.schritte.map((s) => (
              <Text key={s}>· {s}</Text>
            ))}
          </Card>
        </>
      ) : null}
      {laeuft ? (
        <>
          <Atemkreis ein={4} aus={6} textEin={inhalt.einatmen} textAus={inhalt.ausatmen} />
          <Text art="untertitel" farbe={farben.akzent} style={{ textAlign: 'center' }}>
            {mmss(rest)}
          </Text>
        </>
      ) : null}
      {fertig ? (
        <Card gedaempft>
          <Text art="textFett">{inhalt.fertig}</Text>
        </Card>
      ) : null}
      {!laeuft ? <Button titel={fertig ? inhalt.nochmal : inhalt.starten} onPress={starten} /> : null}
    </Screen>
  );
}
