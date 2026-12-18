import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { grafiken, type GrafikId } from '@/content';
import { grafikStil, radius, toene } from '@/design';

type SymbolName = ComponentProps<typeof Ionicons>['name'];
type Props = {
  id: GrafikId;
  hoehe?: number;
  groesse?: 'kachel' | 'band';
  /** Alle Symbole im Petrol-Ton der Marke (Stil „Ruhig und klar“). */ einfarbig?: boolean;
};

/**
 * Zeigt die Grafik zu `id`. Ist noch keine Bilddatei hinterlegt
 * (siehe `src/content/grafiken.ts`), erscheint ein Symbol auf einer Farbfläche.
 * „kachel“ = kleines Quadrat (z. B. in Listen), „band“ = breite Fläche oben auf einer Seite.
 */
export function Grafik({ id, hoehe, groesse, einfarbig }: Props) {
  const { bild, beschreibung } = grafiken[id];
  const art = groesse ?? ((hoehe ?? 120) <= 80 ? 'kachel' : 'band');
  const h = art === 'kachel' ? 44 : Math.min(hoehe ?? 120, 120);

  if (bild) {
    return (
      <Image
        source={bild}
        accessibilityLabel={beschreibung}
        style={art === 'kachel' ? [styles.kachel, { height: h, width: h }] : [styles.band, { height: h }]}
        resizeMode="contain"
      />
    );
  }
  const stil = grafikStil[id];
  // Breite Grafiken oben auf Seiten und Listen-Symbole erscheinen einheitlich im Petrol-Ton der Marke.
  const ton = einfarbig || art === 'band' ? toene.erde : toene[stil.ton];
  return (
    <View
      accessibilityLabel={beschreibung}
      accessibilityRole="image"
      style={[
        art === 'kachel' ? styles.kachel : styles.band,
        einfarbig && art === 'kachel' ? { borderRadius: h / 2 } : null,
        { height: h, width: art === 'kachel' ? h : '100%', backgroundColor: ton.flaeche },
      ]}>
      <Ionicons name={stil.symbol as SymbolName} size={art === 'kachel' ? 24 : 44} color={ton.symbol} />
    </View>
  );
}

const styles = StyleSheet.create({
  kachel: { borderRadius: radius.m, alignItems: 'center', justifyContent: 'center' },
  band: { width: '100%', borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});
