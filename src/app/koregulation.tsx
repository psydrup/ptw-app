import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { koregulation as inhalt, sprachenDerLiebe } from '@/content';
import { abstand, farben } from '@/design';
import { sortiert, type BereichsDaten } from '@/logik/bereichsliste';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Card, Screen, Text } from '@/ui';

/** Bereiche der Ressourcen, in denen nahestehende Menschen stehen. */
const MENSCHEN_BEREICHE = ['partnerschaft', 'familie', 'freundschaften'];

/** Koregulation: Menschen aus den Ressourcen, Satzbauer und Übungen. */
export default function KoregulationSeite() {
  const router = useRouter();
  const { wert: ressourcen } = useGespeichert<BereichsDaten>(SCHLUESSEL.ressourcen, {});
  const { wert: sprachen } = useGespeichert<{ gewaehlt: string[] }>(SCHLUESSEL.sprachenDerLiebe, { gewaehlt: [] });
  const menschen = sortiert(
    MENSCHEN_BEREICHE.flatMap((b) => ressourcen[b] ?? []),
    false,
  );

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Card>
        <Text art="untertitel">{inhalt.menschenTitel}</Text>
        {menschen.length === 0 ? <Text leise>{inhalt.menschenLeer}</Text> : null}
        {menschen.map((m) => (
          <View key={m.id} style={styles.zeile}>
            <Text style={styles.name}>{m.text}</Text>
            <Text art="textFett" farbe={farben.akzent}>
              +{m.wert}
            </Text>
          </View>
        ))}
        <Pressable accessibilityRole="link" onPress={() => router.push('/ressourcen')}>
          <Text farbe={farben.akzent}>{inhalt.neu}</Text>
        </Pressable>
      </Card>
      <Card href="/sprachen-der-liebe">
        <Text art="untertitel">{sprachenDerLiebe.meineTitel}</Text>
        {sprachen.gewaehlt?.length ? (
          sprachen.gewaehlt.map((s) => (
            <Text key={s} art="textFett" farbe={farben.akzent}>
              {s}
            </Text>
          ))
        ) : (
          <Text leise>{sprachenDerLiebe.leer}</Text>
        )}
      </Card>
      <Card href="/satzbaukasten" gedaempft>
        <Text farbe={farben.akzent}>{inhalt.satzbauer} ›</Text>
      </Card>
      <Card href="/meditation?bereich=koregulation" gedaempft>
        <Text farbe={farben.akzent}>{inhalt.uebungen} ›</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  zeile: { flexDirection: 'row', alignItems: 'center', gap: abstand.s, paddingVertical: abstand.xs },
  name: { flex: 1, minWidth: 0 },
});
