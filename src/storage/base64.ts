/** Bytes als Base64-Text und zurück, in Stücken, damit auch große Aufnahmen gehen. */
const STUECK = 0x8000;

export function bytesZuBase64(bytes: Uint8Array): string {
  let roh = '';
  for (let i = 0; i < bytes.length; i += STUECK) roh += String.fromCharCode(...bytes.subarray(i, i + STUECK));
  return btoa(roh);
}

export function base64ZuBytes(text: string): Uint8Array {
  const roh = atob(text);
  const bytes = new Uint8Array(roh.length);
  for (let i = 0; i < roh.length; i++) bytes[i] = roh.charCodeAt(i);
  return bytes;
}
