import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { aufnahme, gebrauchsanweisung as inhalt, type GrundbeduerfnisId } from '@/content';
import { abstand } from '@/design';
import {
  leereGebrauchsanweisung,
  leeresThema,
  themaEntfernen,
  themaSetzen,
  themaVervollstaendigen,
  type Gebrauchsanweisung,
  type Kernthema,
} from '@/logik/gebrauchsanweisung';
import { aufnahmeLoeschen, SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Chips, GegengiftAufnahme, Screen, Text, TextFeld } from '@/ui';

const umschalten = <T,>(liste: T[], x: T) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x]);

/** Ein Kernthema Schritt für Schritt erarbeiten oder nachschärfen. */
export default function ThemaSeite() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { wert: g, setzen, geladen } = useGespeichert<Gebrauchsanweisung>(
    SCHLUESSEL.gebrauchsanweisung,
    leereGebrauchsanweisung,
  );

  if (!geladen) return <Screen>{null}</Screen>;
  const vorhanden = (g.themen ?? []).find((t) => t.id === id);
  return (
    <Formular
      key={vorhanden?.id ?? 'neu'}
      start={vorhanden ? themaVervollstaendigen(vorhanden) : leeresThema()}
      istNeu={!vorhanden}
      g={{ ...leereGebrauchsanweisung, ...g }}
      setzen={setzen}
      // Nach dem Neuladen gibt es keine vorige Seite, dann geht es zur Übersicht.
      zurueck={() => (router.canGoBack() ? router.back() : router.replace('/gebrauchsanweisung'))}
    />
  );
}

type FormularProps = {
  start: Kernthema;
  istNeu: boolean;
  g: Gebrauchsanweisung;
  setzen: (g: Gebrauchsanweisung) => Promise<void>;
  zurueck: () => void;
};

function Formular({ start, istNeu, g, setzen, zurueck }: FormularProps) {
  const [t, setT] = useState<Kernthema>(start);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);
  const f = inhalt.felder;
  const text = (name: 'streit' | 'ausloeser' | 'kernsatz' | 'gefuehleEigene' | 'gegengift' | 'gegengiftWie') => ({
    ...f[name],
    wert: t[name],
    onAendern: (wert: string) => setT({ ...t, [name]: wert }),
  });

  async function speichern() {
    await setzen(themaSetzen(g, t));
    zurueck();
  }

  async function loeschen() {
    if (!loeschenGefragt) return setLoeschenGefragt(true);
    await aufnahmeLoeschen(t.id);
    await setzen(themaEntfernen(g, t.id));
    zurueck();
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: t.kernsatz || inhalt.eintragTitel }} />
      <Card>
        <TextFeld {...text('streit')} />
      </Card>
      <Card>
        <TextFeld {...text('ausloeser')} />
      </Card>
      <Card>
        <TextFeld {...text('kernsatz')} />
      </Card>
      <Card>
        <Text art="textFett">{f.gefuehle.titel}</Text>
        <Text art="klein" leise>
          {f.gefuehle.hinweis}
        </Text>
        <Chips
          optionen={inhalt.gefuehlVorschlaege.map((x) => ({ id: x, name: x }))}
          gewaehlt={t.gefuehle}
          onUmschalten={(x) => setT({ ...t, gefuehle: umschalten(t.gefuehle, x) })}
          nebeneinander
        />
        <TextFeld {...text('gefuehleEigene')} mehrzeilig={false} />
      </Card>
      <Card>
        <Text art="textFett">{f.beduerfnisse.titel}</Text>
        <Text art="klein" leise>
          {f.beduerfnisse.hinweis}
        </Text>
        <Chips
          optionen={inhalt.grundbeduerfnisse}
          gewaehlt={t.beduerfnisse}
          onUmschalten={(x: GrundbeduerfnisId) => setT({ ...t, beduerfnisse: umschalten(t.beduerfnisse, x) })}
        />
      </Card>
      <Card>
        <TextFeld {...text('gegengift')} />
        <TextFeld {...text('gegengiftWie')} />
      </Card>
      {istNeu ? (
        <Text art="klein" leise>
          {aufnahme.erstNachSpeichern}
        </Text>
      ) : (
        <GegengiftAufnahme id={t.id} />
      )}
      <View style={styles.knoepfe}>
        <Button art="neben" titel={inhalt.abbrechen} onPress={zurueck} />
        <Button titel={inhalt.speichern} onPress={speichern} />
      </View>
      {!istNeu && (
        <Button
          art="neben"
          titel={loeschenGefragt ? inhalt.loeschenBestaetigen : inhalt.loeschen}
          onPress={loeschen}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  knoepfe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
