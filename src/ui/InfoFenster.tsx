import { useRouter, type Href } from 'expo-router';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { infoFenster as inhalt, module, uebungen, type SeitenInfo } from '@/content';
import { abstand, farben, radius, schatten } from '@/design';
import { lesen, SCHLUESSEL, schreiben } from '@/storage';

import { Button } from './Button';
import { Text } from './Text';

type Kontext = { hatInfo: boolean; oeffnen: () => void };
const InfoKontext = createContext<Kontext>({
  hatInfo: false,
  oeffnen: () => {},
});

/** Für den „i“-Knopf oben: Gibt es zur aktuellen Seite ein Info-Fenster? */
export const useInfoFenster = () => useContext(InfoKontext);

function titelFuer(pfad: string) {
  const id = pfad.startsWith('/uebungen/') ? pfad.slice('/uebungen/'.length) : null;
  if (id) return uebungen.liste.find((u) => u.id === id)?.titel ?? '';
  return module.find((m) => m.pfad === pfad)?.titel ?? '';
}

function textFuer(pfad: string, info: SeitenInfo) {
  if (info.text) return info.text;
  const id = pfad.slice('/uebungen/'.length);
  return uebungen.liste.find((u) => u.id === id)?.untertitel ?? '';
}

/**
 * Zeigt beim ersten Öffnen einer Seite ein kurzes Info-Fenster (Erklärung, Buchbezug, Vorschritt).
 * Welche Seiten schon gezeigt wurden, steht im Speicher. Über useInfoFenster lässt es sich erneut öffnen.
 */
export function InfoFensterRahmen({ pfad, gesperrt, children }: { pfad: string; gesperrt: boolean; children: ReactNode }) {
  const router = useRouter();
  const [gesehen, setGesehen] = useState<string[] | null>(null);
  const [manuellFuer, setManuellFuer] = useState<string | null>(null);
  const info = inhalt.seiten[pfad];

  useEffect(() => {
    lesen<string[]>(SCHLUESSEL.infoGesehen).then((l) => setGesehen(l ?? []));
  }, []);

  const offen = gesehen !== null && (!gesehen.includes(pfad) || manuellFuer === pfad);

  function schliessen() {
    setManuellFuer(null);
    if (gesehen && !gesehen.includes(pfad)) {
      const neu = [...gesehen, pfad];
      setGesehen(neu);
      schreiben(SCHLUESSEL.infoGesehen, neu);
    }
  }

  function zuVorher(ziel: string) {
    schliessen();
    router.push(ziel as Href);
  }

  return (
    <InfoKontext.Provider value={{ hatInfo: !!info, oeffnen: () => setManuellFuer(pfad) }}>
      {children}
      {offen && info && !gesperrt ? (
        <View style={styles.schleier}>
          <Pressable style={StyleSheet.absoluteFill} onPress={schliessen} accessibilityLabel={inhalt.los} />
          <View style={styles.fenster} accessibilityViewIsModal>
            <ScrollView contentContainerStyle={styles.inhalt}>
              <Text art="untertitel">{titelFuer(pfad)}</Text>
              <Text>{textFuer(pfad, info)}</Text>
              <View style={styles.buch}>
                <Text art="klein" leise>
                  {inhalt.buchLabel}
                </Text>
                <Text art="textFett">{info.buch}</Text>
              </View>
              {info.vorher ? (
                <View style={styles.vorher}>
                  <Text art="klein" leise>
                    {inhalt.vorherLabel}
                  </Text>
                  <Text farbe={farben.akzent} onPress={() => zuVorher(info.vorher!.pfad)}>
                    {info.vorher.text} ›
                  </Text>
                </View>
              ) : null}
              <Button titel={inhalt.los} onPress={schliessen} />
            </ScrollView>
          </View>
        </View>
      ) : null}
    </InfoKontext.Provider>
  );
}

const styles = StyleSheet.create({
  schleier: {
    position: 'absolute',
    inset: 0,
    backgroundColor: farben.schleier,
    justifyContent: 'center',
    padding: abstand.l,
  },
  fenster: {
    backgroundColor: farben.flaeche,
    borderRadius: radius.l,
    maxHeight: '85%',
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    ...schatten.karte,
  },
  inhalt: { padding: abstand.l, gap: abstand.m },
  buch: {
    backgroundColor: farben.flaecheGedaempft,
    borderRadius: radius.m,
    padding: abstand.m,
    gap: 2,
  },
  vorher: { gap: 2 },
});
