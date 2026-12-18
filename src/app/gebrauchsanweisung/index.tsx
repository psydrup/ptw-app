import { useRouter } from 'expo-router';

import { gebrauchsanweisung as inhalt } from '@/content';
import { farben } from '@/design';
import {
  gefuehleText,
  leereGebrauchsanweisung,
  themaVervollstaendigen,
  type Gebrauchsanweisung,
} from '@/logik/gebrauchsanweisung';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, Grafik, Screen, Text } from '@/ui';

/** Übersicht der Kernthemen. */
export default function GebrauchsanweisungSeite() {
  const router = useRouter();
  const { wert: g, geladen } = useGespeichert<Gebrauchsanweisung>(
    SCHLUESSEL.gebrauchsanweisung,
    leereGebrauchsanweisung,
  );

  if (!geladen) return <Screen>{null}</Screen>;
  const themen = (g.themen ?? []).map(themaVervollstaendigen);
  const voll = themen.length >= inhalt.maxAnzahl;

  return (
    <Screen>
      <Grafik id="modul-gebrauchsanweisung" hoehe={120} />
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.einleitung.map((absatz) => (
        <Text key={absatz}>{absatz}</Text>
      ))}

      <Text art="untertitel">{inhalt.kernthemenTitel}</Text>
      {themen.length === 0 && <Text leise>{inhalt.kernthemenLeer}</Text>}
      {themen.map((t) => {
        const ausloeser = t.ausloeser.split('\n').map((z) => z.trim()).filter(Boolean).join(' · ');
        const gefuehle = gefuehleText(t);
        return (
          <Card key={t.id} href={{ pathname: '/gebrauchsanweisung/thema', params: { id: t.id } }}>
            <Text art="textFett">{t.kernsatz || '…'}</Text>
            {ausloeser ? (
              <Text art="klein" leise numberOfLines={2}>
                {inhalt.kurz.ausloeser}: {ausloeser}
              </Text>
            ) : null}
            {gefuehle ? (
              <Text art="klein" leise>
                {inhalt.kurz.gefuehle}: {gefuehle}
              </Text>
            ) : null}
            {t.gegengift ? (
              <Text farbe={farben.akzent}>
                {inhalt.kurz.gegengift}: {t.gegengift}
              </Text>
            ) : null}
          </Card>
        );
      })}
      {voll ? (
        <Card gedaempft>
          <Text>{inhalt.maxHinweis}</Text>
        </Card>
      ) : (
        <Button titel={inhalt.neu} onPress={() => router.push('/gebrauchsanweisung/thema')} />
      )}

      <Text art="klein" leise>
        {inhalt.teilenHinweis}
      </Text>
    </Screen>
  );
}
