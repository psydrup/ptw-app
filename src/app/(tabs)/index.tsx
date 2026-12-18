import { modi, zielgruppen } from '@/content';
import { SCHLUESSEL, useGespeichert, type Profil } from '@/storage';
import { Anerkennung, ModulListe, Screen, Text } from '@/ui';

const modus = modi.find((m) => m.id === 'vorbereiten')!;

/** Startseite = Bereich „Vorbereiten“. */
export default function Vorbereiten() {
  const { wert: profil } = useGespeichert<Profil | null>(SCHLUESSEL.profil, null);
  const gruppe = zielgruppen.find((z) => z.id === profil?.zielgruppe) ?? zielgruppen[0];

  return (
    <Screen>
      <Text leise>{gruppe.begruessung}</Text>
      <Text art="untertitel">{modus.titel}</Text>
      <Text leise>{modus.einleitung}</Text>
      <ModulListe modus="vorbereiten" zielgruppe={gruppe.id} />
      {gruppe.id === 'paare' ? <Anerkennung /> : null}
    </Screen>
  );
}
