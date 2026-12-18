import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { texte } from '@/content';
import { abstand, farben, radius } from '@/design';
import { MITNAHMEN_LEER, type MitnahmenDaten } from '@/logik/mitnahmen';
import { SCHLUESSEL, useGespeichert } from '@/storage';

import { Text } from './Text';

const gruss = () => {
  const h = new Date().getHours();
  return h < 11 ? texte.gruss.morgen : h < 18 ? texte.gruss.tag : texte.gruss.abend;
};

/** Kopf eines Bereichs (Stil „Ruhig und klar“): Gruß, große Überschrift, Einleitung; auf Wunsch die aktuelle Mitnahme. */
export function BereichsKopf({
  titel,
  einleitung,
  mitGruss,
  mitMitnahme,
}: {
  titel: string;
  einleitung: string;
  mitGruss?: boolean;
  mitMitnahme?: boolean;
}) {
  const { wert: mitnahmen } = useGespeichert<MitnahmenDaten>(SCHLUESSEL.mitnahmen, MITNAHMEN_LEER);
  const aktuell = mitMitnahme ? mitnahmen.liste[0] : undefined;
  return (
    <View style={styles.kopf}>
      {mitGruss ? (
        <Text art="klein" leise>
          {gruss()}
        </Text>
      ) : null}
      <Text art="titel">{titel}</Text>
      <Text leise>{einleitung}</Text>
      {aktuell ? (
        <Link href="/erinnerungen" asChild>
          <Pressable accessibilityRole="link" style={styles.mitnahme}>
            <Text art="etikett" farbe={farben.akzentText} style={styles.etikett}>
              {texte.mitnahmeKarte.toUpperCase()}
            </Text>
            <Text art="untertitel" farbe={farben.akzentText}>
              „{aktuell.text}“
            </Text>
          </Pressable>
        </Link>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kopf: { gap: abstand.s, marginBottom: abstand.s },
  mitnahme: { backgroundColor: farben.akzent, borderRadius: radius.l, padding: abstand.l - 4, gap: abstand.s, marginTop: abstand.s },
  etikett: { opacity: 0.8, letterSpacing: 1 },
});
