import { Linking } from 'react-native';

import { hilfsangebote, texte } from '@/content';
import { farben } from '@/design';
import { Button, Card, Grafik, Screen, Text } from '@/ui';

export default function Hilfe() {
  return (
    <Screen>
      <Grafik id="hilfe" hoehe={100} />
      <Text art="titel">{texte.hilfeTitel}</Text>
      <Text>{texte.hilfeEinleitung}</Text>

      <Card>
        <Text art="textFett" farbe={farben.hilfe}>
          {texte.hilfeNotfall}
        </Text>
        <Button titel="112 anrufen" art="hilfe" onPress={() => Linking.openURL('tel:112')} />
      </Card>

      {hilfsangebote.map((a) => (
        <Card key={a.telefon}>
          <Text art="textFett">{a.name}</Text>
          <Text leise>{a.beschreibung}</Text>
          <Button
            titel={`${a.telefonAnzeige} anrufen`}
            art="neben"
            onPress={() => Linking.openURL(`tel:${a.telefon}`)}
          />
        </Card>
      ))}

      <Text leise>{texte.hilfeBeratung}</Text>
    </Screen>
  );
}
