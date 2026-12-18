import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { uebungen as inhalt, type FuerStil, type UebungBereich } from '@/content';
import { abstand, farben } from '@/design';
import { sortiert, type Einschaetzung } from '@/logik/selbsteinschaetzung';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Card, Chips, Screen, StilMarke, Text } from '@/ui';

type Filter = 'alle' | 'beide' | FuerStil;

/** Stil (Insel/Welle), der in der letzten Selbsteinschätzung am stärksten war, sonst null. */
function eigenerStil(verlauf: Einschaetzung[]): FuerStil | null {
  const letzte = verlauf[verlauf.length - 1];
  if (!letzte) return null;
  const staerkster = sortiert(letzte.anteile)[0];
  return staerkster === 'insel' || staerkster === 'welle' ? staerkster : null;
}

/** Übersicht der Übungen, gruppiert nach Bereich, mit Filter Insel/Welle. */
export default function UebungenSeite() {
  const { wert: verlauf, geladen } = useGespeichert<Einschaetzung[]>(SCHLUESSEL.selbsteinschaetzungen, []);
  if (!geladen) return <Screen>{null}</Screen>;
  return <Uebersicht eigener={eigenerStil(verlauf)} />;
}

function Uebersicht({ eigener }: { eigener: FuerStil | null }) {
  const [filter, setFilter] = useState<Filter>('alle');
  const optionen = (['alle', 'insel', 'welle', 'beide'] as Filter[]).map((id) => ({ id, name: inhalt.filter[id] }));
  const sichtbar = inhalt.liste.filter((u) =>
    filter === 'alle' ? true : filter === 'beide' ? u.fuer.length === 2 : u.fuer.includes(filter),
  );
  const bereiche = Object.keys(inhalt.bereiche) as UebungBereich[];

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      {eigener ? (
        <Card>
          <StilMarke stil={eigener} name={inhalt.stilName[eigener]} />
          <Text>{inhalt.hinweisSelbsteinschaetzung.replace('{stil}', inhalt.stilName[eigener])}</Text>
        </Card>
      ) : null}
      <Chips nebeneinander optionen={optionen} gewaehlt={[filter]} onUmschalten={setFilter} />
      {bereiche.map((b) => {
        const liste = sichtbar.filter((u) => u.bereich === b);
        if (liste.length === 0) return null;
        return (
          <View key={b} style={styles.gruppe}>
            <Text art="etikett" leise>
              {inhalt.bereiche[b]}
            </Text>
            <Card>
              {liste.map((u, i) => (
                <Link key={u.id} href={`/uebungen/${u.id}` as Href} asChild>
                  <Pressable accessibilityRole="link">
                    <View style={[styles.zeile, i > 0 && styles.trenner]}>
                      <View style={styles.text}>
                        <Text art="textFett">{u.titel}</Text>
                        <Text art="klein" leise>
                          {u.zeit}
                        </Text>
                        {u.fuer.length > 0 ? (
                          <View style={styles.marken}>
                            {u.fuer.map((s) => (
                              <StilMarke key={s} stil={s} name={inhalt.stilName[s]} />
                            ))}
                          </View>
                        ) : null}
                      </View>
                      <Ionicons name="chevron-forward" size={20} color={farben.platzhalter} />
                    </View>
                  </Pressable>
                </Link>
              ))}
            </Card>
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  gruppe: { gap: abstand.s },
  zeile: { flexDirection: 'row', alignItems: 'center', gap: abstand.m, paddingVertical: abstand.s },
  trenner: { borderTopWidth: 1, borderTopColor: farben.trenner, paddingTop: abstand.m },
  text: { flex: 1, gap: 2 },
  marken: { flexDirection: 'row', gap: abstand.s, marginTop: abstand.xs },
});
