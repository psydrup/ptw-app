import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { gebrauchsanweisung as allgemein, listen, texte, type ListeId, type ListenFeld, type ListenInhalt } from '@/content';
import { abstand, farben } from '@/design';
import { eintragEntfernen, eintragSetzen, listenSchluessel, neuerEintrag, type ListenEintrag } from '@/logik/liste';
import { useGespeichert } from '@/storage';
import { Button, Card, Chips, Regler, Screen, Text, TextFeld } from '@/ui';

/** Einen Eintrag einer Liste anlegen oder bearbeiten. */
export default function EintragSeite() {
  const router = useRouter();
  const { liste: listeId, id } = useLocalSearchParams<{ liste: string; id?: string }>();
  const inhalt = listen[listeId as ListeId];
  const { wert: eintraege, setzen, geladen } = useGespeichert<ListenEintrag[]>(listenSchluessel(listeId), []);

  // Nach dem Neuladen gibt es keine vorige Seite, dann geht es zur Übersicht.
  const zurueck = () =>
    router.canGoBack() ? router.back() : router.replace({ pathname: '/liste/[liste]', params: { liste: listeId } });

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
        await setzen(eintragSetzen(eintraege, e));
        zurueck();
      }}
      entfernen={async (eid) => {
        await setzen(eintragEntfernen(eintraege, eid));
        zurueck();
      }}
      abbrechen={zurueck}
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
  const namensFeld = inhalt.felder[0].id;
  const setzeWert = (feld: string, text: string) => setEintrag((e) => ({ ...e, werte: { ...e.werte, [feld]: text } }));

  return (
    <Screen>
      <Stack.Screen options={{ title: inhalt.eintragTitel }} />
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
            {f.regler ? (
              <ReglerFeld feld={f} wert={eintrag.werte[f.id]} onAendern={(w) => setzeWert(f.id, w)} />
            ) : f.auswahl ? (
              <>
                <Text art="textFett">{f.titel}</Text>
                {f.hinweis ? (
                  <Text art="klein" leise>
                    {f.hinweis}
                  </Text>
                ) : null}
                <Chips
                  optionen={f.auswahl}
                  gewaehlt={eintrag.werte[f.id] ? [eintrag.werte[f.id]] : []}
                  onUmschalten={(x) => setzeWert(f.id, eintrag.werte[f.id] === x ? '' : x)}
                />
              </>
            ) : (
              <TextFeld {...f} mehrzeilig={i > 0} wert={eintrag.werte[f.id] ?? ''} onAendern={(text) => setzeWert(f.id, text)} />
            )}
          </View>
        ))}
      </Card>
      <View style={styles.knoepfe}>
        <Button art="neben" titel={allgemein.abbrechen} onPress={abbrechen} />
        <Button titel={allgemein.speichern} onPress={() => speichern(eintrag)} />
      </View>
      {!istNeu && (
        <Button
          art="neben"
          titel={loeschenGefragt ? allgemein.loeschenBestaetigen : texte.eintragLoeschen}
          onPress={() => (loeschenGefragt ? entfernen(eintrag.id) : setLoeschenGefragt(true))}
        />
      )}
    </Screen>
  );
}

/** Regler mit ganzen Zahlen; der Wert wird wie die Textfelder als Text gespeichert. */
function ReglerFeld({ feld, wert, onAendern }: { feld: ListenFeld; wert?: string; onAendern: (w: string) => void }) {
  const r = feld.regler!;
  const zahl = wert === undefined || wert === '' ? r.start : Number(wert);
  return (
    <View style={styles.feld}>
      <Text art="textFett">
        {feld.titel} <Text farbe={farben.akzent}>{wert ? zahl : ''}</Text>
      </Text>
      {feld.hinweis ? (
        <Text art="klein" leise>
          {feld.hinweis}
        </Text>
      ) : null}
      <Regler
        beschriftung={feld.titel}
        min={r.min}
        max={r.max}
        wert={zahl}
        onAendern={(w) => onAendern(String(w))}
        skala={{ links: r.links, mitte: r.mitte, rechts: r.rechts }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  feld: { gap: abstand.s },
  abschnitt: { marginTop: abstand.m },
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
