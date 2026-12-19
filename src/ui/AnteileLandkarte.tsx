import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { ListenInhalt } from '@/content';
import { abstand, farben, toene, type Ton } from '@/design';
import type { ListenEintrag } from '@/logik/liste';

import { Card } from './Card';
import { Text } from './Text';

/** Farbton je Bereich der Landkarte (in Reihenfolge der Auswahl). */
const TOENE: Ton[] = ['rose', 'himmel', 'sand'];
const PUNKT = 14;

/**
 * Landkarte der Anteile: „Ich“ in der Mitte, die Bereiche (z. B. Exile, Manager,
 * Firefighter) als Drittel des Kreises. Je höher der Regler-Wert, desto näher an der Mitte.
 */
export function AnteileLandkarte({ inhalt, eintraege }: { inhalt: ListenInhalt; eintraege: ListenEintrag[] }) {
  const [breite, setBreite] = useState(0);
  const k = inhalt.landkarte!;
  const artFeld = inhalt.felder.find((f) => f.id === k.artFeld);
  const naeheFeld = inhalt.felder.find((f) => f.id === k.naeheFeld);
  const bereiche = artFeld?.auswahl ?? [];
  const r = naeheFeld?.regler ?? { min: -10, max: 10, start: 0 };
  const name = inhalt.felder[0].id;

  const g = breite;
  const mitte = g / 2;
  const innen = g * 0.12;
  const aussen = g * 0.46;
  const offen = eintraege.filter((e) => !bereiche.some((b) => b.id === e.werte[k.artFeld]));

  const punkte = bereiche.flatMap((b, bi) => {
    const liste = eintraege.filter((e) => e.werte[k.artFeld] === b.id);
    // Jeder Bereich ist ein Drittel des Kreises; oben beginnt der erste.
    const start = -90 - 60 + bi * 120;
    return liste.map((e, i) => {
      const winkel = ((start + (120 * (i + 1)) / (liste.length + 1)) * Math.PI) / 180;
      const wert = e.werte[k.naeheFeld] ? Number(e.werte[k.naeheFeld]) : r.start;
      const anteil = (r.max - wert) / (r.max - r.min);
      const abstandMitte = innen + 18 + anteil * (aussen - innen - 24);
      return { e, ton: TOENE[bi % TOENE.length], x: mitte + Math.cos(winkel) * abstandMitte, y: mitte + Math.sin(winkel) * abstandMitte };
    });
  });

  return (
    <Card>
      <Text art="untertitel">{k.titel}</Text>
      <Text art="klein" leise>
        {k.erklaerung}
      </Text>
      <View style={styles.legende}>
        {bereiche.map((b, i) => (
          <View key={b.id} style={styles.legendeEintrag}>
            <View style={[styles.punkt, { backgroundColor: toene[TOENE[i % TOENE.length]].symbol }]} />
            <Text art="klein">{b.name}</Text>
          </View>
        ))}
      </View>
      <View style={[styles.flaeche, { height: g }]} onLayout={(ev) => setBreite(Math.min(ev.nativeEvent.layout.width, 420))}>
        {g > 0 ? (
          <>
            {[aussen, (aussen + innen) / 2].map((ring) => (
              <View
                key={ring}
                style={[styles.ring, { left: mitte - ring, top: mitte - ring, width: ring * 2, height: ring * 2, borderRadius: ring }]}
              />
            ))}
            {bereiche.map((_, bi) => {
              const w = ((-90 - 60 + bi * 120) * Math.PI) / 180;
              return (
                <View
                  key={bi}
                  style={[
                    styles.trenner,
                    {
                      left: mitte + (Math.cos(w) * aussen) / 2 - aussen / 2,
                      top: mitte + (Math.sin(w) * aussen) / 2,
                      width: aussen,
                      transform: [{ rotate: `${w}rad` }],
                    },
                  ]}
                />
              );
            })}
            <View
              style={[styles.ich, { left: mitte - innen, top: mitte - innen, width: innen * 2, height: innen * 2, borderRadius: innen }]}>
              <Text art="textFett" farbe={farben.akzentText}>
                {k.ich}
              </Text>
            </View>
            {punkte.map((p) => (
              <View key={p.e.id} style={[styles.anteil, { left: p.x - 50, top: p.y - PUNKT / 2 }]}>
                <View style={[styles.punkt, { backgroundColor: toene[p.ton].symbol }]} />
                <Text art="klein" numberOfLines={1} style={styles.anteilName}>
                  {p.e.werte[name] || '…'}
                </Text>
              </View>
            ))}
          </>
        ) : null}
      </View>
      {offen.length > 0 ? (
        <Text art="klein" leise>
          {k.offen}: {offen.map((e) => e.werte[name] || '…').join(', ')}
        </Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  flaeche: { width: '100%', maxWidth: 420, alignSelf: 'center', marginVertical: abstand.m },
  ring: { position: 'absolute', borderWidth: 1, borderColor: farben.rand, borderStyle: 'dashed' },
  trenner: { position: 'absolute', height: 1, backgroundColor: farben.rand },
  ich: { position: 'absolute', backgroundColor: farben.akzent, alignItems: 'center', justifyContent: 'center' },
  anteil: { position: 'absolute', width: 100, alignItems: 'center' },
  anteilName: { textAlign: 'center' },
  punkt: { width: PUNKT, height: PUNKT, borderRadius: PUNKT / 2 },
  legende: { flexDirection: 'row', flexWrap: 'wrap', gap: abstand.m },
  legendeEintrag: { flexDirection: 'row', alignItems: 'center', gap: abstand.xs },
});
