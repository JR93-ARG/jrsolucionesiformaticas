(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
$('#yr').textContent=new Date().getFullYear();

/* menú */
const burger=$('#burger'),nav=$('#nav');
const setNav=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')};
burger.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setNav(false);burger.focus()}});

/* visor de imágenes */
const lb=$('#lb'),lbImg=$('#lb-img'),lbCap=$('#lb-cap');let list=[],idx=0,opener=null;
const show=i=>{idx=(i+list.length)%list.length;const it=list[idx];lbImg.src=it.src;lbImg.alt=it.cap;lbCap.textContent=it.cap};
const openLb=(items,i,from)=>{list=items;opener=from;lb.toggleAttribute('data-single',items.length<2);show(i);lb.showModal()};
lb.addEventListener('close',()=>{opener&&opener.focus()});
$('.lb-x').addEventListener('click',()=>lb.close());
$('.lb-prev').addEventListener('click',()=>show(idx-1));
$('.lb-next').addEventListener('click',()=>show(idx+1));
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
const phs=$$('.ph'),photos=phs.map(b=>{const im=$('img',b);return{src:im.src.replace('-600.webp','-1200.webp'),cap:im.alt}});
phs.forEach((b,i)=>b.addEventListener('click',()=>openLb(photos,i,b)));

/* galerías: computadora / celular */
function initMedia(scope){
$$('.media',scope).forEach(m=>{
 const cap=$('.cap',m),panes=$$('.pane',m),vbs=$$('.vb',m);
 const state=panes.map(p=>{
  const img=$('.shot-img',p),th=$$('.thumb',p);let c=Math.max(0,+p.dataset.start||0);
  const big=t=>`${t.dataset.b}-${t.dataset.l}.webp`,items=th.map(t=>({src:big(t),cap:t.dataset.cap}));
  th.forEach((t,i)=>t.addEventListener('click',()=>{c=i;const b=t.dataset.b,s=t.dataset.s,l=t.dataset.l;
   img.src=`${b}-${s}.webp`;img.srcset=`${b}-${s}.webp ${s}w, ${b}-${l}.webp ${l}w`;img.width=t.dataset.w;img.height=t.dataset.h;img.alt=t.dataset.cap;cap.textContent=t.dataset.cap;
   th.forEach(x=>x.setAttribute('aria-pressed',x===t))}));
  $('.shot-btn',p).addEventListener('click',e=>openLb(items,c,e.currentTarget));
  return {p,th,get cap(){return th[c]?th[c].dataset.cap:''}};
 });
 vbs.forEach(b=>b.addEventListener('click',()=>{
  vbs.forEach(x=>x.setAttribute('aria-pressed',x===b));
  state.forEach(s=>{const on=s.p.dataset.v===b.dataset.v;s.p.hidden=!on;if(on)cap.textContent=s.cap})}));
});}

/* fichas de cada trabajo */
const fi=$('#ficha'),fbody=$('#ficha-body'),fn=$('#ficha-n');let fk=null,fopen=null;
const visible=()=>$$('#grid li:not([hidden]) .card').map(b=>b.dataset.open);
function openFicha(k,from){
 const t=document.getElementById('t-'+k);if(!t)return;
 fk=k;fopen=from||document.activeElement;
 fbody.replaceChildren(t.content.cloneNode(true));initMedia(fbody);
 const actions=$('.body .btn-row',fbody);
 if(actions&&!actions.querySelector('a[href*="wa.me"]')){
 const link=document.createElement('a');link.href='https://wa.me/543812235528?text='+encodeURIComponent('Hola, quisiera consultar por un desarrollo similar a '+$('.body h3',fbody).textContent.trim()+'.');
 link.textContent='Consultar por algo similar ↗';link.target='_blank';link.rel='noopener';link.className='btn btn-line';actions.append(link);
 }
fbody.scrollTop=0;
 const v=visible().includes(k)?visible():$$('.card').map(b=>b.dataset.open);
 fn.textContent=`${v.indexOf(k)+1} de ${v.length}`;
 if(!fi.open){fi.showModal();root.classList.add('lock')}
 history.replaceState(null,'','#'+k);
}
const step=d=>{const v=visible().includes(fk)?visible():$$('.card').map(b=>b.dataset.open);openFicha(v[(v.indexOf(fk)+d+v.length)%v.length],fopen)};
$('#f-prev').addEventListener('click',()=>step(-1));
$('#f-next').addEventListener('click',()=>step(1));
$('#f-x').addEventListener('click',()=>fi.close());
fi.addEventListener('click',e=>{if(e.target===fi)fi.close()});
fi.addEventListener('close',()=>{root.classList.remove('lock');history.replaceState(null,'',location.pathname+location.search);fbody.replaceChildren();fopen&&fopen.isConnected&&fopen.focus()});
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.card');if(b)openFicha(b.dataset.open,b)});

/* filtros */
const fts=$$('.filters .ft'), search=$('#find'), cards=$$('#grid>li');
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let category='todos';
const terms=cards.map(li=>{
 const k=$('.card',li).dataset.open;
 return norm(li.innerText+' '+li.textContent+' '+$('#t-'+k).content.querySelector('.lede')?.textContent);
});
function applyFilter(){
 const q=norm(search.value.trim());
 let n=0;
 cards.forEach((li,i)=>{
  li.hidden=!(category==='todos'||li.dataset.cat.split(' ').includes(category))||!terms[i].includes(q);
  if(!li.hidden)n++;
  li.classList.toggle('featured',!q&&category==='todos'&&i<2);
 });
 $('#count').textContent=n+(n===1?' proyecto':' proyectos');
 $('#none').hidden=n>0;
}
function setFilter(f){
 category=f;fts.forEach(t=>t.setAttribute('aria-pressed',t.dataset.f===f));applyFilter();
}
search.addEventListener('input',applyFilter);
fts.forEach(t=>t.addEventListener('click',()=>setFilter(t.dataset.f)));
$$('[data-go],#none button').forEach(a=>a.addEventListener('click',()=>{search.value='';setFilter(a.dataset.go||'todos')}));
applyFilter();
const services=$$('input[name=svc]');
const prompts=['Quiero organizar las ventas y el stock de mi local.','¿Qué equipo tenés y qué falla presenta?','¿Qué producto estás buscando?','¿Qué vendés y cómo entregás tus pedidos?','¿Qué sistema te gustaría probar?','¿Qué app necesitás o querés desarrollar?'];
services.forEach((radio,i)=>radio.onchange=()=>{$('[name=msg]').placeholder=prompts[i]});
$$('[data-svc]').forEach(a=>a.onclick=()=>{const r=services[Number(a.dataset.svc)];r.checked=true;r.onchange()});
/* portada: avanza sola al terminar la barra */
const slides=$$('.hs'),hps=$$('.hp'),tabs=$$('.ht'),url=$('#stage-url');let cur=0;
const go=i=>{cur=(i+slides.length)%slides.length;
 slides.forEach((s,k)=>s.classList.toggle('on',k===cur));
 hps.forEach((s,k)=>s.classList.toggle('on',k===cur));
 tabs.forEach((t,k)=>{t.classList.remove('on');t.setAttribute('aria-pressed',k===cur)});
 void tabs[cur].offsetWidth;tabs[cur].classList.add('on');const title=tabs[cur].textContent.trim();
 url.textContent=title;$('#announce').textContent=title;
 $('#hs-open').setAttribute('aria-label','Ver proyecto '+title)};
$('#prevjr').onclick=()=>go(cur-1);
$('#nextjr').onclick=()=>go(cur+1);
go(0);let startX,startY;
const stage=$('#stage');
stage.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>55&&Math.abs(d)>Math.abs(e.changedTouches[0].clientY-startY))go(cur-Math.sign(d))},{passive:true});
tabs.forEach((t,k)=>t.addEventListener('click',()=>go(k)));

tabs[0].classList.remove('on');void tabs[0].offsetWidth;tabs[0].classList.add('on');
$('#hs-open').addEventListener('click',e=>openFicha(slides[cur].dataset.open,e.currentTarget));

/* enlace directo a un trabajo */
const h=decodeURIComponent(location.hash.slice(1)).replace(/^vista-/,'');
if(h&&document.getElementById('t-'+h)){addEventListener('load',()=>openFicha(h,null))}

/* formulario -> WhatsApp */
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,n=f.nombre.value.trim(),m=f.msg.value.trim(),err=$('#err');
 if(!n||!m){err.hidden=false;(n?f.msg:f.nombre).focus();return}err.hidden=true;
 const t=`Hola, soy ${n}. Consulta por ${f.svc.value.toLowerCase()}: ${m}`;
 window.open('https://wa.me/543812235528?text='+encodeURIComponent(t),'_blank','noopener')});
})();
