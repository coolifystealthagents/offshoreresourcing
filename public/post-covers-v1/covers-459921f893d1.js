(()=>{
 const data={"/blog/philippines-virtual-assistant-workflow-guide": ["ec273a2ce7bf76bf17", "How to scope a Philippines virtual assistant workflow", "/images/thumbnails/offshore-resourcing-alternatives.webp"], "/blog/offshore-staffing-agency": ["27e58dd8d2b2ee71d9", "Offshore Staffing Agency", "/images/blog/2026-12-15/offshore-staffing-agency.webp"], "/research/content-brief-handoff-checklist": ["4eff33b57634aab943", "Content brief handoff checklist for offshore writers", "/images/thumbnails/content-brief-handoff-checklist.webp"], "/research/research-source-triangulation": ["31c0066988fb1c5353", "Research source triangulation for defensible articles", "/images/thumbnails/research-source-triangulation-hero.webp"], "/research/research-brief-version-control": ["f2119c548ea646efea", "Research brief version control", "/images/thumbnails/research-brief-version-control-hero.webp"], "/research/content-risk-register": ["8712ea47fa0f125d5c", "Content risk register for offshore publishing", "/images/thumbnails/content-risk-register-hero.webp"], "/research/content-refresh-decision-rules": ["df702a54ff01860e00", "Content refresh decision rules for research libraries", "/images/thumbnails/content-refresh-decision-rules-hero.webp"], "/research/content-performance-review-cadence": ["f64a9fe818df63e4b8", "Content performance review cadence", "/images/thumbnails/content-performance-review-cadence-hero.webp"], "/research/content-fact-checking-evidence-matrix": ["4e0d5f7c97c44f4ead", "Content fact-checking evidence matrix", "/images/thumbnails/content-fact-checking-evidence-matrix-hero.webp"]}, aliases={}, prefix='/post-covers-v1/';
 function route(link) {
  try {
   const url=new URL(link,location.href);
   if(url.hostname.replace(/^www\./,'')!==location.hostname.replace(/^www\./,''))return '';
   const p=decodeURIComponent(url.pathname).replace(/\/+$/,'');return aliases[p]||p;
  }catch{return ''}
 }
 const dest=a=>route(a.href);
 function isPhoto(i){
  return !i.closest('footer,nav,[role=navigation]') && !/avatar|logo|author-|favicon|stealthagents-team|signature[.]|profile-picture|[/-](chart|graph|figure|diagram)[-./]/i.test(i.src)
 }
 function apply(i,p,hero){
  const [id,title]=data[p],src=prefix+id+'.webp';
  if(i.getAttribute('src')===src && i.dataset.cover===id && !i.srcset)return;
  i.dataset.cover=id;i.removeAttribute('srcset');i.removeAttribute('sizes');
  i.closest('picture')?.querySelectorAll('source').forEach(s=>s.removeAttribute('srcset'));
  i.alt=title;i.width=1200;i.height=630;i.loading=hero?'eager':'lazy';
  i.style.setProperty('object-fit','contain','important');
  i.style.setProperty('object-position','center','important');
  if(getComputedStyle(i).position!=='absolute'){
   i.style.setProperty('height','auto','important');i.style.setProperty('aspect-ratio','1200 / 630','important');
   i.style.setProperty('max-width','100%','important');
  }
  i.setAttribute('src',src)
 }
 function fresh(){
  const img=document.createElement('img');img.style.cssText='display:block;width:100%;margin:0 auto 1rem;border-radius:8px;max-height:660px';return img
 }
 function refresh(){
  const p=route(location.href);if(!/^\/(blog|research)(\/|$)/.test(p))return;
  const main=document.querySelector('main')||document.body;
  const h=main.querySelector('h1')||document.querySelector('h1');
  if(data[p]&&h){
   const old=data[p][2];
   const imgs=Array.from(main.querySelectorAll('img')).filter(i=>isPhoto(i)&&!i.closest('a[href]')?.matches('a[href*="/blog/"],a[href*="/research/"]'));
   let i=imgs.find(x=>x.dataset.cover===data[p][0])||imgs.find(x=>old&&decodeSafe(x.src).includes(old))||imgs.find(x=>x.closest('[class*="hero"],[class*="cover"],[class*="featured"]')&&!x.closest('[class*="related"]'));
   if(!i){i=fresh();h.after(i)}
   apply(i,p,true);
  }
  const seen=new Set();
  for(const a of main.querySelectorAll('a[href]')){
   const q=dest(a);if(!data[q]||q===p||a.closest('nav,footer,[role=navigation]'))continue;
   let card=a.closest('article,li')||a.closest('[class*="card"],[class*="Card"]')||a;
   const placeholder=a.querySelector('.gradient-placeholder');
   if(placeholder){placeholder.style.display='none';if(!a.querySelector('img'))a.prepend(fresh())}
   if(card!==a&&Array.from(card.querySelectorAll('a[href]')).some(b=>data[dest(b)]&&dest(b)!==q))card=a;
   let img=Array.from(a.querySelectorAll('img')).find(isPhoto)||Array.from(card.querySelectorAll('img')).find(isPhoto);
   if(!img&&!data[p]&&!seen.has(q)&&!a.closest('p,aside')&&(card!==a||a.querySelector('h2,h3,h4')||a.closest('h2,h3,h4'))){
    img=fresh();(card===a?a:card).prepend(img)
   }
   if(img){apply(img,q,false);seen.add(q)}
  }
 }
 function decodeSafe(v){try{return decodeURIComponent(v)}catch{return v}}
 let frame=0;
 function queue(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh()})}
 if(!window.__postCoverWatch){
  window.__postCoverWatch=new MutationObserver(queue);
  window.__postCoverWatch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset']});
  window.addEventListener('pageshow',queue);window.addEventListener('popstate',queue);
  refresh()
 }
})();
