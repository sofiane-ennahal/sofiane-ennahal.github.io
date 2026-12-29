{
const calme=matchMedia('(prefers-reduced-motion:reduce)'),$=(s,e=document)=>[...e.querySelectorAll(s)];
// filtres : la barre glisse, les projets restants se replacent
const barre=document.querySelector('.filters'),tout=document.getElementById('all');
if(barre){
 const trait=document.createElement('span');trait.className='trait';barre.append(trait);
 const bs=$('button',barre),cs=$('.card',tout);let tour=0;
 bs.forEach(b=>{b.setAttribute('aria-pressed',b.classList.contains('on'));const n=cs.filter(c=>b.dataset.f==='all'||c.dataset.cat===b.dataset.f).length;const s=document.createElement('small');s.textContent=n;b.append(s)});
 const pose=()=>{const b=barre.querySelector('.on');trait.style.width=b.offsetWidth-parseFloat(getComputedStyle(b).paddingRight)+'px';trait.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop+b.offsetHeight-3}px)`};
 const ro=new ResizeObserver(pose);ro.observe(barre);document.fonts.ready.then(pose);
 bs.forEach(b=>b.onclick=async()=>{
  const moi=++tour,ok=c=>b.dataset.f==='all'||c.dataset.cat===b.dataset.f;
  bs.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});pose();
  const vis=cs.filter(c=>!c.classList.contains('hide')),maj=()=>{cs.forEach(c=>c.classList.toggle('hide',!ok(c)))};
  if(calme.matches)return maj();
  cs.forEach(c=>c.getAnimations().forEach(a=>a instanceof CSSTransition||a.cancel()));
  const sort=vis.filter(c=>!ok(c)).map(c=>c.animate({opacity:[1,0]},{duration:130,fill:'forwards'}));
  await Promise.allSettled(sort.map(a=>a.finished));if(moi!==tour)return;
  const av=new Map(vis.map(c=>[c,c.getBoundingClientRect()]));maj();sort.forEach(a=>a.cancel());
  cs.filter(ok).forEach(c=>{const o=av.get(c),n=c.getBoundingClientRect();
   if(o)c.animate({transform:[`translate(${o.x-n.x}px,${o.y-n.y}px)`,'none']},{duration:300,easing:'cubic-bezier(.3,.8,.3,1)'});
   else c.animate({opacity:[0,1]},{duration:240,easing:'ease-out'})});
 });
}
// menu : section en cours
const liens=$('.nav nav a').filter(a=>/^(index\.html)?#/.test(a.getAttribute('href')));
if(barre){const sec=new IntersectionObserver(es=>es.forEach(e=>{const a=liens.find(l=>l.hash==='#'+e.target.id);if(a)a.classList.toggle('ici',e.isIntersecting)}),{rootMargin:'-45% 0px -54% 0px'});$('section[id]').forEach(s=>sec.observe(s))}
// étapes : liste ouverte sur grand écran, repliée sur téléphone
const et=document.querySelector('.etapes');if(et){const m=matchMedia('(min-width:901px)'),f=()=>et.open=m.matches;f();m.onchange=f}
}
