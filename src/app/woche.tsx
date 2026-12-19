import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { woche as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import { tagSchluessel, verlaufLesen, type Verlauf } from '@/storage';
import { Button, Card, Grafik, Screen, Text } from '@/ui';

/** Montag der Woche, `versatz` Wochen von heute aus. */
function wochenTage(versatz: number): Date[] {
  const heute = new Date();
  const montag = new Date(heute.getFullYear(), heute.getMonth(), heute.getDate() - ((heute.getDay() + 6) % 7) + versatz * 7);
  return Array.from({ length: 7 }, (_, i) => new Date(montag.getFullYear(), montag.getMonth(), montag.getDate() + i));
}

const kurzDatum = (d: Date) => `${d.getDate()}.${d.getMonth() + 1}.`;

/** Zeitlinie je Woche: Symbole für das, was an einem Tag gemacht wurde. Keine Inhalte, keine Werte, keine Sitzungen. */
export default function WocheSeite() {
  const [verlauf, setVerlauf] = useState<Verlauf>({});
  const [versatz, setVersatz] = useState(0);
  const [gewaehlt, setGewaehlt] = useState<{ tag: string; art: string } | null>(null);

  useFocusEffect(
    useCallback(() => {
      verlaufLesen().then(setVerlauf);
    }, []),
  );

  const tage = wochenTage(versatz);
  const leer = tage.every((d) => !(verlauf[tagSchluessel(d)] ?? []).length);
  const auswahl = gewaehlt ? inhalt.arten[gewaehlt.art] : null;

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <View style={styles.wochenwahl}>
        <Button art="neben" titel={inhalt.vorherige} onPress={() => (setVersatz(versatz - 1), setGewaehlt(null))} />
        {versatz < 0 ? <Button art="neben" titel={inhalt.naechste} onPress={() => (setVersatz(versatz + 1), setGewaehlt(null))} /> : null}
      </View>
      <Text art="untertitel">{versatz === 0 ? inhalt.dieseWoche : `${kurzDatum(tage[0])} – ${kurzDatum(tage[6])}`}</Text>
      <Card>
        {tage.map((d, i) => {
          const tag = tagSchluessel(d);
          const arten = (verlauf[tag] ?? []).filter((a) => inhalt.arten[a]);
          return (
            <View key={tag} style={styles.tag}>
              <View style={styles.datum}>
                <Text art="textFett">{inhalt.wochentage[i]}</Text>
                <Text art="klein" leise>
                  {kurzDatum(d)}
                </Text>
              </View>
              <View style={styles.symbole}>
                {arten.length === 0 ? <Text leise>{inhalt.leerTag}</Text> : null}
                {arten.map((a) => {
                  const aktiv = gewaehlt?.tag === tag && gewaehlt.art === a;
                  return (
                    <Pressable
                      key={a}
                      accessibilityRole="button"
                      accessibilityLabel={inhalt.arten[a].titel}
                      onPress={() => setGewaehlt(aktiv ? null : { tag, art: a })}
                      style={[styles.symbol, aktiv && styles.symbolAktiv]}>
                      <Grafik id={inhalt.arten[a].grafik} groesse="kachel" einfarbig />
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        })}
      </Card>
      {leer ? <Text leise>{inhalt.leerWoche}</Text> : null}
      {auswahl && gewaehlt ? (
        <Card gedaempft>
          <Text art="klein" leise>
            {inhalt.wochentage[(new Date(gewaehlt.tag + 'T12:00').getDay() + 6) % 7]}, {kurzDatum(new Date(gewaehlt.tag + 'T12:00'))}
          </Text>
          <Text art="untertitel">{auswahl.titel}</Text>
          <Button titel={inhalt.oeffnen} onPress={() => router.push(auswahl.pfad as never)} />
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  wochenwahl: { flexDirection: 'row', justifyContent: 'space-between', gap: abstand.m },
  tag: { flexDirection: 'row', alignItems: 'center', gap: abstand.m, paddingVertical: abstand.xs },
  datum: { width: 48 },
  symbole: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: abstand.s, alignItems: 'center', minHeight: 44 },
  symbol: { borderRadius: 26, padding: 2, borderWidth: 2, borderColor: 'transparent' },
  symbolAktiv: { borderColor: farben.akzent },
});
