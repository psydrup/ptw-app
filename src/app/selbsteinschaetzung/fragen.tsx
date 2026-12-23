import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { selbsteinschaetzung as inhalt } from '@/content';
import { abstand } from '@/design';
import { auswerten, type Antworten, type Einschaetzung } from '@/logik/selbsteinschaetzung';
import { lesen, SCHLUESSEL, schreiben } from '@/storage';
import { Auswahl, Balken, Button, Card, Screen, Text } from '@/ui';

/** Eine Aussage pro Bildschirm. Am Ende wird gespeichert und das Ergebnis gezeigt. */
export default function SelbsteinschaetzungFragen() {
  const router = useRouter();
  const [nr, setNr] = useState(0);
  const [antworten, setAntworten] = useState<Antworten>({});
  const [speichert, setSpeichert] = useState(false);

  const gesamt = inhalt.aussagen.length;
  const aussage = inhalt.aussagen[nr];
  const gewaehlt = antworten[aussage.id];
  const letzte = nr === gesamt - 1;

  async function abschliessen(alle: Antworten) {
    setSpeichert(true);
    const eintrag: Einschaetzung = {
      datum: new Date().toISOString(),
      anteile: auswerten(inhalt.aussagen, alle),
      antworten: alle,
    };
    const bisher = (await lesen<Einschaetzung[]>(SCHLUESSEL.selbsteinschaetzungen)) ?? [];
    await schreiben(SCHLUESSEL.selbsteinschaetzungen, [...bisher, eintrag]);
    router.replace({ pathname: '/selbsteinschaetzung/ergebnis', params: { datum: eintrag.datum } });
  }

  function waehlen(wert: number) {
    const neu = { ...antworten, [aussage.id]: wert };
    setAntworten(neu);
    // Nach kurzer Pause automatisch weiter, damit man sieht, was gewählt wurde. Doppeltes Tippen überspringt nichts.
    if (!letzte) setTimeout(() => setNr((n) => (n === nr ? n + 1 : n)), 250);
  }

  const fortschritt = Math.round((Object.keys(antworten).length / gesamt) * 100);

  return (
    <Screen>
      <Balken
        beschriftung={inhalt.frageVon.replace('{nr}', String(nr + 1)).replace('{gesamt}', String(gesamt))}
        prozent={fortschritt}
      />
      <Card>
        <Text art="untertitel">{aussage.text}</Text>
      </Card>
      <Auswahl optionen={inhalt.skala} gewaehlt={gewaehlt} onWahl={waehlen} />
      <View style={styles.knoepfe}>
        {nr > 0 && <Button art="neben" titel={inhalt.zurueck} onPress={() => setNr(nr - 1)} />}
        {!letzte && gewaehlt !== undefined && (
          <Button titel={inhalt.weiter} onPress={() => setNr(nr + 1)} />
        )}
        {letzte && gewaehlt !== undefined && !speichert && (
          <Button titel={inhalt.ergebnisZeigen} onPress={() => abschliessen(antworten)} />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
