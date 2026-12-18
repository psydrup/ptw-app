import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { meditationen as inhalt, uebungen, type Meditation } from '@/content';
import { abstand } from '@/design';
import { mmss } from '@/logik/useCountdown';
import { Balken, Button, Card, Screen, StilMarke, Text } from '@/ui';

/** Liste der Meditationen mit einfachem Player. */
export default function MeditationSeite() {
  const [aktiv, setAktiv] = useState<Meditation | null>(null);
  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>
      {aktiv?.datei ? <Player key={aktiv.id} meditation={aktiv} /> : null}
      {inhalt.liste.map((m) => (
        <Card key={m.id}>
          <Text art="textFett">{m.titel}</Text>
          {m.fuer.length > 0 ? (
            <View style={styles.reihe}>
              {m.fuer.map((s) => (
                <StilMarke key={s} stil={s} name={uebungen.stilName[s]} />
              ))}
            </View>
          ) : null}
          <Text leise>
            {m.dauer} · {m.beschreibung}
          </Text>
          {m.datei ? (
            aktiv?.id !== m.id && <Button art="neben" titel={inhalt.abspielen} onPress={() => setAktiv(m)} />
          ) : (
            <Text art="klein" leise>
              {inhalt.folgt}
            </Text>
          )}
          {m.quelle ? (
            <Text art="klein" leise>
              {inhalt.quelleLabel}: {m.quelle}
            </Text>
          ) : null}
        </Card>
      ))}
    </Screen>
  );
}

function Player({ meditation }: { meditation: Meditation }) {
  const player = useAudioPlayer(meditation.datei!);
  const status = useAudioPlayerStatus(player);
  const prozent = status.duration ? Math.round((status.currentTime / status.duration) * 100) : 0;

  return (
    <Card>
      <Text art="untertitel">{meditation.titel}</Text>
      <Balken
        beschriftung={`${mmss(Math.floor(status.currentTime))} / ${mmss(Math.floor(status.duration || 0))}`}
        prozent={prozent}
      />
      <View style={styles.reihe}>
        <Button
          art="neben"
          titel={inhalt.zurueck15}
          onPress={() => player.seekTo(Math.max(0, status.currentTime - 15))}
        />
        <Button
          titel={status.playing ? inhalt.pause : inhalt.abspielen}
          onPress={() => (status.playing ? player.pause() : player.play())}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  reihe: { flexDirection: 'row', gap: abstand.m, justifyContent: 'space-between' },
});
