(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$('#yr').textContent=new Date().getFullYear();

/* mobile menu */
const burger=$('#burger'),nav=$('#nav');
const setNav=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')};
burger.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setNav(false);burger.focus()}});

/* lightbox */
const lb=$('#lb'),lbImg=$('#lb-img'),lbCap=$('#lb-cap');let list=[],idx=0,opener=null;
const show=i=>{idx=(i+list.length)%list.length;const it=list[idx];lbImg.src=it.src;lbImg.alt=it.cap;lbCap.textContent=it.cap};
const openLb=(items,i,from)=>{list=items;opener=from;lb.toggleAttribute('data-single',items.length<2);show(i);lb.showModal()};
lb.addEventListener('close',()=>{opener&&opener.focus()});
$('.lb-x').addEventListener('click',()=>lb.close());
$('.lb-prev').addEventListener('click',()=>show(idx-1));
$('.lb-next').addEventListener('click',()=>show(idx+1));
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
const phs=$$('.ph');
const photos=phs.map(b=>{const im=$('img',b);return{src:im.src.replace('-600.webp','-1200.webp'),cap:im.alt}});
phs.forEach((b,i)=>b.addEventListener('click',()=>openLb(photos,i,b)));

/* projects: tabs, filters, galleries */
const tabs=$$('.ptab'),panels=$$('.ppanel'),tl=$('.ptabs');
const select=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
 panels.forEach(p=>p.hidden=p.id!==t.getAttribute('aria-controls'));if(focus)t.focus();
 if(window.matchMedia('(max-width:960px)').matches)t.scrollIntoView({inline:'nearest',block:'nearest'})};
tabs.forEach(t=>t.addEventListener('click',()=>select(t)));
tl.addEventListener('keydown',e=>{const v=tabs.filter(t=>!t.hidden),i=v.indexOf(document.activeElement);if(i<0)return;
 const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
 if(k){e.preventDefault();select(v[(i+k+v.length)%v.length],true)}
 else if(e.key==='Home'){e.preventDefault();select(v[0],true)}else if(e.key==='End'){e.preventDefault();select(v[v.length-1],true)}});
$$('.chip').forEach(c=>c.addEventListener('click',()=>{
 $$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===c));const f=c.dataset.f;
 tabs.forEach(t=>t.hidden=f!=='todos'&&t.dataset.cat!==f);
 const cur=tabs.find(t=>t.getAttribute('aria-selected')==='true');
 if(cur.hidden)select(tabs.find(t=>!t.hidden))}));
panels.forEach(p=>{
 const slug=p.dataset.slug,img=$('.shot-img',p),cap=$('figcaption',p),th=$$('.thumb',p);let cur=0;
 const items=th.map(t=>({src:`assets/img/projects/${slug}/${t.dataset.n}-1400.webp`,cap:t.dataset.cap}));
 th.forEach((t,i)=>t.addEventListener('click',()=>{cur=i;const b=`assets/img/projects/${slug}/${t.dataset.n}`;
  img.src=b+'-800.webp';img.srcset=`${b}-800.webp 800w, ${b}-1400.webp 1400w`;img.width=t.dataset.w;img.height=t.dataset.h;img.alt=t.dataset.cap;cap.textContent=t.dataset.cap;
  th.forEach(x=>x.setAttribute('aria-pressed',x===t))}));
 $('.shot-btn',p).addEventListener('click',e=>openLb(items,cur,e.currentTarget));
});
panels.forEach((p,i)=>{p.hidden=i>0});
$$('[data-open]').forEach(a=>a.addEventListener('click',()=>{const t=$('#t-'+a.dataset.open);if(t){$$('.chip')[0].click();select(t)}}));
if(location.hash.startsWith('#p-')){const t=$('#t-'+location.hash.slice(3));if(t)select(t)}

/* form -> WhatsApp */
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,n=f.nombre.value.trim(),m=f.msg.value.trim(),err=$('#err');
 if(!n||!m){err.hidden=false;(n?f.msg:f.nombre).focus();return}err.hidden=true;
 const svc=f.svc.value,t=`Hola, soy ${n}. Consulta por ${svc.toLowerCase()}: ${m}`;
 window.open('https://wa.me/543812235528?text='+encodeURIComponent(t),'_blank','noopener')});
})();
