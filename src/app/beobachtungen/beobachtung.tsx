import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { gebrauchsanweisung, beobachtungen as inhalt } from '@/content';
import { abstand } from '@/design';
import {
  eintraegeVon,
  eintragLoeschen,
  eintragSpeichern,
  kurzZeit,
  neuerBeobachtungsEintrag,
  beobachtungLoeschen,
  BEOBACHTUNGEN_LEER,
  beobachtungUmbenennen,
  zeitText,
  type BeobachtungsDaten,
  type BeobachtungsEintrag,
} from '@/logik/beobachtungen';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Chips, PunktGrafik, Screen, Text, TextFeld } from '@/ui';

const umschalten = (liste: string[], x: string) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x]);
const alsOptionen = (namen: string[]) => namen.map((x) => ({ id: x, name: x }));
const mitEigenem = (liste: string[], eigenes: string) => [...new Set([...liste, eigenes.trim()].filter(Boolean))];

const GEFUEHLE = gebrauchsanweisung.gefuehlVorschlaege;
const BEDUERFNISSE = gebrauchsanweisung.grundbeduerfnisse.map((b) => b.name);
const STAERKEN = Array.from({ length: 10 }, (_, i) => String(i + 1));

const staerkeText = (e: BeobachtungsEintrag) => inhalt.staerke.kurz.replace('{wert}', String(e.staerke));

/** Eine Beobachtung: Stärke als Grafik, Eintrag zum angetippten Punkt, neue Einträge. Ohne Deutung der Angaben. */
export default function BeobachtungSeite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { wert: daten, setzen, geladen } = useGespeichert<BeobachtungsDaten>(SCHLUESSEL.beobachtungen, BEOBACHTUNGEN_LEER);
  const [bearbeitet, setBearbeitet] = useState<BeobachtungsEintrag | null>(null);
  const [gewaehlt, setGewaehlt] = useState<string | null>(null);
  const [verwalten, setVerwalten] = useState(false);

  if (!geladen) return <Screen>{null}</Screen>;
  const zurueck = () => (router.canGoBack() ? router.back() : router.replace('/beobachtungen'));
  const beobachtung = daten.beobachtungen.find((s) => s.id === id);
  if (!beobachtung) {
    return (
      <Screen>
        <Button titel={inhalt.zurueck} onPress={zurueck} />
      </Screen>
    );
  }

  const eintraege = eintraegeVon(daten, beobachtung.id);
  // Ohne eigene Wahl ist der neueste Eintrag ausgewählt.
  const e = eintraege.find((x) => x.id === gewaehlt) ?? eintraege.at(-1);

  if (bearbeitet) {
    const vorhanden = eintraege.some((x) => x.id === bearbeitet.id);
    return (
      <Formular
        name={beobachtung.name}
        start={bearbeitet}
        onAbbrechen={() => setBearbeitet(null)}
        onSpeichern={(neu) => setzen(eintragSpeichern(daten, neu)).then(() => (setGewaehlt(neu.id), setBearbeitet(null)))}
        onLoeschen={vorhanden ? () => setzen(eintragLoeschen(daten, bearbeitet.id)).then(() => setBearbeitet(null)) : undefined}
      />
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: beobachtung.name }} />
      <Text art="untertitel">{beobachtung.name}</Text>
      <Button titel={inhalt.neu} onPress={() => setBearbeitet(neuerBeobachtungsEintrag(beobachtung.id))} />

      {e ? (
        <>
          <Card>
            <Text art="textFett">{inhalt.grafik.titel}</Text>
            <Text art="klein" leise>
              {inhalt.grafik.hinweis}
            </Text>
            <PunktGrafik
              min={1}
              max={10}
              punkte={eintraege.map((x) => ({
                id: x.id,
                wert: x.staerke ?? 1,
                unten: kurzZeit(x.zeitpunkt),
                beschriftung: `${zeitText(x.zeitpunkt)}, ${staerkeText(x)}`,
              }))}
              gewaehlt={e.id}
              onWahl={setGewaehlt}
            />
          </Card>
          <Card>
            <Text art="klein" leise>
              {zeitText(e.zeitpunkt)}
            </Text>
            <Text art="textFett">{staerkeText(e)}</Text>
            <Zeile titel={inhalt.kurz.getan} text={e.getan} />
            <Zeile titel={inhalt.kurz.gedacht} text={e.gedacht} />
            <Zeile titel={inhalt.kurz.gefuehlt} text={e.gefuehle.join(', ')} />
            <Zeile titel={inhalt.kurz.beduerfnis} text={e.beduerfnisse.join(', ')} />
            <Button art="neben" titel={inhalt.bearbeiten} onPress={() => setBearbeitet(e)} />
          </Card>
        </>
      ) : (
        <Text leise>{inhalt.leer}</Text>
      )}

      {verwalten ? (
        <BeobachtungVerwalten
          name={beobachtung.name}
          onAbbrechen={() => setVerwalten(false)}
          onSpeichern={(name) => setzen(beobachtungUmbenennen(daten, beobachtung.id, name)).then(() => setVerwalten(false))}
          onLoeschen={() => setzen(beobachtungLoeschen(daten, beobachtung.id)).then(zurueck)}
        />
      ) : (
        <Pressable accessibilityRole="button" onPress={() => setVerwalten(true)} style={styles.verweis}>
          <Text art="klein" leise>
            {inhalt.beobachtungBearbeiten}
          </Text>
        </Pressable>
      )}
    </Screen>
  );
}

/** Löschen erst nach dem zweiten Tippen. */
function LoeschKnopf({ titel, onLoeschen }: { titel: string; onLoeschen: () => void }) {
  const [gefragt, setGefragt] = useState(false);
  return (
    <Button
      art="neben"
      titel={gefragt ? inhalt.loeschenBestaetigen : titel}
      onPress={() => (gefragt ? onLoeschen() : setGefragt(true))}
    />
  );
}

type VerwaltenProps = { name: string; onAbbrechen: () => void; onSpeichern: (name: string) => void; onLoeschen: () => void };

function BeobachtungVerwalten({ name: start, onAbbrechen, onSpeichern, onLoeschen }: VerwaltenProps) {
  const [name, setName] = useState(start);
  return (
    <Card>
      <TextFeld {...inhalt.umbenennen} mehrzeilig={false} wert={name} onAendern={setName} />
      <View style={styles.knoepfe}>
        <Button art="neben" titel={inhalt.abbrechen} onPress={onAbbrechen} />
        {name.trim() ? <Button titel={inhalt.speichern} onPress={() => onSpeichern(name)} /> : null}
      </View>
      <LoeschKnopf titel={inhalt.beobachtungLoeschen} onLoeschen={onLoeschen} />
    </Card>
  );
}

function Zeile({ titel, text }: { titel: string; text: string }) {
  if (!text) return null;
  return (
    <Text art="klein" leise>
      {titel}: {text}
    </Text>
  );
}

type FormularProps = {
  name: string;
  start: BeobachtungsEintrag;
  onAbbrechen: () => void;
  onSpeichern: (e: BeobachtungsEintrag) => void;
  onLoeschen?: () => void;
};

function Formular({ name, start, onAbbrechen, onSpeichern, onLoeschen }: FormularProps) {
  const [e, setE] = useState(start);
  const [eigenesGefuehl, setEigenesGefuehl] = useState('');
  const [eigenesBeduerfnis, setEigenesBeduerfnis] = useState('');

  const speichern = () =>
    onSpeichern({
      ...e,
      gefuehle: mitEigenem(e.gefuehle, eigenesGefuehl),
      beduerfnisse: mitEigenem(e.beduerfnisse, eigenesBeduerfnis),
    });

  return (
    <Screen>
      <Text art="untertitel">{name}</Text>
      <Text leise>{zeitText(e.zeitpunkt)}</Text>
      <Card>
        <Text art="textFett">{inhalt.staerke.titel}</Text>
        <Text art="klein" leise>
          {inhalt.staerke.hinweis}
        </Text>
        <Chips
          nebeneinander
          optionen={alsOptionen(STAERKEN)}
          gewaehlt={e.staerke === null ? [] : [String(e.staerke)]}
          onUmschalten={(x) => setE({ ...e, staerke: e.staerke === Number(x) ? null : Number(x) })}
        />
      </Card>
      <Card>
        <TextFeld {...inhalt.getan} wert={e.getan} onAendern={(getan) => setE({ ...e, getan })} />
      </Card>
      <Card>
        <TextFeld {...inhalt.gedacht} wert={e.gedacht} onAendern={(gedacht) => setE({ ...e, gedacht })} />
      </Card>
      <Card>
        <Text art="textFett">{inhalt.gefuehltTitel}</Text>
        <Text art="klein" leise>
          {inhalt.gefuehltHinweis}
        </Text>
        <Chips
          nebeneinander
          optionen={alsOptionen(mitEigenem([...GEFUEHLE, ...start.gefuehle], ''))}
          gewaehlt={e.gefuehle}
          onUmschalten={(x) => setE({ ...e, gefuehle: umschalten(e.gefuehle, x) })}
        />
        <TextFeld {...inhalt.eigenesGefuehl} mehrzeilig={false} wert={eigenesGefuehl} onAendern={setEigenesGefuehl} />
      </Card>
      <Card>
        <Text art="textFett">{inhalt.beduerfnisTitel}</Text>
        <Text art="klein" leise>
          {inhalt.beduerfnisHinweis}
        </Text>
        <Chips
          nebeneinander
          optionen={alsOptionen(mitEigenem([...BEDUERFNISSE, ...start.beduerfnisse], ''))}
          gewaehlt={e.beduerfnisse}
          onUmschalten={(x) => setE({ ...e, beduerfnisse: umschalten(e.beduerfnisse, x) })}
        />
        <TextFeld {...inhalt.eigenesBeduerfnis} mehrzeilig={false} wert={eigenesBeduerfnis} onAendern={setEigenesBeduerfnis} />
      </Card>
      <View style={styles.knoepfe}>
        <Button art="neben" titel={inhalt.abbrechen} onPress={onAbbrechen} />
        {e.staerke !== null ? <Button titel={inhalt.speichern} onPress={speichern} /> : null}
      </View>
      {onLoeschen ? <LoeschKnopf titel={inhalt.loeschen} onLoeschen={onLoeschen} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
  verweis: { alignSelf: 'center', padding: abstand.m },
});
