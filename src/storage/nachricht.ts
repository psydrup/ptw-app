/**
 * Text über das Teilen-Menü des Geräts senden (Messenger), sonst in die Zwischenablage.
 * Gibt zurück, was passiert ist, damit die Seite einen Hinweis zeigen kann.
 */
import { Platform, Share } from 'react-native';

export async function textTeilen(text: string): Promise<'geteilt' | 'kopiert' | 'abgebrochen'> {
  if (Platform.OS !== 'web') {
    await Share.share({ message: text });
    return 'geteilt';
  }
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return 'geteilt';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'abgebrochen';
    }
  }
  await navigator.clipboard.writeText(text);
  return 'kopiert';
}
