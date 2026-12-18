import type { Href } from 'expo-router';
import { Link } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { abstand, farben, radius, schatten } from '@/design';

type Props = { children: ReactNode; href?: Href; gedaempft?: boolean };

/** Fläche für zusammengehörige Inhalte. Mit `href` wird sie zum Link. */
export function Card({ children, href, gedaempft }: Props) {
  const flaeche = (
    <View style={[styles.karte, gedaempft && styles.gedaempft]}>{children}</View>
  );
  if (!href) return flaeche;
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" style={({ pressed }) => pressed && styles.gedrueckt}>
        {flaeche}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  karte: {
    backgroundColor: farben.flaeche,
    borderRadius: radius.l,
    padding: abstand.m + 4,
    gap: abstand.s,
    ...schatten.karte,
  },
  gedaempft: { backgroundColor: farben.flaecheGedaempft, shadowOpacity: 0, elevation: 0 },
  gedrueckt: { opacity: 0.75 },
});
