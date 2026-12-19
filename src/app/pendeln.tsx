import { useAudioPlayer } from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { klaenge, koerperkarte, pendeln as inhalt } from '@/content';
import { abstand, toene } from '@/design';
import { mmss } from '@/logik/useCountdown';
import { verlaufMerken } from '@/storage';
import { Button, Card, Koerperfigur, Regler, Screen, Text } from '@/ui';

const GESAMT = 180;
const name = (b: string) => koerperkarte.bereiche[b]?.alle ?? koerperkarte.bereiche[b]?.vorne ?? b;

/** Pendeln: Aufmerksamkeit wechselt zwischen Anspannung und angenehmer Stelle, mit Ton bei jedem Wechsel. Nichts wird gespeichert. */
export default function PendelnSeite() {
  const [anspannung, setAnspannung] = useState<string | null>(null);
  const [angenehm, setAngenehm] = useState<string | null>(null);
  const [dauer, setDauer] = useState(15);
  const [laeuft, setLaeuft] = useState(false);
  const [vergangen, setVergangen] = useState(0);
  const [fertig, setFertig] = useState(false);
  const glocke = useAudioPlayer(klaenge.glocke);
  const start = useRef(0);

  useEffect(() => {
    if (!laeuft) return;
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - start.current) / 1000);
      setVergangen(s);
      if (s >= GESAMT) {
        setLaeuft(false);
        setFertig(true);
      }
    }, 250);
    return () => clearInterval(t);
  }, [laeuft]);

  const phase = Math.floor(vergangen / dauer);
  const beiAnspannung = phase % 2 === 0 && !fertig;

  // Ton bei jedem Wechsel (auch am Anfang).
  useEffect(() => {
    if (!laeuft) return;
    glocke.seekTo(0);
    glocke.play();
  }, [phase, laeuft, glocke]);

  const beginnen = () => {
    start.current = Date.now();
    setVergangen(0);
    setFertig(false);
    setLaeuft(true);
    verlaufMerken('uebung');
  };

  const farbeVon = (b: string) => {
    const aktiv = laeuft ? (beiAnspannung ? anspannung : angenehm) : null;
    if (b === anspannung) return laeuft && aktiv !== b ? toene.rose.flaeche : toene.rose.symbol;
    if (b === angenehm) return laeuft && aktiv !== b ? toene.salbei.flaeche : toene.salbei.symbol;
    return undefined;
  };

  return (
    <Screen>
      {!laeuft && !fertig ? <Text>{inhalt.einleitung}</Text> : null}
      {!laeuft && !fertig ? <Text art="textFett">{anspannung ? inhalt.schritt2 : inhalt.schritt1}</Text> : null}
      {laeuft ? (
        <Card>
          <Text art="untertitel">{beiAnspannung ? inhalt.zurAnspannung : inhalt.zumAngenehmen}</Text>
          <Text art="textFett">{name((beiAnspannung ? anspannung : angenehm) ?? '')}</Text>
          <Text leise>{beiAnspannung ? inhalt.zurAnspannungText : inhalt.zumAngenehmenText}</Text>
          <Text art="klein" leise>
            {mmss(Math.max(0, GESAMT - vergangen))}
          </Text>
        </Card>
      ) : null}
      {fertig ? (
        <Card>
          <Text art="untertitel">{inhalt.ende}</Text>
          <Text>{inhalt.endeText}</Text>
        </Card>
      ) : null}
      <Koerperfigur
        beschriftung={name}
        farbeVon={farbeVon}
        onTippen={
          laeuft
            ? undefined
            : (b) =>
                !anspannung || angenehm ? (setAnspannung(b), setAngenehm(null), setFertig(false)) : b !== anspannung && setAngenehm(b)
        }
      />
      {anspannung ? (
        <View style={styles.legende}>
          <Text art="klein">
            <Text art="klein" farbe={toene.rose.symbol}>
              ●
            </Text>{' '}
            {inhalt.gewaehltAnspannung}: {name(anspannung)}
          </Text>
          {angenehm ? (
            <Text art="klein">
              <Text art="klein" farbe={toene.salbei.symbol}>
                ●
              </Text>{' '}
              {inhalt.gewaehltAngenehm}: {name(angenehm)}
            </Text>
          ) : null}
        </View>
      ) : null}
      {anspannung && angenehm && !laeuft ? (
        <Card>
          <Text art="textFett">
            {inhalt.dauerTitel} {dauer} {inhalt.sekunden}
          </Text>
          <Text art="klein" leise>
            {inhalt.dauerHinweis}
          </Text>
          <Regler
            beschriftung={inhalt.dauerTitel}
            min={10}
            max={30}
            wert={dauer}
            onAendern={setDauer}
            skala={{ links: '10', rechts: '30' }}
          />
          <Button titel={fertig ? inhalt.nochmal : inhalt.starten} onPress={beginnen} />
          <Button art="neben" titel={inhalt.neuWaehlen} onPress={() => (setAnspannung(null), setAngenehm(null), setFertig(false))} />
        </Card>
      ) : null}
      {laeuft ? <Button art="neben" titel={inhalt.stopp} onPress={() => (setLaeuft(false), setFertig(true))} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  legende: { gap: abstand.xs },
});
