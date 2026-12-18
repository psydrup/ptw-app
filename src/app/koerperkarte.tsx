import { useState } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { gebrauchsanweisung, koerperkarte as inhalt, type KoerperSeite } from '@/content';
import { abstand, farben, radius } from '@/design';
import { neueId } from '@/logik/gebrauchsanweisung';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Chips, Screen, Text, TextFeld } from '@/ui';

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

/** Vereinfachte Figur: Bereich und Lage(n) in einem 200 × 410 Rahmen. */
const FORMEN: { bereich: string; stil: ViewStyle }[] = [
  { bereich: 'kopf', stil: { left: 70, top: 0, width: 60, height: 62, borderRadius: 30 } },
  { bereich: 'hals', stil: { left: 86, top: 64, width: 28, height: 18 } },
  { bereich: 'schultern', stil: { left: 32, top: 84, width: 136, height: 22, borderRadius: 11 } },
  { bereich: 'oben', stil: { left: 56, top: 108, width: 88, height: 58 } },
  { bereich: 'mitte', stil: { left: 56, top: 168, width: 88, height: 52 } },
  { bereich: 'becken', stil: { left: 56, top: 222, width: 88, height: 38 } },
  { bereich: 'arme', stil: { left: 30, top: 108, width: 24, height: 128 } },
  { bereich: 'arme', stil: { left: 146, top: 108, width: 24, height: 128 } },
  { bereich: 'haende', stil: { left: 28, top: 238, width: 28, height: 30, borderRadius: 14 } },
  { bereich: 'haende', stil: { left: 144, top: 238, width: 28, height: 30, borderRadius: 14 } },
  { bereich: 'beine', stil: { left: 58, top: 262, width: 40, height: 124 } },
  { bereich: 'beine', stil: { left: 102, top: 262, width: 40, height: 124 } },
  { bereich: 'fuesse', stil: { left: 52, top: 388, width: 46, height: 20, borderRadius: 10 } },
  { bereich: 'fuesse', stil: { left: 102, top: 388, width: 46, height: 20, borderRadius: 10 } },
];

const name = (bereich: string, seite: KoerperSeite) => {
  const b = inhalt.bereiche[bereich];
  return b.alle ?? b[seite] ?? bereich;
};

/** Körperlandkarte: Stelle antippen, Empfindung beschreiben, optional Situation, Gefühl und Bedürfnis. */
/** Kommagetrennte Angaben als Liste (für die Bedürfnis-Kacheln). */
const teile = (text: string) =>
  text
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

export default function KoerperkarteSeite() {
  const { wert: eintraege, setzen } = useGespeichert<Eintrag[]>(SCHLUESSEL.koerperkarte, []);
  const [seite, setSeite] = useState<KoerperSeite>('vorne');
  const [e, setE] = useState<Eintrag | null>(null);
  const [eigene, setEigene] = useState('');

  const markiert = new Set(eintraege.filter((x) => x.seite === seite).map((x) => x.bereich));
  const neu = (bereich: string) => {
    setEigene('');
    setE({ id: neueId(), datum: new Date().toISOString(), seite, bereich, empfindung: '', wann: '', gefuehl: '', beduerfnis: '' });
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
      <View style={styles.rahmen}>
        <View style={styles.figur}>
          {FORMEN.map((f, i) => {
            const aktiv = e?.bereich === f.bereich && e.seite === seite;
            return (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityLabel={name(f.bereich, seite)}
                onPress={() => neu(f.bereich)}
                style={[
                  styles.form,
                  f.stil,
                  markiert.has(f.bereich) && styles.markiert,
                  aktiv && styles.aktiv,
                ]}
              />
            );
          })}
        </View>
      </View>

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
            <Button art="neben" titel={inhalt.loeschen} onPress={() => setzen(eintraege.filter((x) => x.id !== e.id)).then(() => setE(null))} />
          ) : null}
        </Card>
      ) : (
        <Text leise>{inhalt.antippen}</Text>
      )}

      <Text art="untertitel">{inhalt.eintraegeTitel}</Text>
      {eintraege.length === 0 ? <Text leise>{inhalt.leer}</Text> : null}
      {eintraege.map((x) => (
        <Pressable key={x.id} accessibilityRole="button" onPress={() => (setSeite(x.seite), setEigene(''), setE(x))}>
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
  rahmen: { alignItems: 'center', paddingVertical: abstand.m, backgroundColor: farben.flaeche, borderRadius: radius.l },
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
  figur: { width: 200, height: 410 },
  form: { position: 'absolute', backgroundColor: farben.akzentSanft, borderRadius: radius.s, borderWidth: 1, borderColor: farben.rand },
  markiert: { backgroundColor: farben.platzhalter },
  aktiv: { backgroundColor: farben.akzent },
});
