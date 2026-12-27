// Save successful app files; the access file always goes straight to the network.
const CACHE = 'emotions-7b3ade44';
const ASSETS = ['./', './index.html', './manifest.webmanifest',
                './icon-192.png', './icon-512.png', './icon-512-maskable.png',
                './apple-touch-icon.png'];
// The twelfth build of v4.16 (finding 14B of the audit of the eleventh build). For ten minutes after an upload the website's servers can still
// give out the earlier page. An update that ran in those minutes could store an earlier page under one address and the new one under the
// other, and the phone then went on with earlier access rules. Now the worker knows its page by its SHA-256, and an update in which either
// address gives another page does not go through: the version on the phone stays whole, and the phone tries the update again later.
const PAGE_SHA = 'a338810fb6871d8604ba6565605aa361f60e4845f169087de90713c406c3d285';
const PAGES = ['./', './index.html'];
async function pageOK(buffer) {
  try { const hash = await crypto.subtle.digest('SHA-256', buffer); return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('') === PAGE_SHA; } catch (err) { return false; }
}
// The recorded voice (v4.14). Kept for use with no signal, but the app installs without it: the Coach then uses the phone's voice.
const VOICE_FILES = ['./voice-aoede.bin'];
// v4.16 (finding 37 of the third audit): the install gives the recording this long, and then goes on without it.
const VOICE_WAIT = 45000;
// v4.16 (finding 47 of the audit of the fourth build, and finding 51 of the audit of the fifth). The worker knows this version's
// recording by its size and its SHA-256, the same two the page goes by, and checks a recording before it stores one. The check has
// three answers: "good" (the right size and the right checksum, worked out in full), "bad" (the wrong size or the wrong checksum)
// and "unknown" (the checksum could not be worked out). Only "good" lets a recording be stored or carried over, and only a store
// in which every recording was read and found "bad" counts as holding none. The size alone decides nothing any more.
const VOICE_SIZE = 11312640;
const VOICE_SHA = '7728665cffa8e803c6a0648ffee8614dac5d04ec398ad02f3d2e71ebd4dced4f';
const VOICE_PATH = new URL(VOICE_FILES[0], self.location.href).pathname;
const isVoice = url => { try { return new URL(url, self.location.href).pathname === VOICE_PATH; } catch (err) { return false; } };
async function voiceCheck(buffer) {
  if (!buffer || buffer.byteLength !== VOICE_SIZE) return 'bad';
  try {
    const hash = await crypto.subtle.digest('SHA-256', buffer);
    return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('') === VOICE_SHA ? 'good' : 'bad';
  } catch (err) { return 'unknown'; }
}
const voiceOK = async buffer => (await voiceCheck(buffer)) === 'good';
const voiceResponse = buffer => new Response(buffer, { headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(buffer.byteLength) } });
// The recording a cache holds under one address, as bytes, if it passes the check; otherwise nothing. Never an error.
async function voiceHeld(cache, request) {
  try { const held = await cache.match(request); if (!held) return null; const buffer = await held.arrayBuffer(); return (await voiceOK(buffer)) ? buffer : null; } catch (err) { return null; }
}
// A passing recording that a cache holds under any address of the voice file (buffer), or none. unsure: a copy could not be read,
// so it is not known that the cache holds no good recording (the sixth build, 24 Dec 2026: an earlier cache whose recording could
// not be read during an update was taken for one that held none, and was deleted).
async function voiceIn(cache) {
  let unsure = false;
  try {
    for (const request of await cache.keys()) {
      if (!isVoice(request.url)) continue;
      // The seventh build (finding 68 of the audit of the sixth build): an entry that the cache lists and then does not return is not
      // known to be absent.
      try { const held = await cache.match(request); if (!held) { unsure = true; continue; } const buffer = await held.arrayBuffer(); const answer = await voiceCheck(buffer);
        if (answer === 'good') return { buffer, unsure: false }; if (answer === 'unknown') unsure = true; }
      catch (err) { unsure = true; }
    }
  } catch (err) { unsure = true; }
  return { buffer: null, unsure };
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    // 14B: both pages are read whole and checked first. Nothing is written, and the recording is not asked for, unless both are this build's.
    const pages = await Promise.all(PAGES.map(async url => {
      const response = await fetch(url, { cache: 'reload' });
      if (!response.ok) throw new Error('App file unavailable: ' + url);
      const buffer = await response.arrayBuffer();
      if (!await pageOK(buffer)) throw new Error('Another build at: ' + url);
      return [url, new Response(buffer, { status: 200, headers: { 'Content-Type': response.headers.get('Content-Type') || 'text/html; charset=utf-8' } })];
    }));
    await Promise.all(ASSETS.filter(url => !PAGES.includes(url)).map(async url => {
      const response = await fetch(url, { cache: 'reload' });
      if (!response.ok) throw new Error('App file unavailable: ' + url);
      await c.put(url, response);
    }));
    for (const [url, response] of pages) await c.put(url, response);
    // The recording is asked for once, checked, and stored only if it passes. At the deadline the request is stopped, and nothing
    // that arrives afterwards is written (finding 47 of the audit of the fourth build, cases A and C).
    const stop = new AbortController(); let late = false;
    await Promise.race([Promise.all(VOICE_FILES.map(async url => {
      try {
        const response = await fetch(url, { cache: 'reload', signal: stop.signal });
        if (!response.ok) return;
        const buffer = await response.arrayBuffer();
        if (late) return;
        const passes = await voiceOK(buffer);
        if (late || !passes) return;
        await c.put(url, voiceResponse(buffer));
      } catch (err) {}
    })), new Promise(done => setTimeout(() => { late = true; try { stop.abort(); } catch (err) {} done(); }, VOICE_WAIT))]);
    await self.skipWaiting();
  }));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // The seventh build: the list of caches is read in a try. If it cannot be read, nothing is carried over or cleared (the page still
    // finds an earlier recording, because it looks through every cache), and the open pages are taken over all the same.
    let previous = [];
    try { previous = (await caches.keys()).filter(k => k.startsWith('emotions-') && k !== CACHE); } catch (err) {}
    // v4.16, the sixth build (finding 53 of the audit of the fifth build): a marker that cannot be written, or an earlier cache
    // that cannot be cleared, no longer stops the activation; the open pages are always taken over.
    if (previous.length) {
      try { const cache = await caches.open(CACHE); await cache.put('./__from-earlier', new Response('1', { headers: { 'Content-Type': 'text/plain' } })); } catch (err) {}
    }
    // v4.16 (finding 37 of the third audit, and finding 47 of the audit of the fourth build). Where the new cache holds no recording
    // that passes the check, a passing one from an earlier cache (under the plain address or an address with a checksum) is copied
    // into the new cache before the earlier cache goes, so the recorded voice is not lost with no signal. An earlier cache is
    // deleted only when the new cache holds a passing recording, or when that earlier cache is known to hold none. If the copy
    // cannot be written, or an earlier recording cannot be read, the earlier cache keeps its recordings and loses everything else:
    // the page looks in every cache for a recording, and no page of an earlier version is left to be shown. Where the new
    // recording did arrive, nothing is carried over.
    let safe = false;
    try { safe = !!(await voiceIn(await caches.open(CACHE))).buffer; } catch (err) {}
    for (const k of previous) {
      let earlier = null, found = { buffer: null, unsure: true };
      try { earlier = await caches.open(k); if (!safe) found = await voiceIn(earlier); } catch (err) {}
      if (found.buffer) {
        try { const now = await caches.open(CACHE); await now.put(VOICE_FILES[0], voiceResponse(found.buffer)); safe = !!(await voiceHeld(now, VOICE_FILES[0])); } catch (err) {}
      }
      if (safe || (!found.buffer && !found.unsure)) { try { await caches.delete(k); } catch (err) {} continue; }
      try { for (const request of await earlier.keys()) { if (!isVoice(request.url)) await earlier.delete(request); } } catch (err) {}
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url), access = new URL('./access.json', self.location.href);
  if (url.origin === access.origin && url.pathname === access.pathname) {
    return; // No interception: the page's no-store fetch reaches the network directly.
  }
  // v4.16 (finding 47 of the audit of the fourth build, and finding 36 of the third audit). The page asks the web for the voice file
  // only after its own look at the store found no recording that passes. So such a request goes to the web, not to the cache; the
  // reply goes to the page as it arrives, and a copy of it is stored only if it passes the check. A failing reply is never stored,
  // so it cannot take the place of a good recording, and the page has nothing to take out of the store. With no signal, a stored
  // copy is the answer.
  if (url.origin === self.location.origin && url.pathname === VOICE_PATH) {
    // The sixth build (findings 52 and 55 of the audit of the fifth build): the web is asked first, and a cache that cannot be opened
    // or written does not stand in the way of its reply; with no signal, a good recording under any address of the voice file
    // is the answer.
    e.respondWith((async () => {
      try {
        const response = await fetch(e.request);
        if (response.ok) {
          const copy = response.clone();
          e.waitUntil((async () => {
            try { const buffer = await copy.arrayBuffer(); if (await voiceOK(buffer)) { const cache = await caches.open(CACHE); await cache.put(e.request, voiceResponse(buffer)); } } catch (err) {}
          })());
        }
        return response;
      } catch (err) {
        let held = null;
        try { const cache = await caches.open(CACHE); held = (await voiceIn(cache)).buffer; } catch (err2) {}
        // The eighth build (finding 82 of the audit of the seventh build): a good recording can also be in an earlier cache, because the
        // activation carries one over only when it can list the caches. So the earlier caches are looked through too, when the list can
        // be read; they are left as they are.
        if (!held) {
          try {
            for (const k of await caches.keys()) {
              if (!k.startsWith('emotions-') || k === CACHE) continue;
              try { held = (await voiceIn(await caches.open(k))).buffer; } catch (err3) {}
              if (held) break;
            }
          } catch (err2) {}
        }
        if (held) return voiceResponse(held);
        throw err;
      }
    })());
    return;
  }
  e.respondWith((async () => {
    // The sixth build (finding 52): a cache that cannot be opened or read is the same as an empty one; the web is still asked.
    const navigation = e.request.mode === 'navigate'; let cache = null, hit = null;
    try {
      cache = await caches.open(CACHE);
      hit = navigation
        ? await cache.match(e.request, { ignoreSearch: true }) || await cache.match('./index.html')
        : await cache.match(e.request);
    } catch (err) { hit = null; }
    if (hit) return hit;
    try {
      const response = await fetch(e.request);
      if (response.ok && url.origin === self.location.origin) {
        // The eighth build (finding 81 of the audit of the seventh build): a page is stored under its address WITHOUT the query. A link of
        // the earlier form carries a class code in the query, and a code is not to be kept as part of a cache's key.
        // The twelfth build (14B): and only if it is this build's own page. The visitor gets the page either way.
        // The thirteenth build (finding 154 of the audit of the twelfth build): the same where a page address is asked for by a request that is
        // not a navigation (a script's own fetch, a prefetch). Before, such a request stored whatever page the web gave.
        const page = navigation || PAGES.some(p => new URL(p, self.location.href).pathname === url.pathname);
        try { if (!page || await pageOK(await response.clone().arrayBuffer())) await cache.put(navigation && url.search ? url.origin + url.pathname : e.request, response.clone()); } catch (err) {}
      }
      return response;
    } catch (err) {
      if (navigation && cache) {
        let page = null;
        try { page = await cache.match('./index.html'); } catch (err2) {}
        if (page) return page;
      }
      throw err;
    }
  })());
});
