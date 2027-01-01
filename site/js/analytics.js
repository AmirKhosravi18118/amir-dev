/* Cookieless analytics beacon stub. Fire-and-forget, respects Do Not Track. */
const dnt=()=>{const d=typeof navigator!=='undefined'&&(navigator.doNotTrack||navigator.msDoNotTrack)||typeof window!=='undefined'&&window.doNotTrack;return d==='1'||d==='yes'};
/* Body = eventRequest in api/main.go: the server answers 400 to any other shape. */
export function track(event){
  if(dnt())return;
  try{navigator.sendBeacon('/api/event',JSON.stringify({type:event,name:location.pathname.slice(0,128),ts:Math.floor(Date.now()/1000)}));}catch(e){}
}
export function bindTracked(root){
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-track]');
    if(el)track(el.dataset.track);
  });
}
