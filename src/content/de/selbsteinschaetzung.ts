import type { SelbsteinschaetzungInhalt } from '../types';

/**
 * Selbsteinschätzung Anker / Insel / Welle (nach Kapitel 4 und 8 des Buchs).
 *
 * ENTWURF zur Durchsicht durch den Autor. Die Aussagen können frei geändert,
 * ergänzt oder umsortiert werden. Jede Aussage gehört zu genau einem Stil.
 * Die Auswertung bildet pro Stil den Mittelwert und zeigt ihn als Anteil
 * von 0 bis 100 %. Die Anteile sind unabhängig voneinander, weil fast alle
 * Menschen Anteile von allen drei Stilen in sich tragen.
 *
 * Die Reihenfolge hier ist die Reihenfolge in der App (bewusst gemischt).
 * Eine geänderte Aussage sollte eine neue `id` bekommen.
 */
export const selbsteinschaetzung: SelbsteinschaetzungInhalt = {
  titel: 'Anker, Insel, Welle',
  einleitung: [
    'Im Buch beschreibe ich drei Bilder dafür, wie wir Nähe erleben und wie wir uns schützen, wenn es schwierig wird: den Anker, die Insel und die Welle.',
    'Die folgenden 18 Aussagen helfen dir, dich selbst einzuschätzen. Denk dabei an nahe Beziehungen, an deine Partnerschaft oder, wenn du gerade keine hast, an frühere Beziehungen und Menschen, die dir nahestehen. Es gibt kein Richtig und kein Falsch. Antworte so, wie es meistens ist, nicht so, wie du gern wärst.',
    'Das dauert etwa fünf Minuten. Dein Ergebnis wird nur auf diesem Gerät gespeichert. Du kannst die Einschätzung jederzeit wiederholen und sehen, wie sich dein Bild verändert.',
  ],
  hinweis:
    'Dies ist kein wissenschaftlicher Test und keine Diagnose. Kein Stil ist besser als ein anderer, und fast alle Menschen tragen Anteile von allen drei in sich. Benutzt die Bilder bitte nicht als Etikett für den anderen.',
  starten: 'Einschätzung beginnen',
  wiederholen: 'Einschätzung wiederholen',
  skala: [
    { wert: 1, text: 'Trifft gar nicht zu' },
    { wert: 2, text: 'Trifft eher nicht zu' },
    { wert: 3, text: 'Teils, teils' },
    { wert: 4, text: 'Trifft eher zu' },
    { wert: 5, text: 'Trifft genau zu' },
  ],
  aussagen: [
    { id: 'w1', stil: 'welle', text: 'Wenn ein Mensch, der mir nahesteht, sich eine Weile nicht meldet, werde ich schnell unruhig.' },
    { id: 'a1', stil: 'anker', text: 'Ich kann Nähe genießen, ohne mich eingeengt zu fühlen.' },
    { id: 'i1', stil: 'insel', text: 'Wenn es schwierig wird, ziehe ich mich lieber zurück, um mich erst einmal allein zu sortieren.' },
    { id: 'a2', stil: 'anker', text: 'Nach einem Streit finde ich meist recht schnell wieder in die Verbindung zurück.' },
    { id: 'w2', stil: 'welle', text: 'Ich spüre sehr genau, wenn sich die Stimmung des anderen verändert, und beziehe das schnell auf mich.' },
    { id: 'i2', stil: 'insel', text: 'Viel Nähe fühlt sich für mich schnell eng an.' },
    { id: 'a3', stil: 'anker', text: 'Es fällt mir leicht, um Unterstützung zu bitten, wenn ich sie brauche.' },
    { id: 'i3', stil: 'insel', text: 'Mit meinen Sorgen komme ich am liebsten allein zurecht.' },
    { id: 'w3', stil: 'welle', text: 'Wenn ich mich unverbunden fühle, frage ich nach, bis ich eine Antwort bekomme.' },
    { id: 'i4', stil: 'insel', text: 'Wenn mich jemand fragt, wie es mir geht, weiß ich oft nicht genau, was ich antworten soll.' },
    { id: 'a4', stil: 'anker', text: 'Ich kann sagen, was mich verletzt hat, ohne daraus einen Vorwurf zu machen.' },
    { id: 'w4', stil: 'welle', text: 'Solange zwischen uns etwas ungeklärt ist, fällt es mir schwer, mich zu beruhigen.' },
    { id: 'i5', stil: 'insel', text: 'Wenn der andere sehr aufgewühlt ist, möchte ich am liebsten auf Abstand gehen.' },
    { id: 'w5', stil: 'welle', text: 'Manchmal habe ich Angst, dem anderen nicht wichtig genug zu sein.' },
    { id: 'a5', stil: 'anker', text: 'Wenn jemand eine Weile Zeit für sich braucht, kann ich das gelassen nehmen.' },
    { id: 'w6', stil: 'welle', text: 'Im Streit werde ich eher laut oder verzweifelt als still.' },
    { id: 'a6', stil: 'anker', text: 'Ich gehe davon aus, dass eine Beziehung auch einen Streit aushält.' },
    { id: 'i6', stil: 'insel', text: 'Nach einem Streit würde ich am liebsten schnell wieder zur Tagesordnung übergehen.' },
  ],
  stile: [
    {
      id: 'anker',
      name: 'Anker',
      grafik: 'stil-anker',
      beschreibung:
        'Der Anker steht für eine sichere Bindung. Anker gehen davon aus, dass Nähe etwas Gutes ist und dass eine Beziehung auch einen Streit aushält. Wenn sie aus dem Gleichgewicht geraten, finden sie meist recht schnell wieder hinein, allein oder mit Hilfe des anderen.',
    },
    {
      id: 'insel',
      name: 'Insel',
      grafik: 'stil-insel',
      beschreibung:
        'Die Insel hat gelernt, gut mit sich selbst auszukommen. Inseln sind oft zuverlässig, ruhig und selbstständig. Wird es schwierig, ziehen sie sich zurück, um sich zu beruhigen, und Nähe kann sich schnell eng anfühlen. Was Inseln hilft, ist Raum, ohne dass die Verbindung abreißt.',
    },
    {
      id: 'welle',
      name: 'Welle',
      grafik: 'stil-welle',
      beschreibung:
        'Die Welle hat gelernt, sehr genau auf die Stimmungen anderer zu achten und um Nähe zu kämpfen. Wellen sind oft warmherzig, einfühlsam und lebendig. Wird es schwierig, suchen sie Kontakt, fragen nach oder werden laut, und es fällt ihnen schwer, sich zu beruhigen, solange die Verbindung unsicher scheint.',
    },
  ],
  ergebnisTitel: 'Dein Bild',
  ergebnisZeigen: 'Ergebnis ansehen',
  ergebnisEinleitung: 'So zeigen sich die drei Anteile in deinen Antworten:',
  ergebnisAehnlich: 'Mehrere Anteile zeigen sich bei dir ähnlich stark. Das ist häufig, und welche Seite sich zeigt, hängt oft von der Lage und vom Gegenüber ab.',
  ergebnisStaerkster: 'Am deutlichsten zeigt sich gerade:',
  verlaufTitel: 'Deine bisherigen Einschätzungen',
  verlaufLeer: 'Noch keine Einschätzung gespeichert.',
  loeschen: 'Alle Einschätzungen löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
  zurueck: 'Zurück',
  weiter: 'Weiter',
  frageVon: 'Aussage {nr} von {gesamt}',
};
