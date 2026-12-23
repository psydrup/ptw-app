/**
 * Nach `expo export --platform web`: macht die Web-App installierbar und offline nutzbar.
 * - ergänzt in dist/index.html Manifest, Apple-Angaben und die Registrierung des Service Workers
 * - schreibt dist/sw.js, der alle Dateien des Builds vorab speichert (Version = Hash der Dateien)
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';

function alleDateien(ordner) {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name);
    return statSync(pfad).isDirectory() ? alleDateien(pfad) : [pfad];
  });
}

const dateien = alleDateien(DIST)
  .map((p) => '/' + relative(DIST, p).split('\\').join('/'))
  .filter((p) => !['/sw.js', '/_redirects', '/_headers', '/metadata.json', '/.assetsignore'].includes(p));

const hash = createHash('sha256');
for (const p of dateien.sort()) hash.update(p).update(readFileSync(join(DIST, p)));
const version = hash.digest('hex').slice(0, 12);

const sw = `/* Automatisch erzeugt von scripts/pwa.mjs */
const CACHE = 'fd-${version}';
// Audios werden nicht vorab geladen (zu groß), sondern beim Abspielen gestreamt.
const DATEIEN = ${JSON.stringify(['/', ...dateien.filter((p) => p !== '/index.html' && !/\.(mp3|m4a|aac|wav)$/i.test(p))])};

self.addEventListener('install', (e) => {
  // Bewusst ohne skipWaiting: Solange die App noch offen ist, bleiben die Dateien ihrer Version gespeichert.
  // Sonst fehlen beim Öffnen einer weiteren Seite die alten Dateien, und der Bildschirm bleibt leer.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const anfrage = e.request;
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== self.location.origin) return;
  // Seitenaufrufe: zuerst Netz (für Updates), sonst die gespeicherte App.
  if (anfrage.mode === 'navigate') {
    e.respondWith(fetch(anfrage).catch(() => caches.match('/')));
    return;
  }
  // Dateien: zuerst aus dem Speicher.
  e.respondWith(caches.match(anfrage).then((treffer) => treffer || fetch(anfrage)));
});
`;
writeFileSync(join(DIST, 'sw.js'), sw);

const kopf = `
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="PTW App">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<script>if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));</script>
`;
const indexPfad = join(DIST, 'index.html');
let html = readFileSync(indexPfad, 'utf8');
if (!html.includes('manifest.webmanifest')) html = html.replace('</head>', kopf + '</head>');
writeFileSync(indexPfad, html);
console.log(`PWA: ${dateien.length} Dateien, Version ${version}`);
