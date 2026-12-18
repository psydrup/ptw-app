import { useState } from 'react';

import { ressourcen as inhalt, texte } from '@/content';
import { farben } from '@/design';
import { SCHLUESSEL, useGespeichert, type Profil } from '@/storage';
import { Button, Card, Grafik, Screen, Text, TextFeld } from '@/ui';

/** Ressourcen je Bereich: eine Sache pro Zeile. */
type Ressourcen = Record<string, string>;

const zeilen = (text: string | undefined) =>
  (text ?? '')
    .split('\n')
    .map((z) => z.trim())
    .filter(Boolean);

export default function RessourcenSeite() {
  const { wert: daten, setzen, geladen } = useGespeichert<Ressourcen>(SCHLUESSEL.ressourcen, {});
  const { wert: profil } = useGespeichert<Profil | null>(SCHLUESSEL.profil, null);
  const [modus, setModus] = useState<'ansehen' | 'bearbeiten' | null>(null);

  if (!geladen) return <Screen>{null}</Screen>;
  const gruppen = inhalt.gruppen.filter((g) => g.zielgruppen.includes(profil?.zielgruppe ?? 'patienten'));
  const hatEintraege = Object.values(daten).some((t) => zeilen(t).length > 0);
  const aktuell = modus ?? (hatEintraege ? 'ansehen' : 'bearbeiten');

  return (
    <Screen>
      <Grafik id="modul-ressourcen" hoehe={120} />
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.einleitung.map((absatz) => (
        <Text key={absatz}>{absatz}</Text>
      ))}
      {aktuell === 'bearbeiten' && (
        <Text art="klein" leise>
          {texte.autoGespeichert}
        </Text>
      )}
      <Button
        art="neben"
        titel={aktuell === 'ansehen' ? inhalt.bearbeiten : inhalt.ansehen}
        onPress={() => setModus(aktuell === 'ansehen' ? 'bearbeiten' : 'ansehen')}
      />

      {aktuell === 'ansehen' && !hatEintraege && <Text leise>{inhalt.ansehenLeer}</Text>}
      {aktuell === 'ansehen' && hatEintraege && <Text>{inhalt.ansehenEinleitung}</Text>}

      {gruppen.map((gruppe) => {
        if (aktuell === 'ansehen') {
          const gefuellt = gruppe.bereiche.filter((b) => zeilen(daten[b.id]).length > 0);
          if (gefuellt.length === 0) return null;
          return (
            <Card key={gruppe.id}>
              <Text art="untertitel">{gruppe.titel}</Text>
              {gefuellt.map((b) => (
                <Card key={b.id} gedaempft>
                  <Text art="textFett" farbe={farben.akzent}>
                    {b.titel}
                  </Text>
                  {zeilen(daten[b.id]).map((z, i) => (
                    <Text key={i}>• {z}</Text>
                  ))}
                </Card>
              ))}
            </Card>
          );
        }
        return (
          <Card key={gruppe.id}>
            <Text art="untertitel">{gruppe.titel}</Text>
            <Text leise>{gruppe.einleitung}</Text>
            {gruppe.bereiche.map((b) => (
              <TextFeld
                key={b.id}
                {...b}
                wert={daten[b.id] ?? ''}
                onAendern={(text) => {
                  // Beim Tippen im Bearbeiten-Modus bleiben, auch wenn jetzt Einträge da sind.
                  if (modus === null) setModus('bearbeiten');
                  setzen({ ...daten, [b.id]: text });
                }}
              />
            ))}
          </Card>
        );
      })}
    </Screen>
  );
}
