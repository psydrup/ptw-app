import { Pressable, StyleSheet, View } from 'react-native';

import { abstand, farben, radius } from '@/design';

import { Text } from './Text';

type Option = { wert: number; text: string };
type Props = { optionen: Option[]; gewaehlt?: number; onWahl: (wert: number) => void };

/** Senkrechte Liste von Antwortmöglichkeiten, von denen eine gewählt ist. */
export function Auswahl({ optionen, gewaehlt, onWahl }: Props) {
  return (
    <View style={styles.liste} accessibilityRole="radiogroup">
      {optionen.map((o) => {
        const aktiv = o.wert === gewaehlt;
        return (
          <Pressable
            key={o.wert}
            accessibilityRole="radio"
            accessibilityState={{ checked: aktiv }}
            onPress={() => onWahl(o.wert)}
            style={({ pressed }) => [styles.option, aktiv && styles.aktiv, pressed && styles.gedrueckt]}>
            <View style={[styles.punkt, aktiv && styles.punktAktiv]} />
            <Text farbe={aktiv ? farben.akzent : undefined} art={aktiv ? 'textFett' : 'text'}>
              {o.text}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  liste: { gap: abstand.s },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: abstand.m,
    padding: abstand.m,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: farben.rand,
    backgroundColor: farben.flaeche,
  },
  aktiv: { borderColor: farben.akzent, backgroundColor: farben.akzentSanft },
  gedrueckt: { opacity: 0.8 },
  punkt: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: farben.rand },
  punktAktiv: { borderColor: farben.akzent, backgroundColor: farben.akzent },
});
