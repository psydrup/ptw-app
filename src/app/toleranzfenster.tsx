import Slider from '@react-native-community/slider';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { toleranzfenster as inhalt, type ToleranzBereich } from '@/content';
import { abstand, farben, radius, zonenFarben } from '@/design';
import { listenSchluessel, type ListenEintrag } from '@/logik/liste';
import type { GeteiltesPaket } from '@/logik/teilen';
import { SCHLUESSEL, textTeilen, useGespeichert } from '@/storage';
import { Button, Card, Chips, Screen, Text } from '@/ui';

const ZONE = 64;

const { min, max, unten, rand, ausserhalb } = inhalt.grenzen;

/** Welcher Bereich passt zum Wert? */
function bereichFuer(wert: number): ToleranzBereich {
  if (wert >= ausserhalb) return 'ueber';
  if (wert <= unten) return 'unter';
  if (wert >= rand) return 'rand';
  return 'fenster';
}

/** Abstand des Punkts von oben im Bild: oben Übererregung, Mitte Fenster, unten Untererregung (je ZONE Pixel). */
function punktY(wert: number) {
  const obenGrenze = ausserhalb - 0.5;
  const untenGrenze = unten + 0.5;
  const rein = (x: number, von: number, bis: number) => (x - von) / (bis - von);
  if (wert > obenGrenze) return ZONE * (1 - rein(wert, obenGrenze, max)) * 0.85 + 8;
  if (wert < untenGrenze) return 2 * ZONE + ZONE * rein(untenGrenze - wert, 0, untenGrenze - min) * 0.7 + 8;
  return ZONE + ZONE * (1 - rein(wert, untenGrenze, obenGrenze));
}

/** Toleranzfenster: Wert von -5 bis 10 einstellen, sehen, was jetzt hilft, und es dem anderen zeigen. */
export default function ToleranzfensterSeite() {
  const { wert: beschuetzer } = useGespeichert<ListenEintrag[]>(listenSchluessel('beschuetzer'), []);
  const { wert: anderer } = useGespeichert<GeteiltesPaket | null>(SCHLUESSEL.vomAnderen, null);
  const [wert, setWert] = useState(3);
  const [aktiver, setAktiver] = useState<string | null>(null);
  const [gefuehle, setGefuehle] = useState<string[]>([]);
  const [kopiert, setKopiert] = useState(false);

  const bereich = bereichFuer(wert);
  const b = inhalt.bereiche[bereich];
  const namen = beschuetzer.map((e) => e.werte.name).filter(Boolean);
  const angespannt = wert >= rand || wert <= unten;
  const nachricht = [
    b.nachricht.replace('{wert}', String(wert)),
    angespannt && aktiver && inhalt.beschuetzerSatz.replace('{name}', aktiver),
    angespannt && gefuehle.length > 0 && inhalt.gefuehlSatz.replace('{gefuehle}', gefuehle.join(', ')),
  ]
    .filter(Boolean)
    .join(' ');

  async function senden() {
    setKopiert((await textTeilen(nachricht)) === 'kopiert');
  }

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>

      <View style={styles.bild} accessible accessibilityLabel={`${inhalt.reglerFrage}: ${wert} von 10. ${b.titel}`}>
        <View style={[styles.zone, { backgroundColor: zonenFarben.ueber }]}>
          <Text art="klein">{inhalt.zonen.ueber}</Text>
        </View>
        <View style={[styles.zone, styles.fenster]}>
          <Text art="klein">{inhalt.zonen.fenster}</Text>
        </View>
        <View style={[styles.zone, { backgroundColor: zonenFarben.unter }]}>
          <Text art="klein">{inhalt.zonen.unter}</Text>
        </View>
        <View style={[styles.punkt, { top: punktY(wert) - 11 }]}>
          <Text art="etikett" farbe={farben.akzentText}>
            {wert}
          </Text>
        </View>
      </View>

      <Card>
        <Text art="textFett">
          {inhalt.reglerFrage} {wert}
        </Text>
        <Slider
          accessibilityLabel={inhalt.reglerFrage}
          minimumValue={min}
          maximumValue={max}
          step={1}
          value={wert}
          onValueChange={(w) => (setWert(Math.round(w)), setKopiert(false))}
          minimumTrackTintColor={farben.akzent}
          maximumTrackTintColor={farben.rand}
          thumbTintColor={farben.akzent}
          style={styles.regler}
        />
        <View style={styles.skala}>
          <Text art="klein" leise>
            {inhalt.skala.min}
          </Text>
          <Text art="klein" leise>
            {inhalt.skala.null}
          </Text>
          <Text art="klein" leise>
            {inhalt.skala.max}
          </Text>
        </View>
      </Card>

      <Card>
        <Text art="untertitel">{b.titel}</Text>
        <Text>{b.text}</Text>
        {b.links.map((l) => (
          <Card key={l.pfad} href={l.pfad as Href} gedaempft>
            <Text farbe={farben.akzent}>{l.text} ›</Text>
          </Card>
        ))}
      </Card>

      {angespannt ? (
        <>
          {namen.length > 0 ? (
            <Card>
              <Text art="textFett">{inhalt.beschuetzerTitel}</Text>
              <Text art="klein" leise>
                {inhalt.beschuetzerHinweis}
              </Text>
              <Chips
                nebeneinander
                optionen={namen.map((n) => ({ id: n, name: n }))}
                gewaehlt={aktiver ? [aktiver] : []}
                onUmschalten={(n) => setAktiver(aktiver === n ? null : n)}
              />
            </Card>
          ) : null}
          <Card>
            <Text art="textFett">{inhalt.gefuehlTitel}</Text>
            <Text art="klein" leise>
              {inhalt.gefuehlHinweis}
            </Text>
            <Chips
              nebeneinander
              optionen={inhalt.eigentlicheGefuehle.map((g) => ({
                id: g,
                name: g,
              }))}
              gewaehlt={gefuehle}
              onUmschalten={(g) => setGefuehle(gefuehle.includes(g) ? gefuehle.filter((x) => x !== g) : [...gefuehle, g])}
            />
          </Card>
        </>
      ) : null}

      <Card gedaempft>
        <Text art="klein" leise>
          {inhalt.vorschau}
        </Text>
        <Text>{nachricht}</Text>
        <Button titel={inhalt.senden} onPress={senden} />
        {kopiert ? <Text farbe={farben.akzent}>{inhalt.kopiert}</Text> : null}
      </Card>

      {anderer?.k?.length ? (
        <Card href="/gegengift">
          <Text art="textFett">{inhalt.anderenTitel}</Text>
          <Text farbe={farben.akzent}>{inhalt.gegengiftLink}</Text>
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  bild: { borderRadius: radius.l, overflow: 'hidden' },
  zone: {
    height: ZONE,
    justifyContent: 'center',
    paddingLeft: abstand.m,
    paddingRight: 56,
  },
  fenster: {
    backgroundColor: zonenFarben.fenster,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: zonenFarben.rand,
  },
  punkt: {
    position: 'absolute',
    right: abstand.m,
    width: 30,
    height: 22,
    borderRadius: radius.rund,
    backgroundColor: zonenFarben.punkt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  regler: { width: '100%', height: 44 },
  skala: { flexDirection: 'row', justifyContent: 'space-between' },
});
