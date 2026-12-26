import { useEffect, useState } from 'react';

import { pin as inhalt } from '@/content';
import { farben } from '@/design';
import { pinPruefen, pinWartezeit } from '@/storage';

import { Button } from './Button';
import { PinFeld } from './PinFeld';
import { Text } from './Text';

type Props = { knopf: string; onRichtig: () => void; autoFocus?: boolean };

/** Fragt die PIN ab, mit wachsender Wartezeit nach mehreren falschen Eingaben. */
export function PinAbfrage({ knopf, onRichtig, autoFocus }: Props) {
  const [eingabe, setEingabe] = useState('');
  const [falsch, setFalsch] = useState(false);
  const [sekunden, setSekunden] = useState(0);
  const wartet = sekunden > 0;

  const wartezeitLesen = () => pinWartezeit().then((ms) => setSekunden(Math.ceil(ms / 1000)));

  useEffect(() => {
    wartezeitLesen();
  }, []);

  useEffect(() => {
    if (!wartet) return;
    const uhr = setInterval(wartezeitLesen, 1000);
    return () => clearInterval(uhr);
  }, [wartet]);

  async function pruefen() {
    if (wartet || !eingabe) return;
    const ergebnis = await pinPruefen(eingabe);
    if (ergebnis === 'richtig') return onRichtig();
    setEingabe('');
    setFalsch(ergebnis === 'falsch');
    await wartezeitLesen();
  }

  return (
    <>
      <PinFeld
        titel={inhalt.eingabe}
        wert={eingabe}
        autoFocus={autoFocus}
        onAendern={(t) => (setEingabe(t), setFalsch(false))}
        onFertig={pruefen}
      />
      {wartet || falsch ? (
        <Text farbe={farben.hilfe} style={{ textAlign: 'center' }}>
          {wartet ? inhalt.warten.replace('{zeit}', zeitText(sekunden)) : inhalt.falsch}
        </Text>
      ) : null}
      <Button titel={knopf} onPress={pruefen} />
    </>
  );
}

const zeitText = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
