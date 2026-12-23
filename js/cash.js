/* No card: the money itself is the thing in your hand. Ten balls of liquid glass (js/liquid.js) on springs.
   Stations: 0 grab, 1 throw, 2 split, 3 pour, 4 app, 5 pay, 6 freeze, 7 yours. */
OB.page=()=>{const{$,$$,clamp,lerp,map,t,calm,fmt}=OB,root=document.documentElement,S=$$('.s'),st=$('#stage'),cv=$('#cv');
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const COL=[{k:'nile',en:'Nile',ar:'نيلي',sw:'#1F7BE0',g:'#CFE3F6',t:'#0A1430',ab:[7.2,2.7,.35],gl:'#1F7BE0'},{k:'mercury',en:'Mercury',ar:'زئبق',sw:'#C3CEDD',g:'#EDF1F6',t:'#0A1430',ab:[1.5,1.05,.7],gl:'#8FA3BF'},{k:'karkadeh',en:'Karkadeh',ar:'كركديه',sw:'#C4123F',g:'#FBE3E6',t:'#3A0614',ab:[.5,6.2,4.4],gl:'#E0204F'},{k:'mint',en:'Mint tea',ar:'شاي بنعناع',sw:'#0C9A6B',g:'#DDF3E8',t:'#04291D',ab:[6.4,.9,3.2],gl:'#12B981'}];
const G=[['#DDE7F2','#0A1430'],['#F4F7FB','#0A1430'],['#0A1430','#F0F6FD'],['#E4F0FA','#0A1430'],['#0B62B0','#FFFFFF'],['#6FB3EA','#0A1430'],['#DDE7F2','#0A1430'],null];
const L=OBLiquid(cv);if(!L)document.body.classList.add('nogl');
let col=COL[0],at=-1,iceT=0,ice=0,name='',ways=4,lvl=-.62,k=.07,clock=0,pt=0,ptr=[0,0],lp=[0,0],vis=1,holding=0,poured=0,fly=null,drag=null,home=null,R0=.23,jarShown=-1,slotP=null;
const B=Array.from({length:10},(_,i)=>({x:0,y:.9,z:0,r:0,vx:0,vy:0,vr:0,tx:0,ty:0,tz:0,tr:0,i})),D=B[9];
const N=9,mob=()=>innerWidth<=760,asp=()=>innerWidth/innerHeight,rtl=()=>root.dir==='rtl'?-1:1;
const u={rm:.2,b:new Float32Array(40),tr:[0,0,1,1],lp,k,lvl,ice:0,T:0,sh:1,on:0,g:hex('#DDE7F2'),ink:hex('#0A1430'),ab:col.ab.slice(),gl:hex(col.gl)};
/* ---- the phone app shares the same money */
const did=new Set,next=()=>{const l=$$('.todo li'),n=l.find(x=>!x.classList.contains('ok'))||l[3];l.forEach(x=>x.classList.toggle('next',x===n))};
const tick=m=>{if(did.has(m))return;did.add(m);$(`.todo [data-m=${m}]`)?.classList.add('ok');next();if(did.size===4)setTimeout(()=>ph.say('That’s a whole bank. Keep scrolling.','كده شفت البنك كله. كمّل نزول.'),3600)};
const setCol=c=>{col=c;paint(at);txt();if(!calm)kick(.5)};
const ph=OB.phone($('#ph'),{colours:COL,get:()=>({name,cur:col.k,ice:iceT}),freeze:v=>{iceT=v;txt();ph.say(...(v?['Frozen. Nothing leaves.','اتجمّدت. مفيش حاجة هتطلع.']:['Thawed. Go spend.','ساحت. اصرف براحتك.']))},finish:k=>setCol(COL.find(c=>c.k===k)),done:tick});
$$('.todo button').forEach(b=>b.onclick=()=>{if(b.dataset.v==='send')ph.prefill(0,750);ph.go(b.dataset.v)});next();
const kick=v=>B.forEach(b=>{b.vx+=(Math.random()-.5)*v;b.vy+=(Math.random()-.5)*v});
/* ---- words */
const paint=i=>{const[g,x]=i>=7?[col.g,col.t]:G[Math.max(0,i)];root.style.setProperty('--g',g);root.style.setProperty('--t',x);root.style.setProperty('--dot',/^#F/.test(x)?'#8CC6F5':'#005EA7');u.gT=hex(g);u.inkT=hex(x)};
const AMT=750;let tpT;const status=(en,ar)=>{const e=$('#tp');e._m=[en,ar];e.textContent=t(en,ar)};status('That loose drop is 750. Flick it at a name.','النقطة السايبة دي بـ 750. احدفها على أي اسم.');
const names=$('.names');ph.P.forEach((p,i)=>{const b=document.createElement('button');b.dataset.i=i;b.onclick=()=>toss(i);names.append(b)});
const BUY=[['Koshary, Downtown','كشري، وسط البلد',85],['Metro, three rides','مترو، 3 تذاكر',45],['Bookshop, Zamalek','مكتبة، الزمالك',240],['Pharmacy','صيدلية',130],['Two teas, one regret','اتنين شاي وندم',60]];let bn=0;
const jarTxt=()=>{const full=ph.jar>=ph.GOAL;$('#jn').textContent=fmt(ph.jar);$('#fill').innerHTML=full?t('Start again','ابدأ من الأول'):t('Hold to pour<i></i>','دوس مطوّل وصبّ<i></i>');$('#jp').textContent=full?t('Full. Pack a bag, you’re going to Dahab.','اتملت. جهّز الشنطة، رايح دهب.'):t(`Dahab costs ${fmt(ph.GOAL)}. Fill the screen and you’re there.`,`دهب بـ ${fmt(ph.GOAL)}. املا الشاشة تبقى هناك.`);jarShown=ph.jar;if(at===3)lens()};
const txt=()=>{const z=iceT;$('#fh').textContent=z?t('Solid as a rock.','بقت حجر.'):t('Lost your phone? Freeze the money.','موبايلك ضاع؟ جمّد الفلوس.');$('#fp').textContent=z?t('Try to pull it now. Nobody can move it, not even you.','جرّب تشدّها دلوقتي. محدش يعرف يحرّكها، ولا حتى انت.'):t('One slide from any browser and it goes solid. No call, no hold music.','حركة واحدة من أي متصفح وتتجمّد. من غير مكالمة ولا موسيقى انتظار.');$('#ice span').textContent=z?t('Slide to thaw','سيّحها'):t('Slide to freeze','جمّدها');$('#ice').setAttribute('aria-checked',!!z);
 $('#nm').placeholder=t('Your name','اسمك');$('#ways').textContent=t(`${ways} ways`,`على ${ways}`);$$('button',names).forEach((b,i)=>b.textContent=t(ph.P[i][0],ph.P[i][1]));$('#tp').textContent=t(...$('#tp')._m);const b=BUY[bn%BUY.length];$('#pay').innerHTML=t(`Pay ${b[2]}<i></i>`,`ادفع ${b[2]}<i></i>`);
 $$('.fins button').forEach((b,i)=>{b.textContent=t(COL[i].en,COL[i].ar);b.setAttribute('aria-pressed',COL[i]===col)});jarTxt();ph.sync();lens()};
COL.forEach(c=>{const b=document.createElement('button');b.type='button';b.onclick=()=>setCol(c);$('.fins').append(b)});
$('#nm').oninput=e=>{name=e.target.value.trim();ph.view==='home'&&ph.render();lens()};
$('#cta').onclick=$('#take').onclick=()=>{OB.open();const f=$('dialog.oa form').elements['name'];if(name){f.value=name;f.dispatchEvent(new Event('input'))}};
/* ---- the heading behind the glass is copied into a texture, word by word, so the glass can bend it */
const tc=document.createElement('canvas'),tx=tc.getContext('2d',{willReadFrequently:true});let le=null,lw=0,lh=0;
const word=(s,cs,x,y,w,q)=>{tx.font=`${cs.fontWeight} ${parseFloat(cs.fontStretch)>110?'expanded ':''}${parseFloat(cs.fontSize)*q}px ${cs.fontFamily}`;tx.direction=root.dir;tx.textAlign='left';const m=tx.measureText(s),mw=m.width||1;tx.save();tx.translate(x*q,y*q+(m.fontBoundingBoxAscent||0));tx.scale(w*q/mw,1);tx.fillText(s,0,0);tx.restore()};
const lens=()=>{if(!L)return;const i=Math.max(0,at);let e=i===7?null:$('.lens',S[i]);le=e;u.on=0;const q=i===3?1:Math.min(devicePixelRatio||1,1.5);
 if(i===7){const s=name||t('Your name','اسمك'),W=1100,H=300;tc.width=W;tc.height=H;const f=root.dir==='rtl'||/[\u0600-\u06ff]/.test(s)?'Alexandria':'Archivo';let z=190;tx.fillStyle='#fff';do{tx.font=`800 ${f==='Archivo'?'expanded ':''}${z}px ${f},Alexandria,sans-serif`;z-=6}while(tx.measureText(s).width>W-60&&z>40);tx.textAlign='center';tx.textBaseline='middle';tx.direction='ltr';tx.fillText(s,W/2,H/2);tx.textBaseline='alphabetic';L.text(tc);le='name';u.on=1;return}
 if(!e)return;const b=e.getBoundingClientRect(),pad=40;lw=b.width+pad*2;lh=b.height+pad*2;tc.width=Math.ceil(lw*q);tc.height=Math.ceil(lh*q);tx.fillStyle='#fff';const w=document.createTreeWalker(e,4),r=document.createRange();for(let n;n=w.nextNode();){const cs=getComputedStyle(n.parentElement);for(const m of n.data.matchAll(/\S+/g)){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const c=r.getBoundingClientRect();word(m[0],cs,c.left-b.left+pad,c.top-b.top+pad,c.width,q)}}L.text(tc);u.on=1};
if(L)L.restored=lens;
/* ---- where things live. px to world */
const wx=x=>(x-innerWidth/2)/innerHeight,wy=y=>(innerHeight/2-y)/innerHeight,mid=e=>{const r=e.getBoundingClientRect();return[wx(r.left+r.width/2),wy(r.top+r.height/2)]};
/* a lump of money: one core and lazy satellites that orbit it */
const ORB=[[0,0,0,.84],[.42,.9,.0,.46],[.5,1.25,2.1,.42],[.46,.7,4.2,.48],[.5,1.6,1.2,.38],[.4,1.1,3.4,.44],[.48,.85,5.3,.4],[.34,1.4,.6,.4],[.44,1.05,2.8,.36]];
const lump=(i,c,R)=>{const[o,s,p,r]=ORB[i],a=clock*s+p;return[c[0]+Math.cos(a)*o*R,c[1]+Math.sin(a*1.13+p)*o*R*.92,Math.sin(a*.8+p*2)*.24*R,r*R]};
const size=()=>Math.cbrt(clamp(ph.bal/12450,.03,1.6));
const spots=()=>{const A=asp(),m=mob(),q=size();return[
 [0,m?.01:0,Math.min(.25,A*.33)*q],
 m?[0,-.27,.105*q]:[-.27*A*rtl(),-.27,.125*q],
 null,
 m?[.3*A*rtl(),.19,.066*q]:[.27*A*rtl(),.27,.115*q],
 null,null,
 m?[0,innerHeight<700?.25:.2,(innerHeight<700?.12:.155)*q]:[-.27*A*rtl(),.02,Math.min(.25,A*.16)*q],
 [0,m?.17:.185,m?Math.min(.2,A*.37):Math.min(.21,A*.2)]]};
const group=(i,n)=>{const A=asp(),m=mob();if(m){const c=n>6?3:2,rows=Math.ceil(n/c),row=Math.floor(i/c),last=n-row*c,cols=Math.min(c,last),gx=A*.86/c,gy=Math.min(.42/rows,.21),r=Math.min(gx,gy)*.43;return[((i%c)-(cols-1)/2)*gx,-.06-(row-(rows-1)/2)*gy,r]}
 const gx=Math.min(.36,A*.84/n),r=Math.min(.17*Math.cbrt(4/n),gx*.43);return[(i-(n-1)/2)*gx*rtl(),-.075,r]};
const goal=(s,i)=>{const P=spots();if(s===2){const[x,y,r]=group(i%ways,ways),two=i>=ways;return[x,y+Math.sin(clock*1.3+i%ways)*.006,0,two?r*.6:r]}
 if(s===4||(s===5&&!mob())){const c=slotP||[0,-.9,.05];return lump(i,c,c[2])}
 if(s===5)return lump(i,[0,.25,.12*size()],.12*size());const c=P[s],l=lump(i,c,c[2]);if(s===7)for(const j of[0,1])l[j]=lerp(c[j],l[j],.55);return l};
/* ---- throw */
const dropHome=()=>{const A=asp(),m=mob();return m?[.0,-.06,.05]:[-.045*A*rtl(),-.2,.068]};
const toss=(i,v)=>{if(fly)return;if(iceT)return;if(ph.bal<AMT)return status('You’re out. Generous, though.','خلصت. بس كريم الصراحة.');const e=names.children[i];fly={a:[D.x,D.y],v:v||[(Math.random()-.5)*.6,1.2],e,t:0,d:calm?.01:.5,ok:()=>{ph.toss(i,AMT);e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');status(`${ph.P[i][0]} has it. ${fmt(ph.bal)} left. Again?`,`وصلت لـ${ph.P[i][1]}. فاضل ${fmt(ph.bal)}. كمان واحدة؟`);tick('send')}}};
/* ---- split */
const tags=Array.from({length:8},()=>{const e=document.createElement('b');e.className='num';$('#tags').append(e);return e});
$$('.ways button').forEach(b=>b.onclick=()=>{ways=clamp(ways+ +b.dataset.n,2,8);txt();if(!calm)B.forEach(b=>{b.vy+=(Math.random()-.5)*.5})});
/* ---- pour: hold it */
{const f=$('#fill');const go=()=>{if(ph.jar>=ph.GOAL){ph.empty();jarTxt();return}holding=1;poured=0;f.classList.add('hold')},no=()=>{if(!holding)return;holding=0;f.classList.remove('hold');if(poured>0){ph.poured(Math.round(poured));tick('save')}jarTxt()};let kb=0;
 f.onpointerdown=e=>{f.setPointerCapture(e.pointerId);go()};f.onpointerup=f.onpointercancel=no;f.oncontextmenu=e=>e.preventDefault();f.onkeydown=e=>{if((e.key===' '||e.key==='Enter')){e.preventDefault();if(!kb){kb=1;go()}}};f.onkeyup=f.onblur=()=>{kb=0;no()}}
/* ---- pay */
$('#pay').onclick=()=>{if(fly)return;const b=BUY[bn++%BUY.length],ok=ph.buy(...b),li=document.createElement('li');li.innerHTML=`<span data-ar="${b[1]}">${b[0]}</span><b class="num">${ok?b[2]:t('Declined','اترفضت')}</b>`;OB.i18n(li);$('#slip').prepend(li);while($('#slip').children.length>6)$('#slip').lastChild.remove();txt();if(!ok)return;
 const r=$('.rip');r.classList.remove('go');void r.offsetWidth;const c=B[0];D.x=c.x;D.y=c.y;D.r=.01;D.vx=D.vy=0;fly={pay:1,a:[c.x,c.y],v:[.5*rtl(),1.5],to:[asp()*.18*rtl(),.72],t:0,d:calm?.01:.75};r.style.transform=`translate(${(c.x+asp()/2)*innerHeight}px,${(.5-c.y)*innerHeight}px)`;r.classList.add('go')};
/* ---- freeze: tap or slide */
{const b=$('#ice');let x0=null,moved=0;const flip=()=>{iceT=iceT?0:1;txt()};b.onclick=()=>{if(moved){moved=0;return}flip()};b.onpointerdown=e=>{x0=e.clientX;moved=0;b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(x0===null)return;const d=(e.clientX-x0)*rtl();if(Math.abs(d)>50&&!moved&&(d>0)===!iceT){moved=1;flip()}};b.onpointerup=b.onpointercancel=()=>x0=null}
$$('.rail a,.logo').forEach(a=>a.onclick=e=>{e.preventDefault();const s=$(a.getAttribute('href'));OB.scrollTo(s===S[0]?0:s.offsetTop+(s.offsetHeight-innerHeight)/2)});
/* ---- grab. Pulls the nearest ball; two more follow as the neck */
const grabbable=()=>at!==4&&at!==5;const pick=e=>{if(!grabbable()||e.target.closest('button,a,input,dialog,.sw,.ph'))return null;const x=wx(e.clientX),y=wy(e.clientY);if(at===1&&!fly&&Math.hypot(x-D.x,y-D.y)<D.r+.045)return D;let r=null,q=.03;for(const b of B){if(b===D||b.r<.01)continue;const d=Math.hypot(x-b.x,y-b.y)-b.r;if(d<q){q=d;r=b}}return r};
const free=[5,2,7];
addEventListener('pointerdown',e=>{if(e.button)return;const b=pick(e);if(!b)return;const x=wx(e.clientX),y=wy(e.clientY);let g=b;if(b!==D&&at!==2)g=B[5];drag={b:g,x,y,ox:x,oy:y,h:[]};document.body.classList.add('grab');$('.hint').classList.add('bye');if(e.pointerType==='mouse'){e.preventDefault();document.activeElement?.blur?.()}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr=[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];if(!drag)document.body.classList.toggle('over',!!pick(e))}if(!drag)return;drag.x=wx(e.clientX);drag.y=wy(e.clientY);drag.h.push([performance.now(),drag.x,drag.y]);if(drag.h.length>8)drag.h.shift()});
const up=()=>{if(!drag)return;const d=drag;drag=null;document.body.classList.remove('grab');if(d.b!==D||fly)return;const h=d.h.filter(p=>performance.now()-p[0]<140),a=h[0],z=h[h.length-1];
 /* dropped on a name, or flicked towards one */
 const els=[...names.children].map((e,i)=>{const r=e.getBoundingClientRect();return{i,c:mid(e),in:Math.abs(d.x-wx(r.left+r.width/2))<r.width/2/innerHeight+.03&&Math.abs(d.y-wy(r.top+r.height/2))<r.height/2/innerHeight+.03}}),on=els.find(e=>e.in);if(on)return toss(on.i,[0,0]);
 if(!a||z===a)return;const s=Math.max(.012,(z[0]-a[0])/1000),v=[(z[1]-a[1])/s,(z[2]-a[2])/s],q=Math.hypot(...v);if(q<.45)return;let best=null,bc=.35;for(const e of els){const X=e.c[0]-D.x,Y=e.c[1]-D.y,c=(X*v[0]+Y*v[1])/(Math.hypot(X,Y)*q||1);if(c>bc){bc=c;best=e}}
 if(best)toss(best.i,v.map(n=>clamp(n,-4,4)));else{D.vx=clamp(v[0],-3,3);D.vy=clamp(v[1],-3,3);status('Nobody there. It came back.','مفيش حد هناك. رجعتلك.')}};
addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('blur',up);
/* ---- scroll position to station */
const where=y=>{const m=S.map(s=>s.offsetTop+(s.offsetHeight-innerHeight)/2);m[0]=0;m[7]=root.scrollHeight-innerHeight;if(y<=m[0])return 0;for(let i=0;i<7;i++)if(y<m[i+1])return i+map((y-m[i])/(m[i+1]-m[i]),.2,.8);return 7};
const PH={d:[[.14,1.15,0,18],[.14,0,0,0],[-.2,0,10,0],[-.2,1.2,0,-10]],m:[[0,1.1,0,14],[0,0,0,0],[0,1.1,0,-10],[0,1.1,0,-10]]};let phx=null,phk='',docked=0;
const fit=()=>{const W=innerWidth,H=innerHeight,m=mob(),top=m?(H<=700?118:150):26,bot=m?66:78;return{m,k:Math.min((H-top-bot)/810,m?W*.86/390:W*.3/390,1.08),cy:(top-bot)/2}};
const phone=(w,kk)=>{const{m,k,cy}=fit(),A=PH[m?'m':'d'],on=w>3.02&&w<5.98;ph.k=k;ph.live=Math.abs(w-4)<.5;ph.el.classList.toggle('on',on);ph.el.inert=!on;if(!on){phx=null;slotP=null;return}
 const v=clamp(w-3,0,3),a=Math.min(2,Math.floor(v)),f=OB.ease(v-a),q=A[a].map((n,i)=>lerp(n,A[a+1][i],f));q[0]*=rtl();q[2]*=rtl();phx=phx?phx.map((n,i)=>lerp(n,q[i],kk)):q;const s=`perspective(1800px) translate3d(${(phx[0]*innerWidth).toFixed(2)}px,${(phx[1]*innerHeight+cy).toFixed(2)}px,0) rotateY(${phx[2].toFixed(2)}deg) rotateX(${phx[3].toFixed(2)}deg) scale(${k.toFixed(4)})`;if(s!==phk)ph.el.style.transform=phk=s;
 const e=ph.slot;if(e){const r=e.getBoundingClientRect(),c=[wx(r.left+r.width/2),wy(r.top+r.height/2),r.height/innerHeight*.36*Math.min(1.12,size())];if(slotP&&w>3.9){const dx=c[0]-slotP[0],dy=c[1]-slotP[1];for(const b of B){b.x+=dx;b.y+=dy}}slotP=c;home=c}};
const near=(a,b,q)=>a.map((v,i)=>lerp(v,b[i],q));
/* ---- one frame */
let slow=0,seen=0;const frame=(now,y)=>{const raw=now-pt,dt=Math.min(.034,raw/1000||.016),K=r=>calm?1:1-Math.exp(-r*dt);pt=now;
 if(L&&document.hasFocus()&&seen++>40){slow=lerp(slow,raw>23?1:0,.04);if(slow>.6&&L.q>.5){L.q=Math.max(.5,L.q*.82);slow=0;seen=0}}
 const w=where(y),i=Math.round(w);if(i!==at){const was=at;at=i;paint(i);if(i===7&&iceT){iceT=0;txt()}$$('.rail a').forEach((a,k)=>k+1===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));document.body.classList.toggle('at-end',i===7);if(i===3)jarTxt();if((i===5||was===4)&&ph.view!=='home')ph.auto('home',false);if(i===4||i===5)ph.render();if(i!==3&&holding)$('#fill').onpointerup();if(drag&&!grabbable())drag=null;lens()}
 phone(w,K(12));{const d=w===4?1:0;if(d!==docked){docked=d;ph.invite(d)}}
 if(!L||L.lost)return;
 ice=Math.abs(iceT-ice)<.004?iceT:lerp(ice,iceT,K(iceT?3.4:5));if(!calm)clock+=dt*(1-ice);
 const a=Math.min(6,Math.floor(w)),f=OB.ease(w-a),stiff=w>3.75&&w<5.2,ks=stiff?330:lerp(105,300,ice),kd=2*Math.sqrt(ks)*(stiff?.8:lerp(.42,1,ice));
 const hide=(i===4||i===5)&&!ph.slot&&!(i===5&&mob());vis=lerp(vis,hide?0:1,K(hide?40:12));if(vis<.02&&hide)vis=0;
 /* pouring */
 if(holding){if(iceT){holding=0}else{const n=ph.pour(900*dt);poured+=n;if(Math.round(ph.jar)!==jarShown){$('#jn').textContent=fmt(ph.jar);jarShown=Math.round(ph.jar);if((seen&1)||!n)lens()}if(!n)$('#fill').onpointerup()}}
 const lt=lerp(-.62,-.5+1.06*ph.jar/ph.GOAL,clamp(1-Math.abs(w-3)*1.7));lvl=lerp(lvl,lt,K(7));if(lvl<-.605)lvl=-.62;
 for(let n=0;n<N;n++){const b=B[n],p=goal(a,n),q=goal(a+1,n);let X=lerp(p[0],q[0],f),Y=lerp(p[1],q[1],f),Z=lerp(p[2],q[2],f),R=lerp(p[3],q[3],f);
  if(at===3&&holding&&n>5){const c=spots()[3],T=((now/620+n*.334)%1),top=c[1]-c[2]*.7,h=Math.max(.02,top-lvl);X=c[0]+Math.sin(n*4)*.006;Y=top-h*T*T*1.05;Z=0;R=c[2]*(.27-.08*T);b.x=X;b.y=Y;b.vx=b.vy=0;b.z=0;b.r=lerp(b.r,R,.4);continue}
  if(drag&&drag.b!==D){const g=drag.b,c=at===2?null:B[0],lim=ice>.5?.008:.42;let dx=drag.x-drag.ox,dy=drag.y-drag.oy;
   if(at===2){if(n%ways===g.i%ways){X+=dx;Y+=dy}}
   else{const hx=lerp(p[0],q[0],f),l=Math.hypot(dx,dy)||1,e=Math.min(l,lim*(1-Math.exp(-l/lim))*1.4),ux=dx/l*e,uy=dy/l*e;if(ice>.5){X+=ux;Y+=uy}else{const s0=lerp(goal(a,0)[0],goal(a+1,0)[0],f),s1=lerp(goal(a,0)[1],goal(a+1,0)[1],f),R0=lerp(goal(a,0)[3],goal(a+1,0)[3],f),j=free.indexOf(n),px0=drag.ox+ux,py0=drag.oy+uy;if(j===0){X=px0;Y=py0;R=R0*.5}else if(j===1){X=lerp(s0,px0,.62);Y=lerp(s1,py0,.62);R=R0*.4}else if(j===2){X=lerp(s0,px0,.34);Y=lerp(s1,py0,.34);R=R0*.5}else{X+=ux*.22;Y+=uy*.22;if(n===0)R*=1-.12*Math.min(1,e/.3)}}}}
  R*=(i===4||i===5)?vis:1;
  if(calm){b.x=X;b.y=Y;b.z=Z;b.r=R}else{const S=drag&&drag.b!==D?ks*1.6:ks;b.vx+=((X-b.x)*S-b.vx*kd)*dt;b.vy+=((Y-b.y)*S-b.vy*kd)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z=lerp(b.z,Z,K(8));b.r=lerp(b.r,R,K(vis<1?30:9))}}
 /* the loose drop */
 {const h=dropHome(),on=Math.abs(w-1)<.4&&ph.bal>=AMT;if(fly){fly.t+=dt/fly.d;const s=Math.min(1,fly.t),to=fly.to||mid(fly.e),s2=s*s,s3=s2*s,h1=2*s3-3*s2+1,h2=s3-2*s2+s,h3=-2*s3+3*s2,vv=fly.v;D.x=h1*fly.a[0]+h2*vv[0]*fly.d+h3*to[0];D.y=h1*fly.a[1]+h2*vv[1]*fly.d+h3*to[1];D.r=fly.pay?lerp(D.r,.042,K(9)):h[2]*(1-.35*s3);if(s===1){fly.ok&&fly.ok();const c=B[0];fly=null;D.r=0;D.x=c.x;D.y=c.y;D.vx=0;D.vy=1}}
  else if(drag&&drag.b===D){D.x=lerp(D.x,drag.x,K(28));D.y=lerp(D.y,drag.y,K(28));D.r=lerp(D.r,h[2]*1.12,K(12));D.vx=D.vy=0}
  else{const c=B[0],X=on?h[0]:c.x,Y=on?h[1]+(calm?0:Math.sin(clock*2)*.008):c.y;if(calm){D.x=X;D.y=Y;D.r=on?h[2]:0}else{D.vx+=((X-D.x)*90-D.vx*9)*dt;D.vy+=((Y-D.y)*90-D.vy*9)*dt;D.x+=D.vx*dt;D.y+=D.vy*dt;D.r=lerp(D.r,on?h[2]:0,K(on?4:12));if(!on&&D.r<.004)D.r=0}}
  const g=$('#grip'),v=on&&!fly;g.classList.toggle('on',v);if(v)g.style.transform=`translate(${(D.x+asp()/2)*innerHeight}px,${(.5-D.y)*innerHeight}px)`}
 /* amounts on the split */
 {const on=Math.abs(w-2)<.16,v=fmt(ph.BILL/ways);tags.forEach((e,n)=>{const o=on&&n<ways;e.classList.toggle('on',o);if(!o)return;const b=B[n];if(e.textContent!==v)e.textContent=v;e.style.fontSize=`${(b.r*innerHeight*.56).toFixed(1)}px`;e.style.transform=`translate(-50%,-50%) translate(${((b.x+asp()/2)*innerHeight).toFixed(1)}px,${((.5-b.y)*innerHeight).toFixed(1)}px)`})}
 /* what the glass sees */
 for(const j of[0,1])lp[j]=lerp(lp[j],ptr[j],K(5));const c=K(7);let gt=u.gT,it=u.inkT;if(slotP&&(i===4||(i===5&&!mob()))){gt=[.863,.906,.957];it=[.04,.08,.19]}u.g=near(u.g,gt,c);u.ink=near(u.ink,it,c);u.ab=near(u.ab,col.ab,c);u.gl=near(u.gl,hex(col.gl),c);
 for(let n=0;n<10;n++){const b=B[n];u.b.set([b.x,b.y,b.z,Math.max(0,b.r)],n*4)}
 const rr=i===2?Math.min(.05,B[0].r*.42):Math.max(.02,B[0].r*.72);k=lerp(k,rr,K(6));u.k=k;u.rm=Math.max(.02,B[0].r);u.lvl=lvl;u.ice=ice;u.T=clock%1000;u.sh=lerp(u.sh,i===4||i===5?.55:1,K(6));
 if(le==='name'){const b=B[0],W=1.12*b.r/.84;let cx=0,cy=0;for(let n=0;n<N;n++){cx+=B[n].x/N;cy+=B[n].y/N}u.tr=[cx-W/2,cy+W*300/1100/2,W,W*300/1100]}else if(le){const r=le.getBoundingClientRect(),H=innerHeight;u.tr=[(r.left-40-innerWidth/2)/H,(H/2-r.top+40)/H,lw/H,lh/H]}
 L.draw(u)};
/* a portrait of your money for the account form */
OB.snap=()=>{if(!L)return'';const Q=Math.min(.24,asp()*.31),s={...u,b:new Float32Array(40),k:.14,rm:.2,lvl:-.62,ice:0,on:0,sh:0,g:[.85,.92,.98]};for(let n=0;n<N;n++)s.b.set(lump(n,[0,0],Q),n*4);L.draw(s);const c=document.createElement('canvas'),z=Math.round(Math.min(cv.width,cv.height*Q*3));c.width=c.height=z;c.getContext('2d').drawImage(cv,(cv.width-z)/2,(cv.height-z)/2,z,z,0,0,z,z);return c.toDataURL()};
addEventListener('resize',()=>{L&&L.size();lens()});OB.onLang(()=>{ph.render();txt();lens()});
ph.render();paint(0);txt();if(L)L.size();document.fonts.ready.then(()=>{lens();setTimeout(lens,1400)});['800 expanded 40px Archivo','700 40px Alexandria'].forEach(f=>document.fonts.load(f,'aن').then(lens));
B.forEach(b=>{b.y=calm?0:.85;b.x=0});window.OBC={B,L,u,lens,get w(){return where(scrollY)}};OB.frame(frame);st.classList.add('on')};
