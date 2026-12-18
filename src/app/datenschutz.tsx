import { texte } from '@/content';
import { Screen, Text } from '@/ui';

export default function Datenschutz() {
  return (
    <Screen>
      <Text art="titel">{texte.datenschutz}</Text>
      {texte.datenschutzText.map((absatz) => (
        <Text key={absatz}>{absatz}</Text>
      ))}
    </Screen>
  );
}
