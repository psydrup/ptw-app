import { enableAppSwitcherProtectionAsync, preventScreenCaptureAsync } from 'expo-screen-capture';
import { Platform } from 'react-native';

/**
 * Verdeckt die App in der App-Übersicht des Handys. iPhone: Das Vorschaubild wird unscharf, Bildschirmfotos
 * gehen weiter. Android kann beides nur zusammen sperren, dort sind auch Bildschirmfotos aus.
 */
export async function blickschutzEinschalten(): Promise<void> {
  if (Platform.OS === 'ios') await enableAppSwitcherProtectionAsync(1);
  else await preventScreenCaptureAsync();
}
