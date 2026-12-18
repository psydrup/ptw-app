import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { skills as inhalt, type Skill } from '@/content';
import { abstand, farben, radius } from '@/design';

import { Button } from './Button';
import { Text } from './Text';

type Props = {
  skill: Skill;
  bewertung?: 'ja' | 'nein';
  onBewerten: (wert: 'ja' | 'nein' | null) => void;
  /** Bereiche des Skills anzeigen (in der Gesamtliste). */
  mitBereichen?: boolean;
};

/** Ein Skill zum Aufklappen: Anleitung lesen, ausprobieren, als hilfreich oder nicht markieren. */
export function SkillKarte({ skill, bewertung, onBewerten, mitBereichen }: Props) {
  const [offen, setOffen] = useState(false);
  return (
    <View style={styles.karte}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: offen }} onPress={() => setOffen(!offen)}>
        <View style={styles.kopf}>
          <Text art="textFett" style={styles.name}>
            {skill.name}
          </Text>
          {bewertung ? (
            <Text art="etikett" farbe={bewertung === 'ja' ? farben.akzent : farben.textLeise}>
              {bewertung === 'ja' ? `✓ ${inhalt.hilfreichMarke}` : inhalt.nichtHilfreichMarke}
            </Text>
          ) : null}
        </View>
        {mitBereichen ? (
          <Text art="klein" leise>
            {skill.bereiche.map((b) => inhalt.bereichNamen[b]).join(' · ')}
          </Text>
        ) : null}
      </Pressable>
      {offen ? (
        <View style={styles.inhalt}>
          <Text>{skill.anleitung}</Text>
          {bewertung ? (
            <Button art="neben" titel={inhalt.zuruecksetzen} onPress={() => onBewerten(null)} />
          ) : (
            <View style={styles.knoepfe}>
              <Button titel={inhalt.hatGeholfen} onPress={() => onBewerten('ja')} />
              <Button art="neben" titel={inhalt.hatNichtGeholfen} onPress={() => onBewerten('nein')} />
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  karte: {
    backgroundColor: farben.flaeche,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: farben.rand,
    padding: abstand.m,
    gap: abstand.xs,
  },
  kopf: { flexDirection: 'row', alignItems: 'center', gap: abstand.s },
  name: { flex: 1 },
  inhalt: { gap: abstand.m, marginTop: abstand.s },
  knoepfe: { gap: abstand.s },
});
