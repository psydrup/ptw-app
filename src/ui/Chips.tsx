import { Pressable, StyleSheet, View } from 'react-native';

import { abstand, farben, radius } from '@/design';

import { Text } from './Text';

type Option<T extends string> = { id: T; name: string; beschreibung?: string };
type Props<T extends string> = {
  optionen: Option<T>[];
  gewaehlt: T[];
  onUmschalten: (id: T) => void;
  /** Kleine Kacheln nebeneinander statt einer Liste untereinander. */
  nebeneinander?: boolean;
};

/** Mehrfachauswahl als Liste von Kacheln, die man an- und abwählt. */
export function Chips<T extends string>({ optionen, gewaehlt, onUmschalten, nebeneinander }: Props<T>) {
  return (
    <View style={[styles.liste, nebeneinander && styles.reihe]}>
      {optionen.map((o) => {
        const aktiv = gewaehlt.includes(o.id);
        return (
          <Pressable
            key={o.id}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: aktiv }}
            onPress={() => onUmschalten(o.id)}
            style={({ pressed }) => [
              styles.chip,
              nebeneinander && styles.klein,
              aktiv && styles.aktiv,
              pressed && styles.gedrueckt,
            ]}>
            <Text art="textFett" farbe={aktiv ? farben.akzent : undefined}>
              {aktiv ? '✓ ' : ''}
              {o.name}
            </Text>
            {o.beschreibung ? (
              <Text art="klein" leise>
                {o.beschreibung}
              </Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  liste: { gap: abstand.s },
  reihe: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  klein: { maxWidth: '100%', flexShrink: 1, paddingVertical: abstand.xs + 2, paddingHorizontal: abstand.m, borderRadius: radius.l },
  chip: {
    padding: abstand.m,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: farben.rand,
    backgroundColor: farben.flaeche,
    gap: 2,
  },
  aktiv: { borderColor: farben.akzent, backgroundColor: farben.akzentSanft },
  gedrueckt: { opacity: 0.8 },
});
