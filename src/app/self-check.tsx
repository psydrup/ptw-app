import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';

import { selfCheck as inhalt } from '@/content';
import { Button, Card, Chips, Grafik, Screen, Text } from '@/ui';

/** Self-Check: die 8 Qualitäten des Selbst antippen. Nichts wird gespeichert. */
export default function SelfCheckSeite() {
  const router = useRouter();
  const [gespuert, setGespuert] = useState<string[]>([]);
  return (
    <Screen>
      <Grafik id="modul-self" hoehe={110} />
      <Text>{inhalt.einleitung}</Text>
      <Text art="untertitel">{inhalt.frage}</Text>
      <Chips
        optionen={inhalt.qualitaeten}
        gewaehlt={gespuert}
        onUmschalten={(id) => setGespuert(gespuert.includes(id) ? gespuert.filter((x) => x !== id) : [...gespuert, id])}
      />
      <Card gedaempft>
        <Text>{inhalt.ausklang}</Text>
      </Card>
      {/* Immer gleich sichtbar, hängt bewusst nicht von der Auswahl ab. */}
      <Text>{inhalt.anteile.text}</Text>
      <Button titel={inhalt.anteile.knopf} onPress={() => router.push(inhalt.anteile.pfad as Href)} />
    </Screen>
  );
}
