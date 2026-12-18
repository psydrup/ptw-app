import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { abstand, farben, maxInhaltsbreite } from '@/design';

/** Grundrahmen jeder Seite: scrollbar, zentriert, begrenzte Breite. */
export function Screen({ children }: { children: ReactNode }) {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.inhalt}>
      <View style={styles.spalte}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: farben.hintergrund },
  inhalt: { alignItems: 'center', paddingVertical: abstand.l, paddingHorizontal: abstand.m },
  spalte: { width: '100%', maxWidth: maxInhaltsbreite, gap: abstand.m },
});
