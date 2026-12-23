import { useHeaderHeight } from 'expo-router/react-navigation';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { abstand, farben, maxInhaltsbreite } from '@/design';

/** Grundrahmen jeder Seite: scrollbar, zentriert, begrenzte Breite. Weicht auf dem Handy der Tastatur aus. */
export function Screen({ children }: { children: ReactNode }) {
  const { bottom } = useSafeAreaInsets();
  const kopfHoehe = useHeaderHeight();
  return (
    <KeyboardAvoidingView style={styles.scroll} behavior="padding" keyboardVerticalOffset={kopfHoehe}>
      <ScrollView style={styles.scroll} contentContainerStyle={[styles.inhalt, { paddingBottom: abstand.l + bottom }]}>
        <View style={styles.spalte}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: farben.hintergrund },
  inhalt: { alignItems: 'center', paddingVertical: abstand.l, paddingHorizontal: abstand.m },
  spalte: { width: '100%', maxWidth: maxInhaltsbreite, gap: abstand.m },
});
