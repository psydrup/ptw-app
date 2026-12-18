import { View, StyleSheet } from 'react-native';

import { skills as inhalt, type SkillArt } from '@/content';
import { abstand } from '@/design';
import { bewerten, type SkillBewertungen } from '@/logik/skills';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Screen, SkillKarte, Text } from '@/ui';

const ARTEN: SkillArt[] = ['nb', 'sr', 'v', 'kr'];

/** Alle Skills nach Art, mit eigener Bewertung; Bewertungen lassen sich zurücksetzen. */
export default function SkillsSeite() {
  const { wert: bewertungen, setzen } = useGespeichert<SkillBewertungen>(SCHLUESSEL.skillBewertungen, {});
  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      {ARTEN.map((art) => (
        <View key={art} style={styles.gruppe}>
          <Text art="untertitel">{inhalt.arten[art].titel}</Text>
          <Text leise>{inhalt.arten[art].text}</Text>
          {inhalt.liste
            .filter((s) => s.art === art)
            .map((s) => (
              <SkillKarte
                key={s.id}
                skill={s}
                mitBereichen
                bewertung={bewertungen[s.id]}
                onBewerten={(w) => setzen(bewerten(bewertungen, s.id, w))}
              />
            ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  gruppe: { gap: abstand.s },
});
