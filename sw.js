// Offline support. Change VERSION when you replace images or icons.
var PREFIX='mashaly-cv-', VERSION=PREFIX+'v3';
var FILES=['./','index.html','manifest.webmanifest','me.jpg','te.jpg?v=3','hydro.jpg?v=3','mmt.jpg?v=3','pa.jpg?v=3','el2.jpg?v=3','hq.jpg?v=3','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf(PREFIX)===0&&n!==VERSION}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  var mine=u.href.indexOf(self.registration.scope)===0, font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(r.method!=='GET'||(!mine&&!font))return;
  function save(res){if(res.ok||res.type==='opaque'){var copy=res.clone();caches.open(VERSION).then(function(c){c.put(r,copy)})}return res}
  if(r.mode==='navigate'){ // newest page first, saved copy when offline
    e.respondWith(fetch(r).then(save).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./')})}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(save)}));
});
