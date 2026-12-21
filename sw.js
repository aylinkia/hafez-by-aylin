const V='hafez-v2',F=['./','index.html','style.css','app.js','data/poems.js','icon.svg','fonts/noto-nastaliq-urdu-arabic-400-normal.woff2','fonts/vazirmatn-arabic-400-normal.woff2'];
self.oninstall=e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
