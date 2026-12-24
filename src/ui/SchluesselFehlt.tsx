import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { schluesselFehlt as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import { allesZuruecksetzen } from '@/logik/zuruecksetzen';
import { pinEntfernen } from '@/storage';

import { Button } from './Button';
import { Text } from './Text';

type Props = { onNochmal: () => Promise<void>; onNeuBegonnen: () => Promise<void> };

/** Vollflächig, wenn sich die Einträge nicht entschlüsseln lassen. Ohne ausdrückliches „Neu beginnen“ bleibt alles unverändert. */
export function SchluesselFehlt({ onNochmal, onNeuBegonnen }: Props) {
  const router = useRouter();
  const [gefragt, setGefragt] = useState(false);

  async function neuBeginnen() {
    if (!gefragt) return setGefragt(true);
    await allesZuruecksetzen();
    await pinEntfernen();
    router.replace('/willkommen');
    await onNeuBegonnen();
  }

  return (
    <View style={styles.flaeche}>
      <ScrollView contentContainerStyle={styles.inhalt}>
        <Text art="titel">{inhalt.titel}</Text>
        {inhalt.absaetze.map((a) => (
          <Text key={a}>{a}</Text>
        ))}
        <Button titel={inhalt.nochmal} onPress={onNochmal} />
        <Button art="hilfe" titel={inhalt.hilfe} onPress={() => router.push('/hilfe')} />
        <Button art="neben" titel={gefragt ? inhalt.neuBestaetigen : inhalt.neu} onPress={neuBeginnen} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flaeche: { position: 'absolute', inset: 0, backgroundColor: farben.hintergrund, zIndex: 100 },
  inhalt: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: abstand.m,
    padding: abstand.l,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
});
