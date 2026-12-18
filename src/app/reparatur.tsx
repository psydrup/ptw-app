import Slider from '@react-native-community/slider';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { reparatur as inhalt } from '@/content';
import { abstand, farben, radius } from '@/design';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Screen, Text, TextFeld } from '@/ui';

type Stand = { prozent: number; brauche: string };

/** Reparatur-Regler: wie weit bin ich wieder da, und was brauche ich noch? */
export default function ReparaturSeite() {
  const { wert: stand, setzen } = useGespeichert<Stand>(SCHLUESSEL.reparatur, { prozent: 50, brauche: '' });
  const [zeigen, setZeigen] = useState(false);
  const satz = inhalt.satz.replace('{prozent}', String(stand.prozent));

  if (zeigen) {
    return (
      <Screen>
        <View style={styles.karte}>
          <Text art="titel" farbe={farben.akzentText}>
            {satz}
          </Text>
          {stand.brauche ? (
            <>
              <View style={styles.trenner} />
              <Text art="klein" farbe={farben.akzentText}>
                {inhalt.braucheLabel}
              </Text>
              <Text art="untertitel" farbe={farben.akzentText}>
                {stand.brauche}
              </Text>
            </>
          ) : null}
        </View>
        <Button art="neben" titel={inhalt.bearbeiten} onPress={() => setZeigen(false)} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Card>
        <Text art="textFett">{inhalt.frage}</Text>
        <Text art="untertitel" farbe={farben.akzent}>
          {satz}
        </Text>
        <Slider
          accessibilityLabel={inhalt.frage}
          minimumValue={0}
          maximumValue={100}
          step={5}
          value={stand.prozent}
          onValueChange={(prozent) => setzen({ ...stand, prozent })}
          minimumTrackTintColor={farben.akzent}
          maximumTrackTintColor={farben.rand}
          thumbTintColor={farben.akzent}
          style={styles.regler}
        />
      </Card>
      <Card>
        <TextFeld {...inhalt.brauche} wert={stand.brauche} onAendern={(brauche) => setzen({ ...stand, brauche })} />
      </Card>
      <Button titel={inhalt.zeigen} onPress={() => setZeigen(true)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  regler: { width: '100%', height: 44 },
  karte: {
    backgroundColor: farben.akzent,
    borderRadius: radius.l,
    padding: abstand.xl,
    gap: abstand.s,
    minHeight: 320,
    justifyContent: 'center',
  },
  trenner: { height: 1, backgroundColor: farben.akzentText, opacity: 0.4, marginVertical: abstand.m },
});
