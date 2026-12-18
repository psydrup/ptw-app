import { modi, zielgruppen } from '@/content';
import { SCHLUESSEL, useGespeichert, type Profil } from '@/storage';
import { ModulListe, Screen, Text } from '@/ui';

const modus = modi.find((m) => m.id === 'selbstexploration')!;

/** Startseite = Bereich „Selbstexploration“. */
export default function Selbstexploration() {
  const { wert: profil } = useGespeichert<Profil | null>(SCHLUESSEL.profil, null);
  const gruppe = zielgruppen.find((z) => z.id === profil?.zielgruppe) ?? zielgruppen[0];

  return (
    <Screen>
      <Text leise>{gruppe.begruessung}</Text>
      <Text art="untertitel">{modus.titel}</Text>
      <Text leise>{modus.einleitung}</Text>
      <ModulListe modus="selbstexploration" zielgruppe={gruppe.id} />
    </Screen>
  );
}
