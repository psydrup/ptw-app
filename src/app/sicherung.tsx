import { useRouter } from 'expo-router';
import { useState } from 'react';

import { sicherung as inhalt } from '@/content';
import { farben } from '@/design';
import { glockeAuffrischen } from '@/logik/glockeAuffrischen';
import {
  allesLoeschen,
  dateiFunktionenVerfuegbar,
  istSicherung,
  sicherungEinspielen,
  sicherungErstellen,
  textAlsDateiSpeichern,
  textDateiOeffnen,
} from '@/storage';
import { Button, Card, Screen, Text } from '@/ui';

/** Sicherung als Datei, Einspielen und Löschen aller Einträge. */
export default function SicherungSeite() {
  const router = useRouter();
  const [meldung, setMeldung] = useState<{ text: string; fehler?: boolean } | null>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  async function speichern() {
    const s = await sicherungErstellen();
    const tag = s.erstellt.slice(0, 10);
    textAlsDateiSpeichern(`${inhalt.dateiname}-${tag}.json`, JSON.stringify(s, null, 2));
  }

  async function einspielen() {
    const text = await textDateiOeffnen();
    if (text === null) return;
    try {
      const daten: unknown = JSON.parse(text);
      if (!istSicherung(daten)) throw new Error();
      const anzahl = await sicherungEinspielen(daten);
      glockeAuffrischen().catch(() => undefined);
      setMeldung({ text: inhalt.einspielenErfolg.replace('{anzahl}', String(anzahl)) });
    } catch {
      setMeldung({ text: inhalt.einspielenFehler, fehler: true });
    }
  }

  async function loeschen() {
    if (!loeschenGefragt) return setLoeschenGefragt(true);
    await allesLoeschen();
    glockeAuffrischen().catch(() => undefined);
    setLoeschenGefragt(false);
    router.replace('/willkommen');
  }

  return (
    <Screen>
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.einleitung.map((absatz) => (
        <Text key={absatz}>{absatz}</Text>
      ))}
      {meldung && (
        <Card gedaempft>
          <Text art="textFett" farbe={meldung.fehler ? farben.hilfe : farben.akzent}>
            {meldung.text}
          </Text>
        </Card>
      )}
      {!dateiFunktionenVerfuegbar && (
        <Card gedaempft>
          <Text>{inhalt.nichtVerfuegbar}</Text>
        </Card>
      )}
      {dateiFunktionenVerfuegbar && (
        <>
          <Card>
            <Text art="untertitel">{inhalt.speichernTitel}</Text>
            <Text leise>{inhalt.speichernText}</Text>
            <Button titel={inhalt.speichernKnopf} onPress={speichern} />
          </Card>
          <Card>
            <Text art="untertitel">{inhalt.einspielenTitel}</Text>
            <Text leise>{inhalt.einspielenText}</Text>
            <Button art="neben" titel={inhalt.einspielenKnopf} onPress={einspielen} />
          </Card>
        </>
      )}
      <Card>
        <Text art="untertitel">{inhalt.loeschenTitel}</Text>
        <Text leise>{inhalt.loeschenText}</Text>
        <Button
          art="neben"
          titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschenKnopf}
          onPress={loeschen}
        />
      </Card>
    </Screen>
  );
}
