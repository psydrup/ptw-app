import Slider from '@react-native-community/slider';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { skills, toleranzfenster as inhalt, type ToleranzBereich } from '@/content';
import { abstand, farben, radius, schrift, zonenFarben } from '@/design';
import { listenSchluessel, type ListenEintrag } from '@/logik/liste';
import { staerkste, type BereichsDaten } from '@/logik/bereichsliste';
import { bereichFuer, bewerten, skillsFuer, type SkillBewertungen } from '@/logik/skills';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { AufnahmenListe, Card, Chips, Screen, SkillKarte, Text } from '@/ui';

const ZONE = 56;
/** So viele Vorschläge je Art, bevor „Weitere anzeigen“ erscheint. */
const ERSTE = 3;
const ZONEN: ToleranzBereich[] = ['hoch', 'mittel', 'niedrig', 'ab'];

const { min, max, ab, niedrig, mittel } = inhalt.grenzen;

/** Abstand des Punkts von oben: vier gleich hohe Streifen, darin linear nach dem Wert. */
function punktY(wert: number) {
  const streifen: [number, number][] = [
    [max, mittel + 1],
    [mittel, niedrig + 1],
    [niedrig, ab + 1],
    [ab, min],
  ];
  const i = ZONEN.indexOf(bereichFuer(wert, inhalt.grenzen));
  const [oben, unten] = streifen[i];
  const anteil = oben === unten ? 0.5 : (oben - wert) / (oben - unten);
  return i * ZONE + 6 + anteil * (ZONE - 34);
}

/** Toleranzfenster: Wert von -5 bis 10 einstellen und passende Skills sehen. */
export default function ToleranzfensterSeite() {
  const { wert: anteile } = useGespeichert<ListenEintrag[]>(listenSchluessel('anteile'), []);
  const { wert: bewertungen, setzen } = useGespeichert<SkillBewertungen>(SCHLUESSEL.skillBewertungen, {});
  const { wert: ressourcen } = useGespeichert<BereichsDaten>(SCHLUESSEL.ressourcen, {});
  const [wert, setWert] = useState(3);
  const [aktiver, setAktiver] = useState<string | null>(null);
  const [gefuehle, setGefuehle] = useState<string[]>([]);
  const [alle, setAlle] = useState<string[]>([]);

  const bereich = bereichFuer(wert, inhalt.grenzen);
  const b = inhalt.bereiche[bereich];
  const vorschlag = skillsFuer(skills.liste, bereich, b.reihenfolge, bewertungen);
  const namen = anteile.map((e) => e.werte.name).filter(Boolean);
  const angespannt = bereich !== 'niedrig';
  const karte = (s: (typeof skills.liste)[number]) => (
    <SkillKarte key={s.id} skill={s} bewertung={bewertungen[s.id]} onBewerten={(w) => setzen(bewerten(bewertungen, s.id, w))} />
  );

  return (
    <Screen>
      <Text art="untertitel">{inhalt.fensterTitel}</Text>
      <Text>{inhalt.einleitung}</Text>

      <View style={styles.bild} accessible accessibilityLabel={`${inhalt.reglerFrage}: ${wert}. ${b.titel}`}>
        {ZONEN.map((z) => (
          <View
            key={z}
            style={[
              styles.zone,
              { backgroundColor: zonenFarben[z] },
              z === 'mittel' && styles.fensterOben,
              z === 'niedrig' && styles.fensterUnten,
            ]}>
            <Text art="klein">{inhalt.zonen[z]}</Text>
          </View>
        ))}
        <View style={[styles.punkt, { top: punktY(wert) }]}>
          <Text art="etikett" farbe={farben.akzentText}>
            {wert}
          </Text>
        </View>
      </View>

      <Card>
        <View style={styles.wertZeile}>
          <Text leise>{inhalt.reglerFrage}</Text>
          <Text style={styles.grosseZahl} farbe={farben.akzent}>
            {wert}
          </Text>
        </View>
        <Slider
          accessibilityLabel={inhalt.reglerFrage}
          minimumValue={min}
          maximumValue={max}
          step={1}
          value={wert}
          onValueChange={(w) => setWert(Math.round(w))}
          minimumTrackTintColor={farben.akzent}
          maximumTrackTintColor={farben.rand}
          thumbTintColor={farben.akzent}
          style={styles.regler}
        />
        <View style={styles.skala}>
          <Text art="klein" leise>
            {inhalt.skala.min}
          </Text>
          <Text art="klein" leise>
            {inhalt.skala.null}
          </Text>
          <Text art="klein" leise>
            {inhalt.skala.max}
          </Text>
        </View>
      </Card>

      <Card>
        <Text art="untertitel">{b.titel}</Text>
        <Text>{b.text}</Text>
        {b.links.map((l) => (
          <Card key={l.pfad} href={l.pfad as Href} gedaempft>
            <Text farbe={farben.akzent}>{l.text} ›</Text>
          </Card>
        ))}
      </Card>

      {staerkste(ressourcen, 5, false).length > 0 ? (
        <Card href="/ressourcen">
          <Text art="textFett">{inhalt.ressourcenTitel}</Text>
          {staerkste(ressourcen, 5, false).map((r) => (
            <Text key={r.id}>
              {r.text} <Text farbe={farben.akzent}>+{r.wert}</Text>
            </Text>
          ))}
        </Card>
      ) : null}

      <AufnahmenListe titel={inhalt.aufnahmenTitel} />

      <Text art="untertitel">{inhalt.hilfreichTitel}</Text>
      {vorschlag.hilfreich.length > 0 ? vorschlag.hilfreich.map(karte) : <Text leise>{inhalt.hilfreichLeer}</Text>}

      {vorschlag.gruppen.map((g) => {
        const offen = alle.includes(g.art);
        return (
          <View key={g.art} style={styles.gruppe}>
            <Text art="textFett">{inhalt.vorschlaegeTitel[g.art]}</Text>
            {(offen ? g.skills : g.skills.slice(0, ERSTE)).map(karte)}
            {g.skills.length > ERSTE ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => setAlle(offen ? alle.filter((a) => a !== g.art) : [...alle, g.art])}>
                <Text farbe={farben.akzent}>{offen ? skills.wenigerZeigen : skills.mehrZeigen}</Text>
              </Pressable>
            ) : null}
          </View>
        );
      })}
      <Card href="/skills" gedaempft>
        <Text farbe={farben.akzent}>{skills.alleSkills} ›</Text>
      </Card>

      {angespannt ? (
        <>
          {namen.length > 0 ? (
            <Card>
              <Text art="textFett">{inhalt.anteilTitel}</Text>
              <Text art="klein" leise>
                {inhalt.anteilHinweis}
              </Text>
              <Chips
                nebeneinander
                optionen={namen.map((n) => ({ id: n, name: n }))}
                gewaehlt={aktiver ? [aktiver] : []}
                onUmschalten={(n) => setAktiver(aktiver === n ? null : n)}
              />
            </Card>
          ) : null}
          <Card>
            <Text art="textFett">{inhalt.gefuehlTitel}</Text>
            <Text art="klein" leise>
              {inhalt.gefuehlHinweis}
            </Text>
            <Chips
              nebeneinander
              optionen={inhalt.eigentlicheGefuehle.map((g) => ({ id: g, name: g }))}
              gewaehlt={gefuehle}
              onUmschalten={(g) => setGefuehle(gefuehle.includes(g) ? gefuehle.filter((x) => x !== g) : [...gefuehle, g])}
            />
          </Card>
        </>
      ) : null}

      <Text art="klein" leise>
        {inhalt.hinweis}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bild: { borderRadius: radius.l, overflow: 'hidden' },
  zone: {
    height: ZONE,
    justifyContent: 'center',
    paddingLeft: abstand.m,
    paddingRight: 56,
  },
  fensterOben: { borderTopWidth: 2, borderColor: zonenFarben.rand },
  fensterUnten: { borderBottomWidth: 2, borderColor: zonenFarben.rand },
  gruppe: { gap: abstand.s },
  wertZeile: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  grosseZahl: { ...schrift.titel, fontSize: 44, lineHeight: 50 },
  punkt: {
    position: 'absolute',
    right: abstand.m,
    width: 30,
    height: 22,
    borderRadius: radius.rund,
    backgroundColor: zonenFarben.punkt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  regler: { width: '100%', height: 44 },
  skala: { flexDirection: 'row', justifyContent: 'space-between' },
});
