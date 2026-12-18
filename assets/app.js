'use strict';
/* Theme */
(function(){var saved=null;try{saved=localStorage.getItem('nt-theme')}catch(e){}
 if(saved){document.documentElement.setAttribute('data-theme',saved)}
 else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark')}
 var btn=document.getElementById('theme-toggle');
 if(btn){btn.addEventListener('click',function(){var cur=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',cur);try{localStorage.setItem('nt-theme',cur)}catch(e){}});}})();
/* Partner links: swap in approved affiliate URL when slot is filled */
(function(){var links=window.AFFILIATE_LINKS||{},fb=window.PARTNER_FALLBACKS||{};
 document.querySelectorAll('a[data-partner]').forEach(function(a){var k=a.getAttribute('data-partner');
  a.href=(links[k]&&links[k].trim())?links[k].trim():(fb[k]||a.href);
  a.rel='sponsored nofollow noopener';a.target='_blank';});})();
/* Service worker */
if('serviceWorker' in navigator){window.addEventListener('load',function(){
 navigator.serviceWorker.register('/sw.js').catch(function(){});});}
/* Install prompt */
(function(){var deferred=null,btn=document.getElementById('install-btn');
 var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
 var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;if(btn&&!standalone)btn.hidden=false;});
 if(btn){btn.addEventListener('click',function(){
   if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null;btn.hidden=true;});}
   else if(isIOS){var box=document.getElementById('ios-install');if(box)box.hidden=false;}
   else{var box2=document.getElementById('ios-install');if(box2){box2.querySelector('p').innerHTML='<strong>Install Need Taxi:</strong> open your browser menu and choose \u201cInstall app\u201d or \u201cAdd to Home Screen\u201d.';box2.hidden=false;}}
 });if(isIOS&&!standalone)btn.hidden=false;}
 var close=document.getElementById('ios-install-close');
 if(close)close.addEventListener('click',function(){document.getElementById('ios-install').hidden=true;});})();
/* Compare tool */
(function(){var form=document.getElementById('compare-form');if(!form)return;
 var cities=window.COMPARE_CITIES||{};
 var typeMiles={airport:14,city:7,short:3};
 var typeSel=document.getElementById('cmp-type'),miles=document.getElementById('cmp-miles');
 typeSel.addEventListener('change',function(){if(typeMiles[typeSel.value])miles.value=typeMiles[typeSel.value];});
 function rng(base,per,f,m,mult){var c=(base+per*m)*f*(mult||1);return [Math.max(5,Math.round(c*0.9)),Math.max(7,Math.round(c*1.25))];}
 function card(name,r,note,partner,label,cls){var links=window.AFFILIATE_LINKS||{},fb=window.PARTNER_FALLBACKS||{};
  var url=(links[partner]&&links[partner].trim())?links[partner]:fb[partner];
  return '<article class="card"><h3>'+name+'</h3><p class="result-price">$'+r[0]+'\u2013$'+r[1]+'</p><p>'+note+'</p><a class="btn '+(cls||'')+'" href="'+url+'" data-partner="'+partner+'" rel="sponsored nofollow noopener" target="_blank">'+label+'</a></article>';}
 function run(e){if(e)e.preventDefault();
  var slug=document.getElementById('cmp-city').value,c=cities[slug]||{name:slug,factor:1};
  var m=Math.min(120,Math.max(1,parseFloat(miles.value)||10));
  var pax=parseInt(document.getElementById('cmp-pax').value,10)||1;
  var lug=document.getElementById('cmp-luggage').value;
  var peak=document.getElementById('cmp-peak').checked;
  var big=(pax>=5||lug==='heavy')?1.45:1, surge=peak?1.6:1;
  var html='';
  html+=card('Uber',rng(2.6,1.55,c.factor,m,big*surge),'Live upfront price in app.'+(peak?' Surge illustrated.':''),'uber','Open Uber \u2192','btn-primary');
  html+=card('Lyft',rng(2.4,1.45,c.factor,m,big*surge),'Live upfront price in app.'+(peak?' Surge illustrated.':''),'lyft','Open Lyft \u2192','btn-alt');
  html+='<article class="card"><h3>Local taxi</h3><p class="result-price">$'+rng(3.6,2.75,c.factor,m,big)[0]+'\u2013$'+rng(3.6,2.75,c.factor,m,big)[1]+'</p><p>Metered; no surge. Confirm card acceptance and surcharges.</p><a class="btn btn-ghost" href="taxi/'+slug+'.html">See '+c.name+' taxi guide</a></article>';
  html+=card('Private transfer',rng(18,2.6,c.factor,m,big),'Fixed price booked in advance; flight tracking and meet options vary.','kiwitaxi','Book Transfer \u2192','btn-ghost');
  html+='<p class="fare-note" style="grid-column:1/-1">Estimates for '+m+' miles in '+c.name+' using the assumptions table below. Fares are estimates based on publicly available average data. Actual prices vary by time, demand, and route. Confirm the final price in the partner\u2019s app before booking.</p>';
  document.getElementById('compare-results').innerHTML=html;}
 form.addEventListener('submit',run);run();})();

/* VoiceFlow chat widget loader (2026-12-18) */
(function(){if(window.__vfChatLoader)return;window.__vfChatLoader=true;var s=document.createElement("script");s.src="/assets/chat-widget.js?v=1";s.defer=true;(document.body||document.documentElement).appendChild(s);})();
