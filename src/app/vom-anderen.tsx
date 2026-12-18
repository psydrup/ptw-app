import { useState } from 'react';

import { teilen as inhalt } from '@/content';
import type { GeteiltesPaket } from '@/logik/teilen';
import { loeschen, SCHLUESSEL, useGespeichert } from '@/storage';
import { Button, Card, PaketAnzeige, Screen, Text } from '@/ui';

/** Zeigt, was der andere geteilt hat. */
export default function VomAnderenSeite() {
  const { wert: paket, setzen } = useGespeichert<GeteiltesPaket | null>(SCHLUESSEL.vomAnderen, null);
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  if (!paket) {
    return (
      <Screen>
        <Card gedaempft>
          <Text leise>{inhalt.vomAnderenLeer}</Text>
        </Card>
      </Screen>
    );
  }

  async function weg() {
    if (!loeschenGefragt) return setLoeschenGefragt(true);
    await loeschen(SCHLUESSEL.vomAnderen);
    await setzen(null);
    setLoeschenGefragt(false);
  }

  return (
    <Screen>
      <PaketAnzeige paket={paket} />
      <Button
        art="neben"
        titel={loeschenGefragt ? inhalt.vomAnderenLoeschenBestaetigen : inhalt.vomAnderenLoeschen}
        onPress={weg}
      />
    </Screen>
  );
}

