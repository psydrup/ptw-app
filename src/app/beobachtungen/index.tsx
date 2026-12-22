import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { beobachtungen as inhalt } from '@/content';
import { farben } from '@/design';
import { eintraegeVon, beobachtungAnlegen, beobachtungExport, BEOBACHTUNGEN_LEER, type BeobachtungsDaten } from '@/logik/beobachtungen';
import { SCHLUESSEL, tagSchluessel, textDateiTeilen, useGespeichert } from '@/storage';
import { Button, Card, Screen, Text, TextFeld } from '@/ui';

const anzahlText = (n: number) =>
  n === 0 ? inhalt.anzahl.keine : n === 1 ? inhalt.anzahl.einer : inhalt.anzahl.mehrere.replace('{anzahl}', String(n));

/** Beobachtungen: selbst eintragen, was man beobachten möchte, und auswählen, alle Einträge als Datei mitnehmen. */
export default function BeobachtungenSeite() {
  const router = useRouter();
  const { wert: daten, setzen, geladen } = useGespeichert<BeobachtungsDaten>(SCHLUESSEL.beobachtungen, BEOBACHTUNGEN_LEER);
  const [name, setName] = useState('');
  const [exportFehler, setExportFehler] = useState(false);
  if (!geladen) return <Screen>{null}</Screen>;

  const oeffnen = (id: string) => router.push({ pathname: '/beobachtungen/beobachtung', params: { id } });
  const anlegen = async () => {
    const neu = beobachtungAnlegen(daten, name);
    await setzen(neu.daten);
    setName('');
    oeffnen(neu.beobachtung.id);
  };
  const exportieren = () => {
    setExportFehler(false);
    textDateiTeilen(`${inhalt.export.dateiname}-${tagSchluessel(new Date())}.json`, beobachtungExport(daten)).catch(() => setExportFehler(true));
  };

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>

      <Text art="untertitel">{inhalt.beobachtungenTitel}</Text>
      {daten.beobachtungen.length === 0 ? <Text leise>{inhalt.keineBeobachtungen}</Text> : null}
      {daten.beobachtungen.map((s) => (
        <Pressable key={s.id} accessibilityRole="button" onPress={() => oeffnen(s.id)}>
          <Card>
            <Text art="textFett">{s.name}</Text>
            <Text art="klein" leise>
              {anzahlText(eintraegeVon(daten, s.id).length)}
            </Text>
          </Card>
        </Pressable>
      ))}

      <Card>
        <TextFeld {...inhalt.neueBeobachtung} mehrzeilig={false} wert={name} onAendern={setName} />
        {name.trim() ? <Button titel={inhalt.anlegen} onPress={anlegen} /> : null}
      </Card>

      {daten.eintraege.length > 0 ? (
        <Card gedaempft>
          <Text art="textFett">{inhalt.export.titel}</Text>
          <Text>{inhalt.export.text}</Text>
          <Text art="klein" leise>
            {inhalt.export.hinweis}
          </Text>
          <Button art="neben" titel={inhalt.export.knopf} onPress={exportieren} />
          {exportFehler ? <Text farbe={farben.hilfe}>{inhalt.export.fehler}</Text> : null}
        </Card>
      ) : null}
    </Screen>
  );
}
