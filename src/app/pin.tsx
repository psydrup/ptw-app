import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Platform } from 'react-native';

import { pin as inhalt, texte } from '@/content';
import { farben } from '@/design';
import { biometrieAn, biometrieSetzen, biometrieVerfuegbar, pinEntfernen, pinGueltig, pinSetzen, pinVorhanden } from '@/storage';
import { Button, Card, Chips, PinAbfrage, PinFeld, Screen, Text } from '@/ui';

/** PIN-Sperre ein- und ausschalten oder ändern. */
export default function PinSeite() {
  const [aktiv, setAktiv] = useState<boolean | null>(null);
  const [neu, setNeu] = useState('');
  const [wdh, setWdh] = useState('');
  const [meldung, setMeldung] = useState<{
    text: string;
    fehler?: boolean;
  } | null>(null);
  const [eingeben, setEingeben] = useState(false);
  /** Was nach der Eingabe der jetzigen PIN passieren soll. */
  const [bestaetigen, setBestaetigen] = useState<'aendern' | 'ausschalten' | null>(null);
  const [bioMoeglich, setBioMoeglich] = useState(false);
  const [bio, setBio] = useState(false);

  useFocusEffect(
    useCallback(() => {
      pinVorhanden().then(setAktiv);
      biometrieVerfuegbar().then(setBioMoeglich);
      biometrieAn().then(setBio);
    }, []),
  );

  async function speichern() {
    if (!pinGueltig(neu)) return setMeldung({ text: inhalt.zuKurz, fehler: true });
    if (neu !== wdh) return setMeldung({ text: inhalt.ungleich, fehler: true });
    await pinSetzen(neu);
    setNeu('');
    setWdh('');
    setEingeben(false);
    setAktiv(true);
    setMeldung({ text: inhalt.gesetzt });
  }

  async function bioUmschalten() {
    await biometrieSetzen(!bio);
    setBio(!bio);
  }

  async function ausschalten() {
    await pinEntfernen();
    await biometrieSetzen(false);
    setBio(false);
    setAktiv(false);
    setMeldung({ text: inhalt.entfernt });
  }

  function bestaetigt() {
    setBestaetigen(null);
    if (bestaetigen === 'ausschalten') ausschalten();
    else setEingeben(true);
  }

  function anfragen(was: 'aendern' | 'ausschalten') {
    setMeldung(null);
    setBestaetigen(was);
  }

  if (aktiv === null) return <Screen>{null}</Screen>;
  return (
    <Screen>
      {inhalt.einleitung.map((a) => (
        <Text key={a}>{a}</Text>
      ))}
      {Platform.OS === 'web' ? <Text art="textFett">{texte.browserHinweis}</Text> : null}
      {meldung ? (
        <Card gedaempft>
          <Text art="textFett" farbe={meldung.fehler ? farben.hilfe : farben.akzent}>
            {meldung.text}
          </Text>
        </Card>
      ) : null}
      {bestaetigen ? (
        <Card>
          <Text>{inhalt.bestaetigen}</Text>
          <PinAbfrage knopf={inhalt.bestaetigenKnopf} autoFocus onRichtig={bestaetigt} />
          <Button art="neben" titel={inhalt.abbrechen} onPress={() => setBestaetigen(null)} />
        </Card>
      ) : eingeben ? (
        <Card>
          <PinFeld titel={inhalt.neuePin} wert={neu} onAendern={(t) => (setNeu(t), setMeldung(null))} autoFocus />
          <PinFeld titel={inhalt.wiederholen} wert={wdh} onAendern={(t) => (setWdh(t), setMeldung(null))} onFertig={speichern} />
          <Button titel={inhalt.speichern} onPress={speichern} />
        </Card>
      ) : (
        <Button titel={aktiv ? inhalt.aendern : inhalt.festlegen} onPress={() => (aktiv ? anfragen('aendern') : setEingeben(true))} />
      )}
      {aktiv && !eingeben && !bestaetigen && bioMoeglich ? (
        <Card>
          <Chips
            optionen={[
              {
                id: 'bio',
                name: inhalt.biometrie,
                beschreibung: inhalt.biometrieHinweis,
              },
            ]}
            gewaehlt={bio ? ['bio'] : []}
            onUmschalten={bioUmschalten}
          />
        </Card>
      ) : null}
      {aktiv && !eingeben && !bestaetigen ? <Button art="neben" titel={inhalt.entfernen} onPress={() => anfragen('ausschalten')} /> : null}
    </Screen>
  );
}
