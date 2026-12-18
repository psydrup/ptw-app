import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { sprachenDerLiebe as inhalt } from '@/content';
import { abstand } from '@/design';
import { umschalten } from '@/logik/notfallkoffer';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Auswahl, Balken, Button, Card, Chips, Screen, Text, TextFeld } from '@/ui';

export type SprachenErgebnis = { antworten: Record<string, number>; gewaehlt: string[]; eigene: string[] };
const leer: SprachenErgebnis = { antworten: {}, gewaehlt: [], eigene: [] };
const MAX = 3;

/** Selbsttest Sprachen der Liebe: eine Aussage pro Bildschirm, danach Ergebnis und eigene Auswahl. */
export default function SprachenDerLiebe() {
  const { wert, setzen, geladen } = useGespeichert<SprachenErgebnis>(SCHLUESSEL.sprachenDerLiebe, leer);
  const [phase, setPhase] = useState<'start' | 'fragen' | null>(null);
  const [nr, setNr] = useState(0);
  const [antworten, setAntworten] = useState<Record<string, number>>({});
  const [eigene, setEigene] = useState('');
  if (!geladen) return <Screen>{null}</Screen>;

  const fertig = Object.keys(wert.antworten).length === inhalt.aussagen.length;
  const aktuell = phase ?? (fertig ? null : 'start');

  if (aktuell === 'start') {
    return (
      <Screen>
        {inhalt.einleitung.map((a) => (
          <Text key={a}>{a}</Text>
        ))}
        <Button titel={inhalt.starten} onPress={() => (setAntworten({}), setNr(0), setPhase('fragen'))} />
      </Screen>
    );
  }

  if (aktuell === 'fragen') {
    const gesamt = inhalt.aussagen.length;
    const aussage = inhalt.aussagen[nr];
    const gewaehlt = antworten[aussage.id];
    const letzte = nr === gesamt - 1;
    return (
      <Screen>
        <Balken
          beschriftung={inhalt.frageVon.replace('{nr}', String(nr + 1)).replace('{gesamt}', String(gesamt))}
          prozent={Math.round((Object.keys(antworten).length / gesamt) * 100)}
        />
        <Card>
          <Text art="untertitel">{aussage.text}</Text>
        </Card>
        <Auswahl
          optionen={inhalt.skala}
          gewaehlt={gewaehlt}
          onWahl={(w) => {
            setAntworten({ ...antworten, [aussage.id]: w });
            if (!letzte) setTimeout(() => setNr((n) => Math.min(n + 1, gesamt - 1)), 250);
          }}
        />
        <View style={styles.knoepfe}>
          {nr > 0 && <Button art="neben" titel={inhalt.zurueck} onPress={() => setNr(nr - 1)} />}
          {!letzte && gewaehlt !== undefined && <Button titel={inhalt.weiter} onPress={() => setNr(nr + 1)} />}
          {letzte && gewaehlt !== undefined && (
            <Button
              titel={inhalt.ergebnisZeigen}
              onPress={() => setzen({ ...wert, antworten }).then(() => setPhase(null))}
            />
          )}
        </View>
      </Screen>
    );
  }

  // Ergebnis: Summe je Sprache (4 Aussagen, je 1 bis 5 Punkte), höchste zuerst
  const punkte = inhalt.sprachen
    .map((s) => ({
      ...s,
      summe: inhalt.aussagen.filter((a) => a.sprache === s.id).reduce((n, a) => n + (wert.antworten[a.id] ?? 0), 0),
    }))
    .sort((a, b) => b.summe - a.summe);
  const optionen = [...punkte.map((p) => p.name), ...inhalt.weitere, ...wert.eigene];
  const waehlen = (name: string) => {
    if (!wert.gewaehlt.includes(name) && wert.gewaehlt.length >= MAX) return;
    setzen({ ...wert, gewaehlt: umschalten(wert.gewaehlt, name) });
  };

  return (
    <Screen>
      <Text art="untertitel">{inhalt.ergebnisTitel}</Text>
      <Card>
        {punkte.map((p) => (
          <Balken key={p.id} beschriftung={p.name} prozent={Math.round(((p.summe - 4) / 16) * 100)} />
        ))}
        <Text art="klein" leise>
          {inhalt.ergebnisHinweis}
        </Text>
      </Card>
      <Card>
        <Text art="untertitel">{inhalt.auswahlTitel}</Text>
        <Text art="klein" leise>
          {inhalt.auswahlHinweis}
        </Text>
        <Chips nebeneinander optionen={optionen.map((o) => ({ id: o, name: o }))} gewaehlt={wert.gewaehlt} onUmschalten={waehlen} />
        <TextFeld titel={inhalt.eigeneTitel} beispiel={inhalt.eigeneBeispiel} mehrzeilig={false} wert={eigene} onAendern={setEigene} />
        {eigene.trim() ? (
          <Button
            art="neben"
            titel={inhalt.hinzufuegen}
            onPress={() => {
              const name = eigene.trim();
              const gewaehlt = wert.gewaehlt.length < MAX ? [...wert.gewaehlt, name] : wert.gewaehlt;
              setzen({ ...wert, eigene: [...new Set([...wert.eigene, name])], gewaehlt });
              setEigene('');
            }}
          />
        ) : null}
      </Card>
      <Button art="neben" titel={inhalt.nochmal} onPress={() => setPhase('start')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
