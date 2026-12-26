import type { SicherungInhalt } from '../types';

export const sicherung: SicherungInhalt = {
  titel: 'Meine Daten',
  einleitung: [
    'Alles, was du einträgst, liegt nur auf diesem Gerät. Das schützt deine Privatsphäre. Es bedeutet aber auch: Wenn du die App löschst, den Browserspeicher leerst oder das Gerät verlierst, sind die Einträge weg.',
    'Speichere deshalb ab und zu eine Sicherung als Datei, zum Beispiel nach größeren Änderungen und vor einem Handywechsel. Die Datei ist mit deinem Passwort verschlüsselt.',
  ],
  speichernTitel: 'Sicherung speichern',
  speichernText: 'Speichert alle deine Einträge und Sprachaufnahmen in einer Datei. Du bestimmst, wo sie liegt.',
  speichernKnopf: 'Sicherung speichern',
  einspielenTitel: 'Sicherung einspielen',
  einspielenText: 'Holt die Einträge aus einer Sicherungsdatei zurück, auch auf einem neuen Gerät. Bereiche, die schon Einträge haben, bekommen dabei den Stand aus der Sicherung.',
  einspielenKnopf: 'Sicherungsdatei auswählen',
  einspielenErfolg: 'Sicherung eingespielt ({anzahl} Bereiche). Auf einem neuen Handy schalte deine Erinnerungen bitte einmal neu ein.',
  einspielenFehler: 'Diese Datei ist keine Sicherung der PTW App.',
  passwortNeu: 'Passwort für die Datei',
  passwortWiederholen: 'Passwort wiederholen',
  passwortHinweis:
    'Mindestens {anzahl} Zeichen, am besten mehrere Wörter. Merk es dir gut: Ohne das Passwort kann niemand die Datei öffnen, auch die Praxis nicht.',
  passwortZuKurz: 'Das Passwort braucht mindestens {anzahl} Zeichen.',
  passwortUngleich: 'Die beiden Passwörter sind nicht gleich.',
  passwortEingeben: 'Passwort der Sicherung',
  passwortFalsch: 'Das Passwort passt nicht zu dieser Datei. Deine Einträge sind unverändert.',
  passwortWeiter: 'Einspielen',
  abbrechen: 'Abbrechen',
  arbeitet: 'Einen Moment bitte …',
  speichernFehler: 'Die Sicherung hat leider nicht geklappt. Bitte versuch es noch einmal.',
  biometrieGrund: 'Sicherung deiner Einträge erstellen',
  biometrieFehler: 'Ohne Bestätigung wurde keine Sicherung erstellt.',
  browserLoescht:
    'Manche Browser, zum Beispiel Safari, löschen Einträge von selbst, wenn du die App länger nicht öffnest. Lege die App deshalb auf den Home-Bildschirm und speichere ab und zu eine Sicherung.',
  pinGrund: 'Gib zuerst deine PIN ein.',
  aufnahmenFehlen:
    'Die Sicherung ist gespeichert. Mindestens eine Sprachaufnahme ließ sich aber nicht lesen und fehlt in der Datei. Prüfe deine Aufnahmen und sprich sie bei Bedarf neu auf.',
  einspielenAufnahmenFehlen: 'Mindestens eine Sprachaufnahme war nicht in der Datei oder ließ sich nicht lesen.',
  loeschenTitel: 'Alles löschen',
  loeschenText: 'Entfernt alle deine Einträge von diesem Gerät. Das lässt sich nicht rückgängig machen.',
  loeschenKnopf: 'Alle Einträge löschen',
  loeschenBestaetigen: 'Wirklich alles löschen? Noch einmal tippen',
  dateiname: 'ptw-app-sicherung',
};
