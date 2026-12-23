/**
 * Liefert Audiodateien in Teilstücken aus (HTTP 206). Safari auf dem iPhone spielt
 * Ton nur ab, wenn der Server das kann; die statischen Dateien von Cloudflare allein
 * können es nicht. Alles andere geht ohne diesen Code direkt aus `dist`.
 * Es wird nichts gespeichert und nichts ausgewertet.
 */
export default {
  async fetch(anfrage, env) {
    const bereich = /^bytes=(\d*)-(\d*)$/.exec(anfrage.headers.get('Range') ?? '');
    const kopfOhneBereich = new Headers(anfrage.headers);
    kopfOhneBereich.delete('Range');
    const antwort = await env.ASSETS.fetch(new Request(anfrage.url, { method: anfrage.method, headers: kopfOhneBereich }));
    // Fehlende Dateien beantwortet die App-Startseite (text/html), deshalb der Blick auf den Typ.
    if (antwort.status !== 200 || !antwort.headers.get('Content-Type')?.startsWith('audio/')) return antwort;

    const kopf = new Headers(antwort.headers);
    kopf.set('Accept-Ranges', 'bytes');
    if (anfrage.method !== 'GET' || !bereich || (!bereich[1] && !bereich[2])) {
      return new Response(antwort.body, { status: 200, headers: kopf });
    }

    const daten = await antwort.arrayBuffer();
    const groesse = daten.byteLength;
    // „bytes=-500“ meint die letzten 500 Bytes.
    const start = bereich[1] ? Number(bereich[1]) : Math.max(0, groesse - Number(bereich[2]));
    const ende = bereich[1] && bereich[2] ? Math.min(Number(bereich[2]), groesse - 1) : groesse - 1;
    if (start > ende) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${groesse}` } });
    }
    kopf.set('Content-Range', `bytes ${start}-${ende}/${groesse}`);
    kopf.set('Content-Length', String(ende - start + 1));
    return new Response(daten.slice(start, ende + 1), { status: 206, headers: kopf });
  },
};
