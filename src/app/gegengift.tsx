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
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Screen, Text } from '@/ui';

type Eintrag = { kernsatz: string; gegengift: string; wie: string };

/** Eigene Kernsätze mit Gegengift, groß zeigbar. */
export default function GegengiftSeite() {
  const router = useRouter();
  const { wert: g, geladen } = useGespeichert<Gebrauchsanweisung>(SCHLUESSEL.gebrauchsanweisung, leereGebrauchsanweisung);
  const [gross, setGross] = useState<number | null>(null);

  if (!geladen) return <Screen>{null}</Screen>;
  const eigene: Eintrag[] = (g.themen ?? [])
    .map(themaVervollstaendigen)
    .filter((t) => t.kernsatz && t.gegengift)
    .map((t) => ({ kernsatz: t.kernsatz, gegengift: t.gegengift, wie: t.gegengiftWie }));
  const liste = eigene;
  const thema = gross !== null ? liste[gross] : undefined;

  if (thema) {
    return (
      <Screen>
        <View style={styles.karte}>
          <Text art="klein" farbe={farben.akzentText}>
            {inhalt.themaLabel}
          </Text>
          <Text art="untertitel" farbe={farben.akzentText}>
            {thema.kernsatz}
          </Text>
          <View style={styles.trenner} />
          <Text art="klein" farbe={farben.akzentText}>
            {inhalt.hilftLabel}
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
      {liste.length === 0 ? (
        <Card gedaempft>
          <Text>{inhalt.leer}</Text>
          <Button art="neben" titel={inhalt.zurGebrauchsanweisung} onPress={() => router.push('/gebrauchsanweisung')} />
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
