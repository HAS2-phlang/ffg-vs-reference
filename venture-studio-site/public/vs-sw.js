const C='vs-img-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const keep=async(c,u,r)=>{if(!r.ok||/text\/html/.test(r.headers.get('content-type')||''))return;const o=await c.keys(u,{ignoreSearch:true});await Promise.all(o.filter(k=>k.url!==u).map(k=>c.delete(k)));await c.put(u,r)};
const ours=u=>{u=new URL(u,self.location.href);return u.origin===self.location.origin&&u.pathname.startsWith('/vs-site/')&&u.searchParams.has('v')};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||!ours(r.url))return;
e.respondWith((async()=>{let c,h;try{c=await caches.open(C);h=await c.match(r.url)}catch(x){}if(h)return h;const n=await fetch(r);if(c&&n.type==='basic')e.waitUntil(keep(c,r.url,n.clone()).catch(()=>{}));return n})())});
self.addEventListener('message',e=>{if(!Array.isArray(e.data))return;e.waitUntil((async()=>{const c=await caches.open(C);for(const u of e.data.slice(0,80))if(ours(u)&&!await c.match(u))try{await keep(c,u,await fetch(u))}catch(x){}})())});
