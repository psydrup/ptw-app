import { Linking } from 'react-native';

import { professionelleHilfe as inhalt } from '@/content';
import { farben } from '@/design';
import { Button, Card, Screen, Text } from '@/ui';

/** Professionelle Hilfe: Beratung und Therapie finden, Telefone. Nur unabhängige Verweise. */
export default function ProfessionelleHilfe() {
  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      {inhalt.gruppen.map((g) => (
        <Card key={g.titel}>
          <Text art="untertitel">{g.titel}</Text>
          {g.eintraege.map((e) => (
            <Card key={e.name} gedaempft>
              <Text art="textFett">{e.name}</Text>
              <Text leise>{e.beschreibung}</Text>
              {e.telefon ? (
                <Button
                  art={e.telefon === '110' ? 'hilfe' : 'neben'}
                  titel={`${e.telefonAnzeige} anrufen`}
                  onPress={() => Linking.openURL(`tel:${e.telefon}`)}
                />
              ) : null}
              {e.link ? (
                <Text farbe={farben.akzent} onPress={() => Linking.openURL(e.link!)}>
                  {e.linkText ?? e.link}
                </Text>
              ) : null}
            </Card>
          ))}
        </Card>
      ))}
      <Text art="klein" leise>
        {inhalt.hinweis}
      </Text>
    </Screen>
  );
}
