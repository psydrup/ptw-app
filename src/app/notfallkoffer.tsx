import { useRouter } from 'expo-router';
import { Linking, StyleSheet, View } from 'react-native';

import { notfallkoffer as inhalt } from '@/content';
import { abstand, farben, radius, stufenFarben } from '@/design';
import { kofferLaden, leererKoffer, STUFEN, stufeLeer, telLink, type Kontakt } from '@/logik/notfallkoffer';
import { SCHLUESSEL, useGespeichert } from '@/storage';
import { AufnahmenListe, Button, Card, Screen, Text } from '@/ui';

/** Der gepackte Notfallkoffer als ruhige Ansicht mit großen Texten und Anrufen-Knöpfen. */
export default function NotfallkofferAnsicht() {
  const router = useRouter();
  const { wert: gespeichert, geladen } = useGespeichert(SCHLUESSEL.notfallkoffer, leererKoffer);
  if (!geladen) return <Screen>{null}</Screen>;
  const k = kofferLaden(gespeichert);
  const plan = STUFEN.filter((st) => !stufeLeer(k.fruehwarn[st]));
  const f = inhalt.faecher;
  const menschen = k.menschen.filter((m) => m.name.trim());
  const nummern = k.nummern.filter((m) => m.name.trim() || m.telefon.trim());
  const leer =
    plan.length === 0 && !k.satz && !k.skillsEigene && k.skills.length + k.ressourcen.length + k.gegengifte.length + menschen.length === 0;

  return (
    <Screen>
      <Text art="untertitel">{inhalt.ansichtEinleitung}</Text>
      {leer ? (
        <Card gedaempft>
          <Text>{inhalt.leer}</Text>
        </Card>
      ) : null}

      {k.satz ? (
        <Card>
          <Text art="klein" leise>
            {f.satz.titel}
          </Text>
          <Text art="titel">{k.satz}</Text>
        </Card>
      ) : null}
      <Abschnitt titel={f.gegengifte.titel} eintraege={k.gegengifte} gross />
      <AufnahmenListe titel={inhalt.aufnahmenTitel} />
      <Abschnitt titel={f.skills.titel} eintraege={[...k.skills, ...zeilen(k.skillsEigene)]} />
      <Abschnitt titel={f.ressourcen.titel} eintraege={k.ressourcen} />
      {menschen.length > 0 ? (
        <Card>
          <Text art="untertitel">{f.menschen.titel}</Text>
          {menschen.map((m) => (
            <Anruf key={m.id} name={m.name} telefon={m.telefon} />
          ))}
        </Card>
      ) : null}
      {plan.length > 0 ? <Text art="untertitel">{inhalt.fruehwarn.titel}</Text> : null}
      {plan.map((st) => (
        <View key={st} style={[styles.stufe, { backgroundColor: stufenFarben[st] }]}>
          <Text art="textFett">{inhalt.fruehwarn.stufen[st].titel}</Text>
          {(['anzeichen', 'tun', 'helfen'] as const)
            .filter((feld) => k.fruehwarn[st][feld].trim())
            .map((feld) => (
              <View key={feld}>
                <Text art="klein" leise>
                  {inhalt.fruehwarn.felder[feld].titel}
                </Text>
                <Text>{k.fruehwarn[st][feld]}</Text>
              </View>
            ))}
          {st === 'rot' ? <Text art="textFett">{inhalt.fruehwarn.rotHinweis}</Text> : null}
        </View>
      ))}

      <Card>
        <Text art="untertitel">{inhalt.festeTitel}</Text>
        {inhalt.feste.map((n) => (
          <Anruf key={n.telefon} name={n.name} telefon={n.telefon} info={n.info} link={n.link} />
        ))}
        {nummern.map((n: Kontakt) => (
          <Anruf key={n.id} name={n.name} telefon={n.telefon} />
        ))}
        <Button art="neben" titel={inhalt.alleHilfe} onPress={() => router.push('/hilfe')} />
      </Card>

      <Button art="neben" titel={inhalt.zumBefuellen} onPress={() => router.push('/notfallkoffer-befuellen')} />
    </Screen>
  );
}

const zeilen = (text: string) =>
  text
    .split('\n')
    .map((z) => z.trim())
    .filter(Boolean);

function Abschnitt({ titel, eintraege, gross }: { titel: string; eintraege: string[]; gross?: boolean }) {
  if (eintraege.length === 0) return null;
  return (
    <Card>
      <Text art="untertitel">{titel}</Text>
      {eintraege.map((e) => (
        <Text key={e} art={gross ? 'untertitel' : 'text'} farbe={gross ? farben.akzent : undefined}>
          {gross ? e : `· ${e}`}
        </Text>
      ))}
    </Card>
  );
}

function Anruf({ name, telefon, info, link }: { name: string; telefon: string; info?: string; link?: string }) {
  return (
    <View style={styles.anruf}>
      <View style={styles.name}>
        <Text art="textFett">{name}</Text>
        <Text art="klein" leise>
          {[telefon, info].filter(Boolean).join(' · ')}
        </Text>
        {link ? (
          <Text art="klein" farbe={farben.akzent} onPress={() => Linking.openURL(link)}>
            {inhalt.homepage}
          </Text>
        ) : null}
      </View>
      {telefon.trim() ? <Button titel={inhalt.anrufen} onPress={() => Linking.openURL(telLink(telefon))} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  anruf: { flexDirection: 'row', alignItems: 'center', gap: abstand.m, paddingVertical: abstand.xs },
  name: { flex: 1, gap: 2 },
  stufe: { borderRadius: radius.l, padding: abstand.m, gap: abstand.s },
});
