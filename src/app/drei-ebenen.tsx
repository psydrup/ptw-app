import { useRouter } from 'expo-router';
import { useState } from 'react';

import { dreiEbenen as inhalt, gebrauchsanweisung, type GrundbeduerfnisId } from '@/content';
import { Button, Card, Chips, Ebenen, Screen, Text, TextFeld } from '@/ui';

const umschalten = (liste: string[], x: string) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x]);

/** 3-Ebenen-Modell als Übung für den Moment: Gedanken/Verhalten → Gefühl → Bedürfnis, dann weiter zum Satzbauer. */
export default function DreiEbenenSeite() {
  const router = useRouter();
  const [ebene1, setEbene1] = useState('');
  const [gefuehle, setGefuehle] = useState<string[]>([]);
  const [eigenesGefuehl, setEigenesGefuehl] = useState('');
  const [beduerfnis, setBeduerfnis] = useState<GrundbeduerfnisId | null>(null);
  const [eigenesBeduerfnis, setEigenesBeduerfnis] = useState('');

  const neu = () => (setEbene1(''), setGefuehle([]), setEigenesGefuehl(''), setBeduerfnis(null), setEigenesBeduerfnis(''));
  const weiter = () =>
    router.push({
      pathname: '/satzbaukasten',
      params: {
        gefuehle: gefuehle.join(','),
        eigenesGefuehl: eigenesGefuehl.trim(),
        ...(beduerfnis ? { beduerfnis } : {}),
        eigenesBeduerfnis: eigenesBeduerfnis.trim(),
      },
    });

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Ebenen inhalt={inhalt.schaubild} />
      <Card>
        <TextFeld {...inhalt.ebene1} wert={ebene1} onAendern={setEbene1} />
      </Card>
      <Card>
        <Text art="textFett">{inhalt.ebene2Titel}</Text>
        <Text art="klein" leise>
          {inhalt.ebene2Hinweis}
        </Text>
        <Chips
          nebeneinander
          optionen={gebrauchsanweisung.gefuehlVorschlaege.map((x) => ({ id: x, name: x }))}
          gewaehlt={gefuehle}
          onUmschalten={(x) => setGefuehle(umschalten(gefuehle, x))}
        />
        <TextFeld {...inhalt.eigenesGefuehl} mehrzeilig={false} wert={eigenesGefuehl} onAendern={setEigenesGefuehl} />
      </Card>
      <Card>
        <Text art="textFett">{inhalt.ebene3Titel}</Text>
        <Text art="klein" leise>
          {inhalt.ebene3Hinweis}
        </Text>
        <Chips
          optionen={gebrauchsanweisung.grundbeduerfnisse.map((x) => ({ id: x.id, name: `${x.name}: ${x.beschreibung}` }))}
          gewaehlt={beduerfnis ? [beduerfnis] : []}
          onUmschalten={(x) => setBeduerfnis(beduerfnis === x ? null : x)}
        />
        <TextFeld {...inhalt.eigenesBeduerfnis} mehrzeilig={false} wert={eigenesBeduerfnis} onAendern={setEigenesBeduerfnis} />
      </Card>
      <Button titel={inhalt.weiter} onPress={weiter} />
      <Text art="klein" leise>
        {inhalt.weiterHinweis}
      </Text>
      <Button art="neben" titel={inhalt.neu} onPress={neu} />
    </Screen>
  );
}
