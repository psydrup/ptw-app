import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { infoFenster, texte } from '@/content';
import { abstand, farben } from '@/design';

import { useInfoFenster } from './InfoFenster';
import { Text } from './Text';

/** Rechts in der Kopfzeile: Info (wenn vorhanden), Notfallkoffer und Hilfe (beide immer erreichbar). */
export function KopfKnoepfe() {
  const info = useInfoFenster();
  return (
    <View style={styles.reihe}>
      {info.hatInfo && (
        <Pressable accessibilityRole="button" accessibilityLabel={infoFenster.infoKnopf} onPress={info.oeffnen} style={styles.knopf}>
          <Ionicons name="information-circle-outline" size={24} color={farben.akzent} />
        </Pressable>
      )}
      <Link href="/notfallkoffer" asChild>
        <Pressable accessibilityRole="link" accessibilityLabel={texte.notfallkofferKnopf} style={styles.knopf}>
          <Ionicons name="briefcase-outline" size={22} color={farben.akzent} />
        </Pressable>
      </Link>
      <Link href="/hilfe" asChild>
        <Pressable accessibilityRole="link" style={styles.knopf}>
          <Text art="textFett" farbe={farben.hilfe}>
            {texte.hilfeKnopfKurz}
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  reihe: { flexDirection: 'row', alignItems: 'center', gap: abstand.xs },
  knopf: { paddingHorizontal: abstand.s },
});
