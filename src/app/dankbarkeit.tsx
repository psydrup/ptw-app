import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { dankbarkeit as inhalt, erinnerungen } from '@/content';
import { abstand, farben } from '@/design';
import { benachrichtigungMoeglich, erinnerungPlanen } from '@/logik/benachrichtigung';
import {
  DANKBARKEIT_LEER,
  dankbarkeitSpeichern,
  neuerDankbarkeitsEintrag,
  type DankbarkeitsDaten,
  type DankbarkeitsEintrag,
} from '@/logik/dankbarkeit';
import type { ErinnerungsEinstellung } from '@/logik/mitnahmen';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Chips, Regler, Screen, Text, TextFeld } from '@/ui';

const datum = (iso: string) => new Date(iso).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
const zweistellig = (n: number) => n.toString().padStart(2, '0');

/** Dankbarkeitstagebuch: drei Dinge je Eintrag, optional abends erinnern. */
export default function DankbarkeitSeite() {
  const { wert: daten, setzen, geladen } = useGespeichert<DankbarkeitsDaten>(SCHLUESSEL.dankbarkeit, DANKBARKEIT_LEER);
  const [bearbeitet, setBearbeitet] = useState<DankbarkeitsEintrag | null>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);
  const [keineErlaubnis, setKeineErlaubnis] = useState(false);
  if (!geladen) return <Screen>{null}</Screen>;

  const oeffnen = (m: DankbarkeitsEintrag) => (setLoeschenGefragt(false), setBearbeitet(m));
  const e = daten.erinnerung;
  const erinnerungAendern = async (teil: Partial<ErinnerungsEinstellung>) => {
    const neu = { ...e, ...teil };
    await setzen({ ...daten, erinnerung: neu });
    setKeineErlaubnis(!(await erinnerungPlanen('dankbarkeit', neu, inhalt.benachrichtigungTitel, inhalt.benachrichtigungText)));
  };

  if (bearbeitet) {
    const m = bearbeitet;
    const vorhanden = daten.liste.some((x) => x.id === m.id);
    const dinge = [0, 1, 2].map((i) => m.dinge[i] ?? '');
    return (
      <Screen>
        <Card>
          <Text art="klein" leise>
            {datum(m.datum)}
          </Text>
          {inhalt.felder.map((f, i) => (
            <TextFeld
              key={f.titel}
              {...f}
              mehrzeilig={false}
              wert={dinge[i]}
              onAendern={(t) => setBearbeitet({ ...m, dinge: dinge.map((d, j) => (j === i ? t : d)) })}
            />
          ))}
        </Card>
        <View style={styles.knoepfe}>
          <Button art="neben" titel={inhalt.abbrechen} onPress={() => setBearbeitet(null)} />
          <Button
            titel={inhalt.speichern}
            onPress={() =>
              (dinge.some((d) => d.trim())
                ? setzen({ ...daten, liste: dankbarkeitSpeichern(daten.liste, { ...m, dinge }) })
                : Promise.resolve()
              ).then(() => setBearbeitet(null))
            }
          />
        </View>
        {vorhanden ? (
          <Button
            art="neben"
            titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen}
            onPress={() =>
              loeschenGefragt
                ? setzen({ ...daten, liste: daten.liste.filter((x) => x.id !== m.id) }).then(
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
      <Button titel={inhalt.neu} onPress={() => oeffnen(neuerDankbarkeitsEintrag())} />

      <Card>
        <Text art="textFett">{inhalt.erinnerungTitel}</Text>
        <Chips
          nebeneinander
          optionen={inhalt.erinnerungOptionen}
          gewaehlt={[e.takt === 'taeglich' ? 'taeglich' : 'keine']}
          onUmschalten={(takt) => erinnerungAendern({ takt })}
        />
        {e.takt === 'taeglich' ? (
          <>
            <Text art="textFett">
              {inhalt.uhrzeitTitel}{' '}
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
              skala={{ links: '0', mitte: '12', rechts: '23' }}
            />
            <Chips
              nebeneinander
              optionen={erinnerungen.minuten}
              gewaehlt={[String(e.minute)]}
              onUmschalten={(t) => erinnerungAendern({ minute: Number(t) })}
            />
            {!benachrichtigungMoeglich ? (
              <Text art="klein" leise>
                {erinnerungen.nurInApp}
              </Text>
            ) : null}
            {keineErlaubnis ? <Text art="klein">{erinnerungen.keineErlaubnis}</Text> : null}
          </>
        ) : null}
      </Card>

      <Text art="untertitel">{inhalt.listeTitel}</Text>
      {daten.liste.length === 0 ? <Text leise>{inhalt.leer}</Text> : null}
      {daten.liste.map((m) => (
        <Pressable key={m.id} accessibilityRole="button" onPress={() => oeffnen(m)}>
          <Card gedaempft>
            <Text art="klein" leise>
              {datum(m.datum)}
            </Text>
            {m.dinge.map((d) => (
              <Text key={d}>• {d}</Text>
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
