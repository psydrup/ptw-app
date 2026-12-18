import * as Notifications from 'expo-notifications';

import type { ErinnerungsEinstellung } from './mitnahmen';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

export const benachrichtigungMoeglich = true;

export type ErinnerungsKennung = 'mitnahme' | 'dankbarkeit';

/** Plant eine Erinnerung neu (die alte mit derselben Kennung wird ersetzt). Gibt false zurück, wenn keine Erlaubnis. */
export async function erinnerungPlanen(
  kennung: ErinnerungsKennung,
  e: ErinnerungsEinstellung,
  titel: string,
  text: string | undefined,
): Promise<boolean> {
  await Notifications.cancelScheduledNotificationAsync(kennung).catch(() => {});
  if (e.takt === 'keine' || !text) return true;
  const erlaubnis = await Notifications.requestPermissionsAsync();
  if (!erlaubnis.granted) return false;
  const trigger: Notifications.NotificationTriggerInput =
    e.takt === 'taeglich'
      ? { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: e.stunde, minute: e.minute }
      : { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, weekday: e.wochentag, hour: e.stunde, minute: e.minute };
  await Notifications.scheduleNotificationAsync({ identifier: kennung, content: { title: titel, body: text }, trigger });
  return true;
}
