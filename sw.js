const V="bar-v5",FILES=["./", "index.html", "data.json", "manifest.webmanifest", "icon-180.png", "icon-512.png", "sp/0.jpg", "sp/1.jpg", "sp/2.jpg", "sp/3.jpg", "sp/4.jpg", "sp/5.jpg", "sp/6.jpg", "sp/7.jpg", "sp/8.jpg", "sp/9.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="bar-fonts").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open("bar-fonts").then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));return}
 if(u.origin!==location.origin)return;
 const fresh=r.mode==="navigate"||/\/(index\.html|data\.json|sw\.js)?$/.test(u.pathname);
 if(fresh){e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(res.ok&&!res.redirected){const cl=res.clone();caches.open(V).then(c=>c.put(u.pathname.endsWith("/")?"./":r,cl))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("./")||caches.match("index.html"))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res})))});
