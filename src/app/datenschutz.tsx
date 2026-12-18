import { texte } from '@/content';
import { Card, Screen, Text } from '@/ui';

export default function Datenschutz() {
  return (
    <Screen>
      <Text art="titel">{texte.datenschutz}</Text>
      {texte.datenschutzText.map((a) => (
        <Card key={a.titel}>
          <Text art="textFett">{a.titel}</Text>
          {a.absaetze.map((absatz) => (
            <Text key={absatz}>{absatz}</Text>
          ))}
        </Card>
      ))}
    </Screen>
  );
}
