import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';

import { erinnerungen, glocke } from '@/content';
import { tagSchluessel } from '@/storage';

import { glockenSignale, type GlockenEinstellung, type GlockenHindernis } from './achtsamkeitsglocke';
import type { ErinnerungsEinstellung } from './mitnahmen';

const GLOCKE_PRAEFIX = 'glocke-';
const GLOCKE_KANAL = 'achtsamkeitsglocke';
const ERINNERUNG_KANAL = 'erinnerungen';
/** Muss so heißen wie die Datei, die in app.json unter expo-notifications steht. */
const GLOCKE_KLANG = 'klangschale.wav';

Notifications.setNotificationHandler({
  handleNotification: async (n) => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: n.request.identifier.startsWith(GLOCKE_PRAEFIX),
    shouldSetBadge: false,
  }),
});

export const benachrichtigungMoeglich = true;

export type ErinnerungsKennung = 'mitnahme' | 'dankbarkeit';

/** Plant eine Erinnerung neu (die alte mit derselben Kennung wird ersetzt). Gibt false zurück, wenn keine Erlaubnis. `auffrischen` fragt nicht nach der Erlaubnis. */
export async function erinnerungPlanen(
  kennung: ErinnerungsKennung,
  e: ErinnerungsEinstellung,
  titel: string,
  text: string | undefined,
  anlass: 'geaendert' | 'auffrischen' = 'geaendert',
): Promise<boolean> {
  await Notifications.cancelScheduledNotificationAsync(kennung).catch(() => {});
  if (e.takt === 'keine' || !text) return true;
  // Android fragt erst nach der Erlaubnis, wenn es einen Kanal gibt; auf dem iPhone hat der Aufruf keine Wirkung.
  await Notifications.setNotificationChannelAsync(ERINNERUNG_KANAL, {
    name: erinnerungen.titel,
    importance: AndroidImportance.DEFAULT,
  });
  const erlaubnis = await (anlass === 'geaendert' ? Notifications.requestPermissionsAsync() : Notifications.getPermissionsAsync());
  if (!erlaubnis.granted) return false;
  const trigger: Notifications.NotificationTriggerInput =
    e.takt === 'taeglich'
      ? { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: e.stunde, minute: e.minute, channelId: ERINNERUNG_KANAL }
      : { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, weekday: e.wochentag, hour: e.stunde, minute: e.minute, channelId: ERINNERUNG_KANAL };
  await Notifications.scheduleNotificationAsync({ identifier: kennung, content: { title: titel, body: text }, trigger });
  return true;
}

/** Was der Glocke in den Einstellungen des Handys im Weg steht. Fragt nicht nach der Erlaubnis. */
export async function glockeHindernis(): Promise<GlockenHindernis> {
  const erlaubnis = await Notifications.getPermissionsAsync();
  if (!erlaubnis.granted) return 'keineErlaubnis';
  // Auf dem iPhone lässt sich der Ton einzeln abschalten; „granted“ bleibt dabei true.
  if (erlaubnis.ios?.allowsSound === false) return 'tonAus';
  return null;
}

let glockenAuftrag = 0;
let glockenLauf: Promise<unknown> = Promise.resolve();

/** Entfernt alles Geplante und schon Angezeigte; eine laufende Planung der Glocke wird vorher abgebrochen. */
export async function alleMitteilungenEntfernen(): Promise<void> {
  glockenAuftrag++;
  await glockenLauf;
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.dismissAllNotificationsAsync();
}

/**
 * Plant alle Signale der Achtsamkeitsglocke neu. Aufträge laufen nacheinander, und nur der
 * neueste zählt, damit schnelles Schieben am Regler nicht jedes Mal alles neu plant.
 * Gibt false zurück, wenn die Erlaubnis fehlt, und null, wenn ein neuerer Auftrag übernommen hat.
 * `auffrischen`: beim Öffnen der App; fragt nicht nach der Erlaubnis und tut nichts,
 * wenn heute schon mit derselben Einstellung geplant wurde.
 */
export function glockePlanen(e: GlockenEinstellung, anlass: 'geaendert' | 'auffrischen'): Promise<boolean | null> {
  const auftrag = ++glockenAuftrag;
  const ergebnis = glockenLauf.then(async () => {
    if (anlass === 'geaendert') await new Promise((fertig) => setTimeout(fertig, 400));
    return auftrag === glockenAuftrag ? glockeNeuPlanen(e, anlass, () => auftrag !== glockenAuftrag) : null;
  });
  glockenLauf = ergebnis.catch(() => undefined);
  return ergebnis;
}

async function glockeNeuPlanen(
  e: GlockenEinstellung,
  anlass: 'geaendert' | 'auffrischen',
  ueberholt: () => boolean,
): Promise<boolean | null> {
  const signale = glockenSignale(e);
  const plan = `${tagSchluessel(new Date())} ${JSON.stringify(e)}`;
  const geplant = (await Notifications.getAllScheduledNotificationsAsync()).filter((n) => n.identifier.startsWith(GLOCKE_PRAEFIX));
  if (anlass === 'auffrischen' && geplant.length === signale.length && geplant.every((n) => n.content.data?.plan === plan)) return true;

  for (const n of geplant) await Notifications.cancelScheduledNotificationAsync(n.identifier);
  if (!signale.length) return true;

  // Android spielt den Klang des Kanals und fragt erst nach der Erlaubnis, wenn es einen Kanal gibt; auf dem iPhone hat der Aufruf keine Wirkung.
  await Notifications.setNotificationChannelAsync(GLOCKE_KANAL, {
    name: glocke.titel,
    importance: AndroidImportance.DEFAULT,
    sound: GLOCKE_KLANG,
  });
  const erlaubnis = await (anlass === 'geaendert' ? Notifications.requestPermissionsAsync() : Notifications.getPermissionsAsync());
  if (!erlaubnis.granted) return false;
  for (const [i, { wochentag, stunde: hour, minute }] of signale.entries()) {
    if (ueberholt()) return null;
    await Notifications.scheduleNotificationAsync({
      identifier: GLOCKE_PRAEFIX + i,
      content: { title: glocke.titel, body: glocke.signalText, sound: GLOCKE_KLANG, data: { plan } },
      trigger:
        wochentag === undefined
          ? { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: GLOCKE_KANAL }
          : { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, weekday: wochentag, hour, minute, channelId: GLOCKE_KANAL },
    });
  }
  return true;
}
