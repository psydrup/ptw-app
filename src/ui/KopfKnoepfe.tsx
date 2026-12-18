import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { infoFenster, texte } from '@/content';
import { abstand, farben, teilenSymbol } from '@/design';

import { useInfoFenster } from './InfoFenster';
import { Text } from './Text';

type SymbolName = ComponentProps<typeof Ionicons>['name'];

/** Rechts in der Kopfzeile: Info (wenn vorhanden), Teilen und Hilfe (Hilfe immer erreichbar). */
export function KopfKnoepfe({ ohneTeilen }: { ohneTeilen?: boolean }) {
  const info = useInfoFenster();
  return (
    <View style={styles.reihe}>
      {info.hatInfo && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={infoFenster.infoKnopf}
          onPress={info.oeffnen}
          style={styles.knopf}
        >
          <Ionicons name="information-circle-outline" size={24} color={farben.akzent} />
        </Pressable>
      )}
      {!ohneTeilen && (
        <Link href="/teilen" asChild>
          <Pressable accessibilityRole="link" accessibilityLabel={texte.teilen} style={styles.knopf}>
            <Ionicons name={teilenSymbol as SymbolName} size={24} color={farben.akzent} />
          </Pressable>
        </Link>
      )}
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
