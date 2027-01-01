/* SiriusPAWS Music service worker: stale-while-revalidate for the page and
   master catalog/playlists, cache-first for cover art. Audio streams direct
   (range requests must never be intercepted). */
const V='siriuspaws-v9'; /* 2026-12-31 rc39 open-fix: network-first page/data so unlock state never serves stale */
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(req.headers.has('range'))return; // audio streaming/seek: hands off
  const isCover=/cdn[12]\.suno\.ai$/.test(url.hostname);
  const isData=url.pathname.includes('/ipod/gitdisk/')&&url.pathname.endsWith('.json');
  const isPage=url.pathname.endsWith('/siriuspaws-music/')||url.pathname.endsWith('/siriuspaws-music/index.html');
  if(isCover){ // cache-first, opaque ok, capped by browser quota
    e.respondWith(caches.open(V).then(async c=>{
      const hit=await c.match(req);if(hit)return hit;
      const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(req,r.clone());return r;
    }).catch(()=>fetch(req)));return;
  }
  if(isData||isPage){ // network-first: fresh unlock/catalog every open, cache only offline
    e.respondWith(caches.open(V).then(async c=>{
      try{const r=await fetch(req,{cache:'no-store'});if(r.ok)c.put(req,r.clone());return r}
      catch(err){const hit=await c.match(req);if(hit)return hit;throw err}
    }));return;
  }
});
