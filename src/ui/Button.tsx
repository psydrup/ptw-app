import { Pressable, StyleSheet } from 'react-native';

import { abstand, farben, radius } from '@/design';

import { Text } from './Text';

type Props = {
  titel: string;
  onPress: () => void;
  art?: 'haupt' | 'neben' | 'hilfe';
  accessibilityHint?: string;
};

export function Button({ titel, onPress, art = 'haupt', accessibilityHint }: Props) {
  const stil = art === 'haupt' ? styles.haupt : art === 'hilfe' ? styles.hilfe : styles.neben;
  const textFarbe = art === 'neben' ? farben.akzent : farben.akzentText;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      style={({ pressed }) => [styles.basis, stil, pressed && styles.gedrueckt]}>
      <Text art="textFett" farbe={textFarbe}>
        {titel}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  basis: {
    borderRadius: radius.rund,
    minHeight: 50,
    paddingVertical: abstand.s + 4,
    paddingHorizontal: abstand.l,
    alignItems: 'center',
    justifyContent: 'center',
  },
  haupt: { backgroundColor: farben.akzent },
  hilfe: { backgroundColor: farben.hilfe },
  neben: { backgroundColor: farben.akzentSanft },
  gedrueckt: { opacity: 0.85, transform: [{ scale: 0.98 }] },
});
