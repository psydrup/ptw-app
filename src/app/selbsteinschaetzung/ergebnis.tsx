import { useLocalSearchParams, useRouter } from 'expo-router';

import { selbsteinschaetzung as inhalt } from '@/content';
import { aehnlichStark, sortiert, type Einschaetzung } from '@/logik/selbsteinschaetzung';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Balken, Button, Card, Grafik, Screen, Text } from '@/ui';

const datumFormat = new Intl.DateTimeFormat('de-DE', { dateStyle: 'long', timeStyle: 'short' });

/** Ergebnis einer gespeicherten Einschätzung. */
export default function SelbsteinschaetzungErgebnis() {
  const router = useRouter();
  const { datum } = useLocalSearchParams<{ datum?: string }>();
  const { wert: verlauf, geladen } = useGespeichert<Einschaetzung[]>(SCHLUESSEL.selbsteinschaetzungen, []);

  if (!geladen) return <Screen>{null}</Screen>;
  const eintrag = verlauf.find((e) => e.datum === datum) ?? verlauf[verlauf.length - 1];
  if (!eintrag) {
    return (
      <Screen>
        <Text>{inhalt.verlaufLeer}</Text>
      </Screen>
    );
  }

  const reihenfolge = sortiert(eintrag.anteile);
  const staerkster = inhalt.stile.find((s) => s.id === reihenfolge[0])!;
  const aehnlich = aehnlichStark(eintrag.anteile);

  return (
    <Screen>
      <Text art="titel">{inhalt.ergebnisTitel}</Text>
      <Text leise>{datumFormat.format(new Date(eintrag.datum))}</Text>
      <Text>{inhalt.ergebnisEinleitung}</Text>
      <Card>
        {inhalt.stile.map((s) => (
          <Balken key={s.id} beschriftung={s.name} prozent={eintrag.anteile[s.id]} />
        ))}
      </Card>

      {aehnlich ? (
        <Text>{inhalt.ergebnisAehnlich}</Text>
      ) : (
        <Text>
          {inhalt.ergebnisStaerkster} <Text art="textFett">{staerkster.name}</Text>
        </Text>
      )}

      {reihenfolge.map((id) => {
        const stil = inhalt.stile.find((s) => s.id === id)!;
        return (
          <Card key={id}>
            <Grafik id={stil.grafik} hoehe={64} />
            <Text art="textFett">
              {stil.name} · {eintrag.anteile[id]} %
            </Text>
            <Text>{stil.beschreibung}</Text>
          </Card>
        );
      })}
      <Card gedaempft>
        <Text art="klein" leise>
          {inhalt.hinweis}
        </Text>
      </Card>
      <Button art="neben" titel={inhalt.verlaufTitel} onPress={() => router.navigate('/selbsteinschaetzung')} />
    </Screen>
  );
}
