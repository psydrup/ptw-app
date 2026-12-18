import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { gegengiftKarte as inhalt } from '@/content';
import { abstand, farben, radius } from '@/design';
import {
  leereGebrauchsanweisung,
  themaVervollstaendigen,
  type Gebrauchsanweisung,
} from '@/logik/gebrauchsanweisung';
import type { GeteiltesPaket } from '@/logik/teilen';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Chips, Screen, Text } from '@/ui';

type Wer = 'ich' | 'anderer';
type Eintrag = { kernsatz: string; gegengift: string; wie: string };

/** Herzstück im Konflikt: eigene Kernsätze mit Gegengift und die des anderen, groß zeigbar. */
export default function GegengiftSeite() {
  const router = useRouter();
  const { wert: g, geladen } = useGespeichert<Gebrauchsanweisung>(SCHLUESSEL.gebrauchsanweisung, leereGebrauchsanweisung);
  const { wert: paket } = useGespeichert<GeteiltesPaket | null>(SCHLUESSEL.vomAnderen, null);
  const [wer, setWer] = useState<Wer>('ich');
  const [gross, setGross] = useState<number | null>(null);

  if (!geladen) return <Screen>{null}</Screen>;
  const name = paket?.n || inhalt.tabAnderer;
  const eigene: Eintrag[] = (g.themen ?? [])
    .map(themaVervollstaendigen)
    .filter((t) => t.kernsatz && t.gegengift)
    .map((t) => ({ kernsatz: t.kernsatz, gegengift: t.gegengift, wie: t.gegengiftWie }));
  const fremde: Eintrag[] = (paket?.k ?? []).filter((k) => k.s && k.g).map((k) => ({ kernsatz: k.s, gegengift: k.g, wie: k.w }));
  const liste = wer === 'ich' ? eigene : fremde;
  const thema = gross !== null ? liste[gross] : undefined;
  const label = (t: string) => t.replace('{name}', name);

  if (thema) {
    return (
      <Screen>
        <View style={[styles.karte, wer === 'anderer' && styles.karteAnderer]}>
          <Text art="klein" farbe={farben.akzentText}>
            {wer === 'ich' ? inhalt.themaLabel : label(inhalt.themaLabelAnderer)}
          </Text>
          <Text art="untertitel" farbe={farben.akzentText}>
            {thema.kernsatz}
          </Text>
          <View style={styles.trenner} />
          <Text art="klein" farbe={farben.akzentText}>
            {wer === 'ich' ? inhalt.hilftLabel : label(inhalt.hilftLabelAnderer)}
          </Text>
          <Text art="titel" farbe={farben.akzentText}>
            {thema.gegengift}
          </Text>
          {thema.wie ? (
            <>
              <Text art="klein" farbe={farben.akzentText}>
                {inhalt.wieLabel}
              </Text>
              <Text farbe={farben.akzentText}>{thema.wie}</Text>
            </>
          ) : null}
        </View>
        <Button art="neben" titel={inhalt.zurueck} onPress={() => setGross(null)} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text leise>{inhalt.einleitung}</Text>
      <Chips
        nebeneinander
        optionen={[
          { id: 'ich', name: inhalt.tabIch },
          { id: 'anderer', name: paket?.n || inhalt.tabAnderer },
        ]}
        gewaehlt={[wer]}
        onUmschalten={(id) => setWer(id as Wer)}
      />
      {liste.length === 0 ? (
        <Card gedaempft>
          <Text>{wer === 'ich' ? inhalt.leer : inhalt.leerAnderer}</Text>
          {wer === 'ich' ? (
            <Button art="neben" titel={inhalt.zurGebrauchsanweisung} onPress={() => router.push('/gebrauchsanweisung')} />
          ) : null}
        </Card>
      ) : null}
      {liste.map((t, i) => (
        <Pressable key={i} accessibilityRole="button" accessibilityHint={inhalt.antippen} onPress={() => setGross(i)}>
          <View style={styles.zeile}>
            <Text art="textFett">{t.kernsatz}</Text>
            <Text farbe={farben.akzent}>→ {t.gegengift}</Text>
            {t.wie ? (
              <Text art="klein" leise>
                {t.wie}
              </Text>
            ) : null}
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  karte: {
    backgroundColor: farben.akzent,
    borderRadius: radius.l,
    padding: abstand.xl,
    gap: abstand.s,
    minHeight: 360,
    justifyContent: 'center',
  },
  karteAnderer: { backgroundColor: farben.text },
  trenner: { height: 1, backgroundColor: farben.akzentText, opacity: 0.4, marginVertical: abstand.m },
  zeile: {
    backgroundColor: farben.flaeche,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: farben.rand,
    padding: abstand.m,
    gap: 2,
  },
});
