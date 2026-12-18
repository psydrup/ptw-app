import type { AnerkennungInhalt } from '../types';

/** Sanfte Anerkennung: was ihr diesen Monat füreinander getan habt. ENTWURF. */
export const anerkennung: AnerkennungInhalt = {
  titel: 'Euer Monat',
  leer: 'Hier siehst du, was ihr diesen Monat füreinander getan habt: Rituale, Gespräche, gemeinsames Atmen, Versöhnungen.',
  zeilen: {
    ritual: '{n}× ein Ritual gelebt',
    gespraech: '{n}× einander zugehört',
    atmen: '{n}× gemeinsam geatmet',
    versoehnung: '{n}× Versöhnung angeboten',
    konflikt: '{n}× einen Konflikt verstanden',
  },
  schluss: 'Jeder kleine Schritt zählt.',
  ritualGemacht: 'Heute gemacht',
  ritualGezaehlt: 'Eingetragen. Schön!',
};
