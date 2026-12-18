/** LOGIK: Ein geteiltes Paket als gut lesbarer Text für Messenger. */
import { listen, ressourcen, teilen, type ListenInhalt } from '@/content';

import type { GeteiltesPaket } from './teilen';

export function paketAlsText(p: GeteiltesPaket, link?: string): string {
  const k = teilen.kurz;
  const a = teilen.abschnitt;
  const teile: string[] = [];
  if (p.n) teile.push(`${teilen.nachrichtVon} ${p.n}`);
  if (p.k?.length) {
    teile.push(
      `*${a.kernthemen}*\n` +
        p.k
          .map((t) =>
            [
              `„${t.s}“`,
              t.a && `${k.ausloeser}: ${t.a}`,
              t.f && `${k.gefuehle}: ${t.f}`,
              t.b && `${k.beduerfnis}: ${t.b}`,
              t.g && `${k.gegengift}: ${t.g}`,
              t.w && `${k.wie}: ${t.w}`,
            ]
              .filter(Boolean)
              .join('\n'),
          )
          .join('\n\n'),
    );
  }
  const liste = (titel: string, id: 'beschuetzer' | 'konflikte' | 'rituale', eintraege?: Record<string, string>[]) => {
    if (!eintraege?.length) return;
    const felder = listen[id].felder;
    teile.push(
      `*${titel}*\n` +
        eintraege
          .map((w) =>
            [
              w[felder[0].id] && `„${w[felder[0].id]}“`,
              ...felder.slice(1).filter((f) => w[f.id]).map((f) => `${f.titel.replace(/[?:]$/, '')}: ${w[f.id]}`),
            ]
              .filter(Boolean)
              .join('\n'),
          )
          .join('\n\n'),
    );
  };
  liste(a.beschuetzer, 'beschuetzer', p.p);
  liste(a.konflikt, 'konflikte', p.ls?.konflikte);
  liste(a.rituale, 'rituale', p.ls?.rituale);
  if (p.r && Object.keys(p.r).length) {
    const bereiche = ressourcen.gruppen.flatMap((g) => g.bereiche);
    teile.push(
      `*${a.ressourcen}*\n` +
        Object.entries(p.r)
          .map(([id, text]) => `${bereiche.find((b) => b.id === id)?.titel ?? id}: ${text.split('\n').filter(Boolean).join(', ')}`)
          .join('\n'),
    );
  }
  if (link) teile.push(`${teilen.nachrichtLink}\n${link}`);
  return teile.join('\n\n');
}

/** Ein einzelner Listeneintrag als Nachrichtentext. */
export function eintragAlsText(inhalt: ListenInhalt, werte: Record<string, string>): string {
  const [erstes, ...weitere] = inhalt.felder;
  const kopf = werte[erstes.id] ? `*${inhalt.eintragTitel}: ${werte[erstes.id]}*` : `*${inhalt.eintragTitel}*`;
  const zeilen = weitere.filter((f) => werte[f.id]).map((f) => `${f.titel.replace(/[:]$/, '')}\n${werte[f.id]}`);
  return [kopf, ...zeilen].join('\n\n');
}
