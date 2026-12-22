import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { gebrauchsanweisung, symptomtagebuch as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import {
  neuerSymptomEintrag,
  symptomAuswahl,
  symptomExport,
  symptomSpeichern,
  zeitText,
  type SymptomEintrag,
} from '@/logik/symptomtagebuch';
import { SCHLUESSEL, tagSchluessel, textDateiTeilen, useGespeichert } from '@/storage';
import { Button, Card, Chips, Screen, Text, TextFeld } from '@/ui';

const umschalten = (liste: string[], x: string) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x]);
const alsOptionen = (namen: string[]) => namen.map((x) => ({ id: x, name: x }));
const mitEigenem = (liste: string[], eigenes: string) => [...new Set([...liste, eigenes.trim()].filter(Boolean))];

const GEFUEHLE = gebrauchsanweisung.gefuehlVorschlaege;
const BEDUERFNISSE = gebrauchsanweisung.grundbeduerfnisse.map((b) => b.name);
const STAERKEN = Array.from({ length: 10 }, (_, i) => String(i + 1));

/** Symptomtagebuch: Einträge festhalten, ansehen und als Datei mitnehmen. Keine Kurven, keine Auswertung. */
export default function SymptomtagebuchSeite() {
  const { wert: liste, setzen, geladen } = useGespeichert<SymptomEintrag[]>(SCHLUESSEL.symptomtagebuch, []);
  const [bearbeitet, setBearbeitet] = useState<SymptomEintrag | null>(null);
  const [exportFehler, setExportFehler] = useState(false);
  if (!geladen) return <Screen>{null}</Screen>;

  if (bearbeitet) {
    const vorhanden = liste.some((x) => x.id === bearbeitet.id);
    return (
      <Formular
        key={bearbeitet.id}
        start={bearbeitet}
        symptome={symptomAuswahl(liste)}
        onAbbrechen={() => setBearbeitet(null)}
        onSpeichern={(e) => setzen(symptomSpeichern(liste, e)).then(() => setBearbeitet(null))}
        onLoeschen={vorhanden ? () => setzen(liste.filter((x) => x.id !== bearbeitet.id)).then(() => setBearbeitet(null)) : undefined}
      />
    );
  }

  const exportieren = () => {
    setExportFehler(false);
    textDateiTeilen(`${inhalt.export.dateiname}-${tagSchluessel(new Date())}.json`, symptomExport(liste)).catch(() => setExportFehler(true));
  };

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Button titel={inhalt.neu} onPress={() => setBearbeitet(neuerSymptomEintrag())} />

      <Text art="untertitel">{inhalt.listeTitel}</Text>
      {liste.length === 0 ? <Text leise>{inhalt.leer}</Text> : null}
      {liste.map((e) => (
        <Pressable key={e.id} accessibilityRole="button" onPress={() => setBearbeitet(e)}>
          <Card>
            <Text art="klein" leise>
              {zeitText(e.zeitpunkt)}
            </Text>
            <Text art="textFett">{e.symptom}</Text>
            {e.staerke !== null ? <Text art="klein">{inhalt.staerke.kurz.replace('{wert}', String(e.staerke))}</Text> : null}
            <Zeile titel={inhalt.kurz.getan} text={e.getan} />
            <Zeile titel={inhalt.kurz.gedacht} text={e.gedacht} />
            <Zeile titel={inhalt.kurz.gefuehlt} text={e.gefuehle.join(', ')} />
            <Zeile titel={inhalt.kurz.beduerfnis} text={e.beduerfnisse.join(', ')} />
          </Card>
        </Pressable>
      ))}

      {liste.length > 0 ? (
        <Card gedaempft>
          <Text art="textFett">{inhalt.export.titel}</Text>
          <Text>{inhalt.export.text}</Text>
          <Text art="klein" leise>
            {inhalt.export.hinweis}
          </Text>
          <Button art="neben" titel={inhalt.export.knopf} onPress={exportieren} />
          {exportFehler ? <Text farbe={farben.hilfe}>{inhalt.export.fehler}</Text> : null}
        </Card>
      ) : null}
    </Screen>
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
  start: SymptomEintrag;
  symptome: string[];
  onAbbrechen: () => void;
  onSpeichern: (e: SymptomEintrag) => void;
  onLoeschen?: () => void;
};

function Formular({ start, symptome, onAbbrechen, onSpeichern, onLoeschen }: FormularProps) {
  const [e, setE] = useState(start);
  const [eigenesSymptom, setEigenesSymptom] = useState('');
  const [eigenesGefuehl, setEigenesGefuehl] = useState('');
  const [eigenesBeduerfnis, setEigenesBeduerfnis] = useState('');
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  const symptom = eigenesSymptom.trim() || e.symptom;
  const speichern = () =>
    onSpeichern({
      ...e,
      symptom,
      gefuehle: mitEigenem(e.gefuehle, eigenesGefuehl),
      beduerfnisse: mitEigenem(e.beduerfnisse, eigenesBeduerfnis),
    });

  return (
    <Screen>
      <Text leise>{zeitText(e.zeitpunkt)}</Text>
      <Card>
        <Text art="textFett">{inhalt.symptom.titel}</Text>
        <Text art="klein" leise>
          {inhalt.symptom.hinweis}
        </Text>
        <Chips
          nebeneinander
          optionen={alsOptionen(symptome)}
          gewaehlt={symptom ? [symptom] : []}
          onUmschalten={(x) => {
            setEigenesSymptom('');
            setE({ ...e, symptom: symptom === x ? '' : x });
          }}
        />
        <TextFeld {...inhalt.symptom.eigenes} mehrzeilig={false} wert={eigenesSymptom} onAendern={setEigenesSymptom} />
      </Card>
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
        {symptom ? <Button titel={inhalt.speichern} onPress={speichern} /> : null}
      </View>
      {onLoeschen ? (
        <Button
          art="neben"
          titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen}
          onPress={() => (loeschenGefragt ? onLoeschen() : setLoeschenGefragt(true))}
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
