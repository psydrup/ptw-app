import Constants from 'expo-constants';
import { Linking } from 'react-native';

import { ueber as inhalt } from '@/content';
import { farben } from '@/design';
import { Card, Screen, Text } from '@/ui';

/** Über die App: kurze Beschreibung und Quellen. */
export default function Ueber() {
  return (
    <Screen>
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.absaetze.map((a) => (
        <Text key={a}>{a}</Text>
      ))}
      {inhalt.quellen.length > 0 && (
        <Card gedaempft>
          <Text art="textFett">{inhalt.quellenTitel}</Text>
          {inhalt.quellen.map((q) => (
            <Text key={q.titel} art="klein" leise>
              {q.titel}: {q.text}
              {q.link ? (
                <Text art="klein" farbe={farben.akzent} onPress={() => Linking.openURL(q.link!)}>
                  {' '}
                  {q.link}
                </Text>
              ) : null}
            </Text>
          ))}
        </Card>
      )}
      <Text art="klein" leise>
        {inhalt.version.replace('{version}', Constants.expoConfig?.version ?? '')}
      </Text>
    </Screen>
  );
}
