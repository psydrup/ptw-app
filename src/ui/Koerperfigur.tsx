import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { abstand, farben, radius } from '@/design';

/** Vereinfachte Figur: Bereich und Lage(n) in einem 200 × 410 Rahmen. */
const FORMEN: { bereich: string; stil: ViewStyle }[] = [
  { bereich: 'kopf', stil: { left: 70, top: 0, width: 60, height: 62, borderRadius: 30 } },
  { bereich: 'hals', stil: { left: 86, top: 64, width: 28, height: 18 } },
  { bereich: 'schultern', stil: { left: 32, top: 84, width: 136, height: 22, borderRadius: 11 } },
  { bereich: 'oben', stil: { left: 56, top: 108, width: 88, height: 58 } },
  { bereich: 'mitte', stil: { left: 56, top: 168, width: 88, height: 52 } },
  { bereich: 'becken', stil: { left: 56, top: 222, width: 88, height: 38 } },
  { bereich: 'arme', stil: { left: 30, top: 108, width: 24, height: 128 } },
  { bereich: 'arme', stil: { left: 146, top: 108, width: 24, height: 128 } },
  { bereich: 'haende', stil: { left: 28, top: 238, width: 28, height: 30, borderRadius: 14 } },
  { bereich: 'haende', stil: { left: 144, top: 238, width: 28, height: 30, borderRadius: 14 } },
  { bereich: 'beine', stil: { left: 58, top: 262, width: 40, height: 124 } },
  { bereich: 'beine', stil: { left: 102, top: 262, width: 40, height: 124 } },
  { bereich: 'fuesse', stil: { left: 52, top: 388, width: 46, height: 20, borderRadius: 10 } },
  { bereich: 'fuesse', stil: { left: 102, top: 388, width: 46, height: 20, borderRadius: 10 } },
];

type Props = {
  /** Füllfarbe je Bereich; ohne Angabe die neutrale Fläche. */
  farbeVon: (bereich: string) => string | undefined;
  beschriftung: (bereich: string) => string;
  onTippen?: (bereich: string) => void;
};

/** Antippbare Körperfigur (Körperlandkarte, Pendeln). */
export function Koerperfigur({ farbeVon, beschriftung, onTippen }: Props) {
  return (
    <View style={styles.rahmen}>
      <View style={styles.figur}>
        {FORMEN.map((f, i) => {
          const farbe = farbeVon(f.bereich);
          return (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={beschriftung(f.bereich)}
              disabled={!onTippen}
              onPress={() => onTippen?.(f.bereich)}
              style={[styles.form, f.stil, farbe ? { backgroundColor: farbe } : null]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rahmen: { alignItems: 'center', paddingVertical: abstand.m, backgroundColor: farben.flaeche, borderRadius: radius.l },
  figur: { width: 200, height: 410 },
  form: { position: 'absolute', backgroundColor: farben.akzentSanft, borderRadius: radius.s, borderWidth: 1, borderColor: farben.rand },
});
