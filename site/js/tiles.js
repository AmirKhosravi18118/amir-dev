/* Device mockup helpers and work-tile interaction (tile markup is prerendered at build time). */

export const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

export const laptop=(src,alt,flat)=>`<div class="laptop${flat?' flat':''}"><div class="screen"><img src="${src}" alt="${esc(alt||'')}" loading="lazy"></div><div class="lid"></div></div>`;
export const phone=(src,alt,cls)=>`<div class="phone ${cls||''}"><i class="bz"></i><div class="sc"><img src="${src}" alt="${esc(alt||'')}" loading="lazy"></div><i class="isl"></i></div>`;

export function bindTilt(root){
  if(root.dataset.tiltBound)return;root.dataset.tiltBound=1;
  root.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const r=root.getBoundingClientRect();
    root.querySelectorAll('[data-tilt]').forEach(el=>{
      el.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*12).toFixed(2)+'deg');
      el.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5)*10).toFixed(2)+'deg')});
  });
  root.addEventListener('pointerleave',()=>root.querySelectorAll('[data-tilt]').forEach(el=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')}));
}

const liveObs=new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle('is-live',x.isIntersecting)),{rootMargin:'-33% 0px -33% 0px'});
export function bindTile(el){
  bindTilt(el);
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--gx',(e.clientX-r.left-r.width/2)*.4+'px');el.style.setProperty('--gy',(e.clientY-r.top-r.height/2)*.4+'px')});
  if(matchMedia('(hover:none)').matches)liveObs.observe(el);
}
