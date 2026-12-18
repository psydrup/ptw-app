import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { notfall as inhalt, ressourcen as ressourcenInhalt, texte, pausenvereinbarung as pv } from '@/content';
import { abstand, farben } from '@/design';
import { mmss, useCountdown } from '@/logik/useCountdown';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Atemkreis, Button, Card, Chips, Screen, Text, TextFeld } from '@/ui';

type Wer = 'ich' | 'andere';
type Phase = 'start' | 'vorbereiten' | 'pause' | 'ende';
type Plan = { selbst: string; ko: string; ablenkung: string };

const zeilen = (t?: string) => (t ?? '').split('\n').map((z) => z.trim()).filter(Boolean);

/** Pause ankündigen, Timer mit Atemhilfe, Rückkehr. */
export default function NotfallSeite() {
  const [gewaehltePhase, setPhase] = useState<Phase>('start');
  const [wer, setWer] = useState<Wer>('ich');
  const [minuten, setMinuten] = useState(inhalt.minuten[1]);
  const [ende, setEnde] = useState<number | null>(null);
  const [rhythmus, setRhythmus] = useState(inhalt.rhythmen[0]);
  const [antwort, setAntwort] = useState<'ja' | 'nein' | null>(null);
  const { wert: vereinbarung } = useGespeichert<Record<string, string>>(SCHLUESSEL.pausenvereinbarung, {});
  const pausenFelder = pv.felder.filter((f) => vereinbarung[f.id]);
  const { wert: plan, setzen: planSetzen } = useGespeichert<Plan>(SCHLUESSEL.notfallplan, {
    selbst: '',
    ko: '',
    ablenkung: '',
  });
  const { wert: res } = useGespeichert<Record<string, string>>(SCHLUESSEL.ressourcen, {});
  const { rest } = useCountdown(gewaehltePhase === 'pause' ? ende : null);
  // Läuft der Timer ab, geht es von selbst zum Ende.
  const phase: Phase = gewaehltePhase === 'pause' && rest === 0 ? 'ende' : gewaehltePhase;

  function starten(min: number) {
    setEnde(Date.now() + min * 60 * 1000);
    setAntwort(null);
    setPhase('pause');
  }

  const minutenWahl = (
    <Chips
      nebeneinander
      optionen={inhalt.minuten.map((m) => ({ id: String(m), name: `${m} ${inhalt.minutenEinheit}` }))}
      gewaehlt={[String(minuten)]}
      onUmschalten={(id) => setMinuten(Number(id))}
    />
  );

  const hilfen = [
    { titel: ressourcenInhalt.gruppen[0].bereiche.find((b) => b.id === 'beruhigt')?.titel, z: zeilen(res.beruhigt) },
    { titel: inhalt.plan.selbst.titel.split(':')[0], z: zeilen(plan.selbst) },
    { titel: inhalt.plan.ko.titel.split(':')[0], z: zeilen(plan.ko) },
    { titel: inhalt.plan.ablenkung.titel, z: zeilen(plan.ablenkung) },
  ].filter((h) => h.z.length > 0);

  if (phase === 'start') {
    return (
      <Screen>
        <Text>{inhalt.einleitung}</Text>
        <Text art="textFett" farbe={farben.akzent}>
          {inhalt.leitsatz}
        </Text>
        {pausenFelder.length > 0 ? (
          <Card href="/pausenvereinbarung">
            <Text art="etikett" farbe={farben.akzent}>
              {pv.imKonfliktTitel}
            </Text>
            {pausenFelder.map((f) => (
              <Text key={f.id}>
                <Text art="textFett">{f.titel}: </Text>
                {vereinbarung[f.id]}
              </Text>
            ))}
          </Card>
        ) : null}
        <Card>
          <Button titel={inhalt.wahlIch} onPress={() => (setWer('ich'), setPhase('vorbereiten'))} />
          <Text leise>{inhalt.wahlIchText}</Text>
        </Card>
        <Card>
          <Button art="neben" titel={inhalt.wahlAndere} onPress={() => (setWer('andere'), setPhase('vorbereiten'))} />
          <Text leise>{inhalt.wahlAndereText}</Text>
        </Card>

        <Text art="untertitel">{inhalt.planTitel}</Text>
        <Text leise>{inhalt.planEinleitung}</Text>
        <Text art="klein" leise>
          {texte.autoGespeichert}
        </Text>
        <Card>
          <TextFeld {...inhalt.plan.selbst} wert={plan.selbst} onAendern={(selbst) => planSetzen({ ...plan, selbst })} />
          <TextFeld {...inhalt.plan.ko} wert={plan.ko} onAendern={(ko) => planSetzen({ ...plan, ko })} />
          <Text art="klein" leise>
            {inhalt.koHinweis}
          </Text>
          <TextFeld
            {...inhalt.plan.ablenkung}
            wert={plan.ablenkung}
            onAendern={(ablenkung) => planSetzen({ ...plan, ablenkung })}
          />
        </Card>
      </Screen>
    );
  }

  if (phase === 'vorbereiten') {
    return (
      <Screen>
        <Text art="untertitel">{wer === 'ich' ? inhalt.dauerTitel : inhalt.dauerAndereTitel}</Text>
        {minutenWahl}
        <Text art="klein" leise>
          {inhalt.dauerHinweis}
        </Text>
        {wer === 'ich' && (
          <Card>
            <Text art="textFett">{inhalt.ankuendigenTitel}</Text>
            <Text art="untertitel" farbe={farben.akzent}>
              {inhalt.ankuendigenSatz.replace('{min}', String(minuten))}
            </Text>
          </Card>
        )}
        <Button titel={inhalt.starten} onPress={() => starten(minuten)} />
      </Screen>
    );
  }

  const hilfenKarte = hilfen.length > 0 && (
    <Card gedaempft>
      <Text art="textFett">{inhalt.meineRessourcen}</Text>
      {hilfen.map((h) => (
        <View key={h.titel} style={styles.gruppe}>
          <Text art="klein" farbe={farben.akzent}>
            {h.titel}
          </Text>
          {h.z.map((z, i) => (
            <Text key={i}>• {z}</Text>
          ))}
        </View>
      ))}
    </Card>
  );

  if (phase === 'pause') {
    return (
      <Screen>
        <Text art="untertitel">{wer === 'ich' ? inhalt.pauseIchTitel : inhalt.pauseAndereTitel}</Text>
        <Text art="titel" style={styles.mitte}>
          {mmss(rest)}
        </Text>
        <Atemkreis ein={rhythmus.ein} aus={rhythmus.aus} textEin={inhalt.einatmen} textAus={inhalt.ausatmen} />
        <Text art="klein" leise>
          {inhalt.rhythmusTitel}
        </Text>
        <Chips
          nebeneinander
          optionen={inhalt.rhythmen.map((r) => ({ id: r.id, name: r.name }))}
          gewaehlt={[rhythmus.id]}
          onUmschalten={(id) => setRhythmus(inhalt.rhythmen.find((r) => r.id === id)!)}
        />
        <Text art="klein" leise>
          {inhalt.atemQuelle}
        </Text>
        {wer === 'andere' && <Text>{inhalt.pauseAndereText}</Text>}
        {hilfenKarte}
        <Button art="neben" titel={inhalt.beenden} onPress={() => setPhase('ende')} />
      </Screen>
    );
  }

  // Ende
  return (
    <Screen>
      <Text art="untertitel">{wer === 'ich' ? inhalt.endeIchFrage : inhalt.endeAndereFrage}</Text>
      {wer === 'ich' && antwort === null && (
        <View style={styles.knoepfe}>
          <Button titel={inhalt.endeJa} onPress={() => setAntwort('ja')} />
          <Button art="neben" titel={inhalt.endeNein} onPress={() => setAntwort('nein')} />
        </View>
      )}
      {wer === 'ich' && antwort === 'ja' && (
        <Card>
          <Text>{inhalt.endeJaText}</Text>
        </Card>
      )}
      {(antwort === 'nein' || wer === 'andere') && (
        <>
          <Card>
            <Text>{wer === 'ich' ? inhalt.endeNeinText : inhalt.endeAndereText}</Text>
          </Card>
          {hilfenKarte}
          <Text art="textFett">{inhalt.verlaengern}</Text>
          {minutenWahl}
          <Button titel={inhalt.starten} onPress={() => starten(minuten)} />
        </>
      )}
      <Button art="neben" titel={inhalt.fertig} onPress={() => setPhase('start')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  mitte: { textAlign: 'center' },
  gruppe: { gap: 2 },
  knoepfe: { gap: abstand.m },
});
