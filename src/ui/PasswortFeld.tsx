import { StyleSheet, TextInput } from 'react-native';

import { abstand, farben, radius, schrift } from '@/design';

type Props = { titel: string; wert: string; onAendern: (t: string) => void; onFertig?: () => void; neu?: boolean };

/** Verdecktes Eingabefeld für ein Passwort. `neu`: Das Handy darf ein sicheres Passwort vorschlagen. */
export function PasswortFeld({ titel, wert, onAendern, onFertig, neu }: Props) {
  return (
    <TextInput
      accessibilityLabel={titel}
      placeholder={titel}
      placeholderTextColor={farben.platzhalter}
      value={wert}
      onChangeText={onAendern}
      onSubmitEditing={onFertig}
      secureTextEntry
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete={neu ? 'new-password' : 'current-password'}
      style={styles.feld}
    />
  );
}

const styles = StyleSheet.create({
  feld: {
    ...schrift.text,
    padding: abstand.m,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: farben.rand,
    backgroundColor: farben.hintergrund,
    color: farben.text,
  },
});
