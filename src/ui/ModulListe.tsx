import Ionicons from '@expo/vector-icons/Ionicons';
import type { Href } from 'expo-router';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { modi, module, texte, type Modul, type ModusId, type ZielgruppeId } from '@/content';
import { abstand, farben } from '@/design';

import { Grafik } from './Grafik';
import { Text } from './Text';

type Props = { modus: ModusId; zielgruppe: ZielgruppeId };

/** Module eines Bereichs als Zeilen: Symbol, Titel, Kurztext, Pfeil. Module mit Status „bald“ ohne Link. */
export function ModulListe({ modus, zielgruppe }: Props) {
  const imBereich = module.filter((m) => m.modus === modus && m.zielgruppen.includes(zielgruppe));
  const abschnitte = modi.find((x) => x.id === modus)?.abschnitte;
  if (!abschnitte) return <Zeilen module={imBereich} />;
  return (
    <View style={styles.abschnitte}>
      {abschnitte.map((a) => (
        <View key={a.id} style={styles.liste}>
          <View>
            <Text art="etikett" leise style={styles.abschnittTitel}>
              {a.titel.toUpperCase()}
            </Text>
            <Text art="klein" leise>
              {a.text}
            </Text>
          </View>
          <Zeilen module={imBereich.filter((m) => m.abschnitt === a.id)} />
        </View>
      ))}
    </View>
  );
}

function Zeilen({ module: imBereich }: { module: Modul[] }) {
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
              <Grafik id={m.grafik} groesse="kachel" einfarbig />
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
          <Grafik id={m.grafik} groesse="kachel" einfarbig />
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
  liste: { gap: 0 },
  abschnitte: { gap: abstand.l },
  abschnittTitel: { letterSpacing: 1 },
  zeile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: abstand.m,
    paddingVertical: abstand.m - 2,
    backgroundColor: farben.flaeche,
    borderRadius: 24,
    paddingHorizontal: abstand.m,
    marginBottom: abstand.s + 4,
    minHeight: 76,
  },
  texte: { flex: 1, gap: 2 },
  bald: { opacity: 0.7 },
  gedrueckt: { opacity: 0.85, transform: [{ scale: 0.99 }] },
});
