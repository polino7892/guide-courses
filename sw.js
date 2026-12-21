self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 if(e.request.mode!=="navigate")return;
 e.respondWith(fetch(e.request).catch(()=>new Response('<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Guide courses</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.5 system-ui,sans-serif;background:#15131e;color:#ece9f5;text-align:center;padding:24px">Pas de connexion internet.<br>Le guide a besoin d’internet pour s’ouvrir.</body></html>',{headers:{"Content-Type":"text/html; charset=utf-8"}})));
});
