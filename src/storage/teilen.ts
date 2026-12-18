/**
 * TEILEN OHNE SERVER (Grundlage für QR-Codes)
 *
 * Daten werden in eine kurze Zeichenkette verwandelt, die als QR-Code oder Link
 * direkt von Gerät zu Gerät gehen kann. Nichts davon läuft über einen Server.
 * Format: "fd1." + Base64url(JSON).
 */

const KENNUNG = 'fd1.';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function zuBase64url(bytes: Uint8Array): string {
  let aus = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i];
    const b = bytes[i + 1];
    const c = bytes[i + 2];
    aus += ALPHABET[a >> 2];
    aus += ALPHABET[((a & 3) << 4) | ((b ?? 0) >> 4)];
    if (b !== undefined) aus += ALPHABET[((b & 15) << 2) | ((c ?? 0) >> 6)];
    if (c !== undefined) aus += ALPHABET[c & 63];
  }
  return aus;
}

function ausBase64url(text: string): Uint8Array {
  const werte = Array.from(text, (z) => {
    const w = ALPHABET.indexOf(z);
    if (w < 0) throw new Error('Ungültiges Zeichen im geteilten Inhalt.');
    return w;
  });
  const bytes: number[] = [];
  for (let i = 0; i < werte.length; i += 4) {
    const [a, b, c, d] = [werte[i], werte[i + 1], werte[i + 2], werte[i + 3]];
    bytes.push((a << 2) | (b >> 4));
    if (c !== undefined) bytes.push(((b & 15) << 4) | (c >> 2));
    if (d !== undefined) bytes.push(((c & 3) << 6) | d);
  }
  return new Uint8Array(bytes);
}

export function zumTeilenVerpacken(daten: unknown): string {
  return KENNUNG + zuBase64url(new TextEncoder().encode(JSON.stringify(daten)));
}

export function geteiltesAuspacken<T>(text: string): T {
  if (!text.startsWith(KENNUNG)) throw new Error('Das ist kein geteilter Inhalt dieser App.');
  return JSON.parse(new TextDecoder().decode(ausBase64url(text.slice(KENNUNG.length)))) as T;
}

/* ---------- Komprimiert (fd2): kleinere QR-Codes ---------- */

const KENNUNG_KOMPRIMIERT = 'fd2.';

async function durchStrom(bytes: Uint8Array, strom: CompressionStream | DecompressionStream) {
  const antwort = new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(strom));
  return new Uint8Array(await antwort.arrayBuffer());
}

const kannKomprimieren = () => typeof CompressionStream !== 'undefined';

/** Wie zumTeilenVerpacken, aber mit Kompression, wenn das Gerät sie kann. */
export async function zumTeilenVerpackenKlein(daten: unknown): Promise<string> {
  if (!kannKomprimieren()) return zumTeilenVerpacken(daten);
  const roh = new TextEncoder().encode(JSON.stringify(daten));
  const klein = await durchStrom(roh, new CompressionStream('deflate-raw'));
  return KENNUNG_KOMPRIMIERT + zuBase64url(klein);
}

/** Packt fd1- und fd2-Inhalte aus. */
export async function geteiltesAuspackenKlein<T>(text: string): Promise<T> {
  if (!text.startsWith(KENNUNG_KOMPRIMIERT)) return geteiltesAuspacken<T>(text);
  if (typeof DecompressionStream === 'undefined') throw new Error('Dieses Gerät kann den Inhalt nicht öffnen.');
  const roh = await durchStrom(ausBase64url(text.slice(KENNUNG_KOMPRIMIERT.length)), new DecompressionStream('deflate-raw'));
  return JSON.parse(new TextDecoder().decode(roh)) as T;
}
