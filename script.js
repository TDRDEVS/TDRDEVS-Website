(()=>{
const s=document.getElementById('split');
if(s){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x=reduce?50:0,t=50,raf=0;
  const set=()=>s.style.setProperty('--x',x+'%');
  const tick=()=>{x+=(t-x)*.08;if(Math.abs(t-x)<.05)x=t;set();raf=x===t?0:requestAnimationFrame(tick)};
  const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  set();
  if(!reduce){
    go();
    s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();t=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));go()});
    s.addEventListener('pointerleave',()=>{t=50;go()});
  }
}
const f=document.getElementById('contact-form');
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(f);
  const body=d.get('message')+'\n\n'+d.get('name')+' ('+d.get('email')+')';
  location.href='mailto:tshepangramohapidevs@gmail.com?subject='+encodeURIComponent(d.get('subject'))+'&body='+encodeURIComponent(body);
});
})();
