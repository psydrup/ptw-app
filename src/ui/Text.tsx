import { Text as RNText, type TextProps } from 'react-native';

import { farben, schrift, type SchriftArt } from '@/design';

type Props = TextProps & {
  art?: SchriftArt;
  leise?: boolean;
  farbe?: string;
};

/** Text mit den Schriftarten aus der Design-Ebene. */
export function Text({ art = 'text', leise, farbe, style, ...rest }: Props) {
  return (
    <RNText
      style={[schrift[art], { color: farbe ?? (leise ? farben.textLeise : farben.text) }, style]}
      {...rest}
    />
  );
}
