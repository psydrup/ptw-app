import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { BereichsListeInhalt } from '@/content';
import { abstand, farben, radius } from '@/design';
import {
  eintragLoeschen,
  eintragSpeichern,
  neuerBereichsEintrag,
  sortiert,
  type BereichsDaten,
  type BereichsEintrag,
} from '@/logik/bereichsliste';
import { useGespeichert } from '@/storage';

import { Button } from './Button';
import { Card } from './Card';
import { Regler } from './Regler';
import { Text } from './Text';
import { TextFeld } from './TextFeld';

type Props = { inhalt: BereichsListeInhalt; schluessel: string };
type Bearbeitung = { bereich: string; eintrag: BereichsEintrag };

/** Lebensbereiche mit mehreren Einträgen, jeder mit Wert; je Bereich die stärksten zuerst. */
export function BereichsListe({ inhalt, schluessel }: Props) {
  const { wert: daten, setzen } = useGespeichert<BereichsDaten>(schluessel, {});
  const [bearbeitung, setBearbeitung] = useState<Bearbeitung | null>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);
  const oeffnen = (b: Bearbeitung) => (setLoeschenGefragt(false), setBearbeitung(b));
  const negativ = inhalt.skala.min < 0;
  const startWert = negativ ? inhalt.skala.min / 2 : inhalt.skala.max / 2;

  async function speichern() {
    if (!bearbeitung) return;
    const { bereich, eintrag } = bearbeitung;
    if (eintrag.text.trim()) await setzen(eintragSpeichern(daten, bereich, { ...eintrag, text: eintrag.text.trim() }));
    setBearbeitung(null);
  }

  return (
    <>
      {inhalt.einleitung.map((a) => (
        <Text key={a}>{a}</Text>
      ))}
      {inhalt.bereiche.map((b) => {
        const eintraege = sortiert(daten[b.id] ?? [], negativ);
        const offen = bearbeitung?.bereich === b.id ? bearbeitung : null;
        return (
          <Card key={b.id}>
            <Text art="untertitel">{b.titel}</Text>
            {eintraege.length === 0 && !offen ? <Text leise>{inhalt.leer}</Text> : null}
            {eintraege.map((e) =>
              offen?.eintrag.id === e.id ? null : (
                <Pressable
                  key={e.id}
                  accessibilityRole="button"
                  onPress={() => oeffnen({ bereich: b.id, eintrag: e })}
                  style={styles.zeile}>
                  <Text style={styles.text}>{e.text}</Text>
                  <Text art="textFett" farbe={farben.akzent}>
                    {e.wert > 0 ? `+${e.wert}` : e.wert}
                  </Text>
                </Pressable>
              ),
            )}
            {offen ? (
              <View style={styles.formular}>
                <TextFeld
                  titel={inhalt.textTitel}
                  beispiel={b.beispiel}
                  mehrzeilig={false}
                  wert={offen.eintrag.text}
                  onAendern={(text) => setBearbeitung({ ...offen, eintrag: { ...offen.eintrag, text } })}
                />
                <Text art="textFett">
                  {inhalt.wertFrage} <Text farbe={farben.akzent}>{offen.eintrag.wert}</Text>
                </Text>
                <Regler
                  beschriftung={inhalt.wertFrage}
                  min={inhalt.skala.min}
                  max={inhalt.skala.max}
                  wert={offen.eintrag.wert}
                  onAendern={(wert) => setBearbeitung({ ...offen, eintrag: { ...offen.eintrag, wert } })}
                  skala={{ links: inhalt.skala.links, rechts: inhalt.skala.rechts }}
                />
                <View style={styles.knoepfe}>
                  <Button art="neben" titel={inhalt.abbrechen} onPress={() => setBearbeitung(null)} />
                  <Button titel={inhalt.speichern} onPress={speichern} />
                </View>
                {(daten[b.id] ?? []).some((x) => x.id === offen.eintrag.id) ? (
                  <Button
                    art="neben"
                    titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen}
                    onPress={() =>
                      loeschenGefragt
                        ? (setzen(eintragLoeschen(daten, b.id, offen.eintrag.id)), setBearbeitung(null))
                        : setLoeschenGefragt(true)
                    }
                  />
                ) : null}
              </View>
            ) : (
              <Pressable
                accessibilityRole="button"
                onPress={() => oeffnen({ bereich: b.id, eintrag: neuerBereichsEintrag(startWert) })}>
                <Text farbe={farben.akzent}>{inhalt.neu}</Text>
              </Pressable>
            )}
          </Card>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  zeile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: abstand.s,
    paddingVertical: abstand.xs,
    borderBottomWidth: 1,
    borderColor: farben.trenner,
  },
  text: { flex: 1, minWidth: 0 },
  formular: { gap: abstand.s, padding: abstand.s, borderRadius: radius.m, backgroundColor: farben.flaecheGedaempft },
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
