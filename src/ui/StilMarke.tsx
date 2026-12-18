import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import type { FuerStil } from '@/content';
import { abstand, radius, stilSymbol, stilTon } from '@/design';

import { Text } from './Text';

type SymbolName = ComponentProps<typeof MaterialCommunityIcons>['name'];

/** Kleine Marke „Insel“ (Palme) oder „Welle“ (Wellen). */
export function StilMarke({ stil, name }: { stil: FuerStil; name: string }) {
  const ton = stilTon(stil);
  return (
    <View style={[styles.marke, { backgroundColor: ton.flaeche }]} accessibilityLabel={`Besonders für ${name}`}>
      <MaterialCommunityIcons name={stilSymbol[stil].symbol as SymbolName} size={16} color={ton.symbol} />
      <Text art="etikett" farbe={ton.symbol}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  marke: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: abstand.xs,
    paddingVertical: 3,
    paddingHorizontal: abstand.s + 2,
    borderRadius: radius.rund,
    alignSelf: 'flex-start',
  },
});
