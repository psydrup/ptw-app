import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { gebrauchsanweisung, satzbaukasten as inhalt, type GrundbeduerfnisId } from '@/content';
import { abstand, farben, radius } from '@/design';
import { Button, Card, Chips, Screen, Text, TextFeld } from '@/ui';

const umschalten = (liste: string[], x: string) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x]);

/** Satzbaukasten: vom Vorwurf zum Satz über das eigene Gefühl, Bedürfnis und eine Bitte. Nichts wird gespeichert. */
export default function SatzbaukastenSeite() {
  const [situation, setSituation] = useState('');
  const [gefuehle, setGefuehle] = useState<string[]>([]);
  const [beduerfnis, setBeduerfnis] = useState<GrundbeduerfnisId | null>(null);
  const [bitte, setBitte] = useState('');
  const [gross, setGross] = useState(false);

  const b = gebrauchsanweisung.grundbeduerfnisse.find((x) => x.id === beduerfnis);
  const g = gefuehle.join(', ');
  const s = inhalt.satz;
  const satz = [
    situation.trim() && s.situation.replace('{text}', situation.trim()) + (g ? s.gefuehl.replace('{gefuehle}', g) : ''),
    !situation.trim() && g && s.gefuehlOhneSituation.replace('{gefuehle}', g),
    b && s.beduerfnis.replace('{beduerfnis}', b.name).replace('{beschreibung}', b.beschreibung),
    bitte.trim() && s.bitte.replace('{text}', bitte.trim()),
  ]
    .filter(Boolean)
    .join(' ')
    .trim();

  if (gross) {
    return (
      <Screen>
        <View style={styles.karte}>
          <Text art="titel" farbe={farben.akzentText}>
            {satz}
          </Text>
        </View>
        <Button art="neben" titel={inhalt.zurueck} onPress={() => setGross(false)} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Card>
        <TextFeld {...inhalt.situation} wert={situation} onAendern={setSituation} />
      </Card>
      <Card>
        <Text art="textFett">{inhalt.gefuehlTitel}</Text>
        <Chips
          nebeneinander
          optionen={gebrauchsanweisung.gefuehlVorschlaege.map((x) => ({ id: x, name: x }))}
          gewaehlt={gefuehle}
          onUmschalten={(x) => setGefuehle(umschalten(gefuehle, x))}
        />
      </Card>
      <Card>
        <Text art="textFett">{inhalt.beduerfnisTitel}</Text>
        <Chips
          optionen={gebrauchsanweisung.grundbeduerfnisse.map((x) => ({ id: x.id, name: `${x.name}: ${x.beschreibung}` }))}
          gewaehlt={beduerfnis ? [beduerfnis] : []}
          onUmschalten={(x) => setBeduerfnis(beduerfnis === x ? null : x)}
        />
      </Card>
      <Card>
        <TextFeld {...inhalt.bitte} wert={bitte} onAendern={setBitte} />
      </Card>
      {satz ? (
        <Card gedaempft>
          <Text art="klein" leise>
            {inhalt.vorschau}
          </Text>
          <Text art="untertitel">{satz}</Text>
          <Button titel={inhalt.gross} onPress={() => setGross(true)} />
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  karte: {
    backgroundColor: farben.akzent,
    borderRadius: radius.l,
    padding: abstand.xl,
    minHeight: 320,
    justifyContent: 'center',
  },
});
