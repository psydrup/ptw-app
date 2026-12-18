import { StyleSheet, View } from 'react-native';

import { listen, ressourcen, teilen as inhalt } from '@/content';
import { abstand, farben } from '@/design';
import type { GeteiltesPaket } from '@/logik/teilen';

import { Card } from './Card';
import { Text } from './Text';

const datumFormat = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short' });

const zeilen = (t?: string) => (t ?? '').split('\n').map((z) => z.trim()).filter(Boolean);

function Zeile({ label, text }: { label: string; text?: string }) {
  if (!text) return null;
  return (
    <Text art="klein">
      <Text art="klein" farbe={farben.akzent}>
        {/[?:]$/.test(label) ? label : `${label}:`}{' '}
      </Text>
      {text}
    </Text>
  );
}

/** Darstellung eines geteilten Pakets (auch auf der Empfangsseite genutzt). */
export function PaketAnzeige({ paket }: { paket: GeteiltesPaket }) {
  const alleBereiche = ressourcen.gruppen.flatMap((g) => g.bereiche);
  return (
    <View style={styles.spalte}>
      <Text leise>
        {paket.n ? `${inhalt.vomAnderenVon} ${paket.n} · ` : ''}
        {inhalt.vomAnderenStand} {datumFormat.format(new Date(paket.t))}
      </Text>

      {paket.k && paket.k.length > 0 && (
        <>
          <Text art="untertitel">{inhalt.abschnitt.kernthemen}</Text>
          {paket.k.map((k, i) => (
            <Card key={i}>
              <Text art="textFett">{k.s || '…'}</Text>
              <Zeile label={inhalt.kurz.ausloeser} text={zeilen(k.a).join(' · ')} />
              <Zeile label={inhalt.kurz.gefuehle} text={k.f} />
              <Zeile label={inhalt.kurz.beduerfnis} text={k.b} />
              {k.g ? (
                <Text farbe={farben.akzent} art="textFett">
                  {inhalt.kurz.gegengift}: {k.g}
                </Text>
              ) : null}
              <Zeile label={inhalt.kurz.wie} text={k.w} />
            </Card>
          ))}
        </>
      )}
      {paket.l && paket.l.length > 0 && (
        <Card>
          <Text art="textFett">{inhalt.abschnitt.sprachen}</Text>
          <Text>{paket.l.join(', ')}</Text>
        </Card>
      )}

      {paket.p && paket.p.length > 0 && (
        <>
          <Text art="untertitel">{inhalt.abschnitt.beschuetzer}</Text>
          {paket.p.map((werte, i) => (
            <Card key={i}>
              <Text art="textFett">{werte[listen.beschuetzer.felder[0].id] || '…'}</Text>
              {listen.beschuetzer.felder.slice(1).map((f) => (
                <Zeile key={f.id} label={f.titel} text={werte[f.id]} />
              ))}
            </Card>
          ))}
        </>
      )}

      {(['konflikte', 'rituale'] as const).map((id) =>
        paket.ls?.[id]?.length ? (
          <View key={id} style={styles.spalte}>
            <Text art="untertitel">{inhalt.abschnitt[id === 'konflikte' ? 'konflikt' : 'rituale']}</Text>
            {paket.ls[id]!.map((werte, i) => (
              <Card key={i}>
                <Text art="textFett">{werte[listen[id].felder[0].id] || '…'}</Text>
                {listen[id].felder.slice(1).filter((f) => f.abschnitt || werte[f.id]).map((f) => (
                  <View key={f.id}>
                    {f.abschnitt ? (
                      <Text art="klein" leise>
                        {f.abschnitt}
                      </Text>
                    ) : null}
                    <Zeile label={f.titel} text={werte[f.id]} />
                  </View>
                ))}
              </Card>
            ))}
          </View>
        ) : null,
      )}

      {paket.r && Object.keys(paket.r).length > 0 && (
        <>
          <Text art="untertitel">{inhalt.abschnitt.ressourcen}</Text>
          <Card>
            {Object.entries(paket.r).map(([id, text]) => (
              <View key={id} style={styles.gruppe}>
                <Text art="klein" farbe={farben.akzent}>
                  {alleBereiche.find((b) => b.id === id)?.titel ?? id}
                </Text>
                {zeilen(text).map((z, i) => (
                  <Text key={i}>• {z}</Text>
                ))}
              </View>
            ))}
          </Card>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  spalte: { gap: abstand.m },
  gruppe: { gap: 2 },
});
