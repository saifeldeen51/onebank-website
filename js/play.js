OB.page=()=>{
const O=window.OB,{$,$$,t}=O;
const app=$('#app');let bal=12450,jar=6400,frozen=false,view='home',who=0,amt='',ppl=3,note;const done=new Set;
const P=[['Mariam','مريم'],['Omar','عمر'],['Salma','سلمى'],['Youssef','يوسف']];
let tx=[['Coffee','قهوة','Today, 09:12','النهارده، 09:12',-85],['From Mariam','من مريم','Yesterday','امبارح',2000],['Ride','مشوار','Yesterday','امبارح',-64]];
const ic={send:'M22 2 11 13M22 2l-7 20-4-9-9-4z',split:'M12 3v7M12 10c0 5-6 4-6 11M12 10c0 5 6 4 6 11M9 6l3-3 3 3',save:'M7 3h10v4H7zM6 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',card:'M3 6h18v13H3zM3 10h18',back:'M15 4l-8 8 8 8'};
const sv=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ic[k]}"/></svg>`;
const f=n=>`<span class="num">${O.fmt(n)}</span>`;
const hd=x=>`<div class="hd"><button class="bk" data-go="home" aria-label="${t('Back','رجوع')}">${sv('back')}</button>${x}</div>`;
const mc=()=>`<div class="mc${frozen?' fz':''}"><div class="lg">${OB_LOGO}</div><div class="ice">${t('Frozen','متجمّد')}</div></div>`;
const V={
home:()=>`<div class="hi"><span class="av">${t('N','ن')}</span><span>${t('Good morning','صباح الخير')}<b>${t('Nour','نور')}</b></span></div><div class="bal">${t('Total balance, EGP','رصيدك بالجنيه')}<strong class="num" id="bal">${O.fmt(bal)}</strong></div>${mc()}<div class="act">${[['send','Send','ابعت'],['split','Split','اقسم'],['save','Save','حوّش'],['card','Card','الكارت']].map(a=>`<button data-go="${a[0]}">${sv(a[0])}${t(a[1],a[2])}</button>`).join('')}</div><div class="tx"><h3>${t('Latest','آخر الحركات')}</h3><ul>${tx.slice(0,5).map((x,i)=>`<li class="${x.nw?'nw':''}"><span class="av">${t(x[0].split(' ').pop(),x[1].replace(/^(من |لـ)/,''))[0].toUpperCase()}</span><span>${t(x[0],x[1])}<small>${t(x[2],x[3])}</small></span><span class="num ${x[4]>0?'pl':''}">${x[4]>0?'+':'−'}${O.fmt(Math.abs(x[4]))}</span></li>`).join('')}</ul></div>`,
send:()=>hd(t('Send to','ابعت لـ'))+`<div class="ppl">${P.map((p,i)=>`<button data-who="${i}" aria-pressed="${i===who}"><span class="av">${t(p[0],p[1])[0]}</span>${t(p[0],p[1])}</button>`).join('')}</div><div class="amt num" id="samt">${amt?O.fmt(amt):'0'}</div><div class="cur">${t('EGP','جنيه')}</div><div class="kp">${[1,2,3,4,5,6,7,8,9,'00',0,'⌫'].map(k=>`<button data-k="${k}"${k==='⌫'?` aria-label="${t('Delete','امسح')}"`:''}>${k}</button>`).join('')}</div>${slide(t('Slide to send','اسحب عشان تبعت'))}`,
split:()=>hd(t('Split the bill','اقسم الحساب'))+`<div class="bill">${t('Dinner in Zamalek','عشا في الزمالك')}<strong class="num">1,260</strong></div><div class="gls">${Array.from({length:ppl},(_,i)=>`<i class="num" style="animation-delay:${i*40}ms">${O.fmt(1260/ppl)}</i>`).join('')}</div><div class="stp"><button data-p="-1" aria-label="${t('Fewer','أقل')}">−</button><span class="num">${ppl}</span><button data-p="1" aria-label="${t('More','أكتر')}">+</button></div><button class="btn" data-do="split">${t(`Ask the other ${ppl-1} for EGP ${O.fmt(1260/ppl)}`,`اطلب ${O.fmt(1260/ppl)} من كل واحد`)}</button>`,
save:()=>`<div class="jr" style="display:contents">${hd(t('Sahel trip','سفرية الساحل'))}<canvas id="jcv" aria-hidden="true"></canvas><div class="rw"><span class="num" id="jn">${O.fmt(jar)}</span><span>${t('of','من')} ${f(10000)}</span></div><div class="pb"><i style="width:${jar/100}%"></i></div><div class="add">${[100,500,1000].map(n=>`<button data-add="${n}" class="num">+${O.fmt(n)}</button>`).join('')}</div></div>`,
card:()=>hd(t('Your card','كارتك'))+mc()+`<div class="tg"><span>${t('Freeze card','جمّد الكارت')}</span><button role="switch" aria-checked="${frozen}" data-do="freeze" aria-label="${t('Freeze card','جمّد الكارت')}"></button></div><button class="btn" data-studio style="margin-top:auto">${t('Change the design','غيّر الشكل')}</button>`,
done:()=>`<canvas id="dcv" aria-hidden="true"></canvas><h3>${note[0]}</h3><p>${note[1]}</p><button class="btn" data-go="home">${t('Back to home','ارجع للرئيسية')}</button>`};
const slide=x=>`<div class="sl" role="button" tabindex="0" aria-label="${x}"><span>${x}</span><b></b></div>`;
const go=(v,an=true)=>{view=v;app.innerHTML=`<div class="v ${an?'in':''} ${v==='done'?'done':''}">${V[v]()}</div>`;tx.forEach(x=>x.nw=0);
 if(v==='save'){const c=$('#jcv');const s=new O.Seq(c,'assets/seq/icon-save',30,{fit:'contain',alpha:true});s.load();s.draw(0,true);c._s=s}
 if(v==='done')O.loop($('#dcv'),note[2],O.ICONS[note[2]],12);if(v==='send')bind()};
const count=(el,a,b)=>{if(!el)return;const s=performance.now();const k=n=>{const p=O.clamp((n-s)/800);el.textContent=O.fmt(O.lerp(a,b,O.ease(p)));p<1&&requestAnimationFrame(k)};requestAnimationFrame(k)};
const say=(en,ar)=>{const d=document.createElement('div');d.textContent=t(en,ar);const l=$('.live');l.append(d);while(l.children.length>3)l.firstChild.remove();setTimeout(()=>d.remove(),5200)};
const tick=m=>{if(done.has(m))return;done.add(m);$(`.todo [data-m=${m}]`).classList.add('ok');if(done.size===4)setTimeout(()=>{say('That’s everything. Ready for the real one?','كده جربت كله. جاهز للحقيقي؟');O.open()},1600)};
const sendIt=()=>{const n=+amt,e=$('#samt');if(!n||n>bal||frozen){e.classList.remove('no');void e.offsetWidth;e.classList.add('no');say(...(frozen?['Your card is frozen. Unfreeze it first.','كارتك متجمّد. فكّه الأول.']:!n?['Type an amount first.','اكتب المبلغ الأول.']:['That’s more than your balance.','المبلغ أكبر من رصيدك.']));return false}
 const p=P[who];tx.unshift(Object.assign([`To ${p[0]}`,`لـ${p[1]}`,'Just now','دلوقتي',-n],{nw:1}));bal-=n;note=[t(`EGP ${O.fmt(n)} sent`,`اتبعت ${O.fmt(n)} جنيه`),t(`${p[0]} has it now.`,`وصلت لـ${p[1]}.`),'send'];amt='';go('done');say(`${p[0]}: got it, thanks!`,`${p[1]}: وصلت، تسلم!`);tick('send');return true};
const bind=()=>{const s=$('.sl',app),k=$('b',s);let x0=null,x=0;const mx=()=>s.clientWidth-60,set=v=>{x=O.clamp(v,0,mx());k.style.transform=`translateX(${x}px)`;s.style.setProperty('--w',x+30+'px')},end=()=>{if(x0===null)return;x0=null;if(x>mx()*.85&&sendIt())return;k.style.transition='transform .5s var(--out)';set(0);s.style.setProperty('--w',0);setTimeout(()=>k.style.transition='',500)};
 s.onpointerdown=e=>{x0=e.clientX;s.setPointerCapture(e.pointerId)};s.onpointermove=e=>{if(x0!==null)set(e.clientX-x0)};s.onpointerup=s.onpointercancel=end;s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sendIt()}}};
app.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go)return start(d.go);if(d.who){who=+d.who;return go('send',false)}
 if(d.k){amt=d.k==='⌫'?amt.slice(0,-1):(amt+d.k).replace(/^0+/,'').slice(0,5);$('#samt').textContent=amt?O.fmt(amt):'0'}
 if(d.p){ppl=O.clamp(ppl+ +d.p,2,10);go('split',false)}
 if(d.do==='split'){note=[t('Request sent','الطلب اتبعت'),t(`${ppl-1} friends, EGP ${O.fmt(1260/ppl)} each.`,`${O.fmt(1260/ppl)} جنيه من كل واحد.`),'split'];go('done');tick('split');const n=1260/ppl;setTimeout(()=>{bal+=n;tx.unshift(Object.assign(['From Omar','من عمر','Just now','دلوقتي',n],{nw:1}));say('Omar paid his share.','عمر دفع نصيبه.');if(view==='home')go('home',false)},2200)}
 if(d.add){const n=Math.min(+d.add,10000-jar);if(n>bal)return say('That’s more than your balance.','المبلغ أكبر من رصيدك.');if(!n)return say('The jar is full. Sahel is waiting!','البرطمان اتملى. الساحل مستنيك!');const j0=jar;jar+=n;bal-=n;tx.unshift(['Sahel jar','برطمان الساحل','Just now','دلوقتي',-n]);count($('#jn'),j0,jar);$('.pb i',app).style.width=jar/100+'%';tick('save');const s=$('#jcv')._s,t0=performance.now(),st=z=>{const q=(z-t0)/1500;s.draw(q>=1?0:q*30);q<1&&s.cv.isConnected&&requestAnimationFrame(st)};requestAnimationFrame(st)}
 if(d.do==='freeze'){frozen=!frozen;b.setAttribute('aria-checked',frozen);$('.mc',app).classList.toggle('fz',frozen);if(frozen){say('Card frozen. Nobody can use it.','الكارت اتجمّد. محدش يقدر يستخدمه.');tick('freeze')}}
 if('studio' in d)O.scrollTo($('#studio'))};
const start=v=>{if(v==='send'&&!amt&&!done.has('send')){amt='';who=0}go(v)};
$$('.todo button').forEach(b=>b.onclick=()=>{start(b.dataset.go);if(innerWidth<961)$('.phone').scrollIntoView({behavior:'smooth',block:'center'})});
O.onLang(()=>go(view==='done'?'home':view,false));
$$('.props canvas').forEach(c=>O.loop(c,c.dataset.l,O.ICONS[c.dataset.l]));
/* card studio */
const cv=$('#tt'),SQ={};let cur='08-aura',pos=12,vel=0,hold=false,lx=0,idle=0;
const pick=id=>{cur=id;SQ[id]??=new O.Seq(cv,`assets/seq/cards/${id}`,25,{fit:'contain',alpha:true});SQ[id].load();SQ[id].size();SQ[id].draw(pos,true);vel=O.calm?0:1.6;$$('.dots button').forEach((b,i)=>b.setAttribute('aria-pressed',O.CARDS[i][0]===id))};
O.CARDS.forEach(c=>{const b=document.createElement('button');b.style.background=c[3];b.setAttribute('aria-label',c[1]);b.onclick=()=>pick(c[0]);$('.dots').append(b)});
const tr=$('.turn');tr.onpointerdown=e=>{hold=true;lx=e.clientX;tr.setPointerCapture(e.pointerId)};tr.onpointermove=e=>{if(!hold)return;const d=(e.clientX-lx)/tr.clientWidth*34;lx=e.clientX;vel=d;pos=O.clamp(pos+d,0,24)};tr.onpointerup=tr.onpointercancel=()=>{hold=false;idle=0};
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();pick(cur)}},{rootMargin:'500px'}).observe(tr);
O.frame(z=>{const s=SQ[cur];if(!s)return;const r=tr.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(!hold){idle++;pos+=vel;vel*=.93;if(pos<0||pos>24){pos=O.clamp(pos,0,24);vel*=-.4}if(idle>50&&!O.calm)pos=O.lerp(pos,12+Math.sin(z/1500)*7,.03)}s.draw(pos)});
$('#mine').onclick=()=>O.open(cur);
/* jar calculator: the lid opens and coins jump as the total grows */
const js=new O.Seq($('#jarcv'),'assets/seq/icon-save',30,{fit:'contain',alpha:true});js.load();let jp=0,jw=0,shown=0;
const A=$('.calc #amt'),M=$('.calc #mon'),upd=()=>{const a=+A.value,m=+M.value;$('#amto').textContent=O.fmt(a);$('#mono').textContent=t(`${m} months`,m<11?`${m} شهور`:`${m} شهر`);jw=a*m;kick=30};let kick=0;A.oninput=M.oninput=upd;O.onLang(upd);
O.frame(()=>{shown=O.lerp(shown,jw,.14);if(Math.abs(shown-jw)<1)shown=jw;$('#sum').textContent=O.fmt(shown);if(kick>0||jp%30>1){jp+=.45;kick-=.45}js.draw(jp%30,true)});
};
