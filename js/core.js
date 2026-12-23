(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const OB=window.OB={$,$$,clamp:(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp:(a,b,t)=>a+(b-a)*t,calm:matchMedia('(prefers-reduced-motion:reduce)').matches};
OB.map=(v,a,b)=>OB.clamp((v-a)/(b-a)); OB.ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
OB.fmt=n=>Math.round(n).toLocaleString('en-US');
/* the seven cards */
OB.CARDS=[['08-aura','Aura','أورا','linear-gradient(135deg,#23356E,#1F7BE0 60%,#B5DAFA)'],['01-colon','Colon','النقطتين','linear-gradient(#fff 30%,#0B62B0 30% 70%,#fff 70%)'],['02-navy-metal','Navy metal','معدن كحلي','linear-gradient(120deg,#0E2F96,#3C6BE8,#0E2F96)'],['03-silver-rings','Silver rings','حلقات فضة','repeating-radial-gradient(#E8EEF5 0 3px,#7E9CC4 3px 4px)'],['06-nile','Nile','النيل','repeating-linear-gradient(170deg,#1763B4 0 5px,#A9C8EA 5px 6px)'],['09-halftone','Halftone','هافتون','radial-gradient(#0B62B0 45%,#fff 47%)'],['g5-frost-fade','Frost glass','إزاز','linear-gradient(90deg,#EAF4FE,#0A44B0)']];
OB.cardSrc=(id,i=12)=>`assets/seq/cards/${id}/${String(i).padStart(3,'0')}.webp`;
/* language: English in the markup, Arabic in data-ar */
let lang='en';try{lang=localStorage.getItem('ob-lang')||'en'}catch{}
const q=new URLSearchParams(location.search).get('lang');if(q==='ar'||q==='en')lang=q;
OB.t=(en,ar)=>lang==='ar'?ar:en; OB.lang=()=>lang; const subs=[];OB.onLang=f=>{subs.push(f)};
OB.i18n=(r=document)=>{for(const e of $$('[data-ar]',r)){e._en??=e.innerHTML;e.innerHTML=lang==='ar'?e.dataset.ar:e._en}for(const e of $$('[data-ar-label]',r)){e._el??=e.getAttribute('aria-label');e.setAttribute('aria-label',lang==='ar'?e.dataset.arLabel:e._el)}};
OB.setLang=l=>{lang=l;try{localStorage.setItem('ob-lang',l)}catch{}document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';OB.i18n();subs.forEach(f=>f());const b=$('.sw button');if(b){b.textContent=l==='ar'?'EN':'ع';b.setAttribute('aria-label',l==='ar'?'Switch to English':'التبديل للعربي')}dispatchEvent(new Event('resize'))};
const WK=`const c=new Map;onmessage=async e=>{const[id,t,u]=e.data;try{let b=c.get(u);if(!b){const r=await fetch(u);if(!r.ok)throw 0;b=await r.blob();c.set(u,b)}if(t==='pre')return postMessage([id,1]);const m=await createImageBitmap(b);postMessage([id,m],[m])}catch(x){postMessage([id,0])}}`;
let POOL=null,qn=0;const wait=new Map;try{if(location.protocol.startsWith('http')){const u=URL.createObjectURL(new Blob([WK],{type:'text/javascript'}));POOL=[0,1,2].map(()=>{const w=new Worker(u);w.onmessage=e=>{const p=wait.get(e.data[0]);wait.delete(e.data[0]);e.data[1]?p[0](e.data[1]):p[1](Error('frame'))};return w})}}catch{POOL=null}
const ask=(i,t,u)=>new Promise((a,b)=>{const id=++qn;wait.set(id,[a,b]);POOL[i%3].postMessage([id,t,u])});
/* frame sequence on a canvas. Loads coarse first, then fills in, always draws the nearest frame it has */
OB.Seq=class{
 constructor(cv,dir,n,{fit='cover',alpha=false,ready}={}){Object.assign(this,{cv,dir,n,fit,ready,cur:-1,want:0,im:Array(n)});this.x=cv.getContext('2d',{alpha});this.size();addEventListener('resize',()=>{this.size();this.draw(this.want,true)})}
 size(){const r=this.cv.getBoundingClientRect(),w=this.cv.clientWidth||r.width,h=this.cv.clientHeight||r.height,d=Math.min(devicePixelRatio||1,2,Math.max(1,1700/Math.max(w,1)));const W=Math.max(1,Math.round(w*d)),H=Math.max(1,Math.round(h*d));if(W!==this.cv.width||H!==this.cv.height){this.cv.width=W;this.cv.height=H}this.cur=-1}
 /* over http, workers fetch and decode; from file:// it falls back to plain images */
 load(){if(this.on)return;this.on=1;this.bm=new Map;this.busy=new Set;const o=[],s=new Set;for(const k of[16,8,4,2,1])for(let i=0;i<this.n;i+=k)if(!s.has(i)){s.add(i);o.push(i)}
  const got=i=>{this.im[i]=this.im[i]||1;if(i===0)this.bit(0).then(()=>{this.ready&&this.ready();this.draw(this.want,true)});else if(Math.abs(i-this.want)<this.A)this.warm()};
  let act=0;const nx=()=>{while(act<8&&o.length){const i=o.shift(),u=this.url(i);act++;const ok=()=>{act--;got(i);nx()},no=()=>{act--;nx()};if(POOL)ask(i,'pre',u).then(ok,no);else{const m=new Image;m.decoding='async';m.onload=()=>{this.im[i]=m;ok()};m.onerror=no;m.src=u}}};nx()}
 url(i){return new URL(`${this.dir}/${String(i).padStart(3,'0')}.webp`,document.baseURI).href}
 /* only the frames around the current one are kept decoded, so scrolling never waits on a decode */
 A=14;
 async bit(i){if(this.bm.has(i)||this.busy.has(i)||!this.im[i])return;this.busy.add(i);try{const b=POOL?await ask(i,'bmp',this.url(i)):(await this.im[i].decode(),this.im[i]);this.bm.set(i,b);if(Math.abs(i-this.want)<=Math.abs(this.cur-this.want))this.draw(this.want,true)}catch{}this.busy.delete(i);this.warm()}
 warm(){const w=this.want,v=this.dirn||1;for(const[k,b]of this.bm)if(Math.abs(k-w)>this.A+6&&k!==this.cur){b.close&&b.close();this.bm.delete(k)}for(let d=0;d<=this.A&&this.busy.size<3;d++)for(const k of d?[w+d*v,w-d*v]:[w])if(k>=0&&k<this.n&&this.im[k]&&!this.bm.has(k)&&!this.busy.has(k)&&this.busy.size<3&&(d<5||(k-w)*v>0))this.bit(k)}
 near(i){let r=-1,q=1e9;for(const k of this.bm?this.bm.keys():[]){const d=Math.abs(k-i);if(d<q){q=d;r=k}}return r}
 draw(p,force){const w=OB.clamp(Math.round(p),0,this.n-1);if(w!==this.want){this.dirn=w>this.want?1:-1;this.want=w}if(!this.bm)return;if(!this.bm.has(w))this.warm();const i=this.near(w);if(i<0||(i===this.cur&&!force))return;this.cur=i;const m=this.bm.get(i),{width:W,height:H}=this.cv,s=(this.fit==='cover'?Math.max:Math.min)(W/m.width,H/m.height),a=m.width*s,h=m.height*s;this.x.clearRect(0,0,W,H);this.x.drawImage(m,(W-a)/2,(H-h)/2,a,h);this.warm()}
};
/* runs a short alpha loop while it is on screen */
OB.loop=(cv,name,n,fps=10)=>{const s=new OB.Seq(cv,`assets/seq/icon-${name}`,n,{fit:'contain',alpha:true});let vis=false,t0=0;new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){s.load();s.size();s.draw(0,true);requestAnimationFrame(tick)}},{rootMargin:'200px'}).observe(cv);const tick=t=>{if(!vis)return;t0||=t;s.draw(OB.calm?0:Math.floor((t-t0)/1000*fps)%n);requestAnimationFrame(tick)};return s};
OB.ICONS={send:30,secure:40,save:30,wallet:30,branchless:30,split:30,rewards:40,grow:40};
/* one rAF loop for scroll work */
const fr=[];OB.frame=f=>fr.push(f);let lenis;
const run=t=>{lenis&&lenis.raf(t);for(const f of fr)f(t,scrollY);requestAnimationFrame(run)};
OB.scrollTo=(y,o={})=>lenis?lenis.scrollTo(y,{duration:1.6,...o}):scrollTo({top:typeof y==='number'?y:y.getBoundingClientRect().top+scrollY,behavior:OB.calm?'auto':'smooth'});
OB.prog=el=>{const r=el.getBoundingClientRect();return OB.clamp(-r.top/Math.max(1,r.height-innerHeight))};
/* open an account: a working prototype form, nothing leaves the page */
const NC=document.documentElement.hasAttribute('data-nocard');const dlg=()=>{const d=document.createElement('dialog');d.className='oa';d.setAttribute('aria-labelledby','oa-h');d.innerHTML=`<form method="dialog" novalidate><div class="l">
<div class="step"><h2 id="oa-h" data-ar="افتح حسابك">Open your account</h2><p data-ar="اسمك ورقم موبايلك. ده كل اللي محتاجينه دلوقتي.">Your name and your mobile. That’s all we need for now.</p>
<label><span data-ar="الاسم">Name</span><input name="name" autocomplete="given-name" maxlength="24"></label><label><span data-ar="رقم الموبايل">Mobile number</span><input name="tel" class="num" inputmode="tel" autocomplete="tel-national" placeholder="01X XXXX XXXX"></label><div class="err" role="alert"></div><button class="btn" value="n" data-ar="كمّل<i></i>">Continue<i></i></button><small data-ar="ده نموذج للعرض، مش موقع البنك الرسمي. مفيش بيانات بتتبعت.">Design prototype, not the bank’s official site. Nothing you type is sent.</small></div>
<div class="step" hidden><h2 data-ar="اختار كارتك">Pick your card</h2><p class="cn"></p><div class="pick" role="group"></div><button class="btn" value="n" data-ar="ده كارتي<i></i>">This one’s mine<i></i></button></div>
<div class="step" hidden><h2 class="hi"></h2><p data-ar="هنبعتلك رسالة على موبايلك عشان تكمّل من التطبيق.">We’ll text you a link to finish in the app.</p><small data-ar="ده نموذج للعرض: مفيش بيانات اتبعتت.">This is a design prototype: nothing was sent.</small><button class="btn" value="x" data-ar="تمام<i></i>">Done<i></i></button></div>
</div><div class="r"><button class="x" value="x" type="button" aria-label="Close" data-ar-label="اقفل">✕</button><img class="pv" alt=""><span class="nm"></span></div></form>`;
document.body.append(d);const st=$$('.step',d),f=$('form',d);let i=0,c=OB.CARDS[0];
const show=n=>{i=n;st.forEach((s,k)=>s.hidden=k!==n);txt()},txt=()=>{const nm=f.elements['name'].value.trim();$('.nm',d).textContent=nm;$('.cn',d).textContent=OB.t(c[1],c[2]);$('.hi',d).textContent=OB.t(`Welcome, ${nm}.`,`أهلًا يا ${nm}.`);if(!NC)$('.pv',d).src=OB.cardSrc(c[0]);$$('.pick button',d).forEach((b,k)=>b.setAttribute('aria-pressed',OB.CARDS[k]===c))};
OB.CARDS.forEach(k=>{const b=document.createElement('button');b.type='button';b.style.background=k[3];b.setAttribute('aria-label',k[1]);b.onclick=()=>{c=k;txt()};$('.pick',d).append(b)});
f.elements['name'].oninput=txt;
f.onsubmit=e=>{e.preventDefault();if(e.submitter?.value==='x')return d.close();if(i===0){const er=$('.err',d),tel=f.elements['tel'].value.replace(/[\s-]/g,'').replace(/^\+?20(?=1)/,'0');if(!f.elements['name'].value.trim()){er.textContent=OB.t('Tell us your name first.','اكتب اسمك الأول.');return f.elements['name'].focus()}if(!/^01[0125]\d{8}$/.test(tel)){er.textContent=OB.t('Enter an Egyptian mobile number, 11 digits starting with 01.','اكتب رقم موبايل مصري، 11 رقم بيبدأ بـ 01.');return f.elements['tel'].focus()}er.textContent=''}show(NC?2:Math.min(i+1,2))};
$('.x',d).onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.addEventListener('close',()=>lenis?.start());
OB.i18n(d);OB.onLang(txt);
OB.open=id=>{if(NC){if(OB.snap)$('.pv',d).src=OB.snap()}else if(id)c=OB.CARDS.find(k=>k[0]===id)||c;show(0);lenis?.stop();d.showModal();f.elements['name'].focus()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b){e.preventDefault();OB.open(b.dataset.open)}});
/* option switcher */
const OPT=[['index.html','In hand'],['cash.html','No card'],['sabat.html','Sabat'],['play.html','Try it'],['horizon.html','Horizon']];
const here=(location.pathname.split('/').pop()||'index.html');
const sw=document.createElement('nav');sw.className='sw';sw.setAttribute('aria-label','Design options');
sw.innerHTML=OPT.map(([h,n],i)=>`<a href="${h}"${here===h?' aria-current="page"':''} title="${n}" aria-label="Option ${i+1}: ${n}"><b>${i+1}</b><span>${n}</span></a>`).join('')+'<i class="sep"></i><button type="button">ع</button>';
$('button',sw).onclick=()=>OB.setLang(lang==='ar'?'en':'ar');
addEventListener('keydown',e=>{if(e.target.closest('input,dialog,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;const o=OPT[+e.key-1];if(o&&o[0]!==here)location.href=o[0]});
document.addEventListener('DOMContentLoaded',()=>{$$('.logo').forEach(l=>l.innerHTML=OB_LOGO);document.body.append(sw);dlg();
 if(window.Lenis&&matchMedia('(pointer:fine)').matches&&!OB.calm&&!document.documentElement.hasAttribute('data-native'))lenis=OB.lenis=new Lenis({lerp:.11});
 OB.page&&OB.page();OB.setLang(lang);requestAnimationFrame(run)});
})();
