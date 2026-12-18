import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { trigger, ziele as inhalt } from '@/content';
import { abstand, farben, radius } from '@/design';
import { sortiert, type BereichsDaten } from '@/logik/bereichsliste';
import { MAX_ZIELE, neuesZiel, zielSpeichern, type ErinnerungsTakt, type Ziel } from '@/logik/ziele';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Balken, Button, Card, Chips, Regler, Screen, Text, TextFeld } from '@/ui';

/** Ein bis drei Therapieziele mit Zielerreichung, Verlauf und Zeitraum; darüber die Trigger als Orientierung. */
export default function ZieleSeite() {
  const { wert: liste, setzen } = useGespeichert<Ziel[]>(SCHLUESSEL.ziele, []);
  const { wert: triggerDaten } = useGespeichert<BereichsDaten>(SCHLUESSEL.trigger, {});
  const [bearbeitet, setBearbeitet] = useState<Ziel | null>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  const triggerBereiche = trigger.bereiche
    .map((b) => ({ ...b, eintraege: sortiert(triggerDaten[b.id] ?? [], true) }))
    .filter((b) => b.eintraege.length > 0);

  if (bearbeitet) {
    const z = bearbeitet;
    const f = inhalt.felder;
    const vorhanden = liste.some((x) => x.id === z.id);
    return (
      <Screen>
        <Card>
          <TextFeld {...f.titel} wert={z.titel} onAendern={(titel) => setBearbeitet({ ...z, titel })} />
          <TextFeld {...f.woran} wert={z.woran} onAendern={(woran) => setBearbeitet({ ...z, woran })} />
        </Card>
        <Card>
          <Text art="textFett">
            {f.prozent} <Text farbe={farben.akzent}>{z.prozent} %</Text>
          </Text>
          <Regler
            beschriftung={f.prozent}
            min={0}
            max={100}
            wert={z.prozent}
            onAendern={(prozent) => setBearbeitet({ ...z, prozent })}
            skala={{ links: '0 %', mitte: '50 %', rechts: '100 %' }}
          />
        </Card>
        <Card>
          <TextFeld {...f.zieldatum} mehrzeilig={false} wert={z.zieldatum} onAendern={(zieldatum) => setBearbeitet({ ...z, zieldatum })} />
          <Text art="textFett">{f.erinnerung}</Text>
          <Chips
            optionen={inhalt.takte}
            gewaehlt={[z.erinnerung]}
            onUmschalten={(erinnerung: ErinnerungsTakt) => setBearbeitet({ ...z, erinnerung })}
          />
          {z.erinnerung !== 'keine' ? (
            <Text art="klein" leise>
              {inhalt.erinnerungFolgt}
            </Text>
          ) : null}
        </Card>
        <View style={styles.knoepfe}>
          <Button art="neben" titel={inhalt.abbrechen} onPress={() => setBearbeitet(null)} />
          <Button
            titel={inhalt.speichern}
            onPress={() => (z.titel.trim() ? setzen(zielSpeichern(liste, z)) : Promise.resolve()).then(() => setBearbeitet(null))}
          />
        </View>
        {vorhanden ? (
          <Button
            art="neben"
            titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen}
            onPress={() =>
              loeschenGefragt
                ? setzen(liste.filter((x) => x.id !== z.id)).then(() => (setBearbeitet(null), setLoeschenGefragt(false)))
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

      <Card gedaempft>
        <Text art="untertitel">{inhalt.triggerTitel}</Text>
        <Text art="klein" leise>
          {inhalt.triggerHinweis}
        </Text>
        {triggerBereiche.length === 0 ? <Text leise>{inhalt.triggerLeer}</Text> : null}
        {triggerBereiche.map((b) => (
          <View key={b.id} style={styles.bereich}>
            <Text art="textFett">{b.titel}</Text>
            {b.eintraege.map((e) => (
              <Text key={e.id}>
                {e.text} <Text farbe={farben.akzent}>{e.wert}</Text>
              </Text>
            ))}
          </View>
        ))}
        <Card href="/trigger">
          <Text farbe={farben.akzent}>{inhalt.triggerLink} ›</Text>
        </Card>
      </Card>

      {liste.length === 0 ? <Text leise>{inhalt.leer}</Text> : null}
      {liste.map((z) => (
        <Pressable key={z.id} accessibilityRole="button" onPress={() => (setLoeschenGefragt(false), setBearbeitet(z))}>
          <Card>
            <Text art="untertitel">{z.titel}</Text>
            {z.zieldatum ? (
              <Text art="klein" leise>
                {inhalt.bis} {z.zieldatum}
              </Text>
            ) : null}
            <Balken beschriftung={z.woran || inhalt.felder.prozent} prozent={z.prozent} />
            {z.verlauf.length > 1 ? <Verlauf punkte={z.verlauf} /> : null}
          </Card>
        </Pressable>
      ))}
      {liste.length < MAX_ZIELE ? (
        <Button titel={inhalt.neu} onPress={() => (setLoeschenGefragt(false), setBearbeitet(neuesZiel()))} />
      ) : (
        <Text art="klein" leise>
          {inhalt.maxErreicht}
        </Text>
      )}
    </Screen>
  );
}

/** Kleine Säulen für die bisherigen Einschätzungen, älteste links. */
function Verlauf({ punkte }: { punkte: Ziel['verlauf'] }) {
  const letzte = punkte.slice(-12);
  return (
    <View style={styles.verlauf} accessibilityLabel={`${inhalt.verlaufTitel}: ${letzte.map((p) => `${p.prozent} %`).join(', ')}`}>
      {letzte.map((p) => (
        <View key={p.datum} style={styles.saeuleRahmen}>
          <View style={[styles.saeule, { height: `${Math.max(4, p.prozent)}%` }]} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
  bereich: { gap: 2 },
  verlauf: { flexDirection: 'row', alignItems: 'flex-end', gap: abstand.xs, height: 40 },
  saeuleRahmen: { flex: 1, height: '100%', justifyContent: 'flex-end' },
  saeule: { backgroundColor: farben.akzent, borderRadius: radius.s, opacity: 0.8 },
});
