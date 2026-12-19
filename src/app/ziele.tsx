import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { trigger, ziele as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import { sortiert, type BereichsDaten } from '@/logik/bereichsliste';
import { aktuelle, erreichte, MAX_ZIELE, neuesZiel, zielSpeichern, type ErinnerungsTakt, type Ziel } from '@/logik/ziele';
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
        {vorhanden && !z.erreicht && z.titel.trim() ? (
          <Button
            art="neben"
            titel={inhalt.alsErreicht}
            onPress={() => setzen(zielSpeichern(liste, { ...z, erreicht: true, prozent: 100 })).then(() => setBearbeitet(null))}
          />
        ) : null}
        {vorhanden && z.erreicht && aktuelle(liste).length < MAX_ZIELE ? (
          <Button
            art="neben"
            titel={inhalt.wiederAufnehmen}
            onPress={() => setzen(zielSpeichern(liste, { ...z, erreicht: false })).then(() => setBearbeitet(null))}
          />
        ) : null}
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

      {aktuelle(liste).length === 0 ? <Text leise>{inhalt.leer}</Text> : null}
      {aktuelle(liste).map((z) => (
        <View key={z.id} style={styles.ziel}>
          <Pressable accessibilityRole="button" onPress={() => (setLoeschenGefragt(false), setBearbeitet(z))}>
            <Card>
              <Text art="untertitel">{z.titel}</Text>
              {z.zieldatum ? (
                <Text art="klein" leise>
                  {inhalt.bis} {z.zieldatum}
                </Text>
              ) : null}
              <Balken beschriftung={z.woran || inhalt.felder.prozent} prozent={z.prozent} />
            </Card>
          </Pressable>
          {z.prozent >= inhalt.fastErreichtAb ? (
            <Card gedaempft>
              <Text>{inhalt.fastErreicht.replace('{prozent}', String(z.prozent))}</Text>
              <Button
                titel={inhalt.fastErreichtJa}
                onPress={() =>
                  setzen(zielSpeichern(liste, { ...z, erreicht: true, prozent: 100 })).then(
                    () => (setLoeschenGefragt(false), setBearbeitet(neuesZiel())),
                  )
                }
              />
            </Card>
          ) : null}
        </View>
      ))}
      {aktuelle(liste).length < MAX_ZIELE ? (
        <Button titel={inhalt.neu} onPress={() => (setLoeschenGefragt(false), setBearbeitet(neuesZiel()))} />
      ) : (
        <Text art="klein" leise>
          {inhalt.maxErreicht}
        </Text>
      )}

      {erreichte(liste).length > 0 ? (
        <>
          <Text art="untertitel">{inhalt.erreichtTitel}</Text>
          {erreichte(liste).map((z) => (
            <Pressable key={z.id} accessibilityRole="button" onPress={() => (setLoeschenGefragt(false), setBearbeitet(z))}>
              <Card gedaempft>
                <Text art="textFett">✓ {z.titel}</Text>
              </Card>
            </Pressable>
          ))}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
  bereich: { gap: 2 },
  ziel: { gap: abstand.s },
});
