/* =========================================================
   تمريني — Service Worker (الشغل أوفلاين)
   بيحفظ ملفات الأبلكيشن على التليفون أول ما تفتحه مرة،
   وبعد كده بيفتح من غير نت خالص (حتى لو النت قطع في الجيم).
   لو في نت: بيجيب آخر نسخة في الخلفية ويحدّث نفسه.
   ========================================================= */

const CACHE_NAME = 'tamrini-v2';

/* ملفات الأبلكيشن اللي بتتحفظ مع أول زيارة */
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './icon.svg'
];

/* التثبيت: نحفظ الملفات */
self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.addAll(APP_SHELL);
    }).then(function(){
      return self.skipWaiting();
    })
  );
});

/* التنشيط: نمسح أي نسخة قديمة */
self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(key){
        if(key !== CACHE_NAME) return caches.delete(key);
      }));
    }).then(function(){
      return self.clients.claim();
    })
  );
});

/* الجلب:
   - لو الملف محفوظ: نرجّعه على طول (سرعة + شغل أوفلاين) ونحدّثه في الخلفية
   - لو مش محفوظ: نجيب من النت ونحفظه
   - لو الصفحة نفسها مطلوبة ومفيش نت: نرجّع index.html المحفوظ
*/
self.addEventListener('fetch', function(event){
  const req = event.request;

  // بنتعامل بس مع طلبات GET من نفس الموقع
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.match(req).then(function(cached){
        const network = fetch(req).then(function(res){
          if(res && res.status === 200){
            cache.put(req, res.clone());
          }
          return res;
        }).catch(function(){
          return null;
        });

        if(cached){
          event.waitUntil(network);
          return cached;
        }

        return network.then(function(res){
          if(res) return res;
          // مفيش نت ومفيش نسخة محفوظة: لو طالب صفحة، رجّع الأبلكيشن نفسه
          if(req.mode === 'navigate'){
            return cache.match('./index.html');
          }
          return new Response('', { status: 504, statusText: 'offline' });
        });
      });
    })
  );
});
