import type { WocheInhalt } from '../types';

/** Meine Woche. Zeigt nur, was du gemacht hast, nicht was du eingetragen hast. ENTWURF. */
export const woche: WocheInhalt = {
  titel: 'Meine Woche',
  einleitung:
    'Hier siehst du, an welchen Tagen du mit der App gearbeitet hast. Tippe auf ein Symbol, um zu sehen, was es war. Was du eingetragen hast, bleibt in den jeweiligen Bereichen.',
  dieseWoche: 'Diese Woche',
  vorherige: '‹ Woche davor',
  naechste: 'Woche danach ›',
  wochentage: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
  leerTag: '–',
  leerWoche: 'In dieser Woche ist noch nichts dabei. Jeder kleine Schritt zählt, auch eine Übung zwischendurch.',
  oeffnen: 'Öffnen',
  arten: {
    'liste:anteile': { titel: 'Innere Anteile', grafik: 'modul-beschuetzer', pfad: '/liste/anteile' },
    selbsteinschaetzungen: { titel: 'Bindungsstil angeschaut', grafik: 'modul-selbsteinschaetzung', pfad: '/selbsteinschaetzung' },
    'ressourcen-bereiche': { titel: 'Ressourcen', grafik: 'modul-ressourcen', pfad: '/ressourcen' },
    trigger: { titel: 'Trigger', grafik: 'modul-trigger', pfad: '/trigger' },
    gebrauchsanweisung: { titel: 'Kernverletzungen und Gegengifte', grafik: 'modul-gebrauchsanweisung', pfad: '/gebrauchsanweisung' },
    'sprachen-der-liebe': { titel: 'Sprachen der Liebe', grafik: 'modul-herz', pfad: '/sprachen-der-liebe' },
    'skill-bewertungen': { titel: 'Skills ausprobiert', grafik: 'modul-skills', pfad: '/skills' },
    notfallkoffer: { titel: 'Notfallkoffer befüllt', grafik: 'modul-koffer', pfad: '/notfallkoffer-befuellen' },
    koerperkarte: { titel: 'Körperlandkarte', grafik: 'modul-koerper', pfad: '/koerperkarte' },
    aufnahmen: { titel: 'Gegengiftsatz aufgenommen', grafik: 'modul-uebungen', pfad: '/aufnahmen' },
    dankbarkeit: { titel: 'Dankbarkeitstagebuch', grafik: 'modul-dankbarkeit', pfad: '/dankbarkeit' },
    'liste:kreislauf': { titel: 'Kreislauf angeschaut', grafik: 'modul-analyse', pfad: '/liste/kreislauf' },
    ziele: { titel: 'An Zielen gearbeitet', grafik: 'modul-flagge', pfad: '/ziele' },
    uebung: { titel: 'Übung angehört', grafik: 'modul-audios', pfad: '/meditation' },
  },
};
