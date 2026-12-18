import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { erinnerungen as inhalt } from "@/content";
import { abstand, farben } from "@/design";
import {
  benachrichtigungMoeglich,
  erinnerungPlanen,
} from "@/logik/benachrichtigung";
import {
  MITNAHMEN_LEER,
  mitnahmeSpeichern,
  neueMitnahme,
  type ErinnerungsEinstellung,
  type Mitnahme,
  type MitnahmenDaten,
  type MitnahmeTakt,
} from "@/logik/mitnahmen";
import { SCHLUESSEL, useGespeichert } from "@/storage";
import { Button, Card, Chips, Regler, Screen, Text, TextFeld } from "@/ui";

const datum = (iso: string) =>
  new Date(iso).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
const zweistellig = (n: number) => n.toString().padStart(2, "0");

/** Eine Mitnahme je Sitzung; die neueste erinnert, die früheren bilden das Protokoll. */
export default function ErinnerungenSeite() {
  const {
    wert: daten,
    setzen,
    geladen,
  } = useGespeichert<MitnahmenDaten>(SCHLUESSEL.mitnahmen, MITNAHMEN_LEER);
  const [bearbeitet, setBearbeitet] = useState<Mitnahme | null>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);
  const [keineErlaubnis, setKeineErlaubnis] = useState(false);
  if (!geladen) return <Screen>{null}</Screen>;

  const [aktuell, ...frueher] = daten.liste;
  const e = daten.erinnerung;

  const speichernUndPlanen = async (neu: MitnahmenDaten) => {
    await setzen(neu);
    const ok = await erinnerungPlanen(
      neu.erinnerung,
      inhalt.benachrichtigungTitel,
      neu.liste[0]?.text,
    );
    setKeineErlaubnis(!ok);
  };
  const erinnerungAendern = (teil: Partial<ErinnerungsEinstellung>) =>
    speichernUndPlanen({ ...daten, erinnerung: { ...e, ...teil } });

  if (bearbeitet) {
    const m = bearbeitet;
    const vorhanden = daten.liste.some((x) => x.id === m.id);
    return (
      <Screen>
        <Card>
          <Text art="klein" leise>
            {datum(m.datum)}
          </Text>
          <TextFeld
            {...inhalt.felder.text}
            wert={m.text}
            onAendern={(text) => setBearbeitet({ ...m, text })}
          />
          <TextFeld
            {...inhalt.felder.veraendert}
            wert={m.veraendert}
            onAendern={(veraendert) => setBearbeitet({ ...m, veraendert })}
          />
        </Card>
        <View style={styles.knoepfe}>
          <Button
            art="neben"
            titel={inhalt.abbrechen}
            onPress={() => setBearbeitet(null)}
          />
          <Button
            titel={inhalt.speichern}
            onPress={() =>
              (m.text.trim()
                ? speichernUndPlanen({
                    ...daten,
                    liste: mitnahmeSpeichern(daten.liste, m),
                  })
                : Promise.resolve()
              ).then(() => setBearbeitet(null))
            }
          />
        </View>
        {vorhanden ? (
          <Button
            art="neben"
            titel={
              loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen
            }
            onPress={() =>
              loeschenGefragt
                ? speichernUndPlanen({
                    ...daten,
                    liste: daten.liste.filter((x) => x.id !== m.id),
                  }).then(
                    () => (setBearbeitet(null), setLoeschenGefragt(false)),
                  )
                : setLoeschenGefragt(true)
            }
          />
        ) : null}
      </Screen>
    );
  }

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Card>
        <Text art="textFett">{inhalt.aktuellTitel}</Text>
        {aktuell ? (
          <>
            <Text art="klein" leise>
              {datum(aktuell.datum)}
            </Text>
            <Text farbe={farben.akzent}>{aktuell.text}</Text>
            <Button
              art="neben"
              titel={inhalt.bearbeiten}
              onPress={() => setBearbeitet(aktuell)}
            />
          </>
        ) : (
          <Text leise>{inhalt.keineMitnahme}</Text>
        )}
      </Card>
      <Button
        titel={inhalt.neu}
        onPress={() => setBearbeitet(neueMitnahme())}
      />

      <Card>
        <Text art="textFett">{inhalt.erinnerungTitel}</Text>
        <Chips
          nebeneinander
          optionen={inhalt.takte}
          gewaehlt={[e.takt]}
          onUmschalten={(takt: MitnahmeTakt) => erinnerungAendern({ takt })}
        />
        {e.takt === "woechentlich" ? (
          <>
            <Text art="textFett">{inhalt.wochentagTitel}</Text>
            <Chips
              nebeneinander
              optionen={inhalt.wochentage}
              gewaehlt={[String(e.wochentag)]}
              onUmschalten={(t) => erinnerungAendern({ wochentag: Number(t) })}
            />
          </>
        ) : null}
        {e.takt !== "keine" ? (
          <>
            <Text art="textFett">
              {inhalt.uhrzeitTitel}{" "}
              <Text farbe={farben.akzent}>
                {zweistellig(e.stunde)}:{zweistellig(e.minute)} Uhr
              </Text>
            </Text>
            <Regler
              beschriftung={inhalt.stunde}
              min={0}
              max={23}
              wert={e.stunde}
              onAendern={(stunde) => erinnerungAendern({ stunde })}
              skala={{ links: "0", mitte: "12", rechts: "23" }}
            />
            <Chips
              nebeneinander
              optionen={inhalt.minuten}
              gewaehlt={[String(e.minute)]}
              onUmschalten={(t) => erinnerungAendern({ minute: Number(t) })}
            />
            {!benachrichtigungMoeglich ? (
              <Text art="klein" leise>
                {inhalt.nurInApp}
              </Text>
            ) : null}
            {keineErlaubnis ? (
              <Text art="klein">{inhalt.keineErlaubnis}</Text>
            ) : null}
          </>
        ) : null}
      </Card>

      <Text art="untertitel">{inhalt.protokollTitel}</Text>
      {frueher.length === 0 ? (
        <Text leise>{inhalt.protokollLeer}</Text>
      ) : (
        frueher.map((m) => (
          <Pressable
            key={m.id}
            accessibilityRole="button"
            onPress={() => setBearbeitet(m)}
          >
            <Card gedaempft>
              <Text art="klein" leise>
                {datum(m.datum)}
              </Text>
              <Text>{m.text}</Text>
              {m.veraendert ? (
                <Text art="klein">
                  {inhalt.veraendertLabel} {m.veraendert}
                </Text>
              ) : null}
            </Card>
          </Pressable>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: {
    flexDirection: "row",
    gap: abstand.m,
    justifyContent: "space-between",
  },
});
