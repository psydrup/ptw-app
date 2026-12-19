import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { listen, texte, type ListeId } from '@/content';
import { listenSchluessel, type ListenEintrag } from '@/logik/liste';
import { useGespeichert } from '@/storage';
import { AnteileLandkarte, Button, Card, Ebenen, Grafik, Kreislauf, Screen, Text } from '@/ui';

/** Übersicht einer eigenen Liste, z. B. „Meine Beschützer“. */
export default function ListenSeite() {
  const router = useRouter();
  const { liste: listeId } = useLocalSearchParams<{ liste: string }>();
  const inhalt = listen[listeId as ListeId];
  const { wert: eintraege } = useGespeichert<ListenEintrag[]>(listenSchluessel(listeId), []);

  if (!inhalt) {
    return (
      <Screen>
        <Text>{texte.seiteNichtGefunden}</Text>
      </Screen>
    );
  }
  const [erstes, ...weitere] = inhalt.felder;

  return (
    <Screen>
      <Stack.Screen options={{ title: inhalt.titel }} />
      <Grafik id={inhalt.grafik} hoehe={120} />
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.einleitung.map((absatz) => (
        <Text key={absatz}>{absatz}</Text>
      ))}

      {inhalt.schaubilder ? (
        <>
          <Kreislauf inhalt={inhalt.schaubilder.kreislauf} />
          <Ebenen inhalt={inhalt.schaubilder.ebenen} />
        </>
      ) : null}
      {inhalt.landkarte && eintraege.length > 0 ? <AnteileLandkarte inhalt={inhalt} eintraege={eintraege} /> : null}
      {eintraege.length === 0 && <Text leise>{inhalt.leer}</Text>}
      {(inhalt.neuesteZuerst ? [...eintraege].reverse() : eintraege).map((e) => (
        <Card key={e.id} href={{ pathname: '/liste/[liste]/eintrag', params: { liste: inhalt.id, id: e.id } }}>
          <Text art="textFett">{e.werte[erstes.id] || '…'}</Text>
          {weitere
            .filter((f) => e.werte[f.id])
            .slice(0, 2)
            .map((f) => (
              <Text key={f.id} art="klein" leise numberOfLines={2}>
                {/[?:]$/.test(f.titel) ? f.titel : `${f.titel}:`} {f.auswahl?.find((a) => a.id === e.werte[f.id])?.name ?? e.werte[f.id]}
              </Text>
            ))}
        </Card>
      ))}
      <Button titel={inhalt.neu} onPress={() => router.push({ pathname: '/liste/[liste]/eintrag', params: { liste: inhalt.id } })} />
      {inhalt.hinweis ? (
        <Text art="klein" leise>
          {inhalt.hinweis}
        </Text>
      ) : null}
    </Screen>
  );
}
