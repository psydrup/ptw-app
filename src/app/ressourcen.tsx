import { ressourcen as inhalt } from '@/content';
import { SCHLUESSEL } from '@/storage';
import { BereichsListe, Grafik, Screen } from '@/ui';

/** Meine Ressourcen nach Lebensbereichen mit Stärke 0 bis +10. */
export default function RessourcenSeite() {
  return (
    <Screen>
      <Grafik id="modul-ressourcen" hoehe={120} />
      <BereichsListe inhalt={inhalt} schluessel={SCHLUESSEL.ressourcen} />
    </Screen>
  );
}
