import Ionicons from '@expo/vector-icons/Ionicons';
import type { Href } from 'expo-router';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { module, type ModusId, type ZielgruppeId } from '@/content';
import { abstand, farben, radius, schatten } from '@/design';

import { Grafik } from './Grafik';
import { Text } from './Text';

type Props = { modus: ModusId; zielgruppe: ZielgruppeId };

/** Fertige Module eines Bereichs als Zeilen: Symbol, Titel, Kurztext, Pfeil. */
export function ModulListe({ modus, zielgruppe }: Props) {
  const sichtbar = module.filter(
    (m) => m.modus === modus && m.zielgruppen.includes(zielgruppe) && m.status === 'verfuegbar' && m.pfad,
  );
  return (
    <View style={styles.liste}>
      {sichtbar.map((m) => (
        <Link key={m.id} href={m.pfad as Href} asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={`${m.titel}. ${m.kurz}`}
            style={({ pressed }) => pressed && styles.gedrueckt}>
            <View style={styles.zeile}>
              <Grafik id={m.grafik} groesse="kachel" />
              <View style={styles.texte}>
                <Text art="textFett">{m.titel}</Text>
                <Text art="klein" leise>
                  {m.kurz}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={farben.platzhalter} />
            </View>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

/** Ob ein Bereich für eine Zielgruppe schon fertige Module hat. */
export function hatModule(modus: ModusId, zielgruppe: ZielgruppeId) {
  return module.some((m) => m.modus === modus && m.zielgruppen.includes(zielgruppe) && m.status === 'verfuegbar');
}

const styles = StyleSheet.create({
  liste: { gap: abstand.s + 4 },
  zeile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: abstand.m,
    padding: abstand.m,
    backgroundColor: farben.flaeche,
    borderRadius: radius.l,
    minHeight: 76,
    ...schatten.karte,
  },
  texte: { flex: 1, gap: 2 },
  gedrueckt: { opacity: 0.85, transform: [{ scale: 0.99 }] },
});
