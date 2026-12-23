import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { gebrauchsanweisung, satzbaukasten as inhalt, type GrundbeduerfnisId } from '@/content';
import { abstand, farben, radius } from '@/design';
import { Button, Card, Chips, Screen, Text, TextFeld } from '@/ui';

const umschalten = (liste: string[], x: string) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x]);

/** Satzzeichen am Ende weglassen, der Satz setzt seine eigenen. */
const ohneSatzzeichen = (text: string) => text.trim().replace(/[\s.,;:!?]+$/, '');

/** Satzbaukasten: vom Vorwurf zum Satz über das eigene Gefühl, Bedürfnis und eine Bitte. Nichts wird gespeichert. */
export default function SatzbaukastenSeite() {
  // Vorbelegung aus dem 3-Ebenen-Modell
  const p = useLocalSearchParams<{
    gefuehle?: string;
    eigenesGefuehl?: string;
    beduerfnis?: GrundbeduerfnisId;
    eigenesBeduerfnis?: string;
  }>();
  const [situation, setSituation] = useState('');
  const [gefuehle, setGefuehle] = useState<string[]>(p.gefuehle ? p.gefuehle.split(',') : []);
  const [eigenesGefuehl, setEigenesGefuehl] = useState(p.eigenesGefuehl ?? '');
  const [beduerfnis, setBeduerfnis] = useState<GrundbeduerfnisId | null>(p.beduerfnis ?? null);
  const [eigenesBeduerfnis, setEigenesBeduerfnis] = useState(p.eigenesBeduerfnis ?? '');
  const [bitte, setBitte] = useState('');
  const [gross, setGross] = useState(false);

  const b = gebrauchsanweisung.grundbeduerfnisse.find((x) => x.id === beduerfnis);
  const g = [...gefuehle, ohneSatzzeichen(eigenesGefuehl)].filter(Boolean).join(', ');
  const s = inhalt.satz;
  const n = [b?.name, ohneSatzzeichen(eigenesBeduerfnis)].filter(Boolean).join(s.und);
  const sit = ohneSatzzeichen(situation) ? s.situation.replace('{text}', () => ohneSatzzeichen(situation)) : '';
  let erster = '';
  if (g) erster = (sit ? sit + s.gefuehl : s.gefuehlOhneSituation).replace('{gefuehle}', () => g) + (n ? s.weil.replace('{beduerfnis}', () => n) : '');
  else if (n) erster = (sit ? sit + s.beduerfnis : s.beduerfnisOhneSituation).replace('{beduerfnis}', () => n);
  else erster = sit.trim().replace(/,$/, '');
  const satz = [erster && `${erster}.`, ohneSatzzeichen(bitte) && s.bitte.replace('{text}', () => ohneSatzzeichen(bitte))].filter(Boolean).join(' ');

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
        <TextFeld {...inhalt.eigenesGefuehl} mehrzeilig={false} wert={eigenesGefuehl} onAendern={setEigenesGefuehl} />
      </Card>
      <Card>
        <Text art="textFett">{inhalt.beduerfnisTitel}</Text>
        <Chips
          optionen={gebrauchsanweisung.grundbeduerfnisse.map((x) => ({ id: x.id, name: x.name }))}
          gewaehlt={beduerfnis ? [beduerfnis] : []}
          onUmschalten={(x) => setBeduerfnis(beduerfnis === x ? null : x)}
        />
        <TextFeld {...inhalt.eigenesBeduerfnis} mehrzeilig={false} wert={eigenesBeduerfnis} onAendern={setEigenesBeduerfnis} />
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
