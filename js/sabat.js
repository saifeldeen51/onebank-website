OB.page=()=>{
const {$,$$}=OB,bk=$('.basket'),img=$('img',bk),tag=$('.tag'),fl=$$('[data-f]'),btn=$$('.lift button'),disp=$('.disp');
const items=new Map;let ang=0,va=0,ly=scrollY,drop=OB.calm?1:0,bump=0,cur='';
btn.forEach(b=>b.onclick=()=>{const e=document.getElementById(b.dataset.to);OB.scrollTo(b.dataset.to==='fG'?Math.min(e.offsetTop+e.offsetHeight-innerHeight,document.documentElement.scrollHeight):b.dataset.to==='fR'?0:e.offsetTop+(e.offsetHeight-innerHeight)/2,{duration:2.2})});
const street=$('#fG');
OB.frame((t,y)=>{
 const v=OB.clamp(y-ly,-90,90);ly=y;drop=OB.lerp(drop,1,.035);
 va+=(-ang*.012)-va*.045+v*.0065*(1+Math.sin(t/700)*.5)+Math.sin(t/900)*.0035;ang=OB.clamp(ang+va,-15,15);bump*=.86;
 const mob=innerWidth<861,h=bk.offsetHeight,base=mob?innerHeight*OB.lerp(.7,.27,OB.ease(OB.clamp(y/(innerHeight*.8),0,1)))-h*.955:-h*.035,r=street.getBoundingClientRect();
 /* the basket hangs in the window until it meets the pavement, then stays there */
 const shop=$('.shop').getBoundingClientRect(),land=shop.bottom-shop.height*(mob?.17:.14)-h*.955,yy=Math.min(base+(1-drop)*-h+bump,Math.max(land,-h*1.5));
 const down=yy<base-2&&drop>.98;if(down)ang*=.9;
 bk.style.transform=`translate3d(0,${yy}px,0) rotate(${OB.calm?0:ang}deg)`;
 let k='R';for(const s of fl)if(s.getBoundingClientRect().top<innerHeight*.55)k=s.dataset.f;
 if(k!==cur){cur=k;disp.textContent=k;btn.forEach(b=>{b.classList.toggle('on',b.textContent===k);b.textContent===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})}
});
const ICON={send:'send',split:'split',save:'save',chair:'branchless',lantern:'rewards'};
const paint=()=>{const ul=$('.rec ul');ul.innerHTML='';if(!items.size){const li=document.createElement('li');li.textContent=OB.t('Nothing yet. Go back up and pick something.','لسه فاضي. اطلع تاني واختار حاجة.');ul.append(li)}for(const b of items.values()){const li=document.createElement('li');li.textContent=OB.t(b.dataset.en,b.dataset.arr);ul.append(li)}
 $('span',tag).textContent=OB.t(`${items.size} in the basket`,`${items.size} في السبت`);tag.classList.toggle('on',items.size>0);$$('.put').forEach(b=>{const on=items.has(b.dataset.k);b.classList.toggle('in',on);b.setAttribute('aria-pressed',on);b.innerHTML=on?OB.t('Take it out','طلّعها'):OB.t('Put it in the basket<i></i>','حطها في السبت<i></i>')})};
$$('.put').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(items.delete(k))return paint();items.set(k,b);
 const f=new Image;f.className='fly';f.src=`assets/seq/icon-${ICON[k]}/000.webp`;const a=b.closest('section').querySelector('.bal').getBoundingClientRect(),z=img.getBoundingClientRect(),x0=a.left+a.width/2-60,y0=a.top+a.height*.42-60,x1=z.left+z.width/2-60,y1=z.top+z.height*.72-60;document.body.append(f);
 const an=f.animate([{transform:`translate(${x0}px,${y0}px) scale(1.1)`,opacity:0},{opacity:1,offset:.12},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-130}px) scale(1.2) rotate(${x1>x0?40:-40}deg)`,offset:.5,easing:'cubic-bezier(.5,0,.9,.5)'},{transform:`translate(${x1}px,${y1}px) scale(.45) rotate(${x1>x0?120:-120}deg)`,opacity:1}],{duration:OB.calm?1:900,easing:'cubic-bezier(.2,.6,.4,1)'});f.style.top=f.style.left=0;
 an.onfinish=()=>{f.remove();bump=26;va+=(x1>x0?1:-1)*.7;paint()}});
OB.onLang(paint);
};
