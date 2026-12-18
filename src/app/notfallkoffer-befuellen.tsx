import { Pressable, StyleSheet, View } from 'react-native';

import { notfallkoffer as inhalt, skills, texte } from '@/content';
import { abstand, farben, radius, stufenFarben } from '@/design';
import { staerkste, type BereichsDaten } from '@/logik/bereichsliste';
import { leereGebrauchsanweisung, themaVervollstaendigen, type Gebrauchsanweisung } from '@/logik/gebrauchsanweisung';
import { kofferLaden, leererKoffer, neuerKontakt, STUFEN, umschalten, type Kontakt, type Notfallkoffer } from '@/logik/notfallkoffer';
import type { SkillBewertungen } from '@/logik/skills';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { Card, Chips, Screen, Text, TextFeld } from '@/ui';

/** Bereiche der Ressourcen, in denen Menschen stehen. */
const MENSCHEN_BEREICHE = ['partnerschaft', 'freundschaften', 'familie', 'beruf', 'kinder'];

/** Notfallkoffer in ruhigen Zeiten packen; alles wird sofort gespeichert. */
export default function NotfallkofferBefuellen() {
  const { wert: gespeichert, setzen, geladen } = useGespeichert<Notfallkoffer>(SCHLUESSEL.notfallkoffer, leererKoffer);
  const { wert: bewertungen } = useGespeichert<SkillBewertungen>(SCHLUESSEL.skillBewertungen, {});
  const { wert: ressourcen } = useGespeichert<BereichsDaten>(SCHLUESSEL.ressourcen, {});
  const { wert: ga } = useGespeichert<Gebrauchsanweisung>(SCHLUESSEL.gebrauchsanweisung, leereGebrauchsanweisung);
  if (!geladen) return <Screen>{null}</Screen>;

  const k: Notfallkoffer = kofferLaden(gespeichert);
  const aendern = (teil: Partial<Notfallkoffer>) => setzen({ ...k, ...teil });
  const f = inhalt.faecher;

  const hilfreiche = skills.liste.filter((s) => bewertungen[s.id] === 'ja').map((s) => s.name);
  const skillOptionen = [...new Set([...hilfreiche, ...k.skills])];
  const ressourcenTexte = [...new Set([...staerkste(ressourcen, 100, false).map((r) => r.text), ...k.ressourcen])];
  const menschenVorschlaege = MENSCHEN_BEREICHE.flatMap((b) => ressourcen[b] ?? [])
    .map((r) => r.text)
    .filter((name) => !k.menschen.some((m) => m.name === name));
  const gegengifte = [
    ...new Set([
      ...(ga.themen ?? [])
        .map(themaVervollstaendigen)
        .map((t) => t.gegengift.trim())
        .filter(Boolean),
      ...k.gegengifte,
    ]),
  ];
  const optionen = (liste: string[]) => liste.map((x) => ({ id: x, name: x }));

  return (
    <Screen>
      {inhalt.befuellenEinleitung.map((a) => (
        <Text key={a}>{a}</Text>
      ))}

      <Text art="untertitel">{inhalt.fruehwarn.titel}</Text>
      <Text leise>{inhalt.fruehwarn.hinweis}</Text>
      {STUFEN.map((st) => (
        <View key={st} style={[styles.stufe, { backgroundColor: stufenFarben[st] }]}>
          <Text art="textFett">{inhalt.fruehwarn.stufen[st].titel}</Text>
          <Text art="klein" leise>
            {inhalt.fruehwarn.stufen[st].beschreibung}
          </Text>
          {(['anzeichen', 'tun', 'helfen'] as const).map((feld) => (
            <TextFeld
              key={feld}
              {...inhalt.fruehwarn.felder[feld]}
              wert={k.fruehwarn[st][feld]}
              onAendern={(t) => aendern({ fruehwarn: { ...k.fruehwarn, [st]: { ...k.fruehwarn[st], [feld]: t } } })}
            />
          ))}
        </View>
      ))}

      <Card>
        <Fach titel={f.skills.titel} hinweis={f.skills.hinweis} />
        {skillOptionen.length > 0 ? (
          <Chips
            nebeneinander
            optionen={optionen(skillOptionen)}
            gewaehlt={k.skills}
            onUmschalten={(s) => aendern({ skills: umschalten(k.skills, s) })}
          />
        ) : (
          <>
            <Text leise>{f.skills.leer}</Text>
            <Card href="/skills" gedaempft>
              <Text farbe={farben.akzent}>{f.skills.link} ›</Text>
            </Card>
          </>
        )}
        <TextFeld titel={f.skills.eigene} wert={k.skillsEigene} onAendern={(skillsEigene) => aendern({ skillsEigene })} />
      </Card>

      <Card>
        <Fach titel={f.ressourcen.titel} hinweis={f.ressourcen.hinweis} />
        {ressourcenTexte.length > 0 ? (
          <Chips
            nebeneinander
            optionen={optionen(ressourcenTexte)}
            gewaehlt={k.ressourcen}
            onUmschalten={(r) => aendern({ ressourcen: umschalten(k.ressourcen, r) })}
          />
        ) : (
          <>
            <Text leise>{f.ressourcen.leer}</Text>
            <Card href="/ressourcen" gedaempft>
              <Text farbe={farben.akzent}>{f.ressourcen.link} ›</Text>
            </Card>
          </>
        )}
      </Card>

      <Card>
        <Fach titel={f.menschen.titel} hinweis={f.menschen.hinweis} />
        {menschenVorschlaege.length > 0 ? (
          <>
            <Text art="klein" leise>
              {f.menschen.aus}
            </Text>
            <Chips
              nebeneinander
              optionen={optionen(menschenVorschlaege)}
              gewaehlt={[]}
              onUmschalten={(name) => aendern({ menschen: [...k.menschen, neuerKontakt(name)] })}
            />
          </>
        ) : null}
        <Kontakte liste={k.menschen} texte={f.menschen} onAendern={(menschen) => aendern({ menschen })} />
      </Card>

      <Card>
        <Fach titel={f.gegengifte.titel} hinweis={f.gegengifte.hinweis} />
        {gegengifte.length > 0 ? (
          <Chips
            optionen={optionen(gegengifte)}
            gewaehlt={k.gegengifte}
            onUmschalten={(g) => aendern({ gegengifte: umschalten(k.gegengifte, g) })}
          />
        ) : (
          <>
            <Text leise>{f.gegengifte.leer}</Text>
            <Card href="/gebrauchsanweisung" gedaempft>
              <Text farbe={farben.akzent}>{f.gegengifte.link} ›</Text>
            </Card>
          </>
        )}
      </Card>

      <Card>
        <TextFeld {...f.satz} wert={k.satz} onAendern={(satz) => aendern({ satz })} />
      </Card>

      <Card>
        <Fach titel={f.nummern.titel} hinweis={f.nummern.hinweis} />
        <Kontakte liste={k.nummern} texte={f.nummern} onAendern={(nummern) => aendern({ nummern })} />
      </Card>

      <Text art="klein" leise>
        {texte.autoGespeichert}
      </Text>
    </Screen>
  );
}

function Fach({ titel, hinweis }: { titel: string; hinweis: string }) {
  return (
    <View style={styles.fach}>
      <Text art="untertitel">{titel}</Text>
      <Text art="klein" leise>
        {hinweis}
      </Text>
    </View>
  );
}

type KontakteProps = {
  liste: Kontakt[];
  texte: { name: string; telefon: string; neu: string };
  onAendern: (liste: Kontakt[]) => void;
};

/** Namen mit Telefonnummer bearbeiten, hinzufügen und entfernen. */
function Kontakte({ liste, texte: t, onAendern }: KontakteProps) {
  const setze = (id: string, teil: Partial<Kontakt>) => onAendern(liste.map((k) => (k.id === id ? { ...k, ...teil } : k)));
  return (
    <>
      {liste.map((k) => (
        <View key={k.id} style={styles.kontakt}>
          <TextFeld titel={t.name} mehrzeilig={false} wert={k.name} onAendern={(name) => setze(k.id, { name })} />
          <TextFeld titel={t.telefon} mehrzeilig={false} wert={k.telefon} onAendern={(telefon) => setze(k.id, { telefon })} />
          <Pressable accessibilityRole="button" onPress={() => onAendern(liste.filter((x) => x.id !== k.id))}>
            <Text farbe={farben.textLeise}>{inhalt.entfernen}</Text>
          </Pressable>
        </View>
      ))}
      <Pressable accessibilityRole="button" onPress={() => onAendern([...liste, neuerKontakt()])}>
        <Text farbe={farben.akzent}>{t.neu}</Text>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  fach: { gap: abstand.xs },
  stufe: { borderRadius: radius.l, padding: abstand.m, gap: abstand.s },
  kontakt: { gap: abstand.s, padding: abstand.s, borderRadius: radius.m, backgroundColor: farben.flaecheGedaempft },
});
