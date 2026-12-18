import { Linking } from 'react-native';

import { anbieter, texte } from '@/content';
import { farben } from '@/design';
import { Card, Screen, Text } from '@/ui';

export default function Impressum() {
  return (
    <Screen>
      <Text art="titel">{texte.impressum}</Text>
      <Card>
        <Text art="textFett">{anbieter.name}</Text>
        <Text>{anbieter.berufsbezeichnung}</Text>
        <Text>{anbieter.strasse}</Text>
        <Text>{anbieter.ort}</Text>
        <Text farbe={farben.akzent} onPress={() => Linking.openURL(anbieter.web)}>
          {anbieter.web.replace('https://', '')}
        </Text>
      </Card>
      {anbieter.entwurfHinweis && (
        <Text art="klein" leise>
          {anbieter.entwurfHinweis}
        </Text>
      )}
    </Screen>
  );
}
