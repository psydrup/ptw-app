import { Link, Stack } from 'expo-router';

import { texte } from '@/content';
import { farben } from '@/design';
import { Screen, Text } from '@/ui';

export default function NichtGefunden() {
  return (
    <Screen>
      <Stack.Screen options={{ title: '' }} />
      <Text>{texte.seiteNichtGefunden}</Text>
      <Link href="/">
        <Text farbe={farben.akzent}>{texte.zurStartseite}</Text>
      </Link>
    </Screen>
  );
}
