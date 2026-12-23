import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { gebrauchsanweisung, koerperkarte as inhalt, type KoerperSeite } from '@/content';
import { abstand, farben } from '@/design';
import { neueId } from '@/logik/gebrauchsanweisung';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Chips, Koerperfigur, Screen, Text, TextFeld } from '@/ui';

type Eintrag = {
  id: string;
  datum: string;
  seite: KoerperSeite;
  bereich: string;
  empfindung: string;
  wann: string;
  gefuehl: string;
  beduerfnis: string;
};

const name = (bereich: string, seite: KoerperSeite) => {
  const b = inhalt.bereiche[bereich];
  return b.alle ?? b[seite] ?? bereich;
};

/** Kommagetrennte Angaben als Liste (für Kacheln und eigene Worte). */
const teile = (text: string) =>
  text
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

/** Körperlandkarte: Stelle antippen, Empfindung beschreiben, optional Situation, Gefühl und Bedürfnis. */
export default function KoerperkarteSeite() {
  const { wert: eintraege, setzen } = useGespeichert<Eintrag[]>(SCHLUESSEL.koerperkarte, []);
  const [seite, setSeite] = useState<KoerperSeite>('vorne');
  const [e, setE] = useState<Eintrag | null>(null);
  const [eigene, setEigene] = useState('');
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  const markiert = new Set(eintraege.filter((x) => x.seite === seite).map((x) => x.bereich));
  const neu = (bereich: string) => {
    setEigene('');
    setE({ id: neueId(), datum: new Date().toISOString(), seite, bereich, empfindung: '', wann: '', gefuehl: '', beduerfnis: '' });
  };
  /** Eigene Worte kommen zurück ins Textfeld, damit man sie ändern oder entfernen kann. */
  const oeffnen = (x: Eintrag) => {
    const worte = teile(x.empfindung);
    const vorschlaege = inhalt.empfindung.vorschlaege;
    setSeite(x.seite);
    setEigene(worte.filter((w) => !vorschlaege.includes(w)).join(', '));
    setE({ ...x, empfindung: worte.filter((w) => vorschlaege.includes(w)).join(', ') });
    setLoeschenGefragt(false);
  };
  const vorhanden = e ? eintraege.some((x) => x.id === e.id) : false;
  const empfindung = e ? [e.empfindung, eigene.trim()].filter(Boolean).join(', ') : '';

  async function speichern() {
    if (!e || !empfindung) return;
    const fertig = { ...e, empfindung };
    await setzen(vorhanden ? eintraege.map((x) => (x.id === e.id ? fertig : x)) : [fertig, ...eintraege]);
    setE(null);
  }

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Chips
        nebeneinander
        optionen={(['vorne', 'hinten'] as const).map((s) => ({ id: s, name: inhalt.seiten[s] }))}
        gewaehlt={[seite]}
        onUmschalten={(s: KoerperSeite) => (setSeite(s), setE(null))}
      />
      <Koerperfigur
        beschriftung={(b) => name(b, seite)}
        onTippen={neu}
        farbeVon={(b) => (e?.bereich === b && e.seite === seite ? farben.akzent : markiert.has(b) ? farben.platzhalter : undefined)}
      />

      {e ? (
        <Card>
          <Text art="untertitel">{name(e.bereich, e.seite)}</Text>
          <Text art="textFett">{inhalt.empfindung.titel}</Text>
          <Text art="klein" leise>
            {inhalt.empfindung.hinweis}
          </Text>
          <Chips
            nebeneinander
            optionen={inhalt.empfindung.vorschlaege.map((v) => ({ id: v, name: v }))}
            gewaehlt={e.empfindung.split(', ').filter(Boolean)}
            onUmschalten={(v) => {
              const liste = e.empfindung.split(', ').filter(Boolean);
              const neueListe = liste.includes(v) ? liste.filter((x) => x !== v) : [...liste, v];
              setE({ ...e, empfindung: neueListe.join(', ') });
            }}
          />
          <TextFeld titel={inhalt.empfindung.eigene} mehrzeilig={false} wert={eigene} onAendern={setEigene} />
          <Text art="etikett" farbe={farben.akzent}>
            {inhalt.optional}
          </Text>
          <TextFeld {...inhalt.wann} wert={e.wann} onAendern={(wann) => setE({ ...e, wann })} />
          <TextFeld {...inhalt.gefuehl} wert={e.gefuehl} onAendern={(gefuehl) => setE({ ...e, gefuehl })} />
          <TextFeld {...inhalt.beduerfnis} wert={e.beduerfnis} onAendern={(beduerfnis) => setE({ ...e, beduerfnis })} />
          <Chips
            nebeneinander
            optionen={gebrauchsanweisung.grundbeduerfnisse.map((b) => ({ id: b.name, name: b.name }))}
            gewaehlt={teile(e.beduerfnis)}
            onUmschalten={(n) => {
              const t = teile(e.beduerfnis);
              setE({ ...e, beduerfnis: (t.includes(n) ? t.filter((x) => x !== n) : [...t, n]).join(', ') });
            }}
          />
          <View style={styles.knoepfe}>
            <Button art="neben" titel={inhalt.abbrechen} onPress={() => setE(null)} />
            {empfindung ? <Button titel={inhalt.speichern} onPress={speichern} /> : null}
          </View>
          {vorhanden ? (
            <Button
              art="neben"
              titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen}
              onPress={() =>
                loeschenGefragt ? setzen(eintraege.filter((x) => x.id !== e.id)).then(() => setE(null)) : setLoeschenGefragt(true)
              }
            />
          ) : null}
        </Card>
      ) : (
        <Text leise>{inhalt.antippen}</Text>
      )}

      <Text art="untertitel">{inhalt.eintraegeTitel}</Text>
      {eintraege.length === 0 ? <Text leise>{inhalt.leer}</Text> : null}
      {eintraege.map((x) => (
        <Pressable key={x.id} accessibilityRole="button" onPress={() => oeffnen(x)}>
          <Card>
            <Text art="klein" leise>
              {new Date(x.datum).toLocaleDateString('de-DE')} · {name(x.bereich, x.seite)}
            </Text>
            <Text art="textFett">{x.empfindung}</Text>
            {[x.wann, x.gefuehl, x.beduerfnis].filter(Boolean).map((t) => (
              <Text key={t} art="klein" leise>
                {t}
              </Text>
            ))}
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
