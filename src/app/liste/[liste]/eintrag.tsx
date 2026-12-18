import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { anerkennung, gebrauchsanweisung as allgemein, listen, teilen as teilenInhalt, texte, type ListeId, type ListenInhalt } from '@/content';
import { abstand, farben, radius } from '@/design';
import {
  eintragEntfernen,
  eintragSetzen,
  listenSchluessel,
  neuerEintrag,
  type ListenEintrag,
} from '@/logik/liste';
import type { GeteiltesPaket } from '@/logik/teilen';
import { ritualAlsIcs } from '@/logik/heute';
import { eintragAlsText } from '@/logik/nachricht';
import { aktivitaetMerken, SCHLUESSEL, textAlsDateiSpeichern, textTeilen, useGespeichert } from '@/storage';
import { Button, Card, Screen, Text, TextFeld } from '@/ui';

/** Einen Eintrag einer Liste anlegen oder bearbeiten. */
export default function EintragSeite() {
  const router = useRouter();
  const { liste: listeId, id } = useLocalSearchParams<{ liste: string; id?: string }>();
  const inhalt = listen[listeId as ListeId];
  const { wert: eintraege, setzen, geladen } = useGespeichert<ListenEintrag[]>(listenSchluessel(listeId), []);

  if (!inhalt) {
    return (
      <Screen>
        <Text>{texte.seiteNichtGefunden}</Text>
      </Screen>
    );
  }
  if (!geladen) return <Screen>{null}</Screen>;
  const vorhanden = eintraege.find((e) => e.id === id);
  return (
    <Formular
      key={vorhanden?.id ?? 'neu'}
      inhalt={inhalt}
      start={vorhanden ?? neuerEintrag()}
      istNeu={!vorhanden}
      speichern={async (e) => {
        if (!vorhanden && (inhalt.id === 'versoehnung' || inhalt.id === 'konflikte')) {
          await aktivitaetMerken(inhalt.id === 'versoehnung' ? 'versoehnung' : 'konflikt');
        }
        await setzen(eintragSetzen(eintraege, e));
        router.back();
      }}
      entfernen={async (eid) => {
        await setzen(eintragEntfernen(eintraege, eid));
        router.back();
      }}
      abbrechen={() => router.back()}
    />
  );
}

type FormularProps = {
  inhalt: ListenInhalt;
  start: ListenEintrag;
  istNeu: boolean;
  speichern: (e: ListenEintrag) => Promise<void>;
  entfernen: (id: string) => Promise<void>;
  abbrechen: () => void;
};

function Formular({ inhalt, start, istNeu, speichern, entfernen, abbrechen }: FormularProps) {
  const [eintrag, setEintrag] = useState(start);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);
  const [karte, setKarte] = useState(false);
  const [kopiert, setKopiert] = useState(false);
  const [gemacht, setGemacht] = useState(false);
  const hatInhalt = inhalt.felder.some((f) => eintrag.werte[f.id]);

  async function senden() {
    setKopiert((await textTeilen(eintragAlsText(inhalt, eintrag.werte))) === 'kopiert');
  }

  if (karte) {
    return (
      <Screen>
        <View style={styles.karte}>
          {inhalt.felder
            .filter((f) => eintrag.werte[f.id])
            .map((f) => (
              <View key={f.id} style={styles.kartenFeld}>
                {f.abschnitt ? (
                  <Text art="untertitel" farbe={farben.akzentText}>
                    {f.abschnitt}
                  </Text>
                ) : null}
                <Text art="klein" farbe={farben.akzentText}>
                  {f.titel}
                </Text>
                <Text art="untertitel" farbe={farben.akzentText}>
                  {eintrag.werte[f.id]}
                </Text>
              </View>
            ))}
        </View>
        <Button art="neben" titel={allgemein.abbrechen} onPress={() => setKarte(false)} />
      </Screen>
    );
  }
  const namensFeld = inhalt.felder[0].id;
  const setzeWert = (feld: string, text: string) =>
    setEintrag({ ...eintrag, werte: { ...eintrag.werte, [feld]: text } });

  return (
    <Screen>
      <Stack.Screen options={{ title: inhalt.eintragTitel }} />
      {inhalt.zeigeVomAnderen ? <VomAnderen {...inhalt.zeigeVomAnderen} /> : null}
      {istNeu && inhalt.vorschlaege.length > 0 && (
        <Card gedaempft>
          <Text art="textFett">{inhalt.vorschlaegeTitel}</Text>
          {inhalt.vorschlaege.map((v) => (
            <Pressable key={v.name} accessibilityRole="button" onPress={() => setzeWert(namensFeld, v.name)}>
              <Text>
                <Text art="textFett" farbe={farben.akzent}>
                  {v.name}
                </Text>{' '}
                <Text leise>{v.beschreibung}</Text>
              </Text>
            </Pressable>
          ))}
        </Card>
      )}
      <Card>
        {inhalt.felder.map((f, i) => (
          <View key={f.id} style={styles.feld}>
            {f.abschnitt ? (
              <Text art="untertitel" style={styles.abschnitt}>
                {f.abschnitt}
              </Text>
            ) : null}
            <TextFeld
              {...f}
              mehrzeilig={i > 0}
              wert={eintrag.werte[f.id] ?? ''}
              onAendern={(text) => setzeWert(f.id, text)}
            />
          </View>
        ))}
      </Card>
      <View style={styles.knoepfe}>
        <Button art="neben" titel={allgemein.abbrechen} onPress={abbrechen} />
        <Button titel={allgemein.speichern} onPress={() => speichern(eintrag)} />
      </View>
      {hatInhalt ? (
        <View style={styles.knoepfe}>
          {inhalt.karte ? <Button art="neben" titel={inhalt.karte} onPress={() => setKarte(true)} /> : null}
          <Button art="neben" titel={kopiert ? teilenInhalt.nachrichtKopiert : teilenInhalt.alsNachricht} onPress={senden} />
        </View>
      ) : null}
      {inhalt.id === 'rituale' && !istNeu ? (
        <Button
          titel={gemacht ? anerkennung.ritualGezaehlt : anerkennung.ritualGemacht}
          onPress={() => !gemacht && aktivitaetMerken('ritual').then(() => setGemacht(true))}
        />
      ) : null}
      {inhalt.kalender && Platform.OS === 'web' && eintrag.werte[namensFeld] ? (
        <Card gedaempft>
          <Button
            art="neben"
            titel={inhalt.kalender.knopf}
            onPress={() =>
              textAlsDateiSpeichern(`${inhalt.kalender!.dateiname}.ics`, ritualAlsIcs(eintrag), 'text/calendar')
            }
          />
          <Text art="klein" leise>
            {inhalt.kalender.hinweis}
          </Text>
        </Card>
      ) : null}
      {!istNeu && (
        <Button
          art="neben"
          titel={loeschenGefragt ? allgemein.loeschenBestaetigen : 'Eintrag löschen'}
          onPress={() => (loeschenGefragt ? entfernen(eintrag.id) : setLoeschenGefragt(true))}
        />
      )}
    </Screen>
  );
}

/** Was der andere zu Gegengift und Sprachen der Liebe geteilt hat, als Anregung. */
function VomAnderen({ titel, leer }: { titel: string; leer: string }) {
  const { wert: paket } = useGespeichert<GeteiltesPaket | null>(SCHLUESSEL.vomAnderen, null);
  const gegengifte = (paket?.k ?? []).filter((k) => k.g || k.w);
  const hatEtwas = gegengifte.length > 0 || (paket?.l?.length ?? 0) > 0;
  return (
    <Card gedaempft>
      <Text art="textFett">{titel}</Text>
      {!hatEtwas && <Text leise>{leer}</Text>}
      {gegengifte.map((k, i) => (
        <Text key={i}>
          <Text farbe={farben.akzent}>{k.s || '…'}: </Text>
          {[k.g, k.w].filter(Boolean).join(' · ')}
        </Text>
      ))}
      {paket?.l?.length ? <Text leise>{paket.l.join(', ')}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  feld: { gap: abstand.s },
  karte: { backgroundColor: farben.akzent, borderRadius: radius.l, padding: abstand.xl, gap: abstand.l, minHeight: 360, justifyContent: 'center' },
  kartenFeld: { gap: abstand.xs },
  abschnitt: { marginTop: abstand.m },
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
