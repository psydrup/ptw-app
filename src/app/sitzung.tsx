import { useState } from 'react';

import { sitzung as inhalt, texte } from '@/content';
import { farben } from '@/design';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Screen, Text, TextFeld } from '@/ui';

type Vorbereitung = { ansprechen: string; mitnahme: string };
const leer: Vorbereitung = { ansprechen: '', mitnahme: '' };

/** Vorbereitung auf die nächste Sitzung; nur der aktuelle Stand wird gespeichert. */
export default function SitzungSeite() {
  const { wert, setzen, geladen } = useGespeichert<Vorbereitung>(SCHLUESSEL.sitzung, leer);
  const [leerenGefragt, setLeerenGefragt] = useState(false);
  if (!geladen) return <Screen>{null}</Screen>;

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Card>
        <TextFeld {...inhalt.ansprechen} wert={wert.ansprechen} onAendern={(ansprechen) => setzen({ ...wert, ansprechen })} />
      </Card>
      <Card>
        <TextFeld {...inhalt.mitnahme} wert={wert.mitnahme} onAendern={(mitnahme) => setzen({ ...wert, mitnahme })} />
      </Card>
      <Card gedaempft>
        <Text art="textFett">{inhalt.nachher}</Text>
        <Text farbe={farben.akzent}>{inhalt.nachherText}</Text>
      </Card>
      <Text art="klein" leise>
        {texte.autoGespeichert}
      </Text>
      <Button
        art="neben"
        titel={leerenGefragt ? inhalt.leerenBestaetigen : inhalt.leeren}
        onPress={() => (leerenGefragt ? setzen(leer).then(() => setLeerenGefragt(false)) : setLeerenGefragt(true))}
      />
    </Screen>
  );
}
