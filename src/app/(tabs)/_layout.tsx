import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { Image, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { infos, modi, texte } from '@/content';
import { farben, infosTabSymbol, modusSymbol, schatten, schrift, therapieTabLogo } from '@/design';
import { SCHLUESSEL, useGespeichert, type Profil } from '@/storage';
import { KopfKnoepfe, Screen } from '@/ui';

type SymbolName = ComponentProps<typeof Ionicons>['name'];
const route = { selbstexploration: 'index', regulation: 'regulation', therapiefokus: 'therapiefokus' } as const;

/** Die drei Bereiche und „Infos“ mit der Leiste unten. Beim ersten Start geht es zur Auswahl. */
export default function BereicheLayout() {
  const { wert: profil, geladen } = useGespeichert<Profil | null>(SCHLUESSEL.profil, null);
  // Auf sehr schmalen Bildschirmen rückt die Leiste an den Rand, damit die Namen ganz zu lesen sind.
  const rand = useWindowDimensions().width < 360 ? 4 : 14;
  // Auf dem Handy bleibt die Leiste über den Systemtasten; im Browser gibt es keinen solchen Rand.
  const unten = Math.max(14, useSafeAreaInsets().bottom + 4);
  if (!geladen) return <Screen>{null}</Screen>;
  if (!profil) return <Redirect href="/willkommen" />;

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: farben.hintergrund },
        headerTitleStyle: { color: farben.text },
        headerShadowVisible: false,
        headerRight: () => <KopfKnoepfe />,
        sceneStyle: { backgroundColor: farben.hintergrund, paddingBottom: unten + 78 },
        tabBarStyle: {
          position: 'absolute',
          left: rand,
          right: rand,
          bottom: unten,
          paddingBottom: 0,
          marginHorizontal: rand,
          backgroundColor: farben.flaeche,
          borderTopWidth: 0,
          borderRadius: 30,
          height: 70,
          ...schatten.karte,
          shadowOpacity: 0.1,
        },
        tabBarItemStyle: { paddingVertical: 6, paddingHorizontal: 0 },
        tabBarActiveTintColor: farben.akzent,
        tabBarInactiveTintColor: farben.textLeise,
        tabBarLabelStyle: { fontFamily: schrift.klein.fontFamily, fontSize: 11, lineHeight: 15 },
      }}>
      {modi.map((m) => (
        <Tabs.Screen
          key={m.id}
          name={route[m.id]}
          options={{
            title: m.id === 'selbstexploration' ? texte.appName : m.titel,
            headerTitle: '',
            tabBarLabel: m.tabTitel,
            tabBarIcon: ({ color, size, focused }) =>
              m.id === 'therapiefokus' ? (
                <Image
                  source={therapieTabLogo}
                  style={{ width: size, height: size, tintColor: String(color), opacity: focused ? 1 : 0.85 }}
                />
              ) : (
                <Ionicons
                  name={(focused ? modusSymbol[m.id].aktiv : modusSymbol[m.id].inaktiv) as SymbolName}
                  color={String(color)}
                  size={size}
                />
              ),
          }}
        />
      ))}
      <Tabs.Screen
        name="infos"
        options={{
          title: infos.titel,
          headerTitle: '',
          tabBarLabel: infos.tabTitel,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={(focused ? infosTabSymbol.aktiv : infosTabSymbol.inaktiv) as SymbolName} color={String(color)} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
