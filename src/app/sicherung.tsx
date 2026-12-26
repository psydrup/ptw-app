import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform } from 'react-native';

import { sicherung as inhalt, texte } from '@/content';
import { farben } from '@/design';
import { erinnerungenAuffrischen } from '@/logik/erinnerungenAuffrischen';
import { glockeAuffrischen } from '@/logik/glockeAuffrischen';
import { allesZuruecksetzen } from '@/logik/zuruecksetzen';
import {
  biometrieEntsperren,
  biometrieVerfuegbar,
  FalschesPasswort,
  PASSWORT_MINDESTLAENGE,
  pinVorhanden,
  sicherungEinspielen,
  sicherungErstellen,
  sicherungLesen,
  type Sicherung,
  textAlsDateiSpeichern,
  textDateiOeffnen,
} from '@/storage';
import { Button, Card, PasswortFeld, PinAbfrage, Screen, Text } from '@/ui';

/** Zu welcher Karte eine Meldung gehört. */
type Ort = 'speichern' | 'einspielen';

/** Sicherung als Datei, Einspielen und Löschen aller Einträge. */
export default function SicherungSeite() {
  const router = useRouter();
  const [meldung, setMeldung] = useState<{ ort: Ort; text: string; fehler?: boolean } | null>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  const [passwort, setPasswort] = useState('');
  const [wiederholt, setWiederholt] = useState('');
  const [gewaehlt, setGewaehlt] = useState<Sicherung | null>(null);
  const [dateiPasswort, setDateiPasswort] = useState('');
  const [arbeitet, setArbeitet] = useState(false);
  const [pinGefragt, setPinGefragt] = useState(false);

  const fehler = (ort: Ort, text: string) =>
    setMeldung({ ort, text: text.replace('{anzahl}', String(PASSWORT_MINDESTLAENGE)), fehler: true });

  async function speichern() {
    if (arbeitet) return;
    if (passwort.length < PASSWORT_MINDESTLAENGE) return fehler('speichern', inhalt.passwortZuKurz);
    if (passwort !== wiederholt) return fehler('speichern', inhalt.passwortUngleich);
    setMeldung(null);
    if (await biometrieVerfuegbar()) {
      if (!(await biometrieEntsperren(inhalt.biometrieGrund, inhalt.abbrechen))) return fehler('speichern', inhalt.biometrieFehler);
    } else if (await pinVorhanden()) {
      return setPinGefragt(true);
    }
    await erstellen();
  }

  async function erstellen() {
    setPinGefragt(false);
    setArbeitet(true);
    try {
      const { sicherung: s, fehlend } = await sicherungErstellen(passwort);
      await textAlsDateiSpeichern(`${inhalt.dateiname}-${s.erstellt.slice(0, 10)}.json`, JSON.stringify(s));
      setPasswort('');
      setWiederholt('');
      if (fehlend.length) fehler('speichern', inhalt.aufnahmenFehlen);
    } catch {
      fehler('speichern', inhalt.speichernFehler);
    } finally {
      setArbeitet(false);
    }
  }

  async function dateiWaehlen() {
    if (arbeitet) return;
    setMeldung(null);
    setGewaehlt(null);
    try {
      const text = await textDateiOeffnen();
      if (text === null) return;
      const s = sicherungLesen(text);
      if (!s) return fehler('einspielen', inhalt.einspielenFehler);
      if (s.v === 1) return einspielen(s);
      setDateiPasswort('');
      setGewaehlt(s);
    } catch {
      fehler('einspielen', inhalt.einspielenFehler);
    }
  }

  async function einspielen(s: Sicherung) {
    if (arbeitet) return;
    setMeldung(null);
    setArbeitet(true);
    try {
      const { anzahl, fehlendeAufnahmen } = await sicherungEinspielen(s, dateiPasswort);
      glockeAuffrischen().catch(() => undefined);
      erinnerungenAuffrischen().catch(() => undefined);
      setGewaehlt(null);
      setDateiPasswort('');
      setMeldung({ ort: 'einspielen', text: [inhalt.einspielenErfolg.replace('{anzahl}', String(anzahl)), fehlendeAufnahmen ? inhalt.einspielenAufnahmenFehlen : ''].join(' ').trim() });
    } catch (e) {
      fehler('einspielen', e instanceof FalschesPasswort ? inhalt.passwortFalsch : inhalt.einspielenFehler);
    } finally {
      setArbeitet(false);
    }
  }

  async function loeschen() {
    if (!loeschenGefragt) return setLoeschenGefragt(true);
    await allesZuruecksetzen();
    glockeAuffrischen().catch(() => undefined);
    setLoeschenGefragt(false);
    router.replace('/willkommen');
  }

  const meldungBei = (ort: Ort) =>
    meldung?.ort === ort ? (
      <Text art="textFett" farbe={meldung.fehler ? farben.hilfe : farben.akzent}>
        {meldung.text}
      </Text>
    ) : null;

  return (
    <Screen>
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.einleitung.map((absatz) => (
        <Text key={absatz}>{absatz}</Text>
      ))}
      {Platform.OS === 'web' ? (
        <>
          <Text>{texte.browserHinweis}</Text>
          <Text>{inhalt.browserLoescht}</Text>
        </>
      ) : null}
      <Card>
        <Text art="untertitel">{inhalt.speichernTitel}</Text>
        <Text leise>{inhalt.speichernText}</Text>
        <PasswortFeld neu titel={inhalt.passwortNeu} wert={passwort} onAendern={(t) => (setPasswort(t), setPinGefragt(false))} />
        <PasswortFeld neu titel={inhalt.passwortWiederholen} wert={wiederholt} onAendern={(t) => (setWiederholt(t), setPinGefragt(false))} onFertig={speichern} />
        <Text art="klein" leise>
          {inhalt.passwortHinweis.replace('{anzahl}', String(PASSWORT_MINDESTLAENGE))}
        </Text>
        {meldungBei('speichern')}
        {pinGefragt ? (
          <>
            <Text>{inhalt.pinGrund}</Text>
            <PinAbfrage knopf={inhalt.speichernKnopf} autoFocus onRichtig={erstellen} />
            <Button art="neben" titel={inhalt.abbrechen} onPress={() => setPinGefragt(false)} />
          </>
        ) : (
          <Button titel={arbeitet ? inhalt.arbeitet : inhalt.speichernKnopf} onPress={speichern} />
        )}
      </Card>
      <Card>
        <Text art="untertitel">{inhalt.einspielenTitel}</Text>
        <Text leise>{inhalt.einspielenText}</Text>
        {meldungBei('einspielen')}
        {gewaehlt ? (
          <>
            <PasswortFeld
              titel={inhalt.passwortEingeben}
              wert={dateiPasswort}
              onAendern={setDateiPasswort}
              onFertig={() => einspielen(gewaehlt)}
            />
            <Button titel={arbeitet ? inhalt.arbeitet : inhalt.passwortWeiter} onPress={() => einspielen(gewaehlt)} />
            <Button art="neben" titel={inhalt.abbrechen} onPress={() => setGewaehlt(null)} />
          </>
        ) : (
          <Button art="neben" titel={inhalt.einspielenKnopf} onPress={dateiWaehlen} />
        )}
      </Card>
      <Card>
        <Text art="untertitel">{inhalt.loeschenTitel}</Text>
        <Text leise>{inhalt.loeschenText}</Text>
        <Button
          art="neben"
          titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschenKnopf}
          onPress={loeschen}
        />
      </Card>
    </Screen>
  );
}
