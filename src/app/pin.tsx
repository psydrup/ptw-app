import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { pin as inhalt } from "@/content";
import { farben } from "@/design";
import {
  biometrieAn,
  biometrieSetzen,
  biometrieVerfuegbar,
  pinEntfernen,
  pinGueltig,
  pinSetzen,
  pinVorhanden,
} from "@/storage";
import { Button, Card, Chips, PinFeld, Screen, Text } from "@/ui";

/** PIN-Sperre ein- und ausschalten oder ändern. */
export default function PinSeite() {
  const [aktiv, setAktiv] = useState<boolean | null>(null);
  const [neu, setNeu] = useState("");
  const [wdh, setWdh] = useState("");
  const [meldung, setMeldung] = useState<{
    text: string;
    fehler?: boolean;
  } | null>(null);
  const [eingeben, setEingeben] = useState(false);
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
    if (!pinGueltig(neu))
      return setMeldung({ text: inhalt.zuKurz, fehler: true });
    if (neu !== wdh) return setMeldung({ text: inhalt.ungleich, fehler: true });
    await pinSetzen(neu);
    setNeu("");
    setWdh("");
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

  if (aktiv === null) return <Screen>{null}</Screen>;
  return (
    <Screen>
      {inhalt.einleitung.map((a) => (
        <Text key={a}>{a}</Text>
      ))}
      {meldung ? (
        <Card gedaempft>
          <Text
            art="textFett"
            farbe={meldung.fehler ? farben.hilfe : farben.akzent}
          >
            {meldung.text}
          </Text>
        </Card>
      ) : null}
      {eingeben ? (
        <Card>
          <PinFeld
            titel={inhalt.neuePin}
            wert={neu}
            onAendern={(t) => (setNeu(t), setMeldung(null))}
            autoFocus
          />
          <PinFeld
            titel={inhalt.wiederholen}
            wert={wdh}
            onAendern={(t) => (setWdh(t), setMeldung(null))}
            onFertig={speichern}
          />
          <Button titel={inhalt.speichern} onPress={speichern} />
        </Card>
      ) : (
        <Button
          titel={aktiv ? inhalt.aendern : inhalt.festlegen}
          onPress={() => setEingeben(true)}
        />
      )}
      {aktiv && !eingeben && bioMoeglich ? (
        <Card>
          <Chips
            optionen={[
              {
                id: "bio",
                name: inhalt.biometrie,
                beschreibung: inhalt.biometrieHinweis,
              },
            ]}
            gewaehlt={bio ? ["bio"] : []}
            onUmschalten={bioUmschalten}
          />
        </Card>
      ) : null}
      {aktiv && !eingeben ? (
        <Button art="neben" titel={inhalt.entfernen} onPress={ausschalten} />
      ) : null}
    </Screen>
  );
}
