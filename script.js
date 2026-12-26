const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const seasons={
spring:{number:'01 / 04',title:'Spring in bloom.',description:'Apricot and cherry blossoms soften the valley with delicate colour. Days are cool, the air is crisp, and the orchards begin to wake.',good:'Blossom, photography, peaceful walks',pack:'Warm layers · Comfortable shoes',label:'THE VALLEY IN BLOOM',image:'spring-image'},
summer:{number:'02 / 04',title:'Summer opens the trails.',description:'Longer days bring warmer weather and easier access to many mountain routes. It is the busiest season, and occasional landslides can affect roads.',good:'Hiking, high passes, mountain views',pack:'Sun protection · Layers · Rain shell',label:'LONG DAYS IN THE MOUNTAINS',image:'summer-image'},
autumn:{number:'03 / 04',title:'A valley dressed in gold.',description:'Poplar and fruit trees turn warm shades of amber and gold. Mid-October is often a particularly beautiful time to see autumn colour.',good:'Autumn colour, photography, quieter stays',pack:'Warm jacket · Comfortable shoes',label:'THE GOLDEN SEASON',image:'autumn-image'},
winter:{number:'04 / 04',title:'Quiet beneath the snow.',description:'Winter brings freezing temperatures, snow and a slower pace. Some hotels and services may close, and travel can be disrupted by weather.',good:'Snow scenery, quiet villages, winter mood',pack:'Insulated layers · Boots · Weather flexibility',label:'A QUIETER HUNZA',image:'winter-image'}};
const tabs=[...document.querySelectorAll('.season-tab')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{const s=seasons[tab.dataset.season];if(!s)return;tabs.forEach(t=>{const active=t===tab;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));});const set=(id,value)=>{const el=document.querySelector(id);if(el)el.textContent=value;};set('#season-number',s.number);set('#season-title',s.title);set('#season-description',s.description);set('#season-good',s.good);set('#season-pack',s.pack);set('#season-image-label',s.label);const image=document.querySelector('#season-image');if(image)image.className='season-image '+s.image;}));
// Test CSS background images too: these do not emit the normal img error event.
const hunzaFallback="https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Hunza_Valley%2C_view_from_Eagle%27s_Nest.jpg/1280px-Hunza_Valley%2C_view_from_Eagle%27s_Nest.jpg";
const duskFallback="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Hunza_Valley_dusk.jpg/1280px-Hunza_Valley_dusk.jpg";
document.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{if(img.dataset.fallbackApplied)return;img.dataset.fallbackApplied='true';img.src=hunzaFallback;}));
['.hero-image','.strip-photo','.food-photo','.gem-image','.wild-photo','.season-image','.plan-image'].forEach(selector=>document.querySelectorAll(selector).forEach(el=>{const m=getComputedStyle(el).backgroundImage.match(/url\(["']?(.*?)["']?\)/);if(!m)return;const probe=new Image();probe.onerror=()=>{if(el.dataset.backgroundFallbackApplied)return;el.dataset.backgroundFallbackApplied='true';el.style.backgroundImage='url("'+(selector==='.plan-image'?duskFallback:hunzaFallback)+'")';};probe.src=m[1];}));


/* Lightweight scroll depth and pointer tilt; no 3D library required. */
(()=>{
 const hero=document.querySelector('.hero');
 const heroImage=document.querySelector('.hero-image');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(hero&&heroImage&&!reduce){
  let ticking=false;
  const update=()=>{
   const rect=hero.getBoundingClientRect();
   const progress=Math.max(-1,Math.min(1,-rect.top/Math.max(1,rect.height)));
   heroImage.style.transform='translate3d(0,'+(progress*34).toFixed(1)+'px,0) scale(1.08)';
   ticking=false;
  };
  window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});
  update();
 }
 if(window.matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
  document.querySelectorAll('.place-card,.hotel-card,.food-card,.wild-card').forEach(card=>{
   card.addEventListener('pointermove',event=>{
    const r=card.getBoundingClientRect();
    const x=(event.clientX-r.left)/r.width;
    const y=(event.clientY-r.top)/r.height;
    card.style.setProperty('--tilt-x',((.5-y)*5).toFixed(2)+'deg');
    card.style.setProperty('--tilt-y',((x-.5)*5).toFixed(2)+'deg');
   });
   card.addEventListener('pointerleave',()=>{
    card.style.setProperty('--tilt-x','0deg');
    card.style.setProperty('--tilt-y','0deg');
   });
  });
 }
})();
