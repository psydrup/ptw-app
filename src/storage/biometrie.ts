/**
 * Entsperren mit Face ID oder Fingerabdruck. Nur möglich, wenn eine PIN gesetzt ist;
 * die PIN bleibt immer als Ausweg. Die Einstellung liegt wie die PIN außerhalb von `fd:`.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as LocalAuthentication from "expo-local-authentication";

const SCHLUESSEL = "fdbio";

export async function biometrieVerfuegbar(): Promise<boolean> {
  return (
    (await LocalAuthentication.hasHardwareAsync()) &&
    (await LocalAuthentication.isEnrolledAsync())
  );
}

export async function biometrieAn(): Promise<boolean> {
  return (
    (await AsyncStorage.getItem(SCHLUESSEL)) === "1" &&
    (await biometrieVerfuegbar())
  );
}

export async function biometrieSetzen(an: boolean): Promise<void> {
  if (an) await AsyncStorage.setItem(SCHLUESSEL, "1");
  else await AsyncStorage.removeItem(SCHLUESSEL);
}

export async function biometrieEntsperren(
  grund: string,
  abbrechen: string,
): Promise<boolean> {
  const r = await LocalAuthentication.authenticateAsync({
    promptMessage: grund,
    cancelLabel: abbrechen,
    disableDeviceFallback: true,
  });
  return r.success;
}
