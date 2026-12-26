import { useSyncExternalStore } from 'react';
import { StyleSheet, View } from 'react-native';

import { speicherVoll as inhalt } from '@/content';
import { abstand, farben, radius, schatten } from '@/design';
import { speicherFehlerBeobachten, speicherFehlerLesen, speicherFehlerSchliessen } from '@/storage';

import { Button } from './Button';
import { Text } from './Text';

/** Erscheint über jeder Seite, wenn etwas nicht gespeichert werden konnte. Verschwindet, sobald derselbe Bereich gespeichert ist. */
export function SpeicherHinweis() {
  const gescheitert = useSyncExternalStore(speicherFehlerBeobachten, speicherFehlerLesen);
  if (!gescheitert) return null;
  return (
    <View style={styles.karte} accessibilityRole="alert">
      <Text art="textFett" farbe={farben.hilfe}>
        {inhalt.titel}
      </Text>
      <Text>{inhalt.text}</Text>
      <Button art="neben" titel={inhalt.schliessen} onPress={speicherFehlerSchliessen} />
    </View>
  );
}

const styles = StyleSheet.create({
  karte: {
    position: 'absolute',
    left: abstand.m,
    right: abstand.m,
    bottom: abstand.xl,
    maxWidth: 480,
    marginHorizontal: 'auto',
    gap: abstand.s,
    padding: abstand.l,
    borderRadius: radius.l,
    borderWidth: 1,
    borderColor: farben.hilfe,
    backgroundColor: farben.flaeche,
    zIndex: 50,
    ...schatten.karte,
  },
});
