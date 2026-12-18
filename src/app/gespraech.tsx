import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { gespraech as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import { mmss, useCountdown } from '@/logik/useCountdown';
import { aktivitaetMerken } from '@/storage';
import { Balken, Button, Card, Chips, Screen, Text } from '@/ui';

type Phase = 'start' | 'sprechen' | 'spiegeln' | 'ende';
type Rolle = 'a' | 'b';

/** Strukturiertes Gespräch: Sprechen mit Timer, Spiegeln, Rollenwechsel. */
export default function GespraechSeite() {
  const [phase, setPhase] = useState<Phase>('start');
  const [minuten, setMinuten] = useState(3);
  const [sprecher, setSprecher] = useState<Rolle>('a');
  const [ende, setEnde] = useState<number | null>(null);
  const { rest } = useCountdown(phase === 'sprechen' ? ende : null);

  const name = (r: Rolle) => inhalt.person[r];
  const hoerer: Rolle = sprecher === 'a' ? 'b' : 'a';
  const starten = (r: Rolle) => {
    setSprecher(r);
    setEnde(Date.now() + minuten * 60 * 1000);
    setPhase('sprechen');
  };

  if (phase === 'start') {
    return (
      <Screen>
        <Text>{inhalt.einleitung}</Text>
        <Regeln />
        <Text art="textFett">{inhalt.zeitTitel}</Text>
        <Chips
          nebeneinander
          optionen={inhalt.zeiten.map((z) => ({ id: String(z), name: `${z} ${inhalt.minuten}` }))}
          gewaehlt={[String(minuten)]}
          onUmschalten={(id) => setMinuten(Number(id))}
        />
        <Button titel={inhalt.starten} onPress={() => starten('a')} />
      </Screen>
    );
  }

  if (phase === 'ende') {
    return (
      <Screen>
        <Text art="untertitel">{inhalt.ende}</Text>
        <Button art="neben" titel={inhalt.starten} onPress={() => setPhase('start')} />
      </Screen>
    );
  }

  const kopf = (
    <Card>
      <Text art="untertitel">
        {name(sprecher)} {inhalt.sprichtJetzt} · {name(hoerer)} {inhalt.hoertZu}
      </Text>
      {phase === 'sprechen' ? (
        <Balken beschriftung={mmss(rest)} prozent={Math.round((rest / (minuten * 60)) * 100)} />
      ) : null}
    </Card>
  );

  if (phase === 'sprechen') {
    return (
      <Screen>
        {kopf}
        {rest === 0 ? (
          <Card gedaempft>
            <Text art="textFett" farbe={farben.akzent}>
              {inhalt.zeitUm}
            </Text>
          </Card>
        ) : null}
        <Card>
          <Text art="textFett">{inhalt.satzanfaengeTitel}</Text>
          {inhalt.satzanfaenge.map((s) => (
            <Text key={s}>· {s}</Text>
          ))}
        </Card>
        <Card gedaempft>
          <Text art="textFett">{inhalt.checkTitel}</Text>
          <Text>{inhalt.check}</Text>
        </Card>
        <Card>
          <Text art="textFett">
            {name(hoerer)} {inhalt.hoertZu}
          </Text>
          {inhalt.regelnZuhoeren.slice(0, 2).map((r) => (
            <Text key={r} leise>
              · {r}
            </Text>
          ))}
        </Card>
        <Button titel={inhalt.weiterSpiegeln} onPress={() => setPhase('spiegeln')} />
      </Screen>
    );
  }

  return (
    <Screen>
      {kopf}
      <Card>
        <Text art="textFett">
          {inhalt.spiegelnTitel}: {name(hoerer)}
        </Text>
        {inhalt.spiegeln.map((s) => (
          <Text key={s}>· {s}</Text>
        ))}
      </Card>
      <View style={styles.knoepfe}>
        <Button art="neben" titel={inhalt.beenden} onPress={() => (aktivitaetMerken('gespraech'), setPhase('ende'))} />
        <Button titel={inhalt.wechseln} onPress={() => starten(hoerer)} />
      </View>
    </Screen>
  );
}

function Regeln() {
  return (
    <Card>
      <Text art="textFett">{inhalt.regelnTitel}</Text>
      <Text art="etikett" farbe={farben.akzent}>
        {inhalt.sprichtJetzt.toUpperCase()}
      </Text>
      {inhalt.regelnSprechen.map((r) => (
        <Text key={r}>· {r}</Text>
      ))}
      <Text art="etikett" farbe={farben.akzent}>
        {inhalt.hoertZu.toUpperCase()}
      </Text>
      {inhalt.regelnZuhoeren.map((r) => (
        <Text key={r}>· {r}</Text>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
