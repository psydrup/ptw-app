import { Montserrat_400Regular, Montserrat_600SemiBold, Montserrat_700Bold, useFonts } from '@expo-google-fonts/montserrat';
import { setAudioModeAsync } from 'expo-audio';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef, useState } from 'react';
import { AppState, View } from 'react-native';

import {
  gebrauchsanweisung,
  meditationen,
  ressourcen,
  trigger,
  selbsteinschaetzung,
  sicherung,
  texte,
  pin,
  toleranzfenster,
  skills,
  notfallkoffer,
  koregulation,
  sprachenDerLiebe,
  ziele,
  woche,
  selfCheck,
  sitzung,
  erinnerungen,
  koerperkarte,
  satzbaukasten,
  einfuehrung,
  dreiEbenen,
  dankbarkeit,
} from '@/content';
import { farben } from '@/design';
import { blickschutzEinschalten } from '@/logik/blickschutz';
import { erinnerungenAuffrischen } from '@/logik/erinnerungenAuffrischen';
import { glockeAuffrischen } from '@/logik/glockeAuffrischen';
import { pinVorhanden, schluesselDa, unverschluesselteResteLoeschen } from '@/storage';
import { InfoFensterRahmen, KopfKnoepfe, PinSperre, SchluesselFehlt, SpeicherHinweis } from '@/ui';

/** Nach so langer Abwesenheit fragt die App erneut nach der PIN. */
const SPERRE_NACH_MS = 3 * 60 * 1000;

SplashScreen.preventAutoHideAsync();

/** Erst wenn die Einträge lesbar sind, werden Glocke und Erinnerungen nach ihnen geplant. */
async function speicherPruefen() {
  const lesbar = await schluesselDa();
  if (lesbar) {
    glockeAuffrischen().catch(() => undefined);
    erinnerungenAuffrischen().catch(() => undefined);
  }
  return { lesbar, pin: await pinVorhanden() };
}

export default function Layout() {
  const pfad = usePathname();
  const [schriftGeladen] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
  });
  // null = wird noch geprüft, true = gesperrt, false = offen
  const [gesperrt, setGesperrt] = useState<boolean | null>(null);
  const [lesbar, setLesbar] = useState(true);
  /** Zählt hoch, damit alle Seiten nach einem neuen Versuch frisch lesen. */
  const [anlauf, setAnlauf] = useState(0);
  const wegSeit = useRef<number | null>(null);

  async function neuerAnlauf() {
    const stand = await speicherPruefen();
    setLesbar(stand.lesbar);
    setGesperrt(stand.pin);
    setAnlauf((n) => n + 1);
  }

  useEffect(() => {
    unverschluesselteResteLoeschen();
    blickschutzEinschalten().catch(() => undefined);
    speicherPruefen().then((stand) => {
      setLesbar(stand.lesbar);
      setGesperrt(stand.pin);
      SplashScreen.hideAsync();
    });
    // Ohne das bleibt auf dem iPhone im Lautlos-Modus jeder Ton in der App stumm.
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => undefined);
    const abo = AppState.addEventListener('change', (zustand) => {
      if (zustand !== 'active') {
        wegSeit.current ??= Date.now();
        return;
      }
      schluesselDa().then((da) => (da ? glockeAuffrischen() : undefined)).catch(() => undefined);
      const weg = wegSeit.current;
      wegSeit.current = null;
      if (weg !== null && Date.now() - weg > SPERRE_NACH_MS) pinVorhanden().then((da) => da && setGesperrt(true));
    });
    return () => abo.remove();
  }, []);

  const verdeckt = (!!gesperrt || !lesbar) && pfad !== '/hilfe';

  if (!schriftGeladen) return <View style={{ flex: 1, backgroundColor: farben.hintergrund }} />;

  return (
    <View style={{ flex: 1 }}>
      {/* Gesperrt ist der Inhalt auch für Tastatur und Vorlesefunktion nicht erreichbar. */}
      <View style={{ flex: 1, display: verdeckt ? 'none' : 'flex' }}>
        <InfoFensterRahmen key={anlauf} pfad={pfad} gesperrt={verdeckt}>
          <Inhalt />
        </InfoFensterRahmen>
      </View>
      {gesperrt === null ? (
        <View
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: farben.hintergrund,
          }}
        />
      ) : null}
      {verdeckt ? null : <SpeicherHinweis />}
      {verdeckt && !lesbar ? <SchluesselFehlt onNochmal={neuerAnlauf} onNeuBegonnen={neuerAnlauf} /> : null}
      {verdeckt && lesbar ? <PinSperre onEntsperrt={() => setGesperrt(false)} /> : null}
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
        headerRight: () => <KopfKnoepfe />,
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: texte.zurueckZumMenue }} />
      <Stack.Screen name="meditation" options={{ title: meditationen.titel }} />
      <Stack.Screen name="ueber" options={{ title: texte.ueberDieApp }} />
      <Stack.Screen name="hilfe" options={{ title: texte.hilfeTitel, headerRight: () => null }} />
      <Stack.Screen name="willkommen" options={{ title: texte.willkommenTitel }} />
      <Stack.Screen name="selbsteinschaetzung/index" options={{ title: selbsteinschaetzung.kopfTitel }} />
      <Stack.Screen name="selbsteinschaetzung/fragen" options={{ title: selbsteinschaetzung.kopfTitel }} />
      <Stack.Screen name="selbsteinschaetzung/ergebnis" options={{ title: selbsteinschaetzung.ergebnisTitel }} />
      <Stack.Screen name="gebrauchsanweisung/index" options={{ title: gebrauchsanweisung.kernthemenTitel }} />
      <Stack.Screen name="gebrauchsanweisung/thema" options={{ title: gebrauchsanweisung.eintragTitel }} />
      <Stack.Screen name="liste/[liste]/index" options={{ title: '' }} />
      <Stack.Screen name="liste/[liste]/eintrag" options={{ title: '' }} />
      <Stack.Screen name="ressourcen" options={{ title: ressourcen.titel }} />
      <Stack.Screen name="trigger" options={{ title: trigger.titel }} />
      <Stack.Screen name="sicherung" options={{ title: sicherung.titel }} />
      <Stack.Screen name="toleranzfenster" options={{ title: toleranzfenster.titel }} />
      <Stack.Screen name="skills" options={{ title: skills.titel }} />
      <Stack.Screen name="sprachen-der-liebe" options={{ title: sprachenDerLiebe.titel }} />
      <Stack.Screen name="koerperkarte" options={{ title: koerperkarte.titel }} />
      <Stack.Screen name="sitzung" options={{ title: sitzung.titel }} />
      <Stack.Screen name="drei-ebenen" options={{ title: dreiEbenen.titel }} />
      <Stack.Screen name="dankbarkeit" options={{ title: dankbarkeit.titel }} />
      <Stack.Screen name="aufnahmen" options={{ title: texte.aufnahmenTitel }} />
      <Stack.Screen name="erinnerungen" options={{ title: erinnerungen.titel }} />
      <Stack.Screen name="ziele" options={{ title: ziele.titel }} />
      <Stack.Screen name="woche" options={{ title: woche.titel }} />
      <Stack.Screen name="self-check" options={{ title: selfCheck.titel }} />
      <Stack.Screen name="koregulation" options={{ title: koregulation.titel }} />
      <Stack.Screen name="notfallkoffer" options={{ title: notfallkoffer.titel }} />
      <Stack.Screen name="notfallkoffer-befuellen" options={{ title: notfallkoffer.befuellenTitel }} />
      <Stack.Screen name="satzbaukasten" options={{ title: satzbaukasten.titel }} />
      <Stack.Screen name="einfuehrung" options={{ title: einfuehrung.titel }} />
      <Stack.Screen name="pin" options={{ title: pin.titel }} />
      <Stack.Screen name="modul/[id]" options={{ title: '' }} />
      <Stack.Screen name="impressum" options={{ title: texte.impressum }} />
      <Stack.Screen name="datenschutz" options={{ title: texte.datenschutz }} />
    </Stack>
  );
}
