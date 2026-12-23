import type { SelfCheckInhalt } from '../types';

/** Self-Check: die 8 Qualitäten des Selbst (IFS). Nichts wird gespeichert. ENTWURF. */
export const selfCheck: SelfCheckInhalt = {
  titel: 'Self-Check',
  einleitung:
    'In dir gibt es neben deinen Anteilen auch dein Selbst. Wenn es da ist, spürst du Qualitäten wie Ruhe, Neugier oder Mitgefühl. Halte kurz inne und schau, was davon gerade da ist. Es wird nichts gespeichert.',
  frage: 'Was davon spürst du gerade, auch nur ein bisschen?',
  qualitaeten: [
    { id: 'ruhe', name: 'Ruhe', beschreibung: 'Ich bin innerlich gelassen.' },
    { id: 'neugier', name: 'Neugier', beschreibung: 'Ich möchte verstehen, was in mir los ist.' },
    { id: 'mitgefuehl', name: 'Mitgefühl', beschreibung: 'Ich kann mir und anderen freundlich begegnen.' },
    { id: 'zuversicht', name: 'Zuversicht', beschreibung: 'Ich traue mir zu, damit umzugehen.' },
    { id: 'mut', name: 'Mut', beschreibung: 'Ich kann mich auch Schwierigem zuwenden.' },
    { id: 'klarheit', name: 'Klarheit', beschreibung: 'Ich sehe die Lage, ohne dass sie mich überflutet.' },
    { id: 'verbundenheit', name: 'Verbundenheit', beschreibung: 'Ich fühle mich mit mir und anderen verbunden.' },
    { id: 'kreativitaet', name: 'Kreativität', beschreibung: 'Mir fallen neue Wege ein.' },
  ],
  ausklang:
    'Wenn gerade wenig davon spürbar ist, steht vielleicht ein Anteil im Vordergrund. Das ist in Ordnung. Du kannst ihn freundlich bemerken und fragen, ob er dir ein wenig Raum gibt.',
  anteile: {
    text: 'Wenn du magst, kannst du hier deine inneren Anteile näher kennenlernen und eintragen.',
    knopf: 'Meine inneren Anteile',
    pfad: '/liste/anteile',
  },
};
