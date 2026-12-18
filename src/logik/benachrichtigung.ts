import * as Notifications from 'expo-notifications';

import type { ErinnerungsEinstellung } from './mitnahmen';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

export const benachrichtigungMoeglich = true;

/** Plant die Erinnerung an die aktuelle Mitnahme neu (alte wird ersetzt). Gibt false zurück, wenn keine Erlaubnis. */
export async function erinnerungPlanen(e: ErinnerungsEinstellung, titel: string, text: string | undefined): Promise<boolean> {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (e.takt === 'keine' || !text) return true;
  const erlaubnis = await Notifications.requestPermissionsAsync();
  if (!erlaubnis.granted) return false;
  const trigger: Notifications.NotificationTriggerInput =
    e.takt === 'taeglich'
      ? { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: e.stunde, minute: e.minute }
      : { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, weekday: e.wochentag, hour: e.stunde, minute: e.minute };
  await Notifications.scheduleNotificationAsync({ content: { title: titel, body: text }, trigger });
  return true;
}
