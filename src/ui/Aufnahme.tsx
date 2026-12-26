import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { aufnahme as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import { leereGebrauchsanweisung, type Gebrauchsanweisung } from '@/logik/gebrauchsanweisung';
import { aufnahmeAbspielbar, aufnahmeLoeschen, aufnahmeSpeichern, SCHLUESSEL, unverschluesseltLoeschen, useGespeichert, type Aufnahmen } from '@/storage';

import { Button } from './Button';
import { Card } from './Card';
import { Text } from './Text';

/** Gegengiftsatz aufsprechen, anhören und löschen. Gespeichert wird unter der Kennung des Kernthemas. */
export function GegengiftAufnahme({ id }: { id: string }) {
  const { wert: aufnahmen, setzen } = useGespeichert<Aufnahmen>(SCHLUESSEL.aufnahmen, {});
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const zustand = useAudioRecorderState(recorder);
  const [meldung, setMeldung] = useState<string | null>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);
  const vorhanden = aufnahmen[id];
  /** Unverschlüsselte Datei der laufenden Aufnahme, bis sie übernommen oder verworfen ist. */
  const roh = useRef<string | null>(null);

  function verwerfen() {
    if (roh.current) unverschluesseltLoeschen(roh.current);
    roh.current = null;
  }

  // Wer die Seite während einer Aufnahme verlässt, bricht sie ab.
  useEffect(() => verwerfen, []);

  async function starten() {
    setMeldung(null);
    const erlaubnis = await requestRecordingPermissionsAsync();
    if (!erlaubnis.granted) return setMeldung(inhalt.keineErlaubnis);
    try {
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      roh.current = recorder.uri;
      recorder.record();
    } catch {
      setMeldung(inhalt.fehler);
    }
  }

  async function beenden() {
    try {
      await recorder.stop();
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      if (!recorder.uri) throw new Error('keine Datei');
      // Ab hier gehört die Datei dem Speichern: Wer jetzt die Seite verlässt, verliert die Aufnahme nicht.
      roh.current = null;
      setzen(await aufnahmeSpeichern(id, recorder.uri));
    } catch {
      if (recorder.uri) unverschluesseltLoeschen(recorder.uri);
      setMeldung(inhalt.fehler);
    }
  }

  async function loeschen() {
    if (!loeschenGefragt) return setLoeschenGefragt(true);
    setzen(await aufnahmeLoeschen(id));
    setLoeschenGefragt(false);
  }

  return (
    <Card>
      <Text art="textFett">{inhalt.titel}</Text>
      <Text art="klein" leise>
        {inhalt.hinweis}
      </Text>
      {zustand.isRecording ? (
        <>
          <Text farbe={farben.hilfe}>{inhalt.laeuft}</Text>
          <Button titel={inhalt.stopp} onPress={beenden} />
        </>
      ) : (
        <>
          {vorhanden ? <SchleifenPlayer uri={vorhanden.uri} /> : null}
          <Button art={vorhanden ? 'neben' : 'haupt'} titel={vorhanden ? inhalt.neuAufnehmen : inhalt.aufnehmen} onPress={starten} />
          {vorhanden ? (
            <Button art="neben" titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen} onPress={loeschen} />
          ) : null}
        </>
      )}
      {meldung ? <Text farbe={farben.hilfe}>{meldung}</Text> : null}
    </Card>
  );
}

/** Spielt eine Aufnahme in Dauerschleife mit kurzer Pause zwischen den Wiederholungen, bis man anhält. */
export function SchleifenPlayer({ uri, titel }: { uri: string; titel?: string }) {
  const [quelle, setQuelle] = useState<{ uri: string; abspielbar: string } | null>(null);
  const [fehler, setFehler] = useState(false);

  useEffect(() => {
    let aktuell = true;
    let kopie: string | null = null;
    aufnahmeAbspielbar(uri).then(
      (abspielbar) => {
        if (!aktuell) return unverschluesseltLoeschen(abspielbar);
        kopie = abspielbar;
        setQuelle({ uri, abspielbar });
        setFehler(false);
      },
      () => aktuell && setFehler(true),
    );
    return () => {
      aktuell = false;
      if (kopie) unverschluesseltLoeschen(kopie);
    };
  }, [uri]);

  if (fehler) return <Text farbe={farben.hilfe}>{inhalt.nichtLesbar}</Text>;
  // Erst nach dem Entschlüsseln zeigen; nach einer neuen Aufnahme nie kurz die alte.
  if (quelle?.uri !== uri) return null;
  return <Schleife key={uri} quelle={quelle.abspielbar} titel={titel} />;
}

function Schleife({ quelle, titel }: { quelle: string; titel?: string }) {
  const player = useAudioPlayer(quelle);
  const status = useAudioPlayerStatus(player);
  const [aktiv, setAktiv] = useState(false);
  const zeitgeber = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!aktiv || !status.didJustFinish) return;
    zeitgeber.current = setTimeout(() => {
      player.seekTo(0);
      player.play();
    }, inhalt.pauseSekunden * 1000);
  }, [aktiv, status.didJustFinish, player]);

  useEffect(() => () => {
    if (zeitgeber.current) clearTimeout(zeitgeber.current);
  }, []);

  function umschalten() {
    if (aktiv) {
      if (zeitgeber.current) clearTimeout(zeitgeber.current);
      player.pause();
      player.seekTo(0);
      setAktiv(false);
    } else {
      setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {});
      player.seekTo(0);
      player.play();
      setAktiv(true);
    }
  }

  return (
    <View style={styles.player}>
      {titel ? <Text art="untertitel" farbe={farben.akzent}>{titel}</Text> : null}
      <Button art={aktiv ? 'neben' : 'haupt'} titel={aktiv ? inhalt.anhalten : inhalt.anhoeren} onPress={umschalten} />
      {aktiv ? (
        <Text art="klein" leise>
          {inhalt.schleifeHinweis}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  player: { gap: abstand.s },
});

/** Alle aufgesprochenen Gegengiftsätze zum Anhören, z. B. in der Selbstregulation und im Notfallkoffer. */
export function AufnahmenListe({ titel }: { titel: string }) {
  const { wert: aufnahmen } = useGespeichert<Aufnahmen>(SCHLUESSEL.aufnahmen, {});
  const { wert: ga } = useGespeichert<Gebrauchsanweisung>(SCHLUESSEL.gebrauchsanweisung, leereGebrauchsanweisung);
  const eintraege = (ga.themen ?? [])
    .filter((t) => aufnahmen[t.id])
    .map((t) => ({ id: t.id, uri: aufnahmen[t.id].uri, satz: t.gegengift || t.kernsatz }));
  if (eintraege.length === 0) return null;
  return (
    <Card>
      <Text art="untertitel">{titel}</Text>
      {eintraege.map((e) => (
        <SchleifenPlayer key={e.id} uri={e.uri} titel={e.satz} />
      ))}
    </Card>
  );
}
