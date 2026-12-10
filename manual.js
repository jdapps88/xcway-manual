{
// Shared by every language version: builds the index from the headings, runs the search, highlights the current chapter.
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const toc=$('#toc'), q=$('#q'), res=$('#results'), L=document.documentElement.dataset;

// 1. index from chapters (h2) and topics (h3)
const chapters=$$('section.ch');
toc.innerHTML=chapters.map(s=>{
  const subs=$$('h3[id]',s);
  return `<li data-ch="${s.id}"><a href="#${s.id}">${esc($('h2',s).textContent)}</a>`+
    (subs.length?`<ul>${subs.map(h=>`<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join('')}</ul>`:'')+`</li>`;
}).join('');

// 2. search units: every h3 topic (its text up to the next h3), plus chapter intros
const units=[];
for(const s of chapters){
  const title=$('h2',s).textContent;
  let cur={id:s.id,title,chap:title,text:''};units.push(cur);
  for(const el of s.children){
    if(el.tagName==='H2')continue;
    if(el.tagName==='H3'&&el.id){cur={id:el.id,title:el.textContent,chap:title,text:''};units.push(cur);continue;}
    cur.text+=' '+el.textContent;
  }
}
for(const u of units){u.n=norm(u.title+' '+u.text);u.t=norm(u.title);u.text=u.text.replace(/\s+/g,' ').trim();}
const snip=(u,terms)=>{
  const n=norm(u.text);let i=n.indexOf(terms[0]);if(i<0)return esc(u.text.slice(0,110))+'…';
  const a=Math.max(0,i-40),b=Math.min(u.text.length,i+90);
  let s=esc((a?'…':'')+u.text.slice(a,b)+(b<u.text.length?'…':''));
  for(const t of terms){if(t.length<2)continue;const re=new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');s=s.replace(re,'<mark>$1</mark>');}
  return s;
};
const search=()=>{
  const terms=norm(q.value.trim()).split(/\s+/).filter(Boolean);
  if(!terms.length){res.innerHTML='';toc.hidden=false;return;}
  const hits=units.map(u=>{let sc=0;for(const t of terms){if(!u.n.includes(t))return null;sc+=u.t.includes(t)?5:1;}return{u,sc};}).filter(Boolean).sort((a,b)=>b.sc-a.sc).slice(0,14);
  toc.hidden=true;
  res.innerHTML=hits.length?hits.map(({u})=>`<li><a href="#${u.id}"><b>${esc(u.title)}</b><span>${esc(u.chap===u.title?'':u.chap+' · ')}${snip(u,terms)}</span></a></li>`).join('')
    :`<li><span style="padding:8px 10px;display:block;color:var(--soft)">${esc(L.nores||'No match. Try another word.')}</span></li>`;
};
q.addEventListener('input',search);
q.addEventListener('keydown',e=>{if(e.key==='Enter'){const a=$('a',res);if(a){a.click();}}if(e.key==='Escape'){q.value='';search();}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==q){e.preventDefault();openNav(true);q.focus();}});

// 3. drawer on narrow screens, flash target
const openNav=o=>document.body.classList.toggle('nav-open',o);
$('#menu-btn').addEventListener('click',()=>openNav(!document.body.classList.contains('nav-open')));
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  if(a.closest('nav.idx'))openNav(false);
  const t=document.getElementById(a.getAttribute('href').slice(1));
  if(t){t.classList.remove('hit');void t.offsetWidth;t.classList.add('hit');}
});
for(const b of $$('[data-go]'))b.addEventListener('click',()=>{q.value=b.dataset.go;openNav(true);search();q.focus();});

// 3b. theme: automatic (device), light or dark, remembered in this browser
const KEY='xcway-manual-theme', root=document.documentElement, tb=$$('.theme button');
const setTheme=t=>{
  if(t==='light'||t==='dark')root.dataset.theme=t;else delete root.dataset.theme;
  for(const b of tb)b.setAttribute('aria-pressed',String(b.dataset.t===(t||'auto')));
  try{t&&t!=='auto'?localStorage.setItem(KEY,t):localStorage.removeItem(KEY);}catch(e){}
};
let saved='auto';try{saved=localStorage.getItem(KEY)||'auto';}catch(e){}
setTheme(saved);
for(const b of tb)b.addEventListener('click',()=>setTheme(b.dataset.t));

// 4. language menu: each translation lives in its own folder (pt/, es/, fr/, de/) with the same files
$('#lang').addEventListener('change',e=>{const v=e.target.value;if(v)location.href=v;});

// 5. current chapter in the index
const links=new Map($$('#toc a').map(a=>[a.getAttribute('href').slice(1),a]));
const spy=new IntersectionObserver(es=>{
  for(const en of es){if(!en.isIntersecting)continue;
    const id=en.target.id, a=links.get(id);if(!a)continue;
    $$('#toc a.on').forEach(x=>x.classList.remove('on'));
    const ch=en.target.closest('section.ch');
    $$('#toc li.open').forEach(x=>x.classList.remove('open'));
    const li=toc.querySelector(`li[data-ch="${ch.id}"]`);if(li){li.classList.add('open');$('a',li).classList.add('on');}
    a.classList.add('on');
  }},{rootMargin:'-70px 0px -70% 0px'});
for(const id of links.keys()){const el=document.getElementById(id);if(el)spy.observe(el);}
}
