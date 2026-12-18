import { modi, texte, zielgruppen } from '@/content';
import { farben } from '@/design';
import { SCHLUESSEL, useGespeichert, type Profil } from '@/storage';
import { Card, hatModule, ModulListe, Screen, Text } from '@/ui';

const modus = modi.find((m) => m.id === 'versoehnung')!;

export default function Bereich() {
  const { wert: profil } = useGespeichert<Profil | null>(SCHLUESSEL.profil, null);
  const gruppe = zielgruppen.find((z) => z.id === profil?.zielgruppe) ?? zielgruppen[0];

  return (
    <Screen>
      <Text leise>{modus.einleitung}</Text>
      <ModulListe modus={modus.id} zielgruppe={gruppe.id} />
      {!hatModule(modus.id, gruppe.id) && modus.leer ? <Text leise>{modus.leer}</Text> : null}
      {modus.id === 'konflikt' && (
        <Card href="/hilfe">
          <Text art="textFett" farbe={farben.hilfe}>
            {texte.hilfeKnopf}
          </Text>
          <Text leise>{texte.hilfeNotfall}</Text>
        </Card>
      )}
    </Screen>
  );
}
