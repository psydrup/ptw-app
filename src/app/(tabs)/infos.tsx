import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, type Href } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { infos as inhalt, texte } from '@/content';
import { abstand, farben, infosSymbol, radius, schatten } from '@/design';
import { Card, Screen, Text } from '@/ui';

type SymbolName = ComponentProps<typeof Ionicons>['name'];

/** Tab „Infos“: Hilfe, Einstellungen und Rechtliches an einem Ort. */
export default function Infos() {
  return (
    <Screen>
      <Text art="titel">{inhalt.titel}</Text>
      {inhalt.gruppen.map((g) => (
        <View key={g.titel} style={styles.gruppe}>
          <Text art="klein" leise>
            {g.titel.toUpperCase()}
          </Text>
          <View style={styles.block}>
            {g.eintraege.map((e, i) => (
              <Link key={e.id} href={e.pfad as Href} asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`${e.titel}. ${e.kurz}`}
                  style={({ pressed }) => pressed && styles.gedrueckt}>
                  <View style={[styles.zeile, i > 0 && styles.mitTrenner]}>
                    <View style={[styles.symbol, e.id === 'hilfe' && styles.symbolHilfe]}>
                      <Ionicons
                        name={(infosSymbol[e.id] ?? 'ellipse-outline') as SymbolName}
                        size={20}
                        color={e.id === 'hilfe' ? farben.hilfe : farben.akzent}
                      />
                    </View>
                    <View style={styles.texte}>
                      <Text art="textFett">{e.titel}</Text>
                      <Text art="klein" leise>
                        {e.kurz}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={farben.platzhalter} />
                  </View>
                </Pressable>
              </Link>
            ))}
          </View>
        </View>
      ))}

      <Card gedaempft>
        <Text art="klein" leise>
          {texte.datenHinweis}
        </Text>
        <Text art="klein" leise>
          {texte.keinErsatzHinweis}
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  gruppe: { gap: abstand.s },
  block: {
    backgroundColor: farben.flaeche,
    borderRadius: radius.l,
    overflow: 'hidden',
    ...schatten.karte,
  },
  zeile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: abstand.m,
    padding: abstand.m,
    minHeight: 64,
  },
  mitTrenner: { borderTopWidth: 1, borderTopColor: farben.trenner },
  symbol: {
    width: 36,
    height: 36,
    borderRadius: radius.rund,
    backgroundColor: farben.akzentSanft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbolHilfe: { backgroundColor: farben.hilfeSanft },
  texte: { flex: 1, gap: 2 },
  gedrueckt: { opacity: 0.8 },
});
