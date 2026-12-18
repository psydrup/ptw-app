import { heute, modi, texte, zielgruppen } from '@/content';
import { farben } from '@/design';
import { vorschlaege, vorschlagFuerHeute } from '@/logik/heute';
import { listenSchluessel, type ListenEintrag } from '@/logik/liste';
import type { GeteiltesPaket } from '@/logik/teilen';
import { SCHLUESSEL, useGespeichert, type Profil } from '@/storage';
import { Card, hatModule, ModulListe, Screen, Text } from '@/ui';

const modus = modi.find((m) => m.id === 'alltag')!;

export default function Bereich() {
  const { wert: profil } = useGespeichert<Profil | null>(SCHLUESSEL.profil, null);
  const gruppe = zielgruppen.find((z) => z.id === profil?.zielgruppe) ?? zielgruppen[0];

  return (
    <Screen>
      <Text leise>{modus.einleitung}</Text>
      {gruppe.id === 'paare' ? <HeuteFuerDich /> : null}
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

/** Täglich wechselnde kleine Idee aus den geteilten Gegengiften und den eigenen Ritualen. */
function HeuteFuerDich() {
  const { wert: paket } = useGespeichert<GeteiltesPaket | null>(SCHLUESSEL.vomAnderen, null);
  const { wert: rituale } = useGespeichert<ListenEintrag[]>(listenSchluessel('rituale'), []);
  const v = vorschlagFuerHeute(vorschlaege(paket, rituale, heute));
  return (
    <Card>
      <Text art="etikett" farbe={farben.akzent}>
        {heute.titel}
      </Text>
      {v ? (
        <>
          <Text art="textFett">{v.text}</Text>
          <Text art="klein" leise>
            {v.herkunft === 'anderer' ? heute.vonAnderem : heute.ausRitual}
          </Text>
        </>
      ) : (
        <Text leise>{heute.leer}</Text>
      )}
    </Card>
  );
}
