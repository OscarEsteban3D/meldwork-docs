const secs=[...document.querySelectorAll('section')],toc=document.getElementById('toc'),pt=document.querySelector('#ptoc .c');
const idx=[];
secs.forEach(s=>{const h=s.querySelector('h2'),g=document.createElement('div'),p=document.createElement('div');p.className='g';
 const add=(e,id,c)=>{for(const b of[g,p]){const a=document.createElement('a');a.href='#'+id;a.className=c;a.textContent=e.textContent.replace('Experimental','').trim().replace(c==='h2'?/^(\d+)\s*/:/^$^/,'$1. ');b.append(a)}};
 add(h,s.id,'h2');let cur={id:s.id,t:h.textContent.replace(/^\d+\s*/,''),p:'',x:''};idx.push(cur);
 const walk=n=>{for(const c of n.children){if(c.tagName==='H2')continue;if(c.tagName==='H3'){if(!c.id)c.id=s.id+'-'+c.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');add(c,c.id,'h3');cur={id:c.id,t:c.textContent.replace('Experimental','').trim(),p:h.textContent.replace(/^\d+\s*/,''),x:''};idx.push(cur)}else if(c.querySelector&&c.querySelector('h3'))walk(c);else cur.x+=' '+c.innerText}};walk(s);
 toc.append(g);pt.append(p)});
const q=document.getElementById('q'),res=document.getElementById('res');
q.addEventListener('input',()=>{const w=q.value.toLowerCase().split(/\s+/).filter(Boolean);res.textContent='';toc.style.display=w.length?'none':'';if(!w.length)return;
 const hit=idx.map(e=>{const t=e.t.toLowerCase(),a=(t+' '+e.x).toLowerCase();if(!w.every(k=>a.includes(k)))return null;return{e,s:w.reduce((n,k)=>n+(t.includes(k)?10:0)+Math.min(5,a.split(k).length-1),0)}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,14);
 if(!hit.length){const p=document.createElement('p');p.textContent='Nothing found.';res.append(p)}
 hit.forEach(({e})=>{const a=document.createElement('a');a.href='#'+e.id;a.textContent=e.t;const x=e.x.replace(/\s+/g,' ').trim(),i=Math.max(0,x.toLowerCase().indexOf(w[0])-30),m=document.createElement('small');m.textContent=(e.p?e.p+' · ':'')+(i?'…':'')+x.slice(i,i+80)+'…';a.append(m);res.append(a)})});
document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus()}if(e.key==='Escape'){q.value='';q.dispatchEvent(new Event('input'))}});
const links=[...toc.querySelectorAll('a')],marks=links.map(a=>document.getElementById(a.hash.slice(1)));
const spy=()=>{let k=0;marks.forEach((m,i)=>{if(m.getBoundingClientRect().top<120)k=i});links.forEach((a,i)=>{a.classList.toggle('on',i===k);if(i===k)[...toc.children].forEach(g=>g.classList.toggle('open',g===a.parentNode))})};
addEventListener('scroll',spy,{passive:true});spy();
