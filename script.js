/* config.js na ho ya usme galti ho, tab bhi site aur WhatsApp button chalein */
const CFG=Object.assign({WHATSAPP_NUMBER:'',INSTAGRAM_ID:'',SCRIPT_URL:'',SITE_URL:''},typeof CONFIG==='undefined'?{}:CONFIG);
Object.keys(CFG).forEach(k=>CFG[k]=String(CFG[k]).trim());
if(CFG.SITE_URL&&!/^[a-z]+:\/\//i.test(CFG.SITE_URL))CFG.SITE_URL='https://'+CFG.SITE_URL; /* https:// bhool gaye ho to */
const $=id=>document.getElementById(id);
/* key, icon, name, colour1, colour2, falling icons, suggestions, shayari */
const O=[
['newyear','🎆','New Year','#ffcf5c','#ff5d8f',['🎈','✨','🎊'],['Naya saal aapke jeevan mein nayi khushiyan aur nayi unchaiyan laaye.','2027 ka har din aapke liye ek nayi muskaan lekar aaye.','Beete saal ki achhi yaadein saath rahein aur naya saal aur bhi behtar ho.'],'Naya savera, nayi kiran ke saath,\nKhushiyon ki ho har din barsaat,\nDua hai meri is naye saal mein,\nKabhi na chhoote hamara saath.'],
['birthday','🎂','Birthday','#ffd166','#b76bff',['🎂','🎈','🎁'],['Janamdin mubarak! Aapka har sapna poora ho.','Ek aur saal, aur bhi shandaar aap. Happy Birthday!','Lambi umar, achhi sehat aur dher saari khushiyan milein.'],'Phoolon si mehke zindagi tumhari,\nTaaron si chamke duniya saari,\nJanamdin par bas yahi dua hai,\nHar khushi ho jaaye tumhari.'],
['sankranti','🪁','Sankranti','#ffd23f','#ff7b2e',['🪁','🌾','☀️'],['Til-gud ki mithaas aapke jeevan mein bani rahe.','Aapki safalta patang ki tarah ooncha ude.','Makar Sankranti aapke ghar sukh aur samriddhi laaye.'],'Til ki khushboo, gud ki mithaas,\nPatang udegi chhookar aakash,\nSankranti laaye khushiyan itni,\nHar din lage koi tyohar khaas.'],
['republic','🇮🇳','26 January','#ff9933','#138808',['🇮🇳','🕊️','✨'],['Gantantra Diwas ki hardik shubhkamnayein. Jai Hind!','Desh ki shaan badhe, hum sab milkar aage badhein.','Aazadi aur ekta ka yeh jazba sada bana rahe.'],'Tirange ki shaan sada unchi rahe,\nHar dil mein desh ki jyot jali rahe,\nMil-jul kar aage badhe Hindustan,\nAman ki hawa yahan behti rahe.'],
['valentine','💝','Valentine','#ff8fb3','#e0245e',['❤️','🌹','💕'],['Happy Valentine\'s Day! Tum ho to har din khaas hai.','Meri har khushi ka raasta tum tak jaata hai.','Saath chalte rahein, hanste rahein, hamesha.'],'Dhadkan mein basi hai ek pyaari si baat,\nAchha lagta hai bas tumhara saath,\nWaqt chahe jitna bhi badal jaaye,\nThaame rahenge yun hi haath.'],
['holi','🎨','Holi','#ffe14d','#d63bff',['🎨','💦','🌸'],['Rangon se bhari ho aapki zindagi. Happy Holi!','Gujiya ki mithaas aur gulal ki bahaar mubarak ho.','Is Holi saare gile-shikve rangon mein dho dein.'],'Gulaal ud raha hai har gali mein,\nMithaas ghuli hai har boli mein,\nRang jaaye tumhari duniya saari,\nKhushiyan bhar jaayein jholi mein.'],
['eid','🌙','Eid','#9dffb0','#0f9d8a',['🌙','⭐','✨'],['Eid Mubarak! Aapke ghar mein barkat aur khushiyan hon.','Allah aapki har jaayaz dua qubool kare.','Sewaiyon si meethi ho aapki har subah. Eid Mubarak!'],'Chaand nikla to muskuraya jahaan,\nRoshan hue har ghar, har makaan,\nEid laaye aisi khushiyan saath,\nPoore hon dil ke saare armaan.'],
['anniversary','💍','Anniversary','#ffd9a0','#c2417a',['💐','💍','💞'],['Aapki jodi par pyaar aur vishwas sada bana rahe.','Saath ka yeh safar har saal aur khoobsurat ho.','Happy Anniversary! Dheron badhaiyan.'],'Saath aapka yun hi salaamat rahe,\nPyaar mein hardam sharaarat rahe,\nHar saal badhe rishte ki mithaas,\nGhar mein khushiyon ki imaarat rahe.'],
['other','🌈','Koi aur','#7fe7ff','#7b61ff',['🌟','🎈','✨'],['Is khaas mauke par dil se badhai!','Aap hamesha khush rahein aur aage badhte rahein.','Meri shubhkamnayein hamesha aapke saath hain.'],'Khushi ka mauka hai, muskurate rahiye,\nSapnon ke deepak jalaate rahiye,\nDua hai dil se is khaas din par,\nYun hi sabko hansaate rahiye.']];

/* 3 January 2027 ke baad site agle tyohar ke rang mein badal jaati hai */
const EVENTS=[['sankranti',2027,0,14],['republic',2027,0,26],['valentine',2027,1,14],['eid',2027,2,10],['holi',2027,2,22],['newyear',2028,0,1]];
const preview=location.hash==='#baad-mein';
const NY=new Date(2027,0,1),SWITCH=new Date(2027,0,3);
const now=()=>preview?new Date(2027,0,3,10):new Date();
let sel=0,mode=null,target=NY,entered=false;
const byKey=k=>O.findIndex(o=>o[0]===k);

function theme(i){const o=O[i];document.documentElement.style.setProperty('--a',o[3]);document.documentElement.style.setProperty('--b',o[4]);
 const d=$('drops');d.textContent='';if(!entered)return;for(let k=0;k<14;k++){const s=document.createElement('span');s.className='drop';s.textContent=o[5][k%3];s.style.cssText=`left:${Math.random()*96}vw;font-size:${16+Math.random()*18}px;animation-duration:${7+Math.random()*8}s;animation-delay:-${Math.random()*12}s`;d.appendChild(s)}}
function cards(list){$('hero').textContent='';list.forEach(([h,p])=>{const a=document.createElement('article');a.className='card';a.innerHTML='<h3></h3><p></p>';a.firstChild.textContent=h;a.lastChild.textContent=p;$('hero').appendChild(a)})}
function choose(i){sel=i;[...$('occ').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('customBox').hidden=O[i][0]!=='other';
 $('sugg').textContent='';O[i][6].forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>$('msg').value=t;$('sugg').appendChild(b)});theme(i)}
function hero(){const t=now();let ev=null;
 if(t>=SWITCH)ev=EVENTS.find(e=>t<new Date(e[1],e[2],e[3]+1));
 const m=ev?ev[0]:'base';if(m===mode)return;mode=m;
 if(ev){const i=byKey(ev[0]),o=O[i];target=new Date(ev[1],ev[2],ev[3]);
  $('heroTitle').textContent=o[1]+' '+(ev[0]==='newyear'?'New Year 2028':o[2]+' 2027');$('heroSub').textContent='Agla khaas mauka aa raha hai, abhi se wish taiyaar karo!';
  cards(o[6].map((s,k)=>[o[5][k]+' Shubhkamna',s]));choose(i)}
 else{target=NY;$('heroTitle').textContent='2027 ki Wishes';$('heroSub').textContent='Naya saal aapke liye safalta, sehat aur sukoon lekar aaye.';
  cards([['🌟 Safalta','2027 mein aapki har mehnat rang laaye aur har lakshya aapke kadmon mein ho.'],['💚 Sehat','Aap aur aapka parivaar poore saal swasth, khush aur urja se bhare rahein.'],['🏡 Khushiyan','Ghar mein hansi goonje, rishton mein mithaas badhe aur dil mein sukoon rahe.']]);theme(sel)}}
let was=null;
function tick(){hero();let d=Math.max(0,target-now());
 $('timerTitle').textContent=d===0?(mode==='base'?'🎉 2027 aa gaya! Happy New Year!':'🎉 Aaj hi hai wo khaas din!'):(mode==='base'?'⏳ New Year 2027 aane mein':'⏳ '+$('heroTitle').textContent+' aane mein');
 $('startClock').textContent=now()<NY?'⏳ 2027 aane mein '+Math.floor((NY-now())/864e5)+' din '+Math.floor((NY-now())/36e5%24)+' ghante '+Math.floor((NY-now())/6e4%60)+' minute':'🎉 2027 aa gaya!';
 $('clock').innerHTML=[[d/864e5,'Din'],[d/36e5%24,'Ghante'],[d/6e4%60,'Minute'],[d/1e3%60,'Second']].map(([v,l])=>'<div><b>'+String(Math.floor(v)).padStart(2,'0')+'</b>'+l+'</div>').join('');
 if(was>0&&d===0&&entered)celebrate(12000);was=d}

O.forEach((o,i)=>{const b=document.createElement('button');b.innerHTML='<span>'+o[1]+'</span>'+o[2];b.onclick=()=>{choose(i);const f=$(O[i][0]==='other'?'custom':'from');f.focus({preventScroll:true});f.scrollIntoView({behavior:'smooth',block:'center'});boom(innerWidth/2,innerHeight*.25)};$('occ').appendChild(b)});

/* wish */
function open_(id){$(id).hidden=false;document.body.style.overflow='hidden'}
function close_(){$('wishModal').hidden=$('testModal').hidden=true;document.body.style.overflow=''}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=close_);
addEventListener('keydown',e=>e.key==='Escape'&&close_());
$('make').onclick=()=>{if(!$('from').value.trim()){$('from').placeholder='Pehle apna naam likho 🙂';$('from').focus();$('from').scrollIntoView({block:'center'});return}
 $('sealed').hidden=false;$('card').hidden=true;open_('wishModal');$('balloon').focus()};
function wish(d){const o=O[d.s],from=d.f,to=d.t;
 const name=o[0]==='other'?(d.c||'Khaas Din'):o[2];
 const head=o[0]==='newyear'?'Happy New Year 2027':o[1]+' '+name+' ki Shubhkamnayein';
 const hello=(to?'Priya '+to+',\n':'')+from+' ki taraf se '+(to?'tumhe':'aapko')+' 2027 ki hardik shubhkamna! 🎉';
 $('wishHead').textContent=head;$('wishText').textContent=hello+'\n\n'+(d.m||o[6][0]);$('shayari').textContent=o[7];$('sign').textContent='— '+from+' 💛';
 $('sealed').hidden=true;$('card').hidden=false;
 celebrate(9000);[[.5,.3],[.15,.4],[.85,.4],[.3,.15],[.7,.15],[.5,.6]].forEach((p,k)=>setTimeout(()=>boom(W*p[0],H*p[1]),k*180))}
function share(d){const base=(CFG.SITE_URL||location.href).split('#')[0];
 const url=base+'#g='+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(d)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 $('wa').href='https://wa.me/?text='+encodeURIComponent('🎁 *Tumhare liye ek surprise gift hai!*\n\n'+d.f+' ne tumhare liye kuch bheja hai ✨\n👇 Kholne ke liye tap karo\n'+url);
 $('copy').dataset.t=url;
 $('linkNote').textContent=/^https?:\/\/(?!localhost|127\.|192\.168\.)/.test(url)?'':'⚠️ Site abhi online nahi hai, isliye yeh link dost ke phone par nahi khulega.'}
function readGift(){if(!location.hash.startsWith('#g='))return null;
 try{const b=atob(location.hash.slice(3).replace(/-/g,'+').replace(/_/g,'/'));
  const d=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))));
  if(!O[d.s]||!d.f)return null;const cut=(v,n)=>String(v||'').slice(0,n);
  return{s:+d.s,f:cut(d.f,30),t:cut(d.t,30),m:cut(d.m,300),c:cut(d.c,40)}}catch(e){return null}}
$('balloon').onclick=()=>{const d={s:sel,f:$('from').value.trim(),t:$('to').value.trim(),m:$('msg').value.trim(),c:$('custom').value.trim()};
 wish(d);share(d);$('shareBox').hidden=false;$('mine').hidden=true};
$('copy').onclick=async()=>{const b=$('copy');try{await navigator.clipboard.writeText(b.dataset.t);b.textContent='✅ Link copy ho gaya'}catch(e){$('linkNote').textContent=b.dataset.t;b.textContent='Neeche se link copy karein'}setTimeout(()=>b.textContent='🔗 Link copy karein',2500)};

/* dosti test */
let pair=0;
[...$('pair').children].forEach((b,i)=>b.onclick=()=>{pair=i;[...$('pair').children].forEach((x,j)=>x.setAttribute('aria-pressed',i===j));$('result').hidden=true});
$('testBtn').onclick=()=>{$('n1').value=$('from').value;$('n2').value=$('to').value;$('result').hidden=true;open_('testModal')};
const RES=[
[88,100,'🔥 Bahut hi accha!',['Aisi dosti kismat walon ko milti hai.','Do jism, ek dimaag. Jodi number one!','Tum dono ki dosti par to film ban sakti hai.']],
[60,87,'😊 Accha!',['Dosti pakki hai, bas ek chai aur saath peeni chahiye.','Nok-jhok bhi hai aur pyaar bhi. Badhiya!','Achhi jodi hai, ek trip plan kar hi lo.']],
[15,45,'😅 Kharab!',['Lagta hai kisi ne udhaar wapas nahi kiya. Party do aur sudhaaro!','Aaj sitare rooth gaye hain. Ek samosa khilao, phir test karo.','Reply late karte ho kya? Thoda time do dosti ko.']]];
const pick=a=>a[Math.random()*a.length|0];
$('run').onclick=()=>{const a=$('n1').value.trim(),b=$('n2').value.trim();$('result').hidden=false;
 if(!a||!b){$('score').textContent='✍️';$('verdict').textContent='Dono naam likho';$('line').textContent='';$('fill').style.width='0';return}
 const r=Math.random(),x=RES[r<.35?0:r<.8?1:2],s=x[0]+Math.floor(Math.random()*(x[1]-x[0]+1));
 $('score').textContent=s+'%';$('verdict').textContent=x[2];$('line').textContent=a+' aur '+b+': '+pick(x[3]);
 $('fill').style.width='0';void $('fill').offsetWidth;$('fill').style.width=s+'%';
 if(x!==RES[2]){celebrate(3000);boom(W/2,H*.25)}$('result').scrollIntoView({behavior:'smooth',block:'nearest'})};

/* 3D tilt */
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const c=e.target.closest?.('#hero .card');document.querySelectorAll('#hero .card').forEach(x=>x.style.transform='');
 if(c){const r=c.getBoundingClientRect();c.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*16}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*16}deg)`}});

/* effects */
const cv=$('fx'),c=cv.getContext('2d'),COL=['#ffcf5c','#ff5d8f','#5ce1ff','#8dff8a','#c08bff','#ff8a4c'];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,rockets=[],sparks=[],balloons=[],until=0,running=false,last=0;
const R=(a,b)=>a+Math.random()*(b-a),any=()=>COL[Math.random()*COL.length|0];
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
function boom(x,y){const col=any(),m=calm?20:70;for(let i=0;i<m;i++){const a=i/m*6.283,v=R(1,6);sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,col:Math.random()<.2?'#fff':col})}go()}
function celebrate(ms){until=performance.now()+ms;for(let i=0;i<(calm?6:18);i++)balloons.push({x:R(0,W),y:H+R(30,H),r:R(18,32),v:R(3,6),p:R(0,6),col:any()});go()}
function go(){if(!running){running=true;last=0;requestAnimationFrame(frame)}}
function frame(t){const k=last?Math.min((t-last)/16.7,3):1;last=t;c.clearRect(0,0,W,H);
 if(t<until&&Math.random()<(calm?.02:.08)*k)rockets.push({x:R(W*.1,W*.9),y:H,ty:R(H*.1,H*.5),col:any()});
 rockets=rockets.filter(r=>{r.y-=11*k;c.strokeStyle=r.col;c.lineWidth=3;c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x,r.y+24);c.stroke();if(r.y<=r.ty){boom(r.x,r.y);return false}return true});
 sparks=sparks.filter(s=>{s.x+=s.vx*k;s.y+=s.vy*k;s.vy+=.06*k;s.vx*=.98;s.life-=.014*k;if(s.life<=0)return false;c.globalAlpha=s.life;c.strokeStyle=s.col;c.lineWidth=2.5;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*3,s.y-s.vy*3);c.stroke();return true});
 c.globalAlpha=.92;
 balloons=balloons.filter(b=>{b.y-=b.v*k;b.p+=.03*k;const x=b.x+Math.sin(b.p)*14,y=b.y,r=b.r;
  c.strokeStyle='#ffffff77';c.lineWidth=1;c.beginPath();c.moveTo(x,y+r*1.25);c.quadraticCurveTo(x+10,y+r*2,x,y+r*3);c.stroke();
  c.fillStyle=b.col;c.beginPath();c.ellipse(x,y,r,r*1.25,0,0,6.3);c.fill();
  c.beginPath();c.moveTo(x,y+r*1.2);c.lineTo(x-5,y+r*1.45);c.lineTo(x+5,y+r*1.45);c.fill();
  c.fillStyle='#ffffff66';c.beginPath();c.ellipse(x-r*.35,y-r*.45,r*.2,r*.35,.5,0,6.3);c.fill();
  return y>-r*4});
 c.globalAlpha=1;
 if(t<until||rockets.length||sparks.length||balloons.length)requestAnimationFrame(frame);else running=false}

/* flow */
function show(id){['start','gift','party','site'].forEach(s=>$(s).hidden=s!==id);scrollTo(0,0)}
function enter(){entered=true;show('site');theme(sel);until=performance.now()+1500}
$('startBtn').onclick=()=>{show('party');celebrate(6000);boom(W/2,H*.3);boom(W*.2,H*.45);boom(W*.8,H*.45);
 setTimeout(()=>{$('loadBox').hidden=false;void $('load').offsetWidth;$('load').classList.add('on')},3500);
 setTimeout(enter,5500)};
choose(0);tick();setInterval(tick,1000);

/* gift link */
const gift=readGift();
if(gift){show('gift');choose(gift.s)}
$('giftBox').onclick=()=>{open_('wishModal');wish(gift);$('shareBox').hidden=true;$('mine').hidden=false};
$('mine').onclick=()=>{close_();history.replaceState(null,'',location.pathname+location.search);enter()};
addEventListener('hashchange',()=>location.hash.startsWith('#g=')&&location.reload());

/* feedback, open counter, owner */
const api=body=>fetch(CFG.SCRIPT_URL,{method:'POST',body:JSON.stringify(body)}).then(r=>r.json());
if(CFG.SCRIPT_URL)api({type:'open'}).catch(()=>{});
const fbMsg=()=>'TUMHARADOST feedback'+($('fbName').value.trim()?' ('+$('fbName').value.trim()+')':'')+': '+$('fbText').value.trim();
const num=CFG.WHATSAPP_NUMBER.replace(/\D/g,''),ig=CFG.INSTAGRAM_ID.replace('@','').trim();
const copyText=t=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>true,()=>false):Promise.resolve(false);
const viaWa=()=>location.href='https://wa.me/'+num+'?text='+encodeURIComponent(fbMsg());
const viaIg=()=>{copyText(fbMsg()).then(ok=>{$('fbNote').textContent=ok?'Feedback copy ho gaya, Instagram chat mein paste karke send karein.':'Instagram khul raha hai, apna feedback wahan likhein.';setTimeout(()=>location.href='https://ig.me/m/'+encodeURIComponent(ig),900)})};
const filled=()=>{if($('fbText').value.trim())return true;$('fbNote').textContent='Pehle feedback likho 🙂';$('fbText').focus();return false};
if(num){$('fbWa').hidden=false;$('fbWa').onclick=e=>{e.preventDefault();if(filled())viaWa()}}
if(ig){$('fbIg').hidden=false;$('fbIg').onclick=e=>{e.preventDefault();if(filled())viaIg()}}
$('fbSend').onclick=async()=>{const note=$('fbNote');if(!filled())return;
 /* SCRIPT_URL nahi hai to seedha WhatsApp / Instagram */
 if(!CFG.SCRIPT_URL){if(num)viaWa();else if(ig)viaIg();else note.textContent='Feedback abhi chalu nahi hai: config.js mein WhatsApp number ya Instagram ID daalein.';return}
 $('fbSend').disabled=true;note.textContent='Bhej rahe hain…';
 try{const r=await api({type:'feedback',name:$('fbName').value.trim(),text:$('fbText').value.trim()});if(!r.ok)throw 0;note.textContent='✅ Shukriya! Aapka feedback pahunch gaya.';$('fbText').value=''}
 catch(e){note.textContent=num||ig?'❌ Nahi gaya. Neeche WhatsApp ya Instagram button se bhejein.':'❌ Nahi gaya. Dobara try karein.'}
 $('fbSend').disabled=false};

/* Instagram: phone ka share menu, warna link copy karke Instagram */
$('igShare').onclick=async()=>{const url=$('copy').dataset.t,note=$('linkNote');
 if(navigator.share){try{await navigator.share({title:'Tumhare liye ek surprise gift hai! 🎁',text:'Tumhare liye ek surprise gift hai! 🎁',url});return}catch(e){if(e.name==='AbortError')return}}
 const ok=await copyText(url);note.textContent=ok?'✅ Link copy ho gaya. Instagram chat mein paste karke bhejein.':'Yeh link copy karke Instagram par bhejein: '+url;
 if(ok)setTimeout(()=>location.href='https://www.instagram.com/direct/inbox/',1200)};

/* pehli screen ki sajawat */
document.querySelectorAll('.floaters').forEach(box=>{for(let k=0;k<18;k++){const e=document.createElement('span');e.textContent=['🎈','✨','🎊','🎁','⭐','🎆','💛'][k%7];
 e.style.cssText=`left:${(k*5.6+Math.random()*4)%94}%;font-size:${22+Math.random()*30}px;animation-duration:${6+Math.random()*7}s;animation-delay:-${Math.random()*12}s`;box.appendChild(e)}});
const startShow=()=>{if($('start').hidden&&$('gift').hidden)return;if(!calm&&!document.hidden)boom(R(W*.08,W*.92),R(H*.06,H*.45))};
startShow();setInterval(startShow,1100);

$('ownerBtn').onclick=()=>$('owner').hidden=!$('owner').hidden;
$('pinGo').onclick=async()=>{const c=$('count');if(!CFG.SCRIPT_URL){c.textContent='Pehle config.js mein SCRIPT_URL daalo.';return}
 c.textContent='Dekh rahe hain…';
 try{const r=await api({type:'stats',password:$('pin').value});c.textContent=r.ok?'👁️ Link '+r.opens+' baar khuli | 💬 '+r.feedback+' feedback':'Password galat hai.'}
 catch(e){c.textContent='Connect nahi ho paya.'}};