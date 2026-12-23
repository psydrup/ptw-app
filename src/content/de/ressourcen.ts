import type { BereichsListeInhalt } from '../types';

/** Meine Ressourcen nach dem Arbeitsblatt „Ressourcen & Unterstützungsgrad“. ENTWURF zur Durchsicht durch Uwe. */
export const ressourcen: BereichsListeInhalt = {
  titel: 'Meine Ressourcen',
  einleitung: [
    'Ressourcen sind alles, was dich stärkt und dir hilft, wieder zu dir zu finden. Trage sie nach Lebensbereichen ein und gib an, wie sehr sie dich unterstützen: 0 gar nicht, +10 sehr stark.',
    'Deine stärksten Ressourcen zeigt dir auch das Toleranzfenster, damit du in schwierigen Momenten an sie denkst.',
  ],
  bereiche: [
    { id: 'partnerschaft', titel: 'Partnerschaft', beispiel: 'Zum Beispiel: gemeinsame Spaziergänge' },
    { id: 'freundschaften', titel: 'Freundschaften', beispiel: 'Zum Beispiel: Telefonate mit Anna' },
    { id: 'familie', titel: 'Herkunftsfamilie', beispiel: 'Zum Beispiel: meine Schwester' },
    { id: 'beruf', titel: 'Beruf', beispiel: 'Zum Beispiel: mein Kollege Tom' },
    { id: 'kinder', titel: 'Kinder', beispiel: 'Zum Beispiel: Vorlesen am Abend' },
    { id: 'freizeit', titel: 'Freizeit und Hobbys', beispiel: 'Zum Beispiel: Gartenarbeit, Laufen' },
    { id: 'eigenschaften', titel: 'Eigenschaften', beispiel: 'Zum Beispiel: Humor, Ausdauer' },
    { id: 'werte', titel: 'Werte und Sinn', beispiel: 'Zum Beispiel: Ehrlichkeit, Glaube' },
  ],
  skala: { min: 0, max: 10, links: '0 gar nicht', rechts: '+10 sehr stark' },
  wertFrage: 'Wie stark unterstützt dich das?',
  textTitel: 'Was stärkt dich?',
  neu: '+ Ressource hinzufügen',
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
  leer: 'Noch nichts eingetragen.',
};
