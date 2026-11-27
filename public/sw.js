const VERSION='radar-eear-v56';
const SHELL=`${VERSION}-shell`;
const RUNTIME=`${VERSION}-runtime`;
const RUNTIME_MAX=400;
const CORE=['/','/index.html','/manifest.webmanifest','/favicon.svg','/icon-192.png','/icon-512.png','/assets/editorial/hero-dashboard.svg','/assets/editorial/onboarding.svg','/assets/editorial/knowledge-radar.svg','/assets/editorial/bible-main.svg','/assets/editorial/atlas-globe.svg','/assets/games/math.svg','/assets/games/physics.svg','/assets/games/portuguese.svg','/assets/games/bible.svg'];

self.addEventListener('install',event=>event.waitUntil(caches.open(SHELL).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>!k.startsWith(VERSION)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

// Mantém o cache de runtime com tamanho limitado (descarta as entradas mais antigas).
async function trim(cache){const keys=await cache.keys();if(keys.length>RUNTIME_MAX)await Promise.all(keys.slice(0,keys.length-RUNTIME_MAX).map(k=>cache.delete(k)))}

self.addEventListener('fetch',event=>{
  const req=event.request;const u=new URL(req.url);
  if(u.origin!==location.origin||req.method!=='GET')return;
  if(u.pathname.startsWith('/api/'))return;      // nunca cachear a API (assistente etc.)
  if(req.headers.has('range'))return;            // áudio/vídeo parcial: deixa o navegador resolver

  // Navegação: rede primeiro (usuário sempre recebe o index.html novo após um deploy); cache só offline.
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(r=>{if(r.ok){const copy=r.clone();caches.open(SHELL).then(c=>c.put('/index.html',copy))}return r}).catch(()=>caches.match('/index.html').then(hit=>hit||caches.match('/'))));
    return;
  }

  // Demais arquivos: stale-while-revalidate (rápido e offline, mas se atualiza em segundo plano).
  event.respondWith(caches.match(req).then(hit=>{
    const net=fetch(req).then(r=>{const type=r.headers.get('content-type')||'';const isHtmlAsset=u.pathname.startsWith('/assets/')&&type.toLowerCase().includes('text/html');if(r.ok&&r.type==='basic'&&!isHtmlAsset){const copy=r.clone();caches.open(RUNTIME).then(async c=>{await c.put(req,copy);await trim(c)})}return r}).catch(err=>{if(hit)return hit;throw err});
    if(hit)event.waitUntil(net.catch(()=>undefined)); // deixa a revalidação terminar em segundo plano
    return hit||net;
  }));
});

self.addEventListener('push',event=>{let data={title:'RADAR EEAR',body:'Há uma atualização do seu estudo.',url:'/'};try{const incoming=event.data?.json();if(incoming&&typeof incoming==='object')data={...data,...incoming}}catch{try{const body=event.data?.text();if(body)data.body=body}catch{}}const url=String(data.url||'/').startsWith('/')?String(data.url):'/';event.waitUntil(self.registration.showNotification(String(data.title||'RADAR EEAR'),{body:String(data.body||''),icon:'/icon-192.png',badge:'/icon-192.png',tag:String(data.tag||'radar'),data:{url}}))});
self.addEventListener('notificationclick',event=>{event.notification.close();const url=String(event.notification.data?.url||'/');event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{for(const client of clients){if('focus' in client){if('navigate' in client)client.navigate(url);return client.focus()}}return self.clients.openWindow(url)}))});
