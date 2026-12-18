import { texte } from '@/content';
import { AufnahmenListe, Screen, Text } from '@/ui';

/** Eigene Gegengift-Aufnahmen zum Anhören (aufgenommen bei Kernthemen und Gegengifte). */
export default function AufnahmenSeite() {
  return (
    <Screen>
      <Text>{texte.aufnahmenEinleitung}</Text>
      <AufnahmenListe titel={texte.aufnahmenTitel} />
    </Screen>
  );
}
