import { StyleSheet, View } from 'react-native';

import { abstand, farben, radius } from '@/design';

import { Text } from './Text';

type Props = { beschriftung: string; prozent: number };

/** Waagerechter Balken mit Beschriftung und Prozentwert. */
export function Balken({ beschriftung, prozent }: Props) {
  const wert = Math.max(0, Math.min(100, prozent));
  return (
    <View
      style={styles.zeile}
      accessible
      accessibilityLabel={`${beschriftung}: ${wert} Prozent`}>
      <View style={styles.kopf}>
        <Text art="textFett" style={styles.text}>
          {beschriftung}
        </Text>
        <Text leise>{wert} %</Text>
      </View>
      <View style={styles.spur}>
        <View style={[styles.fuellung, { width: `${wert}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  zeile: { gap: abstand.xs },
  kopf: { flexDirection: 'row', justifyContent: 'space-between', gap: abstand.s },
  text: { flexShrink: 1, minWidth: 0 },
  spur: { height: 14, borderRadius: radius.s, backgroundColor: farben.flaecheGedaempft, overflow: 'hidden' },
  fuellung: { height: '100%', backgroundColor: farben.akzent, borderRadius: radius.s },
});
