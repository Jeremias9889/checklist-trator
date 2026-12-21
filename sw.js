var V="trator-v11";
var LOCAL=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
var CDN="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(V).then(function(c){
    return c.addAll(LOCAL).then(function(){
      return fetch(CDN,{mode:"no-cors"}).then(function(r){return c.put(CDN,r)}).catch(function(){});
    });
  }));
  self.skipWaiting();
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  if(new URL(e.request.url).pathname.slice(-10)==="/ativos.txt")return;
  e.respondWith(caches.open(V).then(function(c){
    return c.match(e.request,{ignoreSearch:true}).then(function(hit){
      var net=fetch(e.request).then(function(res){
        if(res&&(res.ok||res.type==="opaque"))c.put(e.request,res.clone());
        return res;
      }).catch(function(){return hit||(e.request.mode==="navigate"?c.match("./index.html"):Response.error())});
      return hit||net;
    });
  }));
});
