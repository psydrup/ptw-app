import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { einfuehrung as inhalt, modi } from '@/content';
import { abstand, farben, modusSymbol, radius, toene } from '@/design';
import { Button, Card, Screen, Text } from '@/ui';

type SymbolName = ComponentProps<typeof Ionicons>['name'];
const modusTon = { selbstexploration: toene.sand, regulation: toene.salbei, therapiefokus: toene.himmel } as const;

/** Kurze, überspringbare Einführung in Schritten. */
export default function Einfuehrung() {
  const router = useRouter();
  const [nr, setNr] = useState(0);
  const schritt = inhalt.schritte[nr];
  const letzter = nr === inhalt.schritte.length - 1;
  const fertig = () => router.replace('/');

  return (
    <Screen>
      <View style={styles.punkte}>
        {inhalt.schritte.map((s, i) => (
          <View key={s.titel} style={[styles.punkt, i === nr && styles.punktAktiv]} />
        ))}
      </View>
      <Text art="titel">{schritt.titel}</Text>
      {schritt.zeigtBereiche ? (
        <>
          <Text>{inhalt.bereicheText}</Text>
          <Card>
            {modi.map((m, i) => (
              <View key={m.id} style={styles.zeile}>
                <View style={[styles.symbol, { backgroundColor: modusTon[m.id].flaeche }]}>
                  <Ionicons name={modusSymbol[m.id].inaktiv as SymbolName} size={22} color={modusTon[m.id].symbol} />
                </View>
                <View style={styles.texte}>
                  <Text art="textFett">
                    {i + 1}. {m.tabTitel}
                  </Text>
                  <Text art="klein" leise>
                    {m.einleitung}
                  </Text>
                </View>
              </View>
            ))}
          </Card>
        </>
      ) : null}
      {schritt.absaetze.map((a) => (
        <Text key={a}>{a}</Text>
      ))}
      {schritt.punkte ? (
        <Card>
          {schritt.punkte.map((p) => (
            <Text key={p}>· {p}</Text>
          ))}
        </Card>
      ) : null}
      <View style={styles.knoepfe}>
        {nr > 0 ? (
          <Button art="neben" titel={inhalt.zurueck} onPress={() => setNr(nr - 1)} />
        ) : (
          <Button art="neben" titel={inhalt.ueberspringen} onPress={fertig} />
        )}
        <Button titel={letzter ? inhalt.los : inhalt.weiter} onPress={() => (letzter ? fertig() : setNr(nr + 1))} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  punkte: { flexDirection: 'row', gap: abstand.xs, justifyContent: 'center' },
  punkt: { width: 8, height: 8, borderRadius: radius.rund, backgroundColor: farben.rand },
  punktAktiv: { backgroundColor: farben.akzent, width: 20 },
  zeile: { flexDirection: 'row', gap: abstand.m, alignItems: 'flex-start', paddingVertical: abstand.xs },
  symbol: { width: 40, height: 40, borderRadius: radius.m, alignItems: 'center', justifyContent: 'center' },
  texte: { flex: 1, gap: 2 },
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
