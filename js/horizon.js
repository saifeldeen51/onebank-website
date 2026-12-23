OB.page=()=>{
const O=OB,{$,$$,t}=O,W=$$('.wo'),T=$$('.t'),P=$$('.p'),D=$$('.pg button'),sec=$('#worlds');let cur=-1;
const tall=()=>innerHeight>innerWidth;
O.frame(()=>{const r=sec.getBoundingClientRect();if(r.bottom<0)return;const p=O.clamp(-r.top/(r.height-innerHeight))*2.6;
 for(const i of[1,2]){const k=O.ease(O.clamp((p-(i-1)*1.15-.25)/.8));W[i].style.setProperty('--c',(1-k)*100+'%');W[i].style.setProperty('--y',(1-k)*16+'%')}
 const n=p>1.8?2:p>.65?1:0;if(n!==cur){cur=n;T.forEach((x,i)=>x.classList.toggle('on',i===n));P.forEach((x,i)=>x.classList.toggle('on',i===n));D.forEach((x,i)=>i===n?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))}});
D.forEach((b,i)=>b.onclick=()=>O.scrollTo(sec.offsetTop+(sec.offsetHeight-innerHeight)*[0,.46,1][i]));
$$('[data-tip]').forEach((b,i)=>b.onclick=()=>O.scrollTo($('#do')));
let jar=6400;const paint=()=>{$('#jar').textContent=O.fmt(jar);$('#jbar').style.width=jar/100+'%'};paint();
$$('[data-add]').forEach(b=>b.onclick=()=>{jar=jar>=10000?6400:Math.min(10000,jar+ +b.dataset.add);paint()});
let ice=false;const fz=()=>{$('#fz').setAttribute('aria-pressed',ice);$('#fz').textContent=ice?t('Unfreeze','فكّ الكارت'):t('Freeze card','جمّد الكارت');$('#cs').textContent=ice?t('Frozen','متجمّد'):t('Active','شغّال')};$('#fz').onclick=()=>{ice=!ice;fz()};
let c=0;const tb=$('.tabs'),im=$('#cimg');O.CARDS.forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.onclick=()=>{c=i;card(1);b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})};tb.append(b)});
const card=an=>{const k=O.CARDS[c];im.src=O.cardSrc(k[0]);im.alt=t(k[1],k[2]);$('#cname').textContent=t(k[1],k[2]).split(' ')[0];$('#cbtn').dataset.open=k[0];$$('button',tb).forEach((b,i)=>{b.textContent=t(O.CARDS[i][1],O.CARDS[i][2]);b.setAttribute('aria-selected',i===c)});if(an){im.classList.remove('in');void im.offsetWidth;im.classList.add('in')}};
O.onLang(()=>{card();fz()});
};
