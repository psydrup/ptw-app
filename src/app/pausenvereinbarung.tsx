import { useState } from 'react';

import { pausenvereinbarung as inhalt, teilen, texte } from '@/content';
import { SCHLUESSEL, textTeilen, useGespeichert } from '@/storage';
import { Button, Card, Screen, Text, TextFeld } from '@/ui';

type Vereinbarung = Record<string, string>;

/** Pausen-Vereinbarung festlegen; wird automatisch gespeichert. */
export default function PausenVereinbarungSeite() {
  const { wert, setzen, geladen } = useGespeichert<Vereinbarung>(SCHLUESSEL.pausenvereinbarung, {});
  const [kopiert, setKopiert] = useState(false);
  if (!geladen) return <Screen>{null}</Screen>;

  async function senden() {
    const text = [`*${inhalt.titel}*`, ...inhalt.felder.filter((f) => wert[f.id]).map((f) => `${f.titel}\n${wert[f.id]}`)].join('\n\n');
    setKopiert((await textTeilen(text)) === 'kopiert');
  }

  return (
    <Screen>
      {inhalt.einleitung.map((a) => (
        <Text key={a}>{a}</Text>
      ))}
      <Text art="klein" leise>
        {texte.autoGespeichert}
      </Text>
      <Card>
        {inhalt.felder.map((f) => (
          <TextFeld key={f.id} {...f} wert={wert[f.id] ?? ''} onAendern={(t) => setzen({ ...wert, [f.id]: t })} />
        ))}
      </Card>
      {inhalt.felder.some((f) => wert[f.id]) ? (
        <Button art="neben" titel={kopiert ? teilen.nachrichtKopiert : teilen.alsNachricht} onPress={senden} />
      ) : null}
    </Screen>
  );
}
