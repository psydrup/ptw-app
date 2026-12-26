import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Schaubilder as SchaubilderInhalt } from '@/content';
import { abstand, farben, radius, toene } from '@/design';

import { Card } from './Card';
import { Text } from './Text';

type Pfeil = ComponentProps<typeof Ionicons>['name'];

function Kasten({ person, text, ton }: { person: string; text: string; ton: { flaeche: string; symbol: string } }) {
  return (
    <View style={[styles.kasten, { backgroundColor: ton.flaeche }]}>
      <Text art="etikett" farbe={ton.symbol}>
        {person}
      </Text>
      <Text art="klein" style={styles.mitte}>
        {text}
      </Text>
    </View>
  );
}

const P = ({ name }: { name: Pfeil }) => <Ionicons name={name} size={16} color={farben.platzhalter} />;

/** Kreislauf A/B: Trigger → Kernverletzung → Reaktion, die Reaktion wird zum Trigger des anderen. */
export function Kreislauf({ inhalt }: { inhalt: SchaubilderInhalt['kreislauf'] }) {
  const schritte = [inhalt.trigger, inhalt.kernthema, inhalt.reaktion];
  return (
    <Card>
      <Text art="textFett">{inhalt.titel}</Text>
      <View style={styles.reihe}>
        {schritte.map((s, i) => (
          <View key={s} style={styles.zelle}>
            <Kasten person={inhalt.a} text={s} ton={toene.rose} />
            {i < 2 ? <P name="arrow-forward" /> : null}
          </View>
        ))}
      </View>
      <View style={[styles.reihe, styles.zwischen]}>
        <P name="arrow-up" />
        <P name="arrow-down" />
      </View>
      <View style={styles.reihe}>
        {[...schritte].reverse().map((s, i) => (
          <View key={s} style={styles.zelle}>
            <Kasten person={inhalt.b} text={s} ton={toene.himmel} />
            {i < 2 ? <P name="arrow-back" /> : null}
          </View>
        ))}
      </View>
      <Text art="klein" leise>
        {inhalt.erklaerung}
      </Text>
    </Card>
  );
}

/** Ebenenmodell als umgedrehtes Dreieck: oben schützen, unten verletzlich. */
export function Ebenen({ inhalt }: { inhalt: SchaubilderInhalt['ebenen'] }) {
  const n = inhalt.stufen.length;
  return (
    <Card>
      <Text art="textFett">{inhalt.titel}</Text>
      <Text art="klein" farbe={toene.erde.symbol} style={styles.mitte}>
        {inhalt.oben}
      </Text>
      {inhalt.stufen.map((s, i) => (
        <View
          key={s}
          style={[
            styles.stufe,
            {
              width: `${100 - i * (55 / (n - 1))}%`,
              backgroundColor: i === 0 ? toene.erde.flaeche : i < n - 1 ? toene.rose.flaeche : toene.salbei.flaeche,
            },
          ]}>
          <Text art="klein" style={styles.mitte}>
            {s}
          </Text>
        </View>
      ))}
      <Text art="klein" farbe={toene.rose.symbol} style={styles.mitte}>
        {inhalt.unten}
      </Text>
      <Text art="klein" leise>
        {inhalt.erklaerung}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  reihe: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  // Breite nach Textlänge, damit „Kernverletzung“ auch auf schmalen Handys in den Kasten passt.
  zelle: { flexGrow: 1, flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: 2 },
  zwischen: { paddingHorizontal: abstand.l },
  kasten: {
    flexGrow: 1,
    flexShrink: 1,
    alignItems: 'center',
    paddingVertical: abstand.s,
    paddingHorizontal: abstand.xs,
    borderRadius: radius.s,
  },
  mitte: { textAlign: 'center' },
  stufe: { alignSelf: 'center', paddingVertical: abstand.xs + 2, borderRadius: radius.s },
});
