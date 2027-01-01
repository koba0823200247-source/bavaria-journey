/* 電波がなくても、しおり本体と写真を開けるようにします */
const V='bj-2027-01-01a';
const IMG='hero rathaus rathausturm frauenkirche marienplatz markt garten nymphenburg bmw arena salzburg mirabell getreidegasse mozart festung gipfelkreuz zugspitze seilbahn zahnradbahn marienbruecke sbahn schnitzel weisswurst haxe brezel schmarrn strudel obatzda seife mozartkugel alpsee coloman fuessen lechfall eibsee makartsteg moenchsberg spaetzle nockerl bosna auszogne backhendl rostbratwurst torte alterhof dreifalt petersfriedhof kapuziner ludwigstr'.split(' ').map(x=>`img/${x}.webp`);
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','style.css','data.js','app.js','scene.js','fonts/seed-400.woff2','fonts/seed-700.woff2','img/poster.webp','img/poster-m.webp','manifest.webmanifest',...IMG].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname==='api.open-meteo.com')return;
  if(u.origin===location.origin&&!u.pathname.includes('/img/')){
    const old=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined));
    const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r});
    const slow=new Promise(ok=>setTimeout(ok,3000)).then(old).then(r=>r||net);
    e.respondWith(Promise.race([net.then(r=>r.ok?r:old().then(o=>o||r)),slow]).catch(()=>old().then(r=>r||Response.error())));
    e.waitUntil(net.catch(()=>{}));
  }
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{const c=x.clone();if(/gstatic|googleapis/.test(u.hostname)||u.origin===location.origin)caches.open(V).then(k=>k.put(e.request,c));return x})));
});
