/* Salonda internet çekmese de site açılsın. Önce internetteki güncel sayfa denenir,
   4 saniyede gelmezse son kaydedilen kopya gösterilir. */
const KUTU = 'antrenmanim-1', SAYFA = self.registration.scope;

const indir = async () => {
  const r = await fetch(SAYFA, { cache: 'no-cache' });
  if (!r.ok) throw new Error('sayfa ' + r.status);
  try { await (await caches.open(KUTU)).put(SAYFA, r.clone()); } catch (e) {} // yer yoksa da sayfa açılsın
  return r;
};
self.addEventListener('install', e => e.waitUntil(indir().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(L => Promise.all(L.filter(k => k.startsWith('antrenmanim-') && k !== KUTU).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.mode !== 'navigate' || ![SAYFA, SAYFA + 'index.html'].includes(u.origin + u.pathname)) return;
  const yeni = indir();
  e.waitUntil(yeni.catch(() => {}));
  e.respondWith((async () => {
    const eski = await (await caches.open(KUTU)).match(SAYFA);
    if (!eski) return yeni;
    return Promise.race([yeni.catch(() => eski), new Promise(ok => setTimeout(ok, 4000, eski))]);
  })());
});
