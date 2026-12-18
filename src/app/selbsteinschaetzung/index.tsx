import { useRouter } from 'expo-router';
import { useState } from 'react';

import { selbsteinschaetzung as inhalt } from '@/content';
import type { Einschaetzung } from '@/logik/selbsteinschaetzung';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Grafik, Screen, Text } from '@/ui';

const datumFormat = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short' });

/** Einstieg: Erklärung, Start und bisherige Ergebnisse. */
export default function SelbsteinschaetzungStart() {
  const router = useRouter();
  const { wert: verlauf, setzen } = useGespeichert<Einschaetzung[]>(SCHLUESSEL.selbsteinschaetzungen, []);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  async function loeschen() {
    if (!loeschenGefragt) return setLoeschenGefragt(true);
    await setzen([]);
    setLoeschenGefragt(false);
  }

  const neuesteZuerst = [...verlauf].reverse();

  return (
    <Screen>
      <Grafik id="modul-selbsteinschaetzung" hoehe={140} />
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.einleitung.map((absatz) => (
        <Text key={absatz}>{absatz}</Text>
      ))}
      <Card gedaempft>
        <Text art="klein" leise>
          {inhalt.hinweis}
        </Text>
      </Card>
      <Button
        titel={verlauf.length > 0 ? inhalt.wiederholen : inhalt.starten}
        onPress={() => router.push('/selbsteinschaetzung/fragen')}
      />

      <Text art="untertitel">{inhalt.verlaufTitel}</Text>
      {neuesteZuerst.length === 0 && <Text leise>{inhalt.verlaufLeer}</Text>}
      {neuesteZuerst.map((e) => (
        <Card
          key={e.datum}
          href={{ pathname: '/selbsteinschaetzung/ergebnis', params: { datum: e.datum } }}>
          <Text art="textFett">{datumFormat.format(new Date(e.datum))}</Text>
          <Text leise>
            {inhalt.stile.map((s) => `${s.name} ${e.anteile[s.id]} %`).join('  ·  ')}
          </Text>
        </Card>
      ))}
      {verlauf.length > 0 && (
        <Button
          art="neben"
          titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen}
          onPress={loeschen}
        />
      )}
    </Screen>
  );
}
