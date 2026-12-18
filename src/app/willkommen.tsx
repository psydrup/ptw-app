import { Stack, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { texte, zielgruppen } from '@/content';
import { abstand } from '@/design';
import { lesen, SCHLUESSEL, schreiben, type Profil } from '@/storage';
import { Button, Grafik, Screen, Text } from '@/ui';

/** Erster Start: Begrüßung und Auswahl der Zielgruppe, danach die Einführung. */
export default function Willkommen() {
  const router = useRouter();

  async function waehlen(profil: Profil) {
    const ersterStart = (await lesen<Profil>(SCHLUESSEL.profil)) === null;
    await schreiben(SCHLUESSEL.profil, profil);
    router.replace(ersterStart ? '/einfuehrung' : '/');
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: texte.willkommenTitel }} />
      <Grafik id="start-titel" groesse="band" hoehe={110} />
      <Text art="titel">{texte.appName}</Text>
      <Text>{texte.willkommenText}</Text>

      <Text art="untertitel">{texte.willkommenFrage}</Text>
      {zielgruppen
        .filter((z) => z.aktiv)
        .map((z, i) => (
          <View key={z.id} style={styles.wahl}>
            <Button art={i === 0 ? 'haupt' : 'neben'} titel={z.auswahl} onPress={() => waehlen({ zielgruppe: z.id })} />
            <Text art="klein" leise style={styles.mitte}>
              {z.beschreibung}
            </Text>
          </View>
        ))}
      <Text art="klein" leise style={styles.mitte}>
        {texte.willkommenHinweis}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wahl: { gap: abstand.xs },
  mitte: { textAlign: 'center' },
});
