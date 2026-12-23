OB.page=async()=>{const{$,$$,clamp,lerp,map,t,calm}=OB,TAU=Math.PI*2,st=$('#stage'),S=$$('.s'),root=document.documentElement;
/* ground, ink */
const G=[['#DDE7F2','#0A1430'],['#F4F7FB','#0A1430'],['#FFFFFF','#0A1430'],['#0A1430','#F0F6FD'],['#0B62B0','#FFFFFF'],['#6FB3EA','#0A1430'],['#E4F0FA','#0A1430'],null];
const FIN={'08-aura':['#B9D8F3','#0A1430'],'01-colon':['#F2F6FC','#005EA7'],'02-navy-metal':['#C9D5E8','#16246A'],'03-silver-rings':['#0B62B0','#FFFFFF'],'06-nile':['#DCEBF8','#005EA7'],'09-halftone':['#1F7BE0','#FFFFFF'],'g5-frost-fade':['#23356E','#E3F0FC']};
/* pose: x,y as a share of the screen, width share, height cap, rx ry rz. d desktop, m mobile */
const P={d:[[.015,.015,.36,.5,-.3,-.52,.2],[.02,.02,.46,.6,-.08,.12,0],[0,0,.76,9,-Math.PI/2+.02,0,0],[.25,0,.4,.6,.06,Math.PI-.32,-.07],[0,0,0,99,0,0,0],[-.285,.08,.34,.5,-.62,.32,-.2],[-.285,.08,.34,.5,-.12,.36,.05],[0,.21,.36,.38,-.1,-.16,.02]],
 m:[[0,0,.9,.5,-.3,-.5,.2],[0,.02,.86,.4,-.08,.12,0],[0,0,.88,9,-Math.PI/2+.03,0,0],[0,.2,.82,.4,.06,Math.PI-.3,-.07],[0,0,0,99,0,0,0],[0,.2,.8,.4,-.6,.3,-.16],[0,.2,.84,.4,-.12,.34,.05],[0,.19,.78,.32,-.1,-.16,.02]]};
let C=null,cur='08-aura',at=-1,ice=0,iceT=0,name='',tap=-9,dr={x:0,y:0,vx:0,vy:0,on:0,t:0},ptr=[.3,.3],lp=[.3,.3],pose=null,last='';
/* the phone: x,y share of the screen, turn. It comes up at 4, stays beside the card for 5 and 6, leaves by 7 */
const PH={d:[[.14,1.15,0,18],[.14,0,0,0],[-.005,0,13,0],[-.005,0,13,0],[-.005,1.15,0,-10]],m:[[0,1.1,0,14],[0,0,0,0],[0,1.1,0,-10],[0,1.1,0,-10],[0,1.1,0,-10]]};
let docked=0,phk='';const did=new Set;
const setFin=async k=>{cur=k;txt();paint(at);if(C){if(!calm)dr.vy=.32;await C.set(cur)}else $('.poster').src=OB.cardSrc(cur)};
const tick=m=>{if(did.has(m))return;did.add(m);$(`.todo [data-m=${m}]`).classList.add('ok');next();if(did.size===4)setTimeout(()=>ph.say('That’s a whole bank. Keep scrolling.','كده شفت البنك كله. كمّل نزول.'),3600)};
const next=()=>{const l=$$('.todo li'),n=l.find(x=>!x.classList.contains('ok'))||l[3];l.forEach(x=>x.classList.toggle('next',x===n))};
const ph=OB.phone($('#ph'),{get:()=>({name,cur,ice:iceT}),freeze:v=>{iceT=v;txt();ph.say(...(v?['Frozen. Nobody can use it.','اتجمّد. محدش يقدر يستخدمه.']:['Thawed. Go spend.','فكّ. ادفع براحتك.']))},finish:setFin,done:tick});
$$('.todo button').forEach(b=>b.onclick=()=>{if(b.dataset.v==='send')ph.prefill(0,750);ph.go(b.dataset.v)});next();
const label=k=>{const c=OB.CARDS.find(c=>c[0]===k);return t(c[1],c[2])};
const paint=i=>{const[g,x]=i>=7?FIN[cur]:G[i];root.style.setProperty('--g',g);root.style.setProperty('--t',x);root.style.setProperty('--dot',/^#[EF]/.test(x)?'#8CC6F5':'#005EA7')};
const txt=()=>{$('#fin').textContent=t(`Seven of them. This one is ${label(cur)}.`,`سبعة. اللي في إيدك دلوقتي ${label(cur)}.`);
 const z=iceT;$('#fh').textContent=z?t('Frozen solid.','اتجمّد.'):t('Lost it? Freeze it.','ضاع؟ جمّده.');$('#fp').textContent=z?t('Nobody can spend with it. Not even you. Slide back when it turns up in the other jeans.','محدش يقدر يدفع بيه، ولا حتى انت. رجّعه لما تلاقيه في البنطلون التاني.'):t('One slide in the app and the card stops working. No call, no hold music.','حركة واحدة في التطبيق والكارت يقف. من غير مكالمة ولا موسيقى انتظار.');$('#ice span').textContent=z?t('Slide to thaw','فكّ التجميد'):t('Slide to freeze','جمّد الكارت');$('#ice').setAttribute('aria-checked',!!z);
 const n=$('#nm');n.placeholder=t('Your name','اسمك');
 $$('.fins button').forEach(b=>{b.textContent=label(b.dataset.k);b.setAttribute('aria-pressed',b.dataset.k===cur)});ph.sync();
 if(C){C.back(t('Nothing to see here.|It’s all in the app.','مفيش حاجة هنا.|كله في التطبيق.'));C.name(name||t('Your name','اسمك'))}};
OB.CARDS.forEach(c=>{const b=document.createElement('button');b.type='button';b.dataset.k=c[0];b.onclick=()=>setFin(c[0]);$('.fins').append(b)});
$('#nm').oninput=e=>{name=e.target.value.trim();C&&C.name(name||t('Your name','اسمك'));ph.sync();ph.view==='home'&&ph.render()};
$('#cta').onclick=$('#take').onclick=()=>{OB.open(cur);const f=$('dialog.oa form').elements['name'];if(name){f.value=name;f.dispatchEvent(new Event('input'))}};
/* freeze: tap or slide */
{const b=$('#ice');let x0=null,moved=0;const flip=v=>{iceT=v;txt()};b.onclick=()=>{if(moved){moved=0;return}flip(iceT?0:1)};b.onpointerdown=e=>{x0=e.clientX;moved=0;b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(x0===null)return;const d=(e.clientX-x0)*(root.dir==='rtl'?-1:1);if(Math.abs(d)>50&&!moved&&(d>0)===!iceT){moved=1;flip(iceT?0:1)}};b.onpointerup=b.onpointercancel=()=>x0=null}
/* pay */
const BUY=[['Koshary, Downtown','كشري، وسط البلد',85],['Metro, three rides','مترو، 3 تذاكر',45],['Bookshop, Zamalek','مكتبة، الزمالك',240],['Pharmacy','صيدلية',130],['Two teas, one regret','اتنين شاي وندم',60]];let bn=0;
$('#pay').onclick=()=>{tap=performance.now();const r=$('.rip');r.classList.remove('go');void r.offsetWidth;setTimeout(()=>r.classList.add('go'),calm?0:260);const b=BUY[bn++%BUY.length],li=document.createElement('li');li.innerHTML=`<span data-ar="${b[1]}">${b[0]}</span><b class="num">${b[2]}</b>`;OB.i18n(li);setTimeout(()=>{if(!ph.buy(...b)){li.lastChild.textContent=t('Declined','اترفضت')}$('#slip').prepend(li);while($('#slip').children.length>6)$('#slip').lastChild.remove()},calm?0:420)};
$$('.rail a').forEach(a=>a.onclick=e=>{e.preventDefault();const s=$(a.getAttribute('href'));OB.scrollTo(s.offsetTop+(s.offsetHeight-innerHeight)/2)});
/* drag to turn */
const hit=e=>{if(!C||!pose||docked||e.target.closest('button,a,input,dialog,.sw,.ph'))return false;const x=(pose[0]+.5)*innerWidth,y=(.5-pose[1])*innerHeight,w=pose[2]*innerWidth/2;return Math.abs(e.clientX-x)<w*1.05&&Math.abs(e.clientY-y)<w*.75};
let pt=0;let px,py;addEventListener('pointerdown',e=>{if(e.button||!hit(e))return;dr.on=1;px=e.clientX;py=e.clientY;if(e.pointerType==='mouse'){e.preventDefault();document.activeElement?.blur?.();document.body.classList.add('grab')}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr=[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];if(!dr.on)document.body.classList.toggle('over',hit(e))}if(!dr.on)return;const k=5.2/Math.max(420,pose[2]*innerWidth);dr.vy=(e.clientX-px)*k;dr.vx=e.pointerType==='mouse'?(e.clientY-py)*k:0;dr.y+=dr.vy;dr.x=clamp(dr.x+dr.vx,-1.5,1.5);px=e.clientX;py=e.clientY;dr.t=performance.now()});
const up=()=>{if(dr.on){dr.on=0;dr.t=performance.now();document.body.classList.remove('grab')}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
/* scroll position to station */
const where=y=>{const m=S.map(s=>s.offsetTop+(s.offsetHeight-innerHeight)/2);m[0]=0;m[7]=root.scrollHeight-innerHeight;if(y<=m[0])return 0;for(let i=0;i<7;i++)if(y<m[i+1])return i+map((y-m[i])/(m[i+1]-m[i]),.2,.8);return 7};
/* phone placement, in screen pixels. Returns where the card slot is when the phone is at rest */
let phx=null;const fit=()=>{const W=innerWidth,H=innerHeight,m=W<=760,top=m?(H<=700?118:150):26,bot=m?66:78,k=Math.min((H-top-bot)/810,m?W*.86/390:W*.3/390,1.08);return{m,k,cy:(top-bot)/2}};
const phone=(w,kk)=>{const{m,k,cy}=fit(),A=PH[m?'m':'d'],on=w>3.02&&w<6.98,rtl=root.dir==='rtl'?-1:1;ph.k=k;ph.live=Math.abs(w-4)<.5;ph.el.classList.toggle('on',on);ph.el.inert=!on;ph.el.classList.toggle('wait',!!C&&w<4&&!docked);if(!on){phx=null;return}
 const u=clamp(w-3,0,4),a=Math.min(3,Math.floor(u)),f=OB.ease(u-a),q=A[a].map((v,i)=>lerp(v,A[a+1][i],f));q[0]*=rtl;q[2]*=rtl;phx=phx?phx.map((v,i)=>lerp(v,q[i],kk)):q;const s=`perspective(1800px) translate3d(${(phx[0]*innerWidth).toFixed(2)}px,${(phx[1]*innerHeight+cy).toFixed(2)}px,0) rotateY(${phx[2].toFixed(2)}deg) rotateX(${phx[3].toFixed(2)}deg) scale(${k.toFixed(4)})`;if(s!==phk)ph.el.style.transform=phk=s};
const calls=$$('.call'),paths=$$('#lines path'),PT=[[.158,.4],[.283,.535],[.86,.32]];
OB.frame((now,y)=>{const dt=Math.min(.12,(now-pt)/1000||.016),K=r=>calm?1:1-Math.exp(-r*dt);pt=now;const w=where(y),i=Math.round(w);if(i!==at){at=i;paint(i);$$('.rail a').forEach((a,k)=>k+1===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));document.body.classList.toggle('at-end',i===7);if(i===6){if(ph.view!=='card')ph.auto('card')}else if((i===4||i===5)&&ph.view!=='home')ph.auto('home');if(i>=7&&iceT){iceT=0;txt()}}
 phone(w,K(12));
 if(!C||C.st.lost){if(!C)$('.poster').style.opacity=clamp(1-w*2.5);calls.forEach(c=>c.classList.toggle('on',Math.abs(w-1)<.12));return}const mob=innerWidth<=760,A=P[mob?'m':'d'],H=innerHeight,a=Math.min(6,Math.floor(w)),f=OB.ease(w-a),rtl=root.dir==='rtl'?-1:1;
 if(!mob){A[7][3]=Math.min(.38,(H-400)/H*.8);A[7][1]=.5-((H-365)/2+14)/H}
 {const F=fit(),s=ph.slot;A[4][0]=PH[mob?'m':'d'][1][0];A[4][1]=-(F.cy+s[1]*F.k)/H;A[4][2]=s[2]*F.k/innerWidth;}
 let q=A[a].map((v,k)=>lerp(k===2?Math.min(v,A[a][3]*innerHeight/innerWidth*1.585):v,k===2?Math.min(A[a+1][2],A[a+1][3]*innerHeight/innerWidth*1.585):A[a+1][k],f));if(w>1)q[0]*=rtl;if(rtl<0&&w<1&&!mob){const h=1-f;q[5]*=lerp(1,-1,h);q[2]*=1-.14*h}
 const sway=calm?0:Math.max(0,1-Math.abs(w-0)*2)+(w>6.2?1:0);q[4]+=Math.sin(now/1700)*.035*sway;q[5]+=Math.sin(now/2300)*.09*sway;
 if(!pose){pose=q.slice();if(!calm&&y<9&&w===0){pose[1]+=.95;pose[5]-=3.4;pose[3]-=.5;dr.t=now}}else for(let k=0;k<7;k++)pose[k]=lerp(pose[k],q[k],K(k===3||k===4?9:10));
 if(!dr.on){const z=dt*60;dr.y+=dr.vy*z;dr.x+=dr.vx*z;dr.vy*=.95**z;dr.vx*=.9**z;if(now-dr.t>1300||Math.abs(w-Math.round(w))>.1){const h=Math.round((dr.y+dr.vy*18)/TAU)*TAU;dr.y=lerp(dr.y,h,K(4));dr.x=lerp(dr.x,0,K(4))}}
 /* docking: once the live card sits in the slot, the app's own card takes over */{const near=w===4&&Math.abs(pose[0]-q[0])<.0012&&Math.abs(pose[1]-q[1])<.0012&&Math.abs(pose[5])<.012;if(w===4){dr.x=lerp(dr.x,0,K(12));dr.y=lerp(dr.y,Math.round(dr.y/TAU)*TAU,K(12))}if(!docked&&near&&Math.abs(dr.y%TAU)<.02){docked=1;ph.invite(1);st.classList.remove('free');st.classList.add('dock')}else if(docked&&w!==4){docked=0;ph.invite(0);if(ph.view!=='home'&&at!==6)ph.auto('home',false);st.classList.add('free');st.classList.remove('dock')}}
 const T=(now-tap)/900,k=T>=0&&T<1?Math.sin(Math.PI*OB.ease(T)):0;ice=Math.abs(iceT-ice)<.004?iceT:lerp(ice,iceT,K(4.4));for(const j of[0,1])lp[j]=lerp(lp[j],ptr[j],K(5));
 const s=C.st,W=pose[2]*s.vw/C.W,v=[pose[0]*s.vw,(pose[1]-k*.07)*s.vh,k*5,pose[4]+dr.x-k*.42,pose[5]+dr.y,pose[6],W],key=[...v,ice,...lp,C.id].map(n=>n.toFixed?n.toFixed(4):n).join();
 if(key!==last||s.dirty){last=key;C.shade=(at===3?.6:.34)*(1-.85*clamp(1-Math.abs(w-2)*2))*(1-clamp(1-Math.abs(w-4)*2.5));C.ice(ice);C.light(...lp);C.pose(...v);s.draw()}
 /* call-outs stay pinned to the card while it turns */
 const on=Math.abs(w-1)<.12;calls.forEach((c,n)=>{const[X,Y,nz]=C.at(...PT[n]),vis=on&&nz>.12;c.classList.toggle('on',vis);const p=paths[n];p.style.opacity=vis?1:0;if(!vis)return;const r=c.getBoundingClientRect(),h=c.firstElementChild,hr=(c._r??=document.createRange());hr.selectNodeContents(h);const tr=hr.getBoundingClientRect();let d;if(mob){const low=r.top>Y,bx=clamp(X,tr.left+4,tr.right-4);d=`M${bx} ${low?r.top-6:r.bottom+6}L${X} ${Y}`}else{const L=tr.right<X,bx=L?tr.right+12:tr.left-12,by=tr.top+tr.height/2;d=`M${bx} ${by}H${lerp(bx,X,n===1?.8:.42)}L${X} ${Y}`}p.setAttribute('d',d+'m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0')});
 if(k>0){const[X,Y]=C.at(.5,.1);$('.rip').style.transform=`translate(${X}px,${Y}px)`}});
OB.onLang(()=>{ph.render();txt()});ph.render();txt();
if(OBLive.ok)try{C=await OBLive.card($('#cv'),cur);$('.poster').style.opacity='';txt();requestAnimationFrame(()=>requestAnimationFrame(()=>st.classList.add('on')));const idle=self.requestIdleCallback||setTimeout;idle(()=>{for(const c of OB.CARDS)if(!document.querySelector(`script[src$="${c[0]}.js"]`)){const l=document.createElement('script');l.src=`assets/live/${c[0]}.js`;l.async=true;document.head.append(l)}})}catch(e){console.error(e)}};
