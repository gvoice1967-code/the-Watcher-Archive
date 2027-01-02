/* SiriusPAWS Music service worker v10: network-first for the page and
   master catalog/playlists, cache-first for cover art. Audio streams direct
   (range requests must never be intercepted).
   2027-01-01 stronger takeover (Ralph): a returning visitor carrying the
   old locked cached copy gets the current version on first load, no manual
   reload. On activation this worker purges every older cache, claims all
   clients, and force-navigates each open SiriusPAWS page once to its own
   URL, so the fresh network-first page replaces any stale locked copy the
   previous worker served. Activation happens once per version, so this
   cannot loop. */
const V='siriuspaws-v10';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())
  .then(()=>self.clients.matchAll({type:'window',includeUncontrolled:true}))
  .then(cs=>Promise.all(cs
    .filter(c=>{try{return new URL(c.url).pathname.includes('/siriuspaws-music/')}catch(err){return false}})
    .map(c=>c.navigate(c.url).catch(()=>{})))))
});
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
