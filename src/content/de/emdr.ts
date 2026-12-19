import type { EmdrInhalt } from '../types';

/** Bilaterale Stimulation. Nur so nutzen, wie in der Therapie besprochen. ENTWURF. */
export const emdr: EmdrInhalt = {
  titel: 'Bilaterale Stimulation',
  hinweis: 'Nutze diese Übung nur so, wie es in deiner Therapie besprochen wurde.',
  einleitung:
    'Folge dem Punkt mit den Augen, ohne den Kopf zu bewegen, oder höre den Ton abwechselnd links und rechts. Ein Durchgang dauert 30 Sekunden. Du kannst jederzeit stoppen.',
  punkt: 'Punkt zeigen',
  ton: 'Ton abspielen',
  tonHinweis: 'Für den Ton links und rechts brauchst du Kopfhörer.',
  tempo: 'Geschwindigkeit',
  langsam: 'langsam',
  schnell: 'schnell',
  richtungTitel: 'Richtung',
  richtungen: [
    { id: 'waagerecht', name: 'Links – rechts' },
    { id: 'senkrecht', name: 'Oben – unten' },
    { id: 'diagonal-ab', name: 'Diagonal ↘' },
    { id: 'diagonal-auf', name: 'Diagonal ↗' },
  ],
  starten: 'Durchgang starten',
  stopp: 'Stopp',
  ende: 'Durchgang beendet. Atme einmal tief durch und spür nach.',
  nochmal: 'Noch ein Durchgang',
};
