import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { texte, uebungen as inhalt } from '@/content';
import { abstand } from '@/design';
import { Card, Screen, StilMarke, Text } from '@/ui';

/** Eine Übung im Aufbau der Übungsblätter. */
export default function UebungSeite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const u = inhalt.liste.find((x) => x.id === id);
  if (!u) {
    return (
      <Screen>
        <Text>{texte.seiteNichtGefunden}</Text>
      </Screen>
    );
  }
  const l = inhalt.labels;

  return (
    <Screen>
      <Stack.Screen options={{ title: u.titel }} />
      <Text art="untertitel">{u.titel}</Text>
      <Text leise>{u.untertitel}</Text>
      {u.fuer.length > 0 ? (
        <View style={styles.marken}>
          {u.fuer.map((s) => (
            <StilMarke key={s} stil={s} name={inhalt.stilName[s]} />
          ))}
        </View>
      ) : null}
      <Card>
        <Text art="klein" leise>
          {l.zeit}: {u.zeit}
        </Text>
        <Text art="klein" leise>
          {l.ansatz}: {u.ansatz}
        </Text>
      </Card>
      <Abschnitt titel={l.worum}>
        {u.worum.map((t, i) => (
          <Text key={i}>{t}</Text>
        ))}
      </Abschnitt>
      <Abschnitt titel={l.schritte}>
        {u.schritte.map((t, i) => (
          <View key={i} style={styles.schritt}>
            <Text art="textFett" style={styles.nummer}>
              {i + 1}.
            </Text>
            <Text style={styles.flex}>{t}</Text>
          </View>
        ))}
      </Abschnitt>
      {u.gutZuWissen ? (
        <Card>
          <Text art="textFett">{l.gutZuWissen}</Text>
          <Text>{u.gutZuWissen}</Text>
        </Card>
      ) : null}
    </Screen>
  );
}

function Abschnitt({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <View style={styles.abschnitt}>
      <Text art="untertitel">{titel}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  marken: { flexDirection: 'row', gap: abstand.s },
  abschnitt: { gap: abstand.s },
  schritt: { flexDirection: 'row', gap: abstand.s },
  nummer: { minWidth: 22 },
  flex: { flex: 1 },
});
