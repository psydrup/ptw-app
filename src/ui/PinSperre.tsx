import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { pin as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import { glockeAuffrischen } from '@/logik/glockeAuffrischen';
import { allesZuruecksetzen } from '@/logik/zuruecksetzen';
import { biometrieAn, biometrieEntsperren, pinEntfernen, pinVersucheZuruecksetzen } from '@/storage';

import { Button } from './Button';
import { Card } from './Card';
import { PinAbfrage } from './PinAbfrage';
import { Text } from './Text';

/** Vollflächige Sperre. Hilfe bleibt erreichbar, „Vergessen“ setzt alles zurück. */
export function PinSperre({ onEntsperrt }: { onEntsperrt: () => void }) {
  const router = useRouter();
  const [vergessen, setVergessen] = useState(false);
  const [bio, setBio] = useState(false);

  async function mitBiometrie() {
    if (await biometrieEntsperren(inhalt.biometrieGrund, inhalt.biometrieAbbrechen)) {
      await pinVersucheZuruecksetzen();
      onEntsperrt();
    }
  }

  useEffect(() => {
    biometrieAn().then((an) => {
      setBio(an);
      if (an) mitBiometrie();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function zuruecksetzen() {
    await allesZuruecksetzen();
    await pinEntfernen();
    glockeAuffrischen().catch(() => undefined);
    onEntsperrt();
    router.replace('/willkommen');
  }

  return (
    <View style={styles.flaeche}>
      <ScrollView contentContainerStyle={styles.inhalt}>
        <Text art="titel" style={styles.mitte}>
          {inhalt.sperreTitel}
        </Text>
        <Text style={styles.mitte}>{inhalt.sperreText}</Text>
        <PinAbfrage knopf={inhalt.entsperren} autoFocus={!bio} onRichtig={onEntsperrt} />
        {bio ? <Button art="neben" titel={inhalt.biometrieKnopf} onPress={mitBiometrie} /> : null}
        <Button art="hilfe" titel={inhalt.hilfe} onPress={() => router.push('/hilfe')} />
        {vergessen ? (
          <Card gedaempft>
            <Text>{inhalt.vergessenText}</Text>
            <Button art="neben" titel={inhalt.vergessenBestaetigen} onPress={zuruecksetzen} />
          </Card>
        ) : (
          <Button art="neben" titel={inhalt.vergessen} onPress={() => setVergessen(true)} />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flaeche: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: farben.hintergrund,
    zIndex: 100,
  },
  inhalt: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: abstand.m,
    padding: abstand.l,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  mitte: { textAlign: 'center' },
});
