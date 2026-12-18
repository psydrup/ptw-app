import { Montserrat_400Regular, Montserrat_600SemiBold, useFonts } from '@expo-google-fonts/montserrat';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef, useState } from 'react';
import { AppState, View } from 'react-native';

import { teilen, gebrauchsanweisung, gegengiftKarte, meditationen, notfall, reparatur, ressourcen, selbsteinschaetzung, sicherung, texte, uebungen, pin, gespraech, toleranzfenster, satzbaukasten, einfuehrung, pausenvereinbarung, atmenZuZweit, professionelleHilfe } from '@/content';
import { farben } from '@/design';
import { pinVorhanden } from '@/storage';
import { InfoFensterRahmen, KopfKnoepfe, PinSperre } from '@/ui';

/** Nach so langer Abwesenheit fragt die App erneut nach der PIN. */
const SPERRE_NACH_MS = 3 * 60 * 1000;

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const pfad = usePathname();
  const [schriftGeladen] = useFonts({ Montserrat_400Regular, Montserrat_600SemiBold });
  // null = wird noch geprüft, true = gesperrt, false = offen
  const [gesperrt, setGesperrt] = useState<boolean | null>(null);
  const wegSeit = useRef<number | null>(null);

  useEffect(() => {
    pinVorhanden().then((da) => {
      setGesperrt(da);
      SplashScreen.hideAsync();
    });
    const abo = AppState.addEventListener('change', (zustand) => {
      if (zustand !== 'active') {
        wegSeit.current ??= Date.now();
        return;
      }
      const weg = wegSeit.current;
      wegSeit.current = null;
      if (weg !== null && Date.now() - weg > SPERRE_NACH_MS) pinVorhanden().then((da) => da && setGesperrt(true));
    });
    return () => abo.remove();
  }, []);

  if (!schriftGeladen) return <View style={{ flex: 1, backgroundColor: farben.hintergrund }} />;

  return (
    <View style={{ flex: 1 }}>
      <InfoFensterRahmen pfad={pfad} gesperrt={!!gesperrt && pfad !== '/hilfe'}>
        <Inhalt />
      </InfoFensterRahmen>
      {gesperrt === null ? <View style={{ position: 'absolute', inset: 0, backgroundColor: farben.hintergrund }} /> : null}
      {gesperrt && pfad !== '/hilfe' ? <PinSperre onEntsperrt={() => setGesperrt(false)} /> : null}
    </View>
  );
}

function Inhalt() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: farben.hintergrund },
        headerTintColor: farben.akzent,
        headerTitleStyle: { color: farben.text },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: farben.hintergrund },
        headerRight: () => <KopfKnoepfe ohneTeilen />,
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="teilen" options={{ title: texte.teilen }} />
      <Stack.Screen name="empfangen" options={{ title: teilen.empfangenTitel }} />
      <Stack.Screen name="vom-anderen" options={{ title: teilen.vomAnderenTitel }} />
      <Stack.Screen name="notfall" options={{ title: notfall.titel }} />
      <Stack.Screen name="meditation" options={{ title: meditationen.titel }} />
      <Stack.Screen name="reparatur" options={{ title: reparatur.titel }} />
      <Stack.Screen name="gegengift" options={{ title: gegengiftKarte.titel }} />
      <Stack.Screen name="uebungen/index" options={{ title: uebungen.titel }} />
      <Stack.Screen name="uebungen/[id]" options={{ title: '' }} />
      <Stack.Screen name="professionelle-hilfe" options={{ title: professionelleHilfe.titel }} />
      <Stack.Screen name="ueber" options={{ title: texte.ueberDieApp }} />
      <Stack.Screen name="hilfe" options={{ title: texte.hilfeTitel, headerRight: () => null }} />
      <Stack.Screen name="willkommen" options={{ title: texte.willkommenTitel }} />
      <Stack.Screen name="selbsteinschaetzung/index" options={{ title: selbsteinschaetzung.titel }} />
      <Stack.Screen name="selbsteinschaetzung/fragen" options={{ title: selbsteinschaetzung.titel }} />
      <Stack.Screen name="selbsteinschaetzung/ergebnis" options={{ title: selbsteinschaetzung.ergebnisTitel }} />
      <Stack.Screen name="gebrauchsanweisung/index" options={{ title: gebrauchsanweisung.titel }} />
      <Stack.Screen name="gebrauchsanweisung/thema" options={{ title: gebrauchsanweisung.eintragTitel }} />
      <Stack.Screen name="liste/[liste]/index" options={{ title: '' }} />
      <Stack.Screen name="liste/[liste]/eintrag" options={{ title: '' }} />
      <Stack.Screen name="ressourcen" options={{ title: ressourcen.titel }} />
      <Stack.Screen name="sicherung" options={{ title: sicherung.titel }} />
      <Stack.Screen name="gespraech" options={{ title: gespraech.titel }} />
      <Stack.Screen name="toleranzfenster" options={{ title: toleranzfenster.titel }} />
      <Stack.Screen name="satzbaukasten" options={{ title: satzbaukasten.titel }} />
      <Stack.Screen name="einfuehrung" options={{ title: einfuehrung.titel }} />
      <Stack.Screen name="pausenvereinbarung" options={{ title: pausenvereinbarung.titel }} />
      <Stack.Screen name="atmen" options={{ title: atmenZuZweit.titel }} />
      <Stack.Screen name="pin" options={{ title: pin.titel }} />
      <Stack.Screen name="modul/[id]" options={{ title: '' }} />
      <Stack.Screen name="impressum" options={{ title: texte.impressum }} />
      <Stack.Screen name="datenschutz" options={{ title: texte.datenschutz }} />
    </Stack>
  );
}
