import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { meditationen as inhalt, type Meditation, type UebungsBereich } from '@/content';
import { abstand } from '@/design';
import { linkOeffnen } from '@/logik/linkOeffnen';
import { mmss } from '@/logik/useCountdown';
import { verlaufMerken } from '@/storage';
import { Balken, Button, Card, Screen, Text } from '@/ui';

const WACH = 'uebung';

const BEREICHE: UebungsBereich[] = ['wahrnehmen', 'selbstregulation', 'koregulation'];

/** Übungen und Meditationen, gegliedert nach Wahrnehmen, Selbstregulation und Koregulation. Der Player öffnet sich in der angetippten Karte. */
export default function MeditationSeite() {
  const [aktiv, setAktiv] = useState<Meditation | null>(null);
  const { bereich } = useLocalSearchParams<{ bereich?: UebungsBereich }>();
  const nur = bereich && BEREICHE.includes(bereich) ? bereich : null;
  return (
    <Screen>
      {nur ? <Stack.Screen options={{ title: inhalt.bereiche[nur].seitenTitel }} /> : <Text>{inhalt.einleitung}</Text>}
      {(nur ? [nur] : BEREICHE).map((b) => {
        const liste = inhalt.liste.filter((m) => m.bereich === b);
        return (
          <View key={b} style={styles.bereich}>
            {nur ? null : <Text art="untertitel">{inhalt.bereiche[b].titel}</Text>}
            <Text leise>{inhalt.bereiche[b].text}</Text>
            {liste.length === 0 ? (
              <Text art="klein" leise>
                {inhalt.bereiche[b].leer}
              </Text>
            ) : null}
            {liste.map((m) => (
              <Card key={m.id}>
                <Text art="textFett">{m.titel}</Text>
                <Text leise>
                  {m.dauer} · {m.beschreibung}
                </Text>
                {m.datei ? (
                  aktiv?.id === m.id ? (
                    <Player meditation={m} />
                  ) : (
                    <Button art="neben" titel={inhalt.abspielen} onPress={() => setAktiv(m)} />
                  )
                ) : m.link ? (
                  <>
                    <Button art="neben" titel={inhalt.imBrowser} onPress={() => (linkOeffnen(m.link!), verlaufMerken('uebung'))} />
                    <Text art="klein" leise>
                      {inhalt.imBrowserHinweis}
                    </Text>
                  </>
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
          </View>
        );
      })}
    </Screen>
  );
}

function Player({ meditation }: { meditation: Meditation }) {
  const player = useAudioPlayer(meditation.datei!);
  const status = useAudioPlayerStatus(player);
  const zuEnde = status.duration > 0 && status.currentTime >= status.duration - 0.3;
  const prozent = status.duration ? Math.round((status.currentTime / status.duration) * 100) : 0;

  // „Abspielen“ in der Liste öffnet den Player und startet ihn auch.
  useEffect(() => {
    player.play();
    verlaufMerken('uebung');
  }, [player]);

  // Beim Sperren des Bildschirms würde der Ton anhalten. Deshalb bleibt er an, solange die Übung läuft.
  useEffect(() => {
    if (!status.playing) return;
    activateKeepAwakeAsync(WACH).catch(() => undefined);
    return () => {
      deactivateKeepAwake(WACH).catch(() => undefined);
    };
  }, [status.playing]);

  async function umschalten() {
    if (status.playing) return player.pause();
    if (zuEnde) await player.seekTo(0);
    player.play();
    verlaufMerken('uebung');
  }

  return (
    <View style={styles.player}>
      <Balken beschriftung={`${mmss(Math.floor(status.currentTime))} / ${mmss(Math.floor(status.duration || 0))}`} prozent={prozent} />
      <View style={styles.reihe}>
        <Button art="neben" titel={inhalt.zurueck15} onPress={() => player.seekTo(Math.max(0, status.currentTime - 15))} />
        <Button
          titel={status.playing ? inhalt.pause : inhalt.abspielen}
          onPress={umschalten}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  reihe: {
    flexDirection: 'row',
    gap: abstand.m,
    justifyContent: 'space-between',
  },
  player: { gap: abstand.s },
  bereich: { gap: abstand.s },
});
