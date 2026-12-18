import { Stack, useLocalSearchParams } from 'expo-router';

import { module, texte } from '@/content';
import { Card, Grafik, Screen, Text } from '@/ui';

/**
 * Sammelseite für Bereiche, die noch nicht gebaut sind.
 * Sobald ein Bereich fertig ist, bekommt er eine eigene Route unter `src/app/`.
 */
export default function ModulSeite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const modul = module.find((m) => m.id === id);

  if (!modul) {
    return (
      <Screen>
        <Text>{texte.seiteNichtGefunden}</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: modul.titel }} />
      <Grafik id={modul.grafik} hoehe={140} />
      <Text art="titel">{modul.titel}</Text>
      <Text>{modul.kurz}</Text>
      <Card gedaempft>
        <Text leise>{texte.modulBaldText}</Text>
      </Card>
    </Screen>
  );
}
