import { Linking } from 'react-native';

/** Fremde Adresse außerhalb der App öffnen. Im Web in einem neuen Tab, damit die App offen bleibt. */
export function linkOeffnen(link: string) {
  // Nicht über expo-linking: das ersetzt im Web die App durch die fremde Seite.
  Linking.openURL(link).catch(() => {});
}
