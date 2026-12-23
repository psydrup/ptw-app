import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { abstand, farben } from '@/design';

import { Text } from './Text';

export type GrafikPunkt = {
  id: string;
  wert: number;
  /** Zwei kurze Zeilen unter dem Punkt, z. B. Datum und Uhrzeit. */
  unten: [string, string];
  /** Vorlesetext für den Punkt. */
  beschriftung: string;
};

type Props = {
  punkte: GrafikPunkt[];
  min: number;
  max: number;
  gewaehlt?: string;
  onWahl: (id: string) => void;
};

const SPALTE = 56;
const HOEHE = 180;
const RAND = 24;
const FUSS = 44;
const PUNKT = 14;

/** Punkte mit Verbindungslinie, seitlich scrollbar. Jeder Punkt ist antippbar, der neueste steht rechts. */
export function PunktGrafik({ punkte, min, max, gewaehlt, onWahl }: Props) {
  const scroll = useRef<ScrollViewInstance>(null);
  const [breite, setBreite] = useState(0);
  const x = (i: number) => i * SPALTE + SPALTE / 2;
  const y = (wert: number) => RAND + ((max - wert) / (max - min)) * (HOEHE - 2 * RAND);
  const linien = [max, Math.floor((min + max) / 2), min];

  return (
    <View style={styles.reihe}>
      <View style={styles.achse}>
        {linien.map((w) => (
          <Text key={w} art="klein" leise style={[styles.achsenwert, { top: y(w) - 10 }]}>
            {w}
          </Text>
        ))}
      </View>
      <ScrollView
        ref={scroll}
        horizontal
        style={styles.scroll}
        onLayout={(ev) => setBreite(ev.nativeEvent.layout.width)}
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}>
        <View style={{ width: Math.max(punkte.length * SPALTE, breite), height: HOEHE + FUSS }}>
          {linien.map((w) => (
            <View key={w} style={[styles.gitter, { top: y(w) }]} />
          ))}
          {punkte.slice(1).map((p, i) => {
            const [x1, y1, x2, y2] = [x(i), y(punkte[i].wert), x(i + 1), y(p.wert)];
            const laenge = Math.hypot(x2 - x1, y2 - y1);
            return (
              <View
                key={p.id}
                style={[
                  styles.linie,
                  {
                    left: (x1 + x2) / 2 - laenge / 2,
                    top: (y1 + y2) / 2 - 1,
                    width: laenge,
                    transform: [{ rotate: `${Math.atan2(y2 - y1, x2 - x1)}rad` }],
                  },
                ]}
              />
            );
          })}
          {punkte.map((p, i) => {
            const aktiv = p.id === gewaehlt;
            const groesse = aktiv ? PUNKT + 6 : PUNKT;
            return (
              <Pressable
                key={p.id}
                accessibilityRole="button"
                accessibilityLabel={p.beschriftung}
                accessibilityState={{ selected: aktiv }}
                onPress={() => onWahl(p.id)}
                style={[styles.spalte, { left: i * SPALTE }]}>
                <View
                  style={[
                    styles.punkt,
                    { width: groesse, height: groesse, borderRadius: groesse / 2, top: y(p.wert) - groesse / 2, left: (SPALTE - groesse) / 2 },
                  ]}
                />
                {aktiv ? (
                  <Text art="etikett" style={[styles.wert, { top: y(p.wert) - 30 }]}>
                    {p.wert}
                  </Text>
                ) : null}
                <View style={styles.fuss}>
                  <Text art={aktiv ? 'etikett' : 'klein'} leise={!aktiv}>
                    {p.unten[0]}
                  </Text>
                  <Text art={aktiv ? 'etikett' : 'klein'} leise={!aktiv}>
                    {p.unten[1]}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  reihe: { flexDirection: 'row' },
  achse: { width: 24, height: HOEHE },
  achsenwert: { position: 'absolute', right: abstand.xs },
  scroll: { flex: 1 },
  gitter: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: farben.trenner },
  linie: { position: 'absolute', height: 2, backgroundColor: farben.akzent },
  spalte: { position: 'absolute', top: 0, width: SPALTE, height: HOEHE + FUSS },
  punkt: { position: 'absolute', backgroundColor: farben.akzent, borderWidth: 2, borderColor: farben.flaeche },
  wert: { position: 'absolute', left: 0, right: 0, textAlign: 'center' },
  fuss: { position: 'absolute', top: HOEHE, left: 0, right: 0, alignItems: 'center' },
});
