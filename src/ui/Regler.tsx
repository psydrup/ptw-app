import Slider from '@react-native-community/slider';
import { StyleSheet, View } from 'react-native';

import { farben } from '@/design';

import { Text } from './Text';

type Props = {
  min: number;
  max: number;
  wert: number;
  onAendern: (wert: number) => void;
  beschriftung: string;
  /** Texte unter dem Regler: links, optional Mitte, rechts. */
  skala?: { links: string; mitte?: string; rechts: string };
};

/** Regler mit ganzen Zahlen. Läuft intern ab 0, weil die Web-Version einen Startwert 0 sonst auf das Minimum setzt. */
export function Regler({ min, max, wert, onAendern, beschriftung, skala }: Props) {
  return (
    <View>
      <Slider
        accessibilityLabel={beschriftung}
        minimumValue={0}
        maximumValue={max - min}
        step={1}
        value={wert - min}
        onValueChange={(w) => onAendern(Math.round(w) + min)}
        minimumTrackTintColor={farben.akzent}
        maximumTrackTintColor={farben.rand}
        thumbTintColor={farben.akzent}
        style={styles.regler}
      />
      {skala ? (
        <View style={styles.skala}>
          <Text art="klein" leise>
            {skala.links}
          </Text>
          {skala.mitte ? (
            <Text art="klein" leise>
              {skala.mitte}
            </Text>
          ) : null}
          <Text art="klein" leise>
            {skala.rechts}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  regler: { width: '100%', height: 44 },
  skala: { flexDirection: 'row', justifyContent: 'space-between' },
});
