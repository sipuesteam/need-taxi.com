/* need-taxi.com service worker — NETWORK-FIRST shell, cache-first images.
 * Avoids HTML/CSS version mismatch (TissuePaper lesson): HTML/CSS/JS always
 * come from network when online; cache is offline fallback only.
 * Bump CACHE_VERSION on every deploy that changes cached assets. */
'use strict';
var CACHE_VERSION='nt-v2-2026-12-18';
var SHELL_CACHE=CACHE_VERSION+'-shell',IMAGE_CACHE=CACHE_VERSION+'-images';
var OFFLINE_URL='offline.html';
/* owner.html deliberately NOT precached. */
var PRECACHE=['./','index.html','compare.html','cities.html','airports.html','blog.html','about.html','contact.html','disclosure.html','privacy.html','terms.html','accessibility.html','offline.html','assets/styles.css?v=1','assets/app.js?v=1','/assets/chat-widget.js?v=1','assets/links.js?v=1','manifest.webmanifest','favicon.svg','assets/img/icon-192.png','assets/img/icon-512.png','assets/img/hero.svg','assets/img/logo.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(SHELL_CACHE).then(function(c){return c.addAll(PRECACHE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.map(function(k){return (k!==SHELL_CACHE&&k!==IMAGE_CACHE)?caches.delete(k):null}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('message',function(e){if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
function isImage(u){return /\.(png|jpg|jpeg|gif|webp|svg|ico)$/i.test(u.pathname)}
self.addEventListener('fetch',function(e){var req=e.request;if(req.method!=='GET')return;
 var url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(isImage(url)){e.respondWith(caches.open(IMAGE_CACHE).then(function(c){return c.match(req).then(function(hit){if(hit)return hit;return fetch(req).then(function(r){if(r.ok)c.put(req,r.clone());return r})})}));return}
 e.respondWith(fetch(req).then(function(r){if(r.ok){var copy=r.clone();caches.open(SHELL_CACHE).then(function(c){c.put(req,copy)})}return r}).catch(function(){return caches.match(req).then(function(hit){if(hit)return hit;if(req.mode==='navigate')return caches.match(OFFLINE_URL);return new Response('',{status:504,statusText:'Offline'})})}))});
