import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { abstand, farben, radius, schrift } from '@/design';

import { Text } from './Text';

type Props = {
  titel: string;
  hinweis?: string;
  beispiel?: string;
  wert: string;
  onAendern: (text: string) => void;
  onVerlassen?: () => void;
  mehrzeilig?: boolean;
};

/** Beschriftetes Eingabefeld mit Hinweis; das Beispiel erscheint als Platzhalter. */
export function TextFeld({ titel, hinweis, beispiel, wert, onAendern, onVerlassen, mehrzeilig = true }: Props) {
  const [fokus, setFokus] = useState(false);
  return (
    <View style={styles.feld}>
      <Text art="textFett">{titel}</Text>
      {hinweis ? (
        <Text art="klein" leise>
          {hinweis}
        </Text>
      ) : null}
      <TextInput
        accessibilityLabel={titel}
        value={wert}
        onChangeText={onAendern}
        onFocus={() => setFokus(true)}
        onBlur={() => {
          setFokus(false);
          onVerlassen?.();
        }}
        placeholder={beispiel}
        placeholderTextColor={farben.platzhalter}
        multiline={mehrzeilig}
        style={[styles.eingabe, mehrzeilig && styles.mehrzeilig, fokus && styles.fokus]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  feld: { gap: abstand.xs + 2 },
  eingabe: {
    ...schrift.text,
    color: farben.text,
    backgroundColor: farben.hintergrund,
    borderWidth: 1.5,
    borderColor: farben.trenner,
    borderRadius: radius.m,
    paddingVertical: abstand.s + 4,
    paddingHorizontal: abstand.m,
  },
  fokus: { borderColor: farben.akzent, backgroundColor: farben.flaeche },
  mehrzeilig: { minHeight: 84, textAlignVertical: 'top' },
});
