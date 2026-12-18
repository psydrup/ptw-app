import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { farben } from '@/design';

import { Text } from './Text';

type Props = { ein: number; aus: number; textEin: string; textAus: string };

/** Ein Kreis, der sich im Atemrhythmus weitet (ein) und zusammenzieht (aus). */
export function Atemkreis({ ein, aus, textEin, textAus }: Props) {
  const [groesse] = useState(() => new Animated.Value(0.55));
  const [einatmen, setEinatmen] = useState(true);

  useEffect(() => {
    let aktiv = true;
    const schritt = (rein: boolean) => {
      if (!aktiv) return;
      setEinatmen(rein);
      Animated.timing(groesse, {
        toValue: rein ? 1 : 0.55,
        duration: (rein ? ein : aus) * 1000,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: false,
      }).start(({ finished }) => finished && schritt(!rein));
    };
    groesse.setValue(0.55);
    schritt(true);
    return () => {
      aktiv = false;
      groesse.stopAnimation();
    };
  }, [ein, aus, groesse]);

  return (
    <View style={styles.rahmen} accessibilityLiveRegion="polite">
      <Animated.View style={[styles.kreis, { transform: [{ scale: groesse }] }]} />
      <Text art="untertitel" farbe={farben.akzent} style={styles.text}>
        {einatmen ? textEin : textAus}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  rahmen: { height: 240, alignItems: 'center', justifyContent: 'center' },
  kreis: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: farben.akzentSanft,
    borderWidth: 2,
    borderColor: farben.akzent,
  },
  text: { textAlign: 'center' },
});
