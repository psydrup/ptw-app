import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { symptomtagebuch as inhalt } from '@/content';
import { farben } from '@/design';
import { eintraegeVon, symptomAnlegen, symptomExport, SYMPTOME_LEER, type SymptomDaten } from '@/logik/symptomtagebuch';
import { SCHLUESSEL, tagSchluessel, textDateiTeilen, useGespeichert } from '@/storage';
import { Button, Card, Screen, Text, TextFeld } from '@/ui';

const anzahlText = (n: number) =>
  n === 0 ? inhalt.anzahl.keine : n === 1 ? inhalt.anzahl.einer : inhalt.anzahl.mehrere.replace('{anzahl}', String(n));

/** Symptomtagebuch: eigene Symptome anlegen und auswählen, alle Einträge als Datei mitnehmen. */
export default function SymptomtagebuchSeite() {
  const router = useRouter();
  const { wert: daten, setzen, geladen } = useGespeichert<SymptomDaten>(SCHLUESSEL.symptomtagebuch, SYMPTOME_LEER);
  const [name, setName] = useState('');
  const [exportFehler, setExportFehler] = useState(false);
  if (!geladen) return <Screen>{null}</Screen>;

  const oeffnen = (id: string) => router.push({ pathname: '/symptomtagebuch/symptom', params: { id } });
  const anlegen = async () => {
    const neu = symptomAnlegen(daten, name);
    await setzen(neu.daten);
    setName('');
    oeffnen(neu.symptom.id);
  };
  const exportieren = () => {
    setExportFehler(false);
    textDateiTeilen(`${inhalt.export.dateiname}-${tagSchluessel(new Date())}.json`, symptomExport(daten)).catch(() => setExportFehler(true));
  };

  return (
    <Screen>
      <Text>{inhalt.einleitung}</Text>

      <Text art="untertitel">{inhalt.symptomeTitel}</Text>
      {daten.symptome.length === 0 ? <Text leise>{inhalt.keineSymptome}</Text> : null}
      {daten.symptome.map((s) => (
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
        <TextFeld {...inhalt.neuesSymptom} mehrzeilig={false} wert={name} onAendern={setName} />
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
