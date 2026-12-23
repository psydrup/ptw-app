import { useAudioPlayer } from 'expo-audio';
import { useState } from 'react';

import { erinnerungen, glocke as inhalt, klaenge } from '@/content';
import { farben } from '@/design';
import {
  GLOCKE_LEER,
  GLOCKE_MAX,
  wochentagUmschalten,
  zeitfensterSetzen,
  type GlockenEinstellung,
} from '@/logik/achtsamkeitsglocke';
import { benachrichtigungMoeglich, glockePlanen } from '@/logik/benachrichtigung';
import { SCHLUESSEL, useGespeichert } from '@/storage';

import { Button } from './Button';
import { Card } from './Card';
import { Chips } from './Chips';
import { Regler } from './Regler';
import { Text } from './Text';

/** Einstellungen der Achtsamkeitsglocke. Jede Änderung wird sofort gespeichert und geplant. */
export function GlockenKarte() {
  const { wert: e, setzen, geladen } = useGespeichert<GlockenEinstellung>(SCHLUESSEL.glocke, GLOCKE_LEER);
  const [keineErlaubnis, setKeineErlaubnis] = useState(false);
  const klang = useAudioPlayer(klaenge.klangschale);
  if (!geladen) return null;

  const aendern = async (neu: GlockenEinstellung) => {
    await setzen(neu);
    const ok = await glockePlanen(neu, 'geaendert');
    if (ok !== null) setKeineErlaubnis(!ok);
  };

  return (
    <Card>
      <Text art="textFett">{inhalt.titel}</Text>
      <Text>{inhalt.einleitung}</Text>
      {!benachrichtigungMoeglich ? <Text leise>{inhalt.nurHandyApp}</Text> : null}
      <Button
        art="neben"
        titel={inhalt.anhoeren}
        onPress={() => {
          klang.seekTo(0);
          klang.play();
        }}
      />
      <Chips
        nebeneinander
        optionen={inhalt.schalter}
        gewaehlt={[e.aktiv ? 'an' : 'aus']}
        onUmschalten={(id) => aendern({ ...e, aktiv: id === 'an' })}
      />
      {e.aktiv ? (
        <>
          <Text art="textFett" farbe={farben.akzent}>
            {e.anzahl === 1 ? inhalt.anzahlEinmal : inhalt.anzahlTitel.replace('{anzahl}', String(e.anzahl))}
          </Text>
          <Regler
            beschriftung={inhalt.anzahlRegler}
            min={1}
            max={GLOCKE_MAX}
            wert={e.anzahl}
            onAendern={(anzahl) => aendern({ ...e, anzahl })}
            skala={{ links: '1', rechts: String(GLOCKE_MAX) }}
          />
          <Text art="textFett">{inhalt.artTitel}</Text>
          <Chips nebeneinander optionen={inhalt.arten} gewaehlt={[e.art]} onUmschalten={(art) => aendern({ ...e, art })} />
          <Text art="textFett">{inhalt.tageTitel}</Text>
          <Chips
            nebeneinander
            optionen={erinnerungen.wochentage}
            gewaehlt={e.wochentage.map(String)}
            onUmschalten={(tag) => aendern(wochentagUmschalten(e, Number(tag)))}
          />
          <Text art="textFett">{inhalt.zeitTitel}</Text>
          <Chips
            nebeneinander
            optionen={inhalt.zeiten}
            gewaehlt={[e.ganztags ? 'ganztags' : 'fenster']}
            onUmschalten={(id) => aendern({ ...e, ganztags: id === 'ganztags' })}
          />
          {e.ganztags ? (
            <Text art="klein" leise>
              {inhalt.ganztagsHinweis}
            </Text>
          ) : (
            <>
              <Text farbe={farben.akzent}>
                {inhalt.fenster.replace('{von}', String(e.von)).replace('{bis}', String(e.bis))}
              </Text>
              <Text art="klein">{inhalt.vonRegler}</Text>
              <Regler
                beschriftung={inhalt.vonRegler}
                min={0}
                max={23}
                wert={e.von}
                onAendern={(von) => aendern(zeitfensterSetzen(e, { von }))}
                skala={{ links: '0', rechts: '23' }}
              />
              <Text art="klein">{inhalt.bisRegler}</Text>
              <Regler
                beschriftung={inhalt.bisRegler}
                min={1}
                max={24}
                wert={e.bis}
                onAendern={(bis) => aendern(zeitfensterSetzen(e, { bis }))}
                skala={{ links: '1', rechts: '24' }}
              />
            </>
          )}
          {benachrichtigungMoeglich ? (
            <Text art="klein" leise>
              {inhalt.stummHinweis}
            </Text>
          ) : null}
          {keineErlaubnis ? <Text art="klein">{inhalt.keineErlaubnis}</Text> : null}
        </>
      ) : null}
    </Card>
  );
}
