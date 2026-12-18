import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { pin as inhalt } from "@/content";
import { abstand, farben } from "@/design";
import {
  allesLoeschen,
  biometrieAn,
  biometrieEntsperren,
  pinEntfernen,
  pinPruefen,
} from "@/storage";

import { Button } from "./Button";
import { Card } from "./Card";
import { PinFeld } from "./PinFeld";
import { Text } from "./Text";

/** Vollflächige Sperre. Hilfe bleibt erreichbar, „Vergessen“ setzt alles zurück. */
export function PinSperre({ onEntsperrt }: { onEntsperrt: () => void }) {
  const router = useRouter();
  const [eingabe, setEingabe] = useState("");
  const [falsch, setFalsch] = useState(false);
  const [vergessen, setVergessen] = useState(false);
  const [bio, setBio] = useState(false);

  async function mitBiometrie() {
    if (
      await biometrieEntsperren(
        inhalt.biometrieGrund,
        inhalt.biometrieAbbrechen,
      )
    )
      onEntsperrt();
  }

  useEffect(() => {
    biometrieAn().then((an) => {
      setBio(an);
      if (an) mitBiometrie();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function pruefen() {
    if (await pinPruefen(eingabe)) return onEntsperrt();
    setFalsch(true);
    setEingabe("");
  }

  async function zuruecksetzen() {
    await allesLoeschen();
    await pinEntfernen();
    onEntsperrt();
    router.replace("/willkommen");
  }

  return (
    <View style={styles.flaeche}>
      <ScrollView contentContainerStyle={styles.inhalt}>
        <Text art="titel" style={styles.mitte}>
          {inhalt.sperreTitel}
        </Text>
        <Text style={styles.mitte}>{inhalt.sperreText}</Text>
        <PinFeld
          titel={inhalt.eingabe}
          wert={eingabe}
          autoFocus={!bio}
          onAendern={(t) => (setEingabe(t), setFalsch(false))}
          onFertig={pruefen}
        />
        {falsch ? (
          <Text farbe={farben.hilfe} style={styles.mitte}>
            {inhalt.falsch}
          </Text>
        ) : null}
        <Button titel={inhalt.entsperren} onPress={pruefen} />
        {bio ? (
          <Button
            art="neben"
            titel={inhalt.biometrieKnopf}
            onPress={mitBiometrie}
          />
        ) : null}
        <Button
          art="hilfe"
          titel={inhalt.hilfe}
          onPress={() => router.push("/hilfe")}
        />
        {vergessen ? (
          <Card gedaempft>
            <Text>{inhalt.vergessenText}</Text>
            <Button
              art="neben"
              titel={inhalt.vergessenBestaetigen}
              onPress={zuruecksetzen}
            />
          </Card>
        ) : (
          <Button
            art="neben"
            titel={inhalt.vergessen}
            onPress={() => setVergessen(true)}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flaeche: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: farben.hintergrund,
    zIndex: 100,
  },
  inhalt: {
    flexGrow: 1,
    justifyContent: "center",
    gap: abstand.m,
    padding: abstand.l,
    maxWidth: 480,
    width: "100%",
    alignSelf: "center",
  },
  mitte: { textAlign: "center" },
});
