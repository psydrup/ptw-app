import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { teilen as inhalt } from '@/content';
import { farben } from '@/design';
import { istPaket, type GeteiltesPaket } from '@/logik/teilen';
import { geteiltesAuspackenKlein, SCHLUESSEL, schreiben } from '@/storage';
import { Button, Card, PaketAnzeige, Screen, Text } from '@/ui';

/** Öffnet einen geteilten Link (Inhalt im #-Teil) und bietet das Speichern an. */
export default function EmpfangenSeite() {
  const router = useRouter();
  const [paket, setPaket] = useState<GeteiltesPaket | null>(null);
  const [fehler, setFehler] = useState(false);

  useEffect(() => {
    const code = Platform.OS === 'web' ? window.location.hash.slice(1) : '';
    geteiltesAuspackenKlein<unknown>(code)
      .then((p) => (istPaket(p) ? setPaket(p) : setFehler(true)))
      .catch(() => setFehler(true));
  }, []);

  async function speichern() {
    if (!paket) return;
    await schreiben(SCHLUESSEL.vomAnderen, paket);
    router.replace('/vom-anderen');
  }

  if (fehler) {
    return (
      <Screen>
        <Card gedaempft>
          <Text farbe={farben.hilfe}>{inhalt.empfangenFehler}</Text>
        </Card>
      </Screen>
    );
  }
  if (!paket) return <Screen>{null}</Screen>;

  return (
    <Screen>
      <Text>{inhalt.empfangenText}</Text>
      <Button titel={inhalt.empfangenSpeichern} onPress={speichern} />
      <PaketAnzeige paket={paket} />
    </Screen>
  );
}
