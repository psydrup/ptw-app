import { useAudioPlayer } from 'expo-audio';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { emdr as inhalt, klaenge, type EmdrRichtung } from '@/content';
import { abstand, farben, radius } from '@/design';
import { verlaufMerken } from '@/storage';
import { Button, Card, Chips, Regler, Screen, Text } from '@/ui';

const DURCHGANG = 30_000;
const PUNKT = 36;
const HOEHE = 280;
/** Stufe 1–10 → Sekunden für eine Bewegung von einer Seite zur anderen. */
const sekundenJeSeite = (stufe: number) => 1.6 - (stufe - 1) * 0.13;

/** Start- und Endpunkt (0–1) je Richtung. */
const WEGE: Record<EmdrRichtung, [number, number, number, number]> = {
  waagerecht: [0, 0.5, 1, 0.5],
  senkrecht: [0.5, 0, 0.5, 1],
  'diagonal-ab': [0, 0, 1, 1],
  'diagonal-auf': [0, 1, 1, 0],
};

/** Bilaterale Stimulation: Punkt und/oder Ton wechseln links und rechts. Nichts wird gespeichert. */
export default function EmdrSeite() {
  const [punkt, setPunkt] = useState(true);
  const [ton, setTon] = useState(true);
  const [stufe, setStufe] = useState(5);
  const [richtung, setRichtung] = useState<EmdrRichtung>('waagerecht');
  const [laeuft, setLaeuft] = useState(false);
  const [fertig, setFertig] = useState(false);
  const [breite, setBreite] = useState(0);
  const [pos] = useState(() => new Animated.ValueXY({ x: 0, y: 0 }));
  const links = useAudioPlayer(klaenge.links);
  const rechts = useAudioPlayer(klaenge.rechts);

  const [x0, y0, x1, y1] = WEGE[richtung];
  const spielraumX = Math.max(0, breite - PUNKT);
  const spielraumY = HOEHE - PUNKT;

  // Ruheposition: Mitte.
  useEffect(() => {
    if (!laeuft) pos.setValue({ x: spielraumX / 2, y: spielraumY / 2 });
  }, [laeuft, spielraumX, spielraumY, pos]);

  useEffect(() => {
    if (!laeuft) return;
    const start = Date.now();
    const periode = sekundenJeSeite(stufe) * 1000;
    let letzteSeite = -1;
    let rahmen = 0;
    const schritt = () => {
      const t = Date.now() - start;
      if (t >= DURCHGANG) {
        setLaeuft(false);
        setFertig(true);
        return;
      }
      const phase = t / periode;
      const seite = Math.floor(phase);
      // Sanfte Bewegung: am Rand langsamer, in der Mitte schneller.
      const anteil = (1 - Math.cos(Math.PI * phase)) / 2;
      pos.setValue({ x: (x0 + (x1 - x0) * anteil) * spielraumX, y: (y0 + (y1 - y0) * anteil) * spielraumY });
      if (seite !== letzteSeite) {
        letzteSeite = seite;
        if (ton) {
          const p = seite % 2 === 0 ? links : rechts;
          p.seekTo(0);
          p.play();
        }
      }
      rahmen = requestAnimationFrame(schritt);
    };
    rahmen = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(rahmen);
  }, [laeuft, stufe, ton, x0, y0, x1, y1, spielraumX, spielraumY, pos, links, rechts]);

  const starten = () => {
    setFertig(false);
    setLaeuft(true);
    verlaufMerken('uebung');
  };

  return (
    <Screen>
      <Card gedaempft>
        <Text art="textFett">{inhalt.hinweis}</Text>
      </Card>
      {!laeuft ? <Text>{inhalt.einleitung}</Text> : null}
      <View style={styles.flaeche} onLayout={(e) => setBreite(e.nativeEvent.layout.width)}>
        {punkt && breite > 0 ? <Animated.View style={[styles.punkt, { transform: pos.getTranslateTransform() }]} /> : null}
      </View>
      {fertig ? (
        <Card>
          <Text>{inhalt.ende}</Text>
        </Card>
      ) : null}
      {laeuft ? (
        <Button titel={inhalt.stopp} onPress={() => (setLaeuft(false), setFertig(true))} />
      ) : (
        <>
          <Button titel={fertig ? inhalt.nochmal : inhalt.starten} onPress={starten} />
          <Card>
            <Chips
              optionen={[
                { id: 'punkt', name: inhalt.punkt },
                { id: 'ton', name: inhalt.ton, beschreibung: inhalt.tonHinweis },
              ]}
              gewaehlt={[punkt && 'punkt', ton && 'ton'].filter((x): x is string => !!x)}
              onUmschalten={(id) => (id === 'punkt' ? setPunkt(!punkt) : setTon(!ton))}
            />
            <Text art="textFett">{inhalt.tempo}</Text>
            <Regler
              beschriftung={inhalt.tempo}
              min={1}
              max={10}
              wert={stufe}
              onAendern={setStufe}
              skala={{ links: inhalt.langsam, rechts: inhalt.schnell }}
            />
            <Text art="textFett">{inhalt.richtungTitel}</Text>
            <Chips nebeneinander optionen={inhalt.richtungen} gewaehlt={[richtung]} onUmschalten={setRichtung} />
          </Card>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flaeche: { height: HOEHE, backgroundColor: farben.flaeche, borderRadius: radius.l, overflow: 'hidden', marginVertical: abstand.s },
  punkt: { position: 'absolute', width: PUNKT, height: PUNKT, borderRadius: PUNKT / 2, backgroundColor: farben.akzent },
});
