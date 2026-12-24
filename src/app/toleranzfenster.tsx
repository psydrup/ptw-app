import type { Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { skills, toleranzfenster as inhalt, type ToleranzBereich } from '@/content';
import { abstand, farben, grosseZahl, radius, zonenFarben } from '@/design';
import { listenSchluessel, type ListenEintrag } from '@/logik/liste';
import { staerkste, type BereichsDaten } from '@/logik/bereichsliste';
import { bewerten, favoriten, type SkillBewertungen } from '@/logik/skills';
import { punktLage, ZONEN } from '@/logik/toleranzfenster';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { AufnahmenListe, Card, Chips, Regler, Screen, SkillKarte, Text } from '@/ui';

const ZONE = 56;
const PUNKT = 24;

/** Toleranzfenster mit Skala zum Anschauen (nicht gespeichert), darunter eigene Favoriten und Ressourcen. Die App wählt nichts aus. */
export default function ToleranzfensterSeite() {
  const { wert: anteile } = useGespeichert<ListenEintrag[]>(listenSchluessel('anteile'), []);
  const { wert: bewertungen, setzen } = useGespeichert<SkillBewertungen>(SCHLUESSEL.skillBewertungen, {});
  const { wert: ressourcen } = useGespeichert<BereichsDaten>(SCHLUESSEL.ressourcen, {});
  const [offen, setOffen] = useState<ToleranzBereich | null>(null);
  const [wert, setWert] = useState(0);
  const [aktiver, setAktiver] = useState<string | null>(null);
  const [gefuehle, setGefuehle] = useState<string[]>([]);

  const punkt = punktLage(wert, inhalt.grenzen);
  const meine = favoriten(skills.liste, bewertungen);
  const namen = anteile.map((e) => e.werte.name).filter(Boolean);
  const karte = (s: (typeof skills.liste)[number]) => (
    <SkillKarte key={s.id} skill={s} bewertung={bewertungen[s.id]} onBewerten={(w) => setzen(bewerten(bewertungen, s.id, w))} />
  );

  return (
    <Screen>
      <Text art="untertitel">{inhalt.fensterTitel}</Text>
      <Text>{inhalt.einleitung}</Text>

      <View style={styles.bild}>
        {ZONEN.map((z) => (
          <Pressable
            key={z}
            accessibilityRole="button"
            aria-expanded={offen === z}
            onPress={() => setOffen(offen === z ? null : z)}
            style={[
              styles.zone,
              { backgroundColor: zonenFarben[z] },
              z === 'mittel' && styles.fensterOben,
              z === 'niedrig' && styles.fensterUnten,
            ]}>
            <Text art="klein">{inhalt.zonen[z]}</Text>
            {offen === z ? <Text>{inhalt.bereiche[z].text}</Text> : null}
            {punkt.zone === z ? (
              <View style={[styles.punkt, { top: abstand.xs + punkt.anteil * (ZONE - PUNKT - 2 * abstand.xs) }]}>
                <Text art="etikett" farbe={farben.akzentText}>
                  {wert}
                </Text>
              </View>
            ) : null}
          </Pressable>
        ))}
      </View>

      <Card>
        <View style={styles.wertZeile}>
          <Text leise>{inhalt.reglerFrage}</Text>
          <Text style={grosseZahl} farbe={farben.akzent}>
            {wert}
          </Text>
        </View>
        <Regler
          min={inhalt.grenzen.ab.von}
          max={inhalt.grenzen.hoch.bis}
          wert={wert}
          onAendern={setWert}
          beschriftung={inhalt.reglerFrage}
          skala={inhalt.skala}
        />
      </Card>

      {inhalt.links.map((l) => (
        <Card key={l.pfad} href={l.pfad as Href} gedaempft>
          <Text farbe={farben.akzent}>{l.text} ›</Text>
        </Card>
      ))}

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
      {meine.length > 0 ? meine.map(karte) : <Text leise>{inhalt.hilfreichLeer}</Text>}

      <Card href="/skills" gedaempft>
        <Text farbe={farben.akzent}>{skills.alleSkills} ›</Text>
      </Card>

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

      <Text art="klein" leise>
        {inhalt.hinweis}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bild: { borderRadius: radius.l, overflow: 'hidden' },
  zone: {
    minHeight: ZONE,
    paddingVertical: abstand.s,
    gap: abstand.xs,
    justifyContent: 'center',
    paddingLeft: abstand.m,
    paddingRight: 64,
  },
  punkt: {
    position: 'absolute',
    right: abstand.m,
    minWidth: 32,
    height: PUNKT,
    borderRadius: radius.rund,
    backgroundColor: zonenFarben.punkt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wertZeile: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  fensterOben: { borderTopWidth: 2, borderColor: zonenFarben.rand },
  fensterUnten: { borderBottomWidth: 2, borderColor: zonenFarben.rand },
});
