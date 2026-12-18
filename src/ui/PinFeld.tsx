import { StyleSheet, TextInput } from 'react-native';

import { abstand, farben, radius, schrift } from '@/design';

type Props = { titel: string; wert: string; onAendern: (t: string) => void; onFertig?: () => void; autoFocus?: boolean };

/** Verdecktes Eingabefeld für eine PIN aus 4–6 Ziffern. */
export function PinFeld({ titel, wert, onAendern, onFertig, autoFocus }: Props) {
  return (
    <TextInput
      accessibilityLabel={titel}
      placeholder={titel}
      placeholderTextColor={farben.platzhalter}
      value={wert}
      onChangeText={(t) => onAendern(t.replace(/\D/g, '').slice(0, 6))}
      onSubmitEditing={onFertig}
      secureTextEntry
      keyboardType="number-pad"
      inputMode="numeric"
      maxLength={6}
      autoFocus={autoFocus}
      style={styles.feld}
    />
  );
}

const styles = StyleSheet.create({
  feld: {
    ...schrift.untertitel,
    textAlign: 'center',
    letterSpacing: 8,
    padding: abstand.m,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: farben.rand,
    backgroundColor: farben.flaeche,
    color: farben.text,
  },
});
