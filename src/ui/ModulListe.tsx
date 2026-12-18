import Ionicons from '@expo/vector-icons/Ionicons';
import type { Href } from 'expo-router';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { module, texte, type ModusId, type ZielgruppeId } from '@/content';
import { abstand, farben, radius, schatten } from '@/design';

import { Grafik } from './Grafik';
import { Text } from './Text';

type Props = { modus: ModusId; zielgruppe: ZielgruppeId };

/** Module eines Bereichs als Zeilen: Symbol, Titel, Kurztext, Pfeil. Module mit Status „bald“ ohne Link. */
export function ModulListe({ modus, zielgruppe }: Props) {
  const imBereich = module.filter((m) => m.modus === modus && m.zielgruppen.includes(zielgruppe));
  const sichtbar = imBereich.filter((m) => m.status === 'verfuegbar' && m.pfad);
  const bald = imBereich.filter((m) => m.status === 'bald');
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
      {bald.map((m) => (
        <View key={m.id} style={[styles.zeile, styles.bald]} accessibilityLabel={`${m.titel}. ${texte.baldVerfuegbar}`}>
          <Grafik id={m.grafik} groesse="kachel" />
          <View style={styles.texte}>
            <Text art="textFett">{m.titel}</Text>
            <Text art="klein" leise>
              {m.kurz}
            </Text>
            <Text art="etikett" farbe={farben.akzent}>
              {texte.baldVerfuegbar}
            </Text>
          </View>
        </View>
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
  bald: { opacity: 0.7 },
  gedrueckt: { opacity: 0.85, transform: [{ scale: 0.99 }] },
});
