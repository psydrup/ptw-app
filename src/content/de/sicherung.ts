import type { SicherungInhalt } from '../types';

export const sicherung: SicherungInhalt = {
  titel: 'Meine Daten',
  einleitung: [
    'Alles, was du einträgst, liegt nur auf diesem Gerät. Das schützt deine Privatsphäre. Es bedeutet aber auch: Wenn der Browserspeicher gelöscht wird oder das Gerät verloren geht, sind die Einträge weg.',
    'Speichere deshalb ab und zu eine Sicherung als Datei, zum Beispiel nach größeren Änderungen. Die Datei ist nicht verschlüsselt. Bewahre sie so auf, dass nur du sie öffnen kannst.',
  ],
  speichernTitel: 'Sicherung speichern',
  speichernText: 'Lädt alle deine Einträge als eine Datei herunter.',
  speichernKnopf: 'Sicherung herunterladen',
  einspielenTitel: 'Sicherung einspielen',
  einspielenText: 'Holt die Einträge aus einer Sicherungsdatei zurück, auch auf einem neuen Gerät. Bereiche, die schon Einträge haben, bekommen dabei den Stand aus der Sicherung.',
  einspielenKnopf: 'Sicherungsdatei auswählen',
  einspielenErfolg: 'Sicherung eingespielt ({anzahl} Bereiche).',
  einspielenFehler: 'Diese Datei ist keine Sicherung von „Füreinander da“.',
  nichtVerfuegbar: 'Auf dem Handy kommt die Sicherung mit der Store-Version. In der Web-App funktioniert sie schon.',
  loeschenTitel: 'Alles löschen',
  loeschenText: 'Entfernt alle deine Einträge von diesem Gerät. Das lässt sich nicht rückgängig machen.',
  loeschenKnopf: 'Alle Einträge löschen',
  loeschenBestaetigen: 'Wirklich alles löschen? Noch einmal tippen',
  geloescht: 'Alle Einträge wurden gelöscht.',
  dateiname: 'fuereinander-da-sicherung',
};
