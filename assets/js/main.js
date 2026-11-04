(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$('#yr').textContent=new Date().getFullYear();

/* menu */
const burger=$('#burger'),nav=$('#nav');
const setNav=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')};
burger.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setNav(false);burger.focus()}});

/* trace progress */
const root=document.documentElement;let tick=false;
const prog=()=>{tick=false;const m=root.scrollHeight-innerHeight;root.style.setProperty('--p',m>0?Math.min(1,scrollY/m):0)};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});prog();

/* hero showcase: auto-advances when the progress bar finishes */
const slides=$$('.hs'),tabs=$$('.ht'),url=$('#stage-url');let cur=0;
const go=i=>{cur=(i+slides.length)%slides.length;
 slides.forEach((s,k)=>s.classList.toggle('on',k===cur));
 tabs.forEach((t,k)=>{t.classList.remove('on');t.setAttribute('aria-pressed',k===cur)});
 void tabs[cur].offsetWidth;tabs[cur].classList.add('on');url.textContent=slides[cur].dataset.url};
tabs.forEach((t,k)=>t.addEventListener('click',()=>go(k)));
tabs.forEach(t=>t.addEventListener('animationend',e=>{if(e.target.classList.contains('prog'))go(cur+1)}));
tabs[0].classList.remove('on');void tabs[0].offsetWidth;tabs[0].classList.add('on');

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
const phs=$$('.ph'),photos=phs.map(b=>{const im=$('img',b);return{src:im.src.replace('-600.webp','-1200.webp'),cap:im.alt}});
phs.forEach((b,i)=>b.addEventListener('click',()=>openLb(photos,i,b)));

/* case galleries */
$$('.media').forEach(m=>{
 const slug=m.dataset.slug,img=$('.shot-img',m),cap=$('.cap',m),th=$$('.thumb',m);let c=Math.max(0,th.findIndex(t=>t.getAttribute('aria-pressed')==='true'));
 const items=th.map(t=>({src:`assets/img/projects/${slug}/${t.dataset.n}-1400.webp`,cap:t.dataset.cap}));
 th.forEach((t,i)=>t.addEventListener('click',()=>{c=i;const b=`assets/img/projects/${slug}/${t.dataset.n}`;
  img.src=b+'-800.webp';img.srcset=`${b}-800.webp 800w, ${b}-1400.webp 1400w`;img.width=t.dataset.w;img.height=t.dataset.h;img.alt=t.dataset.cap;cap.textContent=t.dataset.cap;
  th.forEach(x=>x.setAttribute('aria-pressed',x===t))}));
 $('.shot-btn',m).addEventListener('click',e=>openLb(items,c,e.currentTarget));
});

/* form -> WhatsApp */
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,n=f.nombre.value.trim(),m=f.msg.value.trim(),err=$('#err');
 if(!n||!m){err.hidden=false;(n?f.msg:f.nombre).focus();return}err.hidden=true;
 const t=`Hola, soy ${n}. Consulta por ${f.svc.value.toLowerCase()}: ${m}`;
 window.open('https://wa.me/543812235528?text='+encodeURIComponent(t),'_blank','noopener')});
})();
