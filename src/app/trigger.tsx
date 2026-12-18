import { trigger as inhalt } from '@/content';
import { SCHLUESSEL } from '@/storage';
import { BereichsListe, Grafik, Screen } from '@/ui';

/** Meine Trigger nach Lebensbereichen mit Belastung 0 bis -10. */
export default function TriggerSeite() {
  return (
    <Screen>
      <Grafik id="modul-dreieck" hoehe={120} />
      <BereichsListe inhalt={inhalt} schluessel={SCHLUESSEL.trigger} />
    </Screen>
  );
}
