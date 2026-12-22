// Réseau d'abord pour la page (mises à jour) ; photos servies depuis la copie locale (rapide, économise les données).
// Pour changer une photo : remplacer le fichier dans img/ et augmenter le numéro de C.
const C='salon-v7',F=['./','index.html','config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'],
P=['img/couverture-video.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([...F,...P])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('salon-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=e.request.url,font=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u);
  if(e.request.method!=='GET'||!(font||u.startsWith(self.registration.scope)))return;
  // polices : copie locale d'abord (hors connexion), mise à jour en arrière-plan
  if(font){const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});e.respondWith(caches.match(e.request).then(r=>{if(r){net.catch(()=>{});return r}return net}));return}
  const get=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  if(e.request.url.endsWith('.mp4'))return; // vidéo : laissée au navigateur (lecture par morceaux) ; hors connexion, l'image fixe s'affiche
  if(e.request.url.startsWith(self.registration.scope+'img/')){e.respondWith(caches.match(e.request).then(r=>r||get()));return}
  const net=get(),late=new Promise((_,no)=>setTimeout(no,3000));
  e.respondWith(Promise.race([net,late]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||net)));
});
