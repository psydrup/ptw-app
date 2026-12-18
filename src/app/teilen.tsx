import QRCode from 'qrcode';
import { useState } from 'react';
import { Image, Platform, StyleSheet } from 'react-native';

import { teilen as inhalt } from '@/content';
import { farben, radius } from '@/design';
import { leereGebrauchsanweisung, type Gebrauchsanweisung } from '@/logik/gebrauchsanweisung';
import { listenSchluessel, type ListenEintrag } from '@/logik/liste';
import { paketAlsText } from '@/logik/nachricht';
import { paketBauen, type TeilId } from '@/logik/teilen';
import { SCHLUESSEL, useGespeichert, zumTeilenVerpackenKlein } from '@/storage';
import { Button, Card, Chips, Screen, Text, TextFeld } from '@/ui';

/** Größte Linklänge, die als QR-Code noch gut scanbar ist. */
const MAX_LAENGE = 2200;

/** Auswahl treffen, QR-Code bzw. Link erzeugen. Der Inhalt steckt im #-Teil des Links. */
export default function TeilenSeite() {
  const { wert: g } = useGespeichert<Gebrauchsanweisung>(SCHLUESSEL.gebrauchsanweisung, leereGebrauchsanweisung);
  const { wert: beschuetzer } = useGespeichert<ListenEintrag[]>(listenSchluessel('beschuetzer'), []);
  const { wert: konflikte } = useGespeichert<ListenEintrag[]>(listenSchluessel('konflikte'), []);
  const { wert: rituale } = useGespeichert<ListenEintrag[]>(listenSchluessel('rituale'), []);
  const { wert: res } = useGespeichert<Record<string, string>>(SCHLUESSEL.ressourcen, {});
  const [auswahl, setAuswahl] = useState<TeilId[]>(['kernthemen']);
  const [name, setName] = useState('');
  const [link, setLink] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [kopiert, setKopiert] = useState(false);
  const [nachrichtKopiert, setNachrichtKopiert] = useState(false);

  if (Platform.OS !== 'web') {
    return (
      <Screen>
        <Text>{inhalt.nichtVerfuegbar}</Text>
      </Screen>
    );
  }

  function umschalten(id: TeilId) {
    setAuswahl(auswahl.includes(id) ? auswahl.filter((x) => x !== id) : [...auswahl, id]);
    setLink(null);
    setQr(null);
    setNachrichtKopiert(false);
  }

  async function erzeugen() {
    const paket = paketBauen(auswahl, name, { g, beschuetzer, ressourcen: res, konflikte, rituale });
    const code = await zumTeilenVerpackenKlein(paket);
    const neu = `${window.location.origin}/empfangen#${code}`;
    setLink(neu);
    setKopiert(false);
    setQr(
      neu.length <= MAX_LAENGE
        ? await QRCode.toDataURL(neu, { errorCorrectionLevel: 'L', margin: 2, width: 640, color: { dark: '#2B2420' } })
        : null,
    );
  }

  async function alsNachricht() {
    const paket = paketBauen(auswahl, name, { g, beschuetzer, ressourcen: res, konflikte, rituale });
    const code = await zumTeilenVerpackenKlein(paket);
    const text = paketAlsText(paket, `${window.location.origin}/empfangen#${code}`);
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {
        // abgebrochen oder nicht erlaubt: kopieren
      }
    }
    await navigator.clipboard.writeText(text);
    setNachrichtKopiert(true);
  }

  async function kopieren() {
    if (!link) return;
    await navigator.clipboard.writeText(link);
    setKopiert(true);
  }

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      <Text art="untertitel">{inhalt.auswahlTitel}</Text>
      <Chips optionen={inhalt.teile} gewaehlt={auswahl} onUmschalten={umschalten} />
      <Card>
        <TextFeld {...inhalt.name} wert={name} mehrzeilig={false} onAendern={(n) => (setName(n), setLink(null), setQr(null))} />
      </Card>
      {auswahl.length > 0 && (
        <>
          <Button titel={inhalt.erzeugen} onPress={erzeugen} />
          <Button art="neben" titel={nachrichtKopiert ? inhalt.nachrichtKopiert : inhalt.alsNachricht} onPress={alsNachricht} />
          <Text art="klein" leise>
            {inhalt.nachrichtHinweis}
          </Text>
        </>
      )}

      {link && qr && (
        <Card>
          <Image source={{ uri: qr }} style={styles.qr} accessibilityLabel="QR-Code zum Teilen" />
          <Text art="klein" leise>
            {inhalt.qrHinweis}
          </Text>
        </Card>
      )}
      {link && !qr && (
        <Card gedaempft>
          <Text>{inhalt.zuGross}</Text>
        </Card>
      )}
      {link && (
        <>
          <Button art="neben" titel={kopiert ? inhalt.linkKopiert : inhalt.linkKopieren} onPress={kopieren} />
          <Text art="klein" leise>
            {inhalt.linkHinweis}
          </Text>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  qr: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.m,
    backgroundColor: farben.flaeche,
  },
});
