import { useState } from 'react';

import { anerkennung as inhalt, teilen, type AktivitaetArt } from '@/content';
import { farben } from '@/design';
import { imMonat, SCHLUESSEL, textTeilen, useGespeichert, type Aktivitaet } from '@/storage';

import { Button } from './Button';
import { Card } from './Card';
import { Text } from './Text';

/** Sanfte Anerkennung: was ihr diesen Monat füreinander getan habt, teilbar. */
export function Anerkennung() {
  const { wert } = useGespeichert<Aktivitaet[]>(SCHLUESSEL.aktivitaeten, []);
  const [kopiert, setKopiert] = useState(false);
  const zaehler = imMonat(wert);
  const zeilen = (Object.keys(inhalt.zeilen) as AktivitaetArt[])
    .filter((a) => zaehler[a])
    .map((a) => inhalt.zeilen[a].replace('{n}', String(zaehler[a])));

  async function senden() {
    setKopiert((await textTeilen([`*${inhalt.titel}*`, ...zeilen, inhalt.schluss].join('\n'))) === 'kopiert');
  }

  return (
    <Card>
      <Text art="etikett" farbe={farben.akzent}>
        {inhalt.titel}
      </Text>
      {zeilen.length === 0 ? (
        <Text leise>{inhalt.leer}</Text>
      ) : (
        <>
          {zeilen.map((z) => (
            <Text key={z} art="textFett">
              {z}
            </Text>
          ))}
          <Text leise>{inhalt.schluss}</Text>
          <Button art="neben" titel={kopiert ? teilen.nachrichtKopiert : teilen.alsNachricht} onPress={senden} />
        </>
      )}
    </Card>
  );
}
