const $=id=>document.getElementById(id),list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)],safe=t=>String(t).replace(/[<>&"']/g,'');
const cream='#fff4cc',ink='#552e26',gold='#ffcc31',aqua='#59d5e4',red='#ff6350',green='#87d847',white='#fffef0';
function svg(body,w=64,view='0 0 100 100',sw=4){return '<svg width="'+w+'" height="'+w+'" viewBox="'+view+'" stroke="'+ink+'" stroke-width="'+sw+'" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+body+'</svg>'}
function el(x,y,r,c,h=r,b=''){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" '+b+'/>'}
function p(d,c='none',b=''){return '<path d="'+d+'" fill="'+c+'" '+b+'/>'}
function box(x,y,w,h,r,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
function g(t,b){return '<g transform="'+t+'">'+b+'</g>'}
const no='stroke="none"',shine=(x,y,w=6)=>el(x,y,w,'#ffffffbd',3,no),eye=(x,y)=>el(x,y,4,ink,6,no)+el(x-1,y-2,1.6,white,1.6,no),star=p('M50 6L64 32L94 37L72 59L77 91L50 77L22 91L27 59L6 37L36 32Z',gold)+p('M27 43L41 40L50 22','none','stroke="#fff398" stroke-width="6"'),tiny=g('translate(32 31) scale(.36)',star);
const hats=['',p('M19 35 Q15 6 47 6 Q76 6 77 33Z','#4194dd')+p('M20 28 Q49 16 79 26 Q89 30 79 35 Q47 28 20 36Z','#2962aa')+g('translate(36 4) scale(.23)',star),p('M26 32Q24 7 48 8Q70 7 70 31',gold)+box(24,22,48,9,3,red)+el(47,32,41,'#ffdd62',7),p('M23 34L17 8L36 19L48 2L60 19L79 8L72 34Z',gold)+el(48,22,5,red),p('M50 20 Q18 -14 22 22 Q17 49 50 27 Q83 49 77 18 Q80 -11 50 20','#ff6599')+el(50,23,9,'#ffacb4'),p('M20 34Q17 8 54 5L82 21Q62 16 66 34Z','#c18afa')+el(81,22,7,white)+box(17,25,58,12,5,white),p('M28 30L24 4H69L66 30Z','#52456d')+box(25,19,42,10,2,red)+box(13,28,67,8,4,'#735792')];
function buddy(w=66,level=0){
return svg((level>1?g('translate(27 -8) scale(.46)',star):'')+el(50,87,34,'#582a2030',7,no)+el(33,80,10,gold,6)+el(67,80,10,gold,6)+p('M46 33 Q10 4 9 38 Q3 70 34 54M54 33Q90 4 91 38Q97 70 66 54',level?'#67ddcd':'#8ddaff')+el(50,55,38,level?'#8de9d1':'#9ceaff',30)+el(50,62,30,white,21,no)+eye(35,53)+eye(65,53)+p('M44 60L50 57L56 60L50 65Z',gold)+el(26,63,5,'#ffaea3',3,no)+el(74,63,5,'#ffaea3',3,no)+shine(37,35),w)
}
function animal(w=122,col='#e9873a',hat=1,shirt='#20b9ad',kind=0){
let ears=kind==1?el(29,28,10,col,23)+el(68,28,10,col,23)+el(29,27,5,'#f9a797',15,no)+el(68,27,5,'#f9a797',15,no):[21,73].map(x=>el(x,31,12,col,14)+el(x,31,7,'#ffa697',8,no)).join('')
return svg(el(57,107,43,'#481d2436',8,no)+(kind?'':p('M59 98C108 119 132 52 97 45C72 40 72 79 96 72Q88 88 61 77Z',col)+p('M86 54Q105 42 110 70Q109 85 99 88Q110 63 86 54',cream,no))+el(34,103,12,col,7)+el(64,103,12,col,7)+el(24,87,8,col,10)+el(73,87,8,col,10)+box(25,64,47,36,15,shirt)+p('M29 78L63 99','none','stroke="#783b22" stroke-width="7"')+box(48,84,24,16,4,'#ce7132')+p('M50 86L60 93L70 86',gold)+p('M25 71Q17 86 27 86L35 79Q55 88 71 75L69 68Z',red)+ears+p('M12 53Q10 23 46 22Q82 21 83 52Q96 77 48 78Q1 78 12 53',col)+p('M46 56Q28 33 16 55Q6 74 48 76Q89 75 80 55Q68 35 46 56',cream,no)+(!kind?p('M34 28L40 40L45 27L52 41L59 27','#a14b28',no):'')+eye(32,55)+eye(64,55)+el(22,64,5,'#ffa09b',3,no)+el(74,64,5,'#ffa09b',3,no)+el(48,60,4,ink,3,no)+p('M40 64Q44 70 48 64Q52 70 56 64','none','stroke-width="2.4"')+hats[hat],w,'-3 -4 124 124',2.8)}
const icons={
coin:el(50,52,40,'#ed8b17')+el(50,47,39,gold)+el(50,47,29,'#ffdf4f')+g('translate(24 21) scale(.52)',star)+shine(32,20),
map:g('rotate(-9 50 50)',p('M6 18L32 8L62 21L93 10V79L64 91L32 80L6 91Z',cream)+p('M32 9V79L63 91V22Z','#fadc85')+p('M11 32Q43 20 55 53T87 52','none','stroke="#58cbe6" stroke-width="10"')+p('M22 69Q15 46 42 55T73 33','none','stroke-dasharray="4 8"')+el(23,70,6,green)+p('M60 28L80 43M60 43L80 28','none','stroke="#e54131" stroke-width="8"')),
home:box(19,38,64,51,6,'#ffda77')+p('M5 48Q27 20 50 7Q78 23 96 48L87 54L50 27L13 55Z',red)+p('M35 89V67A15 15 0 0 1 65 67V89Z','#40c9b5')+el(55,74,3,gold)+el(50,39,7,cream),
bag:box(34,5,32,29,10,gold)+box(6,48,88,40,10,'#169fa5')+box(14,15,72,78,20,'#59d7cc')+box(22,51,56,37,10,'#fc9348')+p('M15 31Q47 46 85 31V49Q50 66 15 49Z','#199ba3')+box(42,42,16,22,4,gold)+shine(32,25,9),
mail:g('rotate(-9 50 50)',box(5,20,90,64,7,'#ffdf8d')+p('M8 80L50 43L92 80',cream)+p('M6 24L50 60L94 24Z',white)+el(51,54,14,red)+shine(47,48,4)),
news:g('rotate(7 50 50)',box(6,22,76,66,7,'#d99958')+box(16,10,78,78,6,cream)+box(25,21,59,12,2,red)+box(25,43,25,22,2,aqua)+p('M60 44H83M60 54H83M60 64H83M25 76H83')),
farm:p('M46 42Q33 3 65 5Q90 8 74 28Q109 27 84 50L52 56',green)+p('M10 91Q2 79 35 39Q54 21 72 47Q87 67 10 91Z','#ff8b22')+p('M30 49L42 58M50 74L45 67M18 67L25 73')+shine(48,42),
star,fish:p('M63 42Q94 9 93 21L83 50L93 80Q89 89 62 63M25 36Q43 5 61 24L58 39','#37bed0')+el(40,52,35,'#73e4f9',25)+p('M31 32Q14 55 34 74','#fff3be')+eye(18,50)+shine(50,39),
berry:p('M50 91Q-10 33 29 25Q50 20 71 25Q110 33 50 91Z','#ff5151')+p('M50 20Q27 1 21 16L37 28L25 37L46 33L57 44L60 32L80 33L66 21L80 8Q60 4 50 20',green)+shine(32,46)+p('M37 58V60M52 72V73M62 50V53M50 52V53','none','stroke="#fff895"'),
bud:p('M50 90V36M50 68Q5 70 6 27Q45 19 50 68M50 49Q46 6 94 10Q90 49 50 49',green),
music:p('M36 70V21L82 10V60H73V33L45 40V70Z',ink)+el(29,73,16,ink,12)+el(67,63,16,ink,12),
gift:box(12,37,76,55,5,red)+p('M47 35C-12 29 18 -16 50 24C79 -14 114 29 53 35Z',gold)+box(7,29,86,20,4,'#ff8872')+box(41,29,18,63,2,gold),
rug:el(50,55,47,'#ce4434',25)+el(50,55,39,gold,19)+el(50,55,33,'#ff7867',15)+g('translate(26 41) scale(.48 .28)',star),
chair:box(12,73,13,19,4,'#a65a30')+box(75,73,13,19,4,'#a65a30')+box(11,9,78,67,20,red)+box(18,17,64,50,14,'#ff977b')+box(11,50,78,31,10,red)+box(16,49,68,19,8,'#ffb47e')+box(4,42,18,34,8,red)+box(78,42,18,34,8,red)+g('translate(36 20) scale(.28)',star),
lamp:el(50,87,24,'#c57834',7)+box(45,37,10,47,3,gold)+p('M15 48L30 8H70L85 48Q50 62 15 48Z','#ffbc3c')+tiny,
plant:p('M40 88L24 55H76L64 88Z','#f6874c')+box(22,49,56,13,4,'#ffa768')+g('translate(13 -3) scale(.68 .58)',p('M50 90V36M50 68Q5 70 6 27Q45 19 50 68M50 49Q46 6 94 10Q90 49 50 49',green))+el(50,27,16,'#ff7c90')+el(50,27,7,gold),
cake:box(13,40,74,43,7,'#f7a561')+box(13,54,74,12,3,'#f7666e')+p('M9 38Q50 12 91 38Q94 69 70 47Q61 65 42 47Q16 68 9 38',white)+el(49,22,14,red)+shine(46,18),
chat:p('M27 72Q-3 65 8 31Q17 6 58 11Q104 14 91 58Q83 80 49 75L20 91Z',white)+el(35,43,4,ink)+el(64,43,4,ink)+p('M38 56Q50 69 61 56'),
};
function icon(k,w=60){return k=='pet'?buddy(w,stage()):svg(icons[k]||star,w)}

const names=['钟楼广场','晴帆湖','我的树屋','风车农场','奶油雪岭','月灯森林','晚霞乐园','云端邮局'],keys=['star','fish','home','farm','star','pet','gift','mail'];try{for(let id of ['1','2','free','current']){let name='pinepost.'+id,newName='pinepost.v6.'+id,old=localStorage.getItem(name);if(old&&!localStorage.getItem(newName))localStorage.setItem(newName,id==='current'?old.replace('pinepost.','pinepost.v6.'):old)}}catch{}
let key='pinepost.v6.1';try{let k=localStorage.getItem('pinepost.v6.current');if(['pinepost.v6.1','pinepost.v6.2','pinepost.v6.free'].includes(k))key=k}catch{}
let init={name:'栗栗',pet:'啾啾',gold:180,hat:1,shirts:0,hats:[0,1],bond:0,full:55,clean:65,last:Date.now(),seeds:[4,2],food:[1,1,0],fish:[0,0,0],farm:Array(6).fill(null),furn:[[0,605,586],[1,320,458],[2,179,488],[3,950,462]],owned:[0,1,2,3],flags:{},badges:[],title:-1,took:[],stamps:[],daily:'',tune:-1,sound:true,high:0,note:'',quiz:0};
let S=structuredClone(init),scene=0,X=603,Y=520,dx=X,dy=Y,scale=1,editing=false,selected=-1,tt,cleanup=()=>{},audio,step=0,ready=false;
try{Object.assign(S,JSON.parse(localStorage.getItem(key))||{})}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{toast('浏览器无法自动保存，请到头像里导出存档')}};
function fit(){scale=Math.min(innerWidth/1200,innerHeight/700);$('game').style.transform='translate(-50%,-50%) scale('+scale+')'}
onresize=fit;fit()
function toast(t){clearTimeout(tt);$('toast').textContent=t;tt=setTimeout(()=>$('toast').textContent='',2600)}
function tone(n,d=.3,v=.055,delay=0){if(!audio||!S.sound||!V()?.volume)return;v*=V().volume/100;let a=audio,o=a.createOscillator(),m=a.createGain(),t=a.currentTime+delay;o.type='sine';o.frequency.value=261.63*Math.pow(2,n/12);o.connect(m);m.connect(a.destination);m.gain.setValueAtTime(.0001,t);m.gain.exponentialRampToValueAtTime(v,t+.014);m.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.05)}
function ding(){[7,12,16,19].forEach((x,i)=>tone(x,.45,.065,.08*i))}
document.addEventListener('pointerdown',e=>{if(!audio&&window.AudioContext)audio=new AudioContext();if(audio?.state=='suspended')audio.resume();if(e.target.closest('button'))tone(20,.11,.025)},{capture:true})
const tunes=[[4,7,12,14,16,0,14,12,9,7,4,2,4,0,7,0],[12,7,4,0,7,9,0,12,14,16,14,9,7,0,2,0],[4,9,12,0,11,9,7,4,2,0,4,7,2,0,0,0],[7,7,4,9,7,0,2,4,7,12,9,7,4,2,0,0],[12,16,19,16,14,12,9,7,12,9,7,4,7,0,0,7],[9,12,16,0,19,16,12,9,11,0,7,11,14,0,0,0],[12,7,12,16,14,7,14,17,16,19,16,14,12,9,7,0],[4,7,11,12,16,14,9,0,7,2,7,11,12,0,0,0]];
setInterval(()=>{let a=S.tune<0?scene:S.tune,b=step++%32,n=tunes[a][b%16];if(n)tone(n+(b>15?-5:0),.75,.028);if(b%4==0)tone([0,-3,-5,-7,-5,-8,-10,-5][b/4]-12,1.4,.037)},335)
const stage=()=>S.bond>=8?2:S.bond>=3?1:0,shirts=['#14bbaa','#ffaf31','#e972ac','#649aec','#a485e8'],me=w=>animal(w,'#ed9348',S.hat,shirts[S.shirts]);
const btn=(label,action,c='')=>'<button class="btn '+c+'" onclick="'+action+'">'+label+'</button>',row=(...a)=>'<div class="row">'+a.join('')+'</div>',grid=(...a)=>'<div class="grid">'+a.join('')+'</div>',cash=n=>'<span class="coin">'+icon('coin',25)+n+'</span>';
function hide(){cleanup();cleanup=()=>{};$('shade').innerHTML=''}
function panel(t,body,w=620){hide();$('shade').innerHTML='<section class="panel" style="width:'+w+'px" role="dialog" aria-label="游戏面板"><button class="close round" aria-label="关闭" onclick="hide()">×</button><h2>'+t+'</h2>'+body+'</section>'}
$('shade').onclick=e=>{if(e.target===$('shade'))hide()}
function nav(k,label,action,big=false,pin=false){return '<button class="nav '+(big?'big':'')+'" onclick="'+action+'">'+icon(k,64)+'<span>'+label+'</span>'+(pin?'<i class="pin"></i>':'')+'</button>'}
const day=()=>new Date().toLocaleDateString('sv-SE');
function sound(){S.sound=!S.sound;save();hud();toast(S.sound?'音乐已开启':'已静音')}
function earn(n,msg){S.gold+=n;save();hud();ding();toast(msg+'　+'+n+' 松果币')}
function spend(n){if(S.gold<n){toast('松果币不够了，去湖边钓鱼或乐园玩一局吧');return false}S.gold-=n;save();hud();return true}
const spots=[
[[197,388,278,245,'帽子铺','closet()'],[603,362,259,240,'松果邮局','go(7)'],[1010,384,273,240,'茶壶点心屋','cafe()'],[117,577,97,138,'','letters()']],
[[151,350,220,210,'渔获图鉴','album()'],[604,332,464,130,'抛竿钓鱼','fishing()'],[1064,368,187,107,'漂流瓶','bottle()']],
[[131,353,135,212,'出门','go(0)'],[351,318,133,200,'家具店','furniture()'],[624,300,250,191,'布置树屋','edit(true)'],[1071,349,178,170,'烤点心','cafe()']],
[[227,298,242,160,'种子仓库','seeds()'],[895,279,142,148,'收购站','bag()'],[1095,194,128,87,'摘苹果','apple()']],
[[238,368,268,177,'雪屋衣橱','closet()'],[704,306,292,180,'雪橇速降','skiIntro()'],[1091,432,121,130,'雪人猜谜','riddle()']],
[[169,311,125,151,'树洞信箱','bottle()'],[643,265,238,95,'萤火石桥','fireflies()'],[1024,220,204,115,'水晶回声','echoStart()']],
[[232,366,205,201,'翻翻乐','pairs()'],[670,316,252,229,'摩天轮','wheel()'],[1058,370,221,182,'气球摊','balloons()']],
[[192,325,230,202,'时光信箱','letters()'],[587,299,286,203,'分拣包裹','sortGame()'],[1054,385,208,166,'留声机','records()']]
]
const residents=[
[[377,487,'阿榛','#c98352',1,'#39acbc',2,'你还记得自己的第一个网名吗？<br>我找到了七封信，收件人的名字都被雨淋花了。','查看时光信','letters()'],[854,497,'桃桃','#fff0d3',4,'#ee869c',1,'我每天放学都来等一炉热蛋糕。<br>你有胡萝卜和草莓吗？','一起烤蛋糕','cafe()']],
[[323,474,'船长豆沙','#c59773',6,'#416cb2',2,'等浮标滑进绿格再收竿。越靠近正中，越有机会钓到金色的鱼！','去钓鱼','fishing()']],
[],[[180,483,'田田','#fcdeab',2,'#61ba49',1,'种下种子记得浇水。草莓熟得慢一点，卖的钱也更多。','看看种子','seeds()']],
[[388,477,'阿雪','#fff7ef',5,'#b086d2',2,'下坡的时候，找金星。石头冒出来就赶紧换道！','试试雪橇','skiIntro()']],
[[340,438,'晚安','#bb9eee',5,'#5378c3',1,'桥上有飞来飞去的萤火。水晶里还藏着它们唱过的歌。','听水晶唱歌','echoStart()']],
[[843,483,'柚子','#ffc878',6,'#bc688c',2,'帐篷里的牌两两成对，我每回都忘记最后一张放在哪儿。','翻翻乐','pairs()']],
[[364,487,'邮差阿榛','#c98352',1,'#39acbc',2,'有的信走了七年，有的信要等收信人长大。<br>你愿意帮我把包裹按印章分好吗？','开始分拣','sortGame()']]
]
const stars=[[851,119],[932,257],[430,164],[99,359],[969,226],[755,119],[94,380],[779,209]],ground=[433,430,411,361,423,365,438,406]
function pos(x,y){return 'left:'+x+'px;top:'+y+'px;'}
function objects(){
let [a,b]=stars[scene];$('objects').innerHTML=(editing?'':spots[scene].map(([x,y,w,h,t,act])=>'<button class="spot" style="'+pos(x,y)+'width:'+w+'px;height:'+h+'px" onclick="'+act+'" aria-label="'+(t||'红信箱')+'">'+(t?'<span class="tag">'+t+'</span>':'')+'</button>').join('')+(S.took.includes(scene)?'':'<button class="loot" aria-label="收集金星" style="'+pos(a,b)+'" onclick="takeStar()">'+icon('star',36)+'</button>'))+(isLand()?'<div id="beds"></div>':'')+(scene===2?props():'');beds()}
function takeStar(){if(S.took.includes(scene))return;S.took.push(scene);if(S.took.length==8){S.hats.push(6);S.hat=6}if(S.took.length===12){S.land.fert+=12;S.seeds[11]+=4}objects();actors();earn(S.took.length==20?300:15,S.took.length==20?"集齐 20 颗金星！获得 300 币":S.took.length==12?'十二星齐聚！虹光花种 × 4，肥料 × 12':S.took.length==8?'获得星光礼帽':'找到金星！'+S.took.length+' / 20')}
function actors(){
$('people').innerHTML=editing?'':residents[scene].map(([x,y,n,c,h,s,k],i)=>'<button class="char" style="'+pos(x,y)+'" onclick="npc('+i+')">'+animal(122,c,h,s,k)+'<span class="name">'+n+'</span>'+(i?'':'<span class="quest">!</span>')+'</button>').join('')+'<button class="char" id="pal" onclick="pet()">'+buddy(69+stage()*5,stage())+'</button><button id="player" class="char me" onclick="profile()">'+me(147)+'<span class="name">'+(S.title<0?'':'<small>〈'+jobsList[S.title][1]+'〉</small>')+safe(S.name)+'</span></button>';place()}
function place(){if(!$('player'))return;$('player').style.cssText=pos(X,Y);$('pal').style.cssText=pos(scene==3?X+(X>=900?4:64):X>1015?X-95:X+95,Y+(scene==3&&X>=900?58:4))}
function npc(i){let [x,y,n,c,h,s,k,t,label,a]=residents[scene][i];panel(n,row(animal(164,c,h,s,k),'<div><p>'+t+'</p>'+btn(label,a,'green')+'</div>'))}
function go(i,first=false){if(!allowScene(i))return;undoHistory=[];tool=0;document.querySelectorAll('.popCrop').forEach(b=>b.remove());hide();clearTimeout(tt);$('toast').textContent='';editing=false;selected=-1;scene=i;X=dx=[3,8,9,11].includes(i)?992:i==10?135:600;Y=dy=i==3?516:535;$('world').style.backgroundImage='url('+art[i]+')';$('world').animate([{opacity:.45},{opacity:1}],{duration:280});if(i===3){X=dx=geom()[0]<90?903:861;Y=dy=486}V().seen[i]=1;V().last=i;objects();actors();hud();step=0;save();if(first&&!S.flags.intro&&i===0){let a=document.querySelector('#people button'),b=document.createElement('span');b.className='bubble';b.textContent='你有七封信，来拆吧！';b.style.bottom='114%';a.append(b);setTimeout(()=>b.remove(),4300)};if(i==2)toast('点圆窗布置房间，点书架买家具')}
function say(t){let b=document.createElement('span');b.className='bubble';b.textContent=t;let a=$('player');if(!a)return;a.querySelector('.bubble')?.remove();a.append(b);setTimeout(()=>b.remove(),3500)}
$('world').onclick=e=>{if(e.target.closest('button'))return;let r=$('game').getBoundingClientRect(),x=(e.clientX-r.left)/scale,y=(e.clientY-r.top)/scale;if(editing)return moveFurn(x,y);dx=clamp(x,85,scene==3?902:1080);dy=clamp(y,ground[scene],562);let b=document.createElement('div');b.className='ring';b.style.cssText=pos(dx,dy);$('world').append(b);setTimeout(()=>b.remove(),580)}
let last=0;const ctx=$('fx').getContext('2d')
function tick(t){
let dt=Math.min(.06,(t-last)/1000);last=t;requestAnimationFrame(tick);if($('shade').children.length)return;
let d=Math.hypot(dx-X,dy-Y)
if(d>.1&&!editing){let f=Math.min(1,dt*410/d);X+=(dx-X)*f;Y+=(dy-Y)*f;place();$('player').classList.toggle('walk',f<1)}
ctx.clearRect(0,0,1200,675);let night=scene==5||scene==16,snow=scene==4;atmosphere(t);
for(let i=0;i<(snow?90:night?47:19);i++){let a=i*71.5+t/920,x=(i*367+Math.sin(a/2)*39+65)%1200,y=night?290+Math.sin(a)*52+(i*77)%330:((i*157+t*(.023+i%5*.008))%680);ctx.fillStyle=night?'#fff87f':snow?'#fff':scene==0?'#ffc2cc':'#fff6aa';ctx.globalAlpha=.6+.34*Math.sin(a);ctx.beginPath();ctx.ellipse(x,y,scene==0?5:3,2.5,a,0,Math.PI*2);ctx.fill();if(night){ctx.globalAlpha=.16;ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fill()}}
ctx.globalAlpha=1
}
function talk(){panel('想说点什么？',grid(...['嗨，好久不见！','放学啦！','明天还来吗？','一起去钓鱼吧！','我在这里等你','周五快乐！'].map((n,i)=>btn(n,'speak(this.textContent)')))+'<p>'+row('<input maxlength="14" id="words" placeholder="写个头顶气泡">',btn('说出来','speak($(\'words\').value)','green'))+'</p><small>只有你自己能看见</small>')}
function speak(t){hide();say(t||'你好呀！')}

const story=[
['没写完的地址','还记得那台开机要等半天的电脑吗？那年你给我写了第一封信，信封上只画了个歪歪扭扭的星星。今天我把它放在了镇上，去找找吧。','找到任意一颗金星',0,'找金星',()=>S.took.length>0],
['花盆里的夏天','那年暑假，窗台上的花盆每天都要浇三次水。后来才知道，是咱俩都偷偷浇过了。你种的第一棵菜，熟了记得叫我。','种下、浇水并收获一块田',3,'去农场',()=>S.flags.harvest],
['汽水瓶的远航','我把两张电影票塞进汽水瓶，顺着湖水送出去。你钓到的第一条鱼，会不会知道它去了哪里？','在晴帆湖钓到一条鱼',1,'去湖边',()=>S.flags.fish],
['怕黑的小鸟','打雷的时候，小家伙钻到了我的围巾里。一点也不怕我了。喂它、给它洗澡，再陪它玩一会儿吧。','伙伴亲密度达到 3',-1,'看伙伴',()=>S.bond>=3],
['雪地里的一串脚印','你总说山下的雪没有山顶的甜。我们约好，先滑到终点的人可以把自己的名字写在第一颗星星上。','雪橇速降拿到至少 3 分',4,'去雪岭',()=>S.high>=3],
['月光录音带','上次停电，大家在桥上等月亮升起来。你用玻璃杯敲的那段旋律，还留在瀑布边的水晶里。','按顺序奏响森林水晶',5,'去森林',()=>S.flags.echo],
['最后一班邮车','搬家那天没来得及说再见。我把回信装进了最后一辆邮车，听说它飞到了云上。你愿意再帮我分一次信吗？','在云端邮局分好 5 份包裹',7,'去邮局',()=>S.flags.sort]
];
function letters(){S.flags.intro=1;save();panel('七封迟到的信',grid(list(7,i=>'<button class="cell" style="width:159px;height:128px" onclick="letter('+i+')">'+icon(S.stamps.includes(i)?'star':'mail',52)+'<b>'+(2008+i)+' 年</b><small>'+(S.stamps.includes(i)?'已盖戳':story[i][5]()?'可盖戳':story[i][0])+'</small></button>'))+'<p>已收集 '+S.stamps.length+' / 7 枚年戳　·　'+(S.stamps.length==7?'最后一封回信到了':'集齐可获得金色王冠和一封回信')+'</p>'+row(S.stamps.length==7?btn('读回信','ending()','green'):btn('读下一封','letter('+story.findIndex((a,i)=>!S.stamps.includes(i))+')','green'),btn('写给未来','writeNote()')),788)}
function letter(i){let [title,t,goal,at,label,done]=story[i];S.flags.intro=1;save();panel((2008+i)+' 年 · '+title,'<div class="paper">亲爱的 '+safe(S.name)+'：<br>　'+t+'<div style="text-align:right">你的小学同桌　阿榛</div></div><p>'+goal+'　'+cash(60)+'</p>'+row(btn('所有信件','letters()'),S.stamps.includes(i)?btn('已盖戳 ✓','letters()'):done()?btn('盖戳领奖','stamp('+i+')','green'):btn(label,at<0?'pet()':'go('+at+')','green')))}
function stamp(i){if(!story[i][5]()||S.stamps.includes(i))return;S.stamps.push(i);if(S.stamps.length==7){S.hats.push(3);S.hat=3;actors()}earn(60,(2008+i)+' 年邮戳');if(S.stamps.length==7)ending();else letters()}
function ending(){panel('寄给长大以后的你',row(me(134),buddy(85,2))+'<div class="paper">　以前放学时，你总是先跑到路口，再回头问我，明天还来吗？<br>　我一直欠你一个回答。<br>　只要钟楼的灯还亮着，哪怕隔了好多年，哪怕你已经不记得密码了，我也会在老地方等你。<div style="text-align:right">阿榛</div></div><p>七枚年戳已集齐，金色王冠已放进衣橱。</p>'+btn('回钟楼广场','go(0)','green'))}
function writeNote(){panel('树洞里的明信片','<p>给以后的自己留句话。它只保存在这份存档里。</p><input style="width:100%" maxlength="50" id="note" placeholder="明年今天，我想……"><p>'+btn('放进树洞','seal()','green')+'</p>');$('note').value=S.note}
function seal(){S.note=$('note').value;save();hide();toast('已存好，在月灯森林的树洞里可以读到')}
function bottle(){panel('一张小小的明信片',row(icon('mail',86))+'<div class="paper">'+safe(S.note||pick(['有一只小鸟落在我的车把上，陪我骑了两条街。','上次的汽水瓶漂到对岸啦，里面的电影票还在。','给下一个看到这张纸条的人，祝你明天睡到自然醒。']))+'</div>'+btn('写一张','writeNote()'))}
function daily(){if(S.daily==day())return toast('明天再来吧！');S.land.fert+=3;S.land.feed+=3;S.daily=day();S.seeds[0]+=3;S.seeds[1]+=2;earn(25,'种子 × 5，肥料 × 3，饲料 × 3');news()}
function newsGift(){if(S.hats.includes(4))return toast('蝴蝶结已经放进衣橱了');S.hats.push(4);S.hat=4;save();actors();hud();ding();toast('藏在邮袋里的礼物 · 樱花蝴蝶结')}
function profile(){panel('我的居民证',row(me(152),'<div class="col"><label>昵称　<input maxlength="6" id="nick"></label><label>伙伴　<input maxlength="6" id="pname"></label><span>'+S.took.length+' 颗金星　·　'+S.stamps.length+' 枚年戳</span></div>')+'<p>'+row(btn('换装','closet()'),btn('伙伴课堂','school()'),btn('保存名字','renameMe()','green'))+'</p><hr><p class="muted">本机自动保存。更换浏览器或移动文件前，建议导出备份。</p>'+row(btn('导出存档','backup()'),btn('导入存档','$(\'file\').click()'),'<input type="file" id="file" accept=".json" hidden onchange="restore(this)">'));$('nick').value=S.name;$('pname').value=S.pet}
function renameMe(){S.name=safe($('nick').value.trim()).slice(0,6)||S.name;S.pet=safe($('pname').value.trim()).slice(0,6)||S.pet;save();hide();actors();hud();toast('居民证已更新')}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='松果邮局-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(input){if(!input.files.length)return;try{let a=JSON.parse(await input.files[0].text()),v=structuredClone(init);let num=n=>Number.isSafeInteger(n)&&n>=0&&n<1e14;for(let k in v){if(typeof a[k]!=typeof v[k]||a[k]===null)throw 0;if(typeof v[k]=='number'&&k!='title'&&k!='clean'&&k!='tune'&&!num(a[k]))throw 0;if(Array.isArray(v[k])&&(!Array.isArray(a[k])||a[k].length>160))throw 0;v[k]=a[k]}
for(let k of ['seeds','food','fish','hats','owned','stamps','took'])if(v[k].some(n=>!num(n))||v[k].length<init[k].length)throw 0;
if(!Number.isFinite(v.clean)||v.clean<0||v.clean>100||!Number.isInteger(v.title)||v.title< -1||v.title>5||v.badges.some(n=>!num(n)||n>5)||v.tune< -1||v.tune>19||!Number.isInteger(v.tune)||v.hat>=hats.length||v.shirts>=shirts.length||![6,12,60].includes(v.farm.length)||v.farm.some(c=>c&&(!num(c.kind)||c.kind>=crops.length||!num(c.season??0)||(c.season||0)>2||!num(c.end)||!num(c.phase??0)||(c.phase||0)>3))||v.furn.some(f=>!Array.isArray(f)||f.length!=3||f[0]>=decor.length||!f.every(num)))throw 0;
if(Array.isArray(v.flags)||Object.entries(v.flags).some(([k,n])=>k==='apple'?!/^\d{4}-\d{2}-\d{2}$/.test(n):typeof n!=='boolean'&&!num(n)))throw 0;v.name=safe(v.name).slice(0,6);v.pet=safe(v.pet).slice(0,6);if(confirm('要用这份存档替换当前进度吗？')){v.land=readLand(a.land);v.valley=validateValley(a.valley,v);v.rooms=loadRooms(a.rooms);undoHistory=[];S=v;migrate();settle(false);save();go(3);toast('欢迎回来！')}}catch{toast('存档格式不正确，请选择本游戏导出的 JSON 文件')}}
const hn=['不戴帽子','蓝莓邮差帽','麦田草帽','金色王冠','樱花蝴蝶结','晚安绒帽','星光礼帽'],prices=[0,0,55,0,0,95,0];
function wear(i){S.shirts=i;save();actors();hud();closet()}
function head(i){if(!S.hats.includes(i)){if(i>=7&&!prices[i])return toast(hatHint(i));if(!prices[i])return toast(['','','','给七封信都盖上邮戳吧','报纸上的邮袋鼓鼓的……','','找齐八个场景的金星吧'][i]);if(!spend(prices[i]))return;S.hats.push(i)}S.hat=i;wear(S.shirts)}
function decay(){let n=Math.floor((Date.now()-S.last)/60000);if(n>0){S.last+=n*60000;S.full=Math.max(0,S.full-n);S.clean=Math.max(0,S.clean-n*.5)}}
const meter=(v)=>'<div class="meter"><div style="width:'+clamp(v,0,100)+'%"></div></div>'
function pet(){decay();panel(safe(S.pet)+' · '+['绒绒雏鸟','薄荷飞羽','星冠飞羽'][stage()],row(buddy(165,stage()),'<div class="col">饱腹 '+Math.round(S.full)+meter(S.full)+'清洁 '+Math.round(S.clean)+meter(S.clean)+'亲密度 '+S.bond+(stage()==2?'　已长大':' / '+(stage()?8:3))+meter(S.bond/(stage()?8:3)*100)+'</div>')+'<p>背包里有 '+S.food.map((n,i)=>['胡萝卜','草莓','蛋糕'][i]+' × '+n).join('　')+'</p>'+row(btn('喂食','care(0)','green'),btn('洗澡','care(1)'),btn('玩耍','care(2)'),btn('去上课','school()'),btn('伙伴旅行社','R.companion6.open()','green'))+'<p class="muted" style="margin-bottom:0">亲密度达到 3 和 8 时会长大。离线也不会生病。</p>')}
function care(i){decay();let b=stage();if(i==0){let j=S.food.findIndex(n=>n>0);if(j<0)return toast('没有食物啦，去农场或茶壶点心屋看看');S.food[j]--;S.full=Math.min(100,S.full+40+j*10)}else if(i==1){if(S.clean>=100)return toast('已经洗得香喷喷啦');S.clean=100}else{if(S.full<10)return toast('小肚子饿了，先喂点吃的吧');S.full-=10;S.clean=Math.max(0,S.clean-15)}S.bond++;save();hud();actors();pet();ding();toast(stage()>b?'长大啦！':safe(S.pet)+['吃得很开心！','抖落了一身水珠！','绕着你飞了两圈！'][i])}
const foodNames=['胡萝卜','草莓','奶油蛋糕','蓝尾鱼','珊瑚鱼','金灯鱼'],foodKeys=['farm','berry','cake','fish','fish','fish'],worth=[18,34,70,22,42,88];
function cafe(){panel('茶壶点心屋',row(icon('farm',76),'＋',icon('berry',76),'＝',icon('cake',97))+'<p>一根胡萝卜，一颗草莓，烤一块奶油蛋糕。<br>现有胡萝卜 × '+S.food[0]+'，草莓 × '+S.food[1]+'，蛋糕 × '+S.food[2]+'</p>'+row(btn('买胡萝卜 · 18 币','buyFood()'),btn('开始烘焙','bake()','green'),btn('去农场','go(3)')))}
function buyFood(){if(spend(18)){S.food[0]++;save();cafe();toast('买到一根胡萝卜')}}
function bake(){if(!S.food[0]||!S.food[1])return toast('材料还不够，去农场种点菜吧');S.food[0]--;S.food[1]--;S.food[2]++;S.flags.baked=true;save();ding();cafe();toast('蛋糕出炉啦！已装进背包')}
function apple(){if(S.flags.apple==day())return toast('苹果摘完啦，明天再来');S.flags.apple=day();S.full=100;save();ding();toast('给伙伴摘了个甜苹果，饱腹已回满')}

const decor=[['rug','落日地毯',281],['chair','草莓沙发',149],['lamp','蜂蜜灯',121],['plant','绣球花',95],['cake','蛋糕摆件',95],['gift','礼物盒',108]]
function props(){return S.furn.map(([k,x,y],i)=>'<button class="prop" style="'+pos(x,y)+(selected==i?'filter:drop-shadow(0 0 9px #fff);outline:3px dashed white;':'')+(!editing?'pointer-events:none;':'')+'" onclick="chooseFurn('+i+')" aria-label="'+decor[k][1]+'">'+icon(decor[k][0],decor[k][2])+'</button>').join('')}
function edit(on){hide();editing=on;selected=-1;actors();objects();hud();save()}
function chooseFurn(i){selected=i;objects();hud()}
function moveFurn(x,y){if(selected>=0)rememberRoom();if(selected<0)return toast('先点选一件家具');let f=S.furn[selected];f[1]=clamp(Math.round(x),118,1082);f[2]=clamp(Math.round(y),389,570);selected=-1;S.flags.moved=true;save();objects();hud();tone(12)}
function removeFurn(){rememberRoom();S.furn.splice(selected,1);selected=-1;objects();hud();save()}
function addFurn(i){rememberRoom();if(!S.owned.includes(i)){if(i>=12)return toast('到匠心工坊制作这件家具');if(!spend(i<6?45:95))return;S.owned.push(i)}if(!S.furn.some(f=>f[0]==i))S.furn.push([i,600,479]);S.furn.sort((a,b)=>a[0]-b[0]);edit(true);chooseFurn(S.furn.findIndex(f=>f[0]==i))}
function album(){panel('晴帆湖 · 渔获图鉴',grid(list(3,i=>'<div style="width:159px" class="cell"><div style="filter:'+(S.flags['fish'+i]?'hue-rotate('+[0,175,222][i]+'deg)':'brightness(.38)')+'">'+icon('fish',93)+'</div>'+foodNames[i+3]+'<small>'+(S.flags['fish'+i]?'累计 '+S.flags['fish'+i]+' 条':'未发现')+'</small></div>'))+'<p>浮标越靠近绿格中央，鱼越稀有。</p>'+row(btn('背包','bag()'),btn('去钓鱼','go(1);fishing()','green')))}
let pull=()=>{}
function fishing(){let target=23+Math.random()*54,frame=0,x=0,start=performance.now();panel('晴帆湖 · 等鱼上钩',row(icon('fish',97))+'<p>等红色浮标进入绿色区域，点收竿或按空格。</p><div class="bar"><div class="zone" style="left:'+(target-13)+'%;width:26%"></div><div id="needle" class="needle"></div></div>'+btn('收竿！','pull()','green'))
function loop(t){x=50+48*Math.sin((t-start)/620-1.57);$('needle').style.left='calc('+x+'% - 4px)';frame=requestAnimationFrame(loop)}
loop(start);cleanup=()=>{cancelAnimationFrame(frame);pull=()=>{}}
pull=()=>{let d=Math.abs(x-target),i=d<2.7?2:d<7?1:d<13?0:-1;if(i>=0){S.flags.fish=true;S.fish[i]++;S.flags['fish'+i]=(S.flags['fish'+i]||0)+1;earn(8,'钓到'+foodNames[i+3]+'！')}panel(i<0?'哎呀，鱼溜走了！':'钓到了！'+foodNames[i+3],row(icon(i<0?'bud':'fish',115))+'<p>'+(i<0?'看准绿色区域，再试一次吧。':'已装进背包，卖出可得 '+worth[i+3]+' 松果币。')+'</p>'+row(btn('图鉴','album()'),btn('再抛一次','fishing()','green')))}}
function result(t,n,act,flag){if(flag)S.flags[flag]=true;earn(n,t);panel(t,row(icon('star',94))+'<p>获得 '+n+' 松果币</p>'+row(btn('回到小镇','hide()'),btn('再来一次',act,'green')))}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let flip=()=>{}
function pairs(){let cards=shuffle(['gift','star','fish','plant','pet','bag','gift','star','fish','plant','pet','bag']),first=-1,done=0,lock=false,timer;panel('帐篷里的翻翻乐','<p>翻开两张一样的牌，找齐六对。</p>'+grid(list(12,i=>'<button style="width:117px;height:105px;background:#7bcbd3" class="cell" id="card'+i+'" onclick="flip('+i+')">'+icon('mail',64)+'</button>')),634)
cleanup=()=>clearTimeout(timer);flip=i=>{let a=$('card'+i);if(lock||a.disabled||first==i)return;a.style.background='#fff7cc';a.innerHTML=icon(cards[i],70);if(first<0){first=i;return}let b=$('card'+first);if(cards[i]==cards[first]){a.disabled=b.disabled=true;done++;tone(16);if(done==6)result('六对好朋友！',65,'pairs()','pairs')}else{lock=true;timer=setTimeout(()=>{for(let c of [a,b]){c.innerHTML=icon('mail',64);c.style.background='#7bcbd3'}lock=false},740)}first=-1}}
let sortPick=()=>{}
function sortGame(){let types=['star','fish','farm'],n=0,k=pick([0,1,2]);panel('云端分拣员','<div id="sorted"></div><div id="parcel" class="row"></div><p>把信放进图案相同的邮袋里。连续送对五封！</p>'+row(list(3,i=>'<button class="cell" style="width:138px" onclick="sortPick('+i+')">'+icon(types[i],75)+['乐园','湖畔','农场'][i]+'</button>')))
function draw(){$('sorted').textContent=n+' / 5';$('parcel').innerHTML='<div style="position:relative">'+icon('mail',168)+'<div style="position:absolute;right:16px;top:28px;background:white;border:2px dashed #994721">'+icon(types[k],54)+'</div></div>'}
draw();sortPick=i=>{if(i==k){n++;tone(10+n*2);if(n==5)return result('五封信全部送达！',40,'sortGame()','sort');k=(k+pick([1,2]))%3}else{n=0;toast('邮戳对不上，重新数吧')}draw()}}
let echoPick=()=>{}
function echoStart(){panel('水晶回声',row(icon('music',82))+'<p>看四颗水晶依次亮起，再按相同顺序点四下。<br>静音时也可以看闪光记住顺序。</p>'+btn('我准备好了','echoGame()','green'))}
function echoGame(){let seq=shuffle([0,1,2,3]),at=0,timers=[],listen=true;panel('水晶回声','<p id="listen">仔细看……</p>'+row(list(4,i=>'<button id="gem'+i+'" class="cell" style="width:116px;background:'+['#ff9e9a','#8ddac6','#9bd6ff','#d9b3ff'][i]+'" onclick="echoPick('+i+')">'+icon('star',68)+['哆','咪','嗦','啦'][i]+'</button>'))+'<p id="sequence">○　○　○　○</p>'+btn('再听一次','echoGame()'))
let wait=(f,t)=>timers.push(setTimeout(f,t));cleanup=()=>timers.forEach(clearTimeout)
function flash(i){tone([0,4,7,9][i]+12,.56,.12);$('gem'+i).animate([{transform:'translateY(-17px)',filter:'brightness(1.7)',boxShadow:'0 0 28px #fff500'},{transform:'none',filter:'none'}],{duration:510})}
seq.forEach((n,i)=>wait(()=>flash(n),650+i*690));wait(()=>{listen=false;$('listen').textContent='轮到你啦！'},3400)
echoPick=i=>{if(listen)return;flash(i);if(seq[at]!=i){at=0;$('sequence').textContent='○　○　○　○';toast('顺序不对，从第一颗重新点吧');return}at++;$('sequence').textContent='●　'.repeat(at)+'○　'.repeat(4-at);if(at==4)result('水晶唱起了歌！',54,'echoGame()','echo')}}
function wheel(){let lines=['你看，钟楼顶上的旗子在朝我们招手。','等下次再来，也要坐这一格车厢。','风吹过来的时候，能闻见农场的草莓香。'];panel('晚霞摩天轮','<div id="view" style="height:246px;border-radius:24px;background:url('+art[6]+') center 20%/180% auto"></div><p>'+pick(lines)+'</p>'+btn('再坐一圈','wheel()'));$('view').animate([{backgroundPosition:'35% 55%'},{backgroundPosition:'52% 0%'},{backgroundPosition:'77% 55%'}],{duration:9600,iterations:Infinity,direction:'alternate',easing:'ease-in-out'})}
function balloons(){catchIt(false)}
function fireflies(){catchIt(true)}
function catchIt(f){let n=0,wait;panel(f?'石桥边的萤火':'晚霞气球摊','<p id="count">点到 '+(f?'6 只萤火虫':'6 个气球')+'　·　0 / 6</p><div id="garden" style="height:313px;background:url('+art[f?5:6]+') center center/cover;border-radius:22px;position:relative;overflow:hidden"><button id="fly" style="position:absolute;transition:left .35s,top .35s">'+(f?icon('star',59):svg(el(50,39,31,'#fa5677',35)+p('M50 74Q38 85 50 97')+shine(40,21,8),67))+'</button></div>',660)
let move=()=>{$('fly').style.cssText+=';left:'+Math.random()*86+'%;top:'+Math.random()*75+'%;filter:drop-shadow(0 0 9px #fffb96)'};move();let timer=setInterval(move,1190);cleanup=()=>{clearInterval(timer);clearTimeout(wait)};$('fly').onclick=()=>{tone(9+n);n++;if(n==6)return result(f?'小小的光，聚在一起！':'气球达人！',28,f?'fireflies()':'balloons()',f?'fire':'pop');$('count').textContent=n+' / 6';$('fly').disabled=true;move();wait=setTimeout(()=>$('fly').disabled=false,340)}}
function tune(i){S.tune=i;S.sound=true;step=0;save();hud();records()}
function riddle(){let q=[['什么东西越洗越小？','肥皂','杯子','气球'],['什么东西总在走，却从不离开墙？','挂钟','照片','窗帘'],['什么有很多牙，却从来不吃饭？','梳子','毛巾','勺子']][S.quiz%3];panel('雪人的小谜语','<p>'+q[0]+'</p>'+row(...shuffle([1,2,3]).map(j=>btn(q[j],'solve('+j+')'))))}
function solve(j){if(j!=1)return toast('再想想……');S.quiz++;result('猜对啦！',10,'riddle()')}
let skiKey=()=>{}
function skiIntro(){panel('奶油雪岭 · 雪橇速降','<p>左右切换雪道，接金星，避开石头。<br>用方向键或屏幕按钮移动。碰到石头会失去一颗心。<br>滑完 25 秒或爱心用光时结算。</p><p>最好成绩　'+S.high+' 分</p>'+btn('出发！','ski()','green'))}
function ski(){
panel('雪橇速降','<div id="score"></div><div id="slope" style="height:381px;width:510px;margin:12px auto;position:relative;overflow:hidden;background:linear-gradient(#e6f9ff88,#fff),url('+art[4]+') center center/cover;border:3px solid #66b4ce;border-radius:18px"><div style="position:absolute;left:33%;width:34%;height:100%;border-left:4px dashed #7ac6ec;border-right:4px dashed #7ac6ec"></div><div id="racer" style="position:absolute;bottom:12px;transition:left .11s;border-bottom:10px solid #ed6751;border-radius:34px">'+me(94)+'</div></div>'+row(btn('◀　向左','skiKey(-1)'),btn('向右　▶','skiKey(1)')),604)
let lane=1,n=0,lives=3,items=[],elapsed=0,last=performance.now(),next=.2,id;
skiKey=d=>{lane=clamp(lane+d,0,2);$('racer').style.left=lane*168+37+'px'};skiKey(0);cleanup=()=>{cancelAnimationFrame(id);skiKey=()=>{}}
function advance(t){let dt=Math.min(.06,(t-last)/1000);last=t;elapsed+=dt
if(elapsed>next){let e=document.createElement('div'),l=pick([0,1,2]),rock=elapsed>4&&Math.random()<.31;e.style.cssText='position:absolute;left:'+(l*168+54)+'px;top:-60px';e.innerHTML=rock?svg(p('M9 73L17 39L47 13L76 24L94 69L78 82L24 85Z','#79718a')+p('M18 42L50 37L75 24L66 54L34 60Z','#c6c9dd'),62):icon('star',62);$('slope').append(e);items.push({e,l,rock,y:-60});next=elapsed+1.12-elapsed*.017}
for(let o of items){o.y+=dt*(155+elapsed*4.3);o.e.style.top=o.y+'px';if(o.y>=248&&o.y<323&&o.l==lane){o.y=450;if(o.rock){lives--;tone(-5)}else{n++;tone(18)}}if(o.y>385)o.e.remove()}
items=items.filter(o=>o.y<=385);$('score').textContent='♥ '.repeat(lives)+'　'+n+' 分　·　'+Math.ceil(25-elapsed)+' 秒'
if(lives==0||elapsed>=25){S.high=Math.max(S.high,n);result('滑行结束 · '+n+' 分',n*4,'ski()');return}id=requestAnimationFrame(advance)}
id=requestAnimationFrame(advance)}
document.addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.key=='Escape'){if($('shade').children.length)hide();else if(editing)edit(false)}if(e.key.toLowerCase()=='m'&&!$('shade').children.length)worldMap();if(e.key=='ArrowLeft')skiKey(-1);if(e.key=='ArrowRight')skiKey(1);if(e.code=='Space'&&$('needle')){e.preventDefault();if(!e.repeat)pull()}})


const jobsList=[
['mail','见习邮差','完成分拣，给任意一封信盖上年戳',()=>S.flags.sort&&S.stamps.length,7],
['farm','田园厨师','收获一次作物，烤一块蛋糕',()=>S.flags.harvest&&S.flags.baked,3],
['fish','湖畔船长','钓到全部三种鱼，填满渔获图鉴',()=>[0,1,2].every(i=>S.flags['fish'+i]),1],
['pet','星鸟饲养员','让小鸟长大，在石桥边追到萤火虫',()=>S.bond>=8&&S.flags.fire,5],
['gift','游园向导','完成翻翻乐和气球摊两项挑战',()=>S.flags.pairs&&S.flags.pop,6],
['star','雪岭领队','雪橇速降拿到 8 分，猜对雪人谜语',()=>S.high>=8&&S.quiz,4]]
function jobs(){panel('松果镇 · 职业手册',grid(list(6,i=>{let [k,n,t,done,at]=jobsList[i];return '<div class="cell badge '+(S.title==i?'on':'')+'">'+row(icon(k,40),n)+'<small>'+t+'</small>'+btn(S.title==i?'卸下称号':S.badges.includes(i)?'佩戴称号':done()?'领取称号和 80 币':'前往'+names[at],S.badges.includes(i)||done()?'job('+i+')':'go('+at+')',done()?'green':'')+'</div>'}))+'<div style="margin-top:16px">称号 '+S.badges.length+' / 6　·　完成两项条件后可在这里领取奖励</div>',968)}
function job(i){if(!S.badges.includes(i)){if(!jobsList[i][3]())return;S.badges.push(i);earn(80,'获得称号 · '+jobsList[i][1])}S.title=S.title==i?-1:i;save();actors();jobs()}
function gradients(){
let colors=[gold,red,aqua,cream,'#e9873a','#ed9348','#f7a561','#59d7cc','#ffda77','#fff0d3','#c98352','#ff8b22','#ff5151','#4194dd','#14bbaa','#9ceaff','#ff977b','#ffdf8d','#ffdc75','#f6874c',green,'#fcdeab'];
let s=colors.map(c=>{let hex=parseInt(c.slice(1),16),rgb=[hex>>16,hex>>8&255,hex&255],tint=n=>'rgb('+rgb.map(v=>Math.round(n>0?v+(255-v)*n:v*(1+n))).join(',')+')';return '<linearGradient x1="0" y1="0" x2="0" y2="1" id="paint'+c.slice(1)+'"><stop stop-color="'+tint(.27)+'"/><stop offset=".47" stop-color="'+c+'"/><stop offset=".82" stop-color="'+c+'"/><stop offset="1" stop-color="'+tint(-.14)+'"/></linearGradient>'}).join('')
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute"><defs>'+s+'</defs></svg>');return new Set(colors)}
const paint=gradients(),drawSVG=svg
svg=function(body,...args){return drawSVG(body.replace(/fill="(#[a-f0-9]{6})"/gi,(m,c)=>paint.has(c)?'fill="url(#paint'+c.slice(1)+')"':m),...args)}



// 丰收季 · 农场及仓库
const crops=[
 ['胡萝卜','farm',4,18,1,18],['草莓','berry',7,32,1,28],['甜玉米','corn',6,24,1,22],['番茄','tomato',7,27,1,24],
 ['西瓜','melon',12,42,2,36],['小麦','wheat',5,21,1,18],['南瓜','pumpkin',16,54,2,44],['蓝莓','blue',14,45,2,42],
 ['向日葵','sun',9,33,1,29],['玫瑰','rose',14,48,2,45],['薰衣草','purple',19,60,3,56],['虹光花','rainbow',0,75,4,112]]
const goods=crops.map(c=>[c[0],c[1],c[5]]).concat([['鸡蛋','egg',32],['牛奶','milk',52],['羊毛','wool',60],['蜂蜜','honey',46],['奶油蛋糕','cake',70],['蓝尾鱼','fish',22],['珊瑚鱼','fish',42],['金灯鱼','fish',88]])
const leaves=p('M48 80Q9 84 8 48Q38 42 48 77Q60 41 94 44Q90 78 48 80','#89d84a')+p('M27 59L49 79L75 56','none','stroke="#3a893d" stroke-width="3"')
function blossom(c,n=8,rainbow=false){return list(n,i=>g('rotate('+i*360/n+' 50 50)',el(50,26,12,rainbow?['#fb7060','#ffae42','#ffe454','#9be765','#71e7e2','#579cf1','#b491ff','#ff8cc3'][i]:c,19)))+el(50,50,18,gold)+shine(45,44)}
const stem=p('M50 92L50 35','none','stroke="#456e24" stroke-width="8"')+g('translate(6 12) scale(.88)',leaves)
function bloom(c,r=false){return stem+g('translate(12 -3) scale(.76)',blossom(c,8,r))}
Object.assign(icons,{
corn:el(49,44,25,gold,41)+p('M38 13V64M50 8V75M62 13V64M28 24H69M25 36H73M25 48H73','none','stroke="#d68021" stroke-width="2.6"')+p('M49 94Q12 85 9 33Q39 44 50 71Q60 40 90 34Q84 86 49 94',green),
tomato:el(50,56,39,'#fa4931',34)+p('M50 25L28 13L35 26L16 36L41 34L48 49L55 32L80 35L65 23L72 10L56 18L56 8H49Z',green)+shine(32,47,10),
melon:el(50,54,42,'#85d952',36)+p('M45 20Q12 51 43 86M52 19Q81 47 58 88M68 24Q97 53 74 79M27 27Q1 56 29 79M50 17Q47 5 64 6','none','stroke="#238558" stroke-width="6"')+shine(33,35,10),
wheat:p('M50 97V25M50 83L18 44M50 83L83 42','none','stroke="#9d5824" stroke-width="6"')+list(3,j=>g('rotate('+[-32,0,32][j]+' 50 85) translate(0 '+(j==1?0:17)+')',el(50,15,8,gold,13)+list(3,i=>g('translate(0 '+i*14+')',p('M50 39Q31 39 34 21Q50 20 50 39Q50 21 66 21Q68 39 50 39Z','#ffda53'))))),
pumpkin:p('M43 36Q55 22 41 9L58 6L56 33Z',green)+el(33,56,27,'#fb861b',31)+el(67,56,27,'#fb861b',31)+el(50,56,18,'#ffab2b',35)+shine(47,37,7),
blue:leaves+[[32,55],[65,51],[52,73],[47,32]].map(([x,y])=>el(x,y,21,'#6d85e9')+el(x,y-8,7,'#404398',4)+shine(x-10,y,4)).join(''),
sun:bloom('#ffbd24'),rose:bloom('#ff6791'),rainbow:bloom('#85d7fb',true),
purple:stem+[-25,0,25].map(a=>g('rotate('+a+' 50 78)',p('M50 74V18')+list(4,i=>el(50,14+i*11,7+i*1.4,'#aa86ed',10)))).join(''),
egg:p('M50 7C20 7 0 90 50 90C100 90 80 7 50 7',cream)+shine(41,30,7),
milk:p('M36 12H64V32Q77 41 79 54V89H21V54Q23 41 36 32Z',white)+box(32,7,36,13,4,aqua)+box(22,52,56,25,3,'#72d7ef')+el(50,64,9,white),
wool:el(50,53,41,'#fff4db',37)+p('M14 41Q39 44 44 87M26 25Q60 36 61 88M41 18Q82 34 78 78M32 63L10 71M85 60L95 47','none','stroke="#bb8964"'),
honey:box(17,26,66,64,21,'#ffad21')+box(23,12,54,20,5,'#e77c27')+box(17,47,66,25,3,cream)+g('translate(36 46) scale(.28)',star)+shine(31,38),
water:p('M50 5C45 25 16 46 19 65C24 105 83 97 82 60Q81 44 50 5Z','#6ad9ff')+p('M32 54Q28 64 37 72','none','stroke="#fff" stroke-width="7"'),
can:el(78,51,18,'none',21)+p('M29 74L4 35L11 29L32 52M25 40H77V84Q52 93 25 84Z',aqua)+p('M31 40V25Q52 5 70 25V40','none','stroke-width="8"')+g('translate(36 48) scale(.32)',iconsWater()),
soilbag:p('M21 12Q51 23 79 12L68 32Q94 60 84 86Q51 98 16 86Q8 60 32 32Z','#ffd387')+box(27,25,46,10,4,red)+g('translate(26 39) scale(.5)',icons.bud),
bug:p('M40 28L24 6M60 28L76 6M29 44L9 38M29 58L8 65M71 44L91 38M71 58L92 65','none','stroke-width="6"')+el(50,32,22,ink)+el(50,59,34,'#ef5247',33)+p('M50 28V92')+el(32,50,5,ink)+el(69,59,6,ink)+el(33,72,4,ink),
basket:p('M23 53V36C23 -4 77 -4 77 36V53','none','stroke-width="8"')+el(34,43,19,red)+el(69,45,18,green)+p('M7 48H93L80 86Q50 97 20 86Z','#fba843')+box(4,42,92,14,6,gold)+p('M28 62L33 82M50 62V84M71 62L67 82'),
pack:g('rotate(-11 50 50)',box(18,9,64,83,5,'#ffeb9d')+box(18,9,64,16,4,'#ef8953')+g('translate(23 29) scale(.55)',icons.bud))
})
function iconsWater(){return p('M50 5C45 25 16 46 19 65C24 105 83 97 82 60Q81 44 50 5Z',white)}
function item(i,w=54){if(i<12||i>=20)return sprite(i<12?i+12:i+4,w);let b=icon(goods[i][1],w);return i>17?'<span style="filter:hue-rotate('+(i==18?156:218)+'deg)">'+b+'</span>':b}
function fresh(){return {xp:0,plots:8,fert:6,feed:5,store:Array(20).fill(0),grown:Array(12).fill(0),pets:[{k:0,due:1,times:0},{k:1,due:0,times:0}],cooked:Array(12).fill(0),pots:[null,null],served:0,guests:[0,1,2],tickets:[0,1,2],sent:0,friend:[0,0,0],visits:Array(18).fill(0),gifts:[0,0,0],pots2:[null,null,null],helpers:0,stars:0,earned:[],albums:[],today:'',bonus:0,news:0}}
function readLand(a){
 if(!a)return fresh()
 let x=fresh(),ok=n=>Number.isSafeInteger(n)&&n>=0&&n<1e14,check=(b,k)=>{if(!b)throw Error('save');for(let n of k)if(!ok(b[n]))throw Error('save')};
 for(let k in x){if(Array.isArray(x[k])){if(!Array.isArray(a[k])||a[k].length<x[k].length||a[k].length>160)throw Error('save');if(!['pets','pots','pots2'].includes(k)&&a[k].some(n=>!ok(n)))throw Error('save')}else if(k=='today'?typeof a[k]!='string':!ok(a[k]))throw Error('save');x[k]=a[k]}
 if(x.plots>60||x.pets.length>6||x.guests.some(i=>i>=12)||x.tickets.some(i=>i>=ordersData.length))throw Error('save')
 for(let b of x.pets){check(b,['k','due','times']);if(b.k>3)throw Error('save')}
 for(let b of [...x.pots,...x.pots2])if(b!=null){check(b,['k','due']);if(b.k>11)throw Error('save')}
 return x
}
function migrate(){
 if(!S.land){S.land=fresh()
 if(!S.farm.some(Boolean)&&!S.flags.harvest){
  S.farm=[{kind:0,end:1,phase:3},{kind:1,end:1,phase:3},{kind:2,end:0,phase:2},{kind:8,end:1,phase:3},{kind:3,end:0,phase:1},{kind:5,end:0,phase:2,pest:true}]
 }
 }
 while(S.farm.length<12)S.farm.push(null)
 while(S.seeds.length<12)S.seeds.push([4,2,4,4,2,4,1,2,2,1,1,0][S.seeds.length])
 for(let c of S.farm)if(c&&c.phase==null)c.phase=c.end?3:0
}
const L=()=>S.land,level=()=>Math.min(12,1+Math.floor(L().xp/48)),qty=i=>i<2?S.food[i]:i==16?S.food[2]:i>=17&&i<20?S.fish[i-17]:L().store[i]
function change(i,n){if(i<2)S.food[i]+=n;else if(i==16)S.food[2]+=n;else if(i>=17&&i<20)S.fish[i-17]+=n;else L().store[i]+=n}
function gain(n=0,xp=0,msg=''){let lv=level();S.gold+=n;L().xp+=xp;save();hud();beds();if(n>0||xp>0)ding();if(msg)toast(msg+(n>0?'　+'+n+' 币':'')+(xp?'　+'+xp+' 经验':'')+(lv<level()?'　升到 '+level()+' 级！':''))}
const seconds=t=>Math.max(0,Math.ceil((t-Date.now())/1000)),price=n=>n+' 币'
let tool=0,choice=0,guest=0,bedHtml=''
const isLand=()=>scene==3||(scene>=8&&scene<=11)
function chooseTool(k){if(k==1)return seeds(-2);tool=k;hud();beds()}
function burst(x,y,k,t){let b=document.createElement('div');b.className='out popCrop';b.style.cssText=pos(x,y);b.innerHTML=(k.startsWith('new')?sprite(+k.slice(3)+24,42):icon(k,43))+t;$('world').append(b);setTimeout(()=>b.remove(),1380)}
function soil(wet){return '<svg class="soil" width="148" height="81" viewBox="0 0 148 81"><path d="M18 18Q20 9 34 10H121Q130 10 133 19L145 61Q147 77 129 77H17Q1 76 4 61Z" stroke="#71351d" stroke-width="4" fill="#9d4e26"/><path d="M17 13Q22 6 34 6H118Q130 6 132 14L144 54Q147 68 130 68H17Q0 68 5 53Z" stroke="#87401f" stroke-width="3" fill="'+(wet?'#985329':'#c87734')+'"/>'+list(4,j=>'<path d="M'+(27+29*j)+' 16l'+(j*5-8)+' 40" stroke="'+(wet?'#72381d':'#aa5626')+'" stroke-width="11" stroke-linecap="round"/>')+list(15,j=>el(18+j*53%114,13+j*11%47,2.3,'#ffc68288',1.7))+'</svg>'}
function cropPic(k,phase,ripe){
 let size=ripe?66:phase==2?48:phase==1?38:26,body=ripe?icons[crops[k][1]]:(phase>1?bloom('#fff6cf'):icons.bud)
 return '<div class="crop">'+[-1,1,0].map(q=>'<div style="position:absolute;bottom:'+(q?8:0)+'px;left:calc(50% + '+q*35+'px);transform:rotate('+q*13+'deg)">'+svg((ripe&&k<8&&k!=5?g('translate(5 25) scale(.9 .75)',leaves):'')+body,q?size*.84:size,'0 0 100 100',3.4).replace('<svg ','<svg style="transform:translateX(-50%)" ')+'</div>').join('')+'</div>'
}
function fieldState(c){if(!c)return 1;if(c.pest)return 4;if(seconds(c.end)>0)return 3;return c.phase>=3?5:2}
function plot(i,c,x,y,friend=false){
 let locked=!friend&&i>=L().plots,s=fieldState(c),title=locked?'开垦 '+(i<10?55:85)+' 币':!c?'＋ 播种':s==5?'收获':s==4?'除虫':s==3?seconds(c.end)+' 秒':'浇水',tag=s==5?'basket':s==4?'bug':s==2?'water':''
 if(friend&&s==3)title=seconds(c.end)+' 秒'
 let label=locked?'开垦':c?crops[c.kind][0]+' · '+title:title
 return '<button class="bed '+(locked?'lock':!c?'empty':'')+'" title="'+label+'" aria-label="田地 '+(i+1)+' '+label+'" style="'+pos(x,y)+'" onclick="'+(friend?'visitField':'field')+'('+i+')">'+soil(c&&s==3)+(c?cropPic(c.kind,c.phase,s==5):'')+(tag?'<span class="marker">'+icon(tag,31)+'</span>':'')+(c?.fert?'<span class="out fert">✦</span>':'')+'<span class="out '+(s==5?'ripe':'')+'">'+title+'</span></button>'
}
function beds(){let a=$('beds');if(!a)return;let next=scene==3?drawField():scene==8?drawRanch():scene==9?drawCafe():scene==10?drawGlass():drawFriend();if(next!=bedHtml||!a.children.length){
 if(a.children.length&&a.dataset.scene==scene){
 let t=document.createElement('template');t.innerHTML=next;let before=[...a.children],after=[...t.content.children]
 if(before.length==after.length){after.forEach((b,i)=>{if(!b.isEqualNode(before[i]))before[i].replaceWith(b)})}else a.innerHTML=next
 }else a.innerHTML=next
 a.dataset.scene=scene;bedHtml=next
 }}
function perennial6(k){return k>=60&&k<72||k>=84&&k<96||[133,134,135,137,140,142].includes(k)}
function petal6(k){return k>=8&&k<12||k>=36&&k<=43||k===47||k>=120&&k<132||[78,132,139,143].includes(k)}
function plotFriends6(i,p){
 let z=V().land[i]
 for(let d of [-10,-1,1,10]){
  if(d===-1&&z%10===0||d===1&&z%10===9)continue
  let n=S.farm[V().land.indexOf(z+d)]
  if(!n||n.phase<1||n.kind===p.kind)continue
  if(petal6(n.kind))p.bloom=true
  if(n.kind>=96&&n.kind<=107)p.shield=true
 }
}
function islandLocked6(k){return k>=120&&!L().grown[k]&&!S.seeds[k]&&!S.farm.some(a=>a?.kind===k)&&!S.flags['r4_source'+k]}
function islandInfo6(k){
 const sea=k>=132,i=Math.floor((k%12)/4)
 panel(crops[k][0]+'　·　'+(sea?'潮汐珍种':'空岛花信'),row(sprite(k+12,177,151),'<div style="width:330px;text-align:left">前往'+(sea?['贝壳屿','绯霞岛','极光礁'][i]:['春岚茶山','琉光星屿','枫灯海港'][i])+'，在岛上采集或参与建设，带回种子。<p>第一次播种后，种子铺会为你保留货源。磨坊升到三级也能自己留种。</p></div>')+row(btn('回货架','seedShelf('+Math.floor(k/12)+')'),btn(sea?'去码头':'去空港',sea?'R.sail6.open()':'R.port()','green')),683)
}
function till(i,action){let before=S.farm[i]?.kind??choice,result=tillCrop6(i,action);if(result&&R.active&&scene===3)R.fieldFX6(i,action,before,result[1]);return result}
function tillCrop6(i,action){
 let c=S.farm[i],s=fieldState(c)
 if(action==1){if(c||!S.seeds[choice])return;S.seeds[choice]--;if(choice>=120)S.flags['r4_source'+choice]=1;S.farm[i]={kind:choice,phase:0,end:0};return ['bud','种下'+crops[choice][0],0]}
 if(!c)return
 if(action==3){if(c.fert||!L().fert||s==5||s==4)return;c.fert=true;L().fert--;if(c.end>Date.now())c.end=1;else c.boost=true;return ['soilbag','增产 +1',1]}
 if(action!=s)return
 if(s==4){c.pest=false;return ['bug','赶走小虫',2]}
 if(s==2){plotFriends6(i,c);c.phase++;let d=crops[c.kind][3]*(1-0.05*(S.flags.r4_canal||0));c.end=Date.now()+(c.boost?0:Math.round(d*1000/3*(1-V().build[2]*.1)));c.boost=false;if(c.phase==2&&!c.fert&&!c.shield&&Math.random()<.32)c.pest=true;return ['water','浇好水啦',1]}
 if(s==5){let j=c.kind,n=(c.fert?4:3)+(c.bloom?1:0)+(V().build[2]>=3?1:0);change(gid(j),n);advanceTask(0);S.flags.harvest=true;L().grown[j]+=n;if(c.bloom){S.flags.r4_pollen=(S.flags.r4_pollen||0)+1;if(S.flags.r4_pollen%4===0)change(15,1)}let again=perennial6(j)&&(c.season||0)<2;S.farm[i]=again?{kind:j,phase:1,end:0,season:(c.season||0)+1}:null;return [crops[j][1],crops[j][0]+' × '+n+(c.bloom?' · 授粉':'')+(again?' · 还能再收 '+(2-(c.season||0))+' 次':''),8]}
}
function field(i){if(tool==6)return toast("请点田边的加号开垦");if(i>=L().plots)return
 let c=S.farm[i],s=fieldState(c);if(!tool&&!c)return seeds(i)
 if(tool==1&&!S.seeds[choice])return seeds(-2)
 if(tool==3&&!L().fert)return market()
 if(!tool&&s==3)return inspectCrop(i)
 let r=till(i,tool||s)
 if(!r)return toast(s==3?'还在长大，等一会儿或给它施肥':s==1?'先播种吧':s==4?'先除虫吧':s==5?'作物已经成熟，换收获工具吧':'换成自动工具试试')
 burst(...bedPos(i),r[0],r[1]);gain(0,r[2])
}
function inspectCrop(i){let c=S.farm[i];if(!c)return;panel(crops[c.kind][0]+' · '+['种子','发芽','开花','结果'][c.phase],row(item(gid(c.kind),94))+'<p>距离下一阶段还有 '+seconds(c.end)+' 秒<br>'+(c.bloom?'蜜蜂已授粉，产量加一。<br>':'')+(c.shield?'香草正在保护这棵作物。<br>':'')+(c.fert?'已经施肥，收成多一份。':'施肥可以立即跳过这段等待，每块田每轮限一次。')+'</p>'+row(c.fert?'':btn('施肥 × 1','fertOne('+i+')','green'),btn('回菜园','hide()')))}
function fertOne(i){if(!L().fert)return market();let a=till(i,3);hide();if(a)gain(0,1,a[1]);else toast('现在不用施肥啦')}
function batch(){let n=0,xp=0,harvested=0;for(let i=0;i<L().plots;i++){let a=fieldState(S.farm[i]);if(![2,4,5].includes(a))continue;let r=till(i,a);if(r){n++;if(a==4&&V().build[2]>=2&&fieldState(S.farm[i])==2)till(i,2);if(a==5)harvested++;xp+=r[2];if(n<6)burst(...bedPos(i),r[0],r[1])}}tool=0;gain(0,xp,n?'照料 '+n+' 块田，收获 '+harvested+' 块':'暂时不用照料，先在空地播种吧')}
function sell(i,n=1){if(!qty(i))return toast('仓库里没有'+goods[i][0]);n=n||qty(i);change(i,-n);gain(n*goods[i][2],0,'售出'+goods[i][0]+' × '+n);bag(i>=12?1:0)}


// 牧场、餐厅
const breeds=[['蛋鸡',0,24,35],['奶牛',2,38,85],['绵羊',5,49,96],['蜜蜂',8,35,70]]
const critter=(k,w,baby=false)=>{
 let shadow=el(50,88,39,'#51291336',8,no),cheek=el(33,58,6,'#f9a995',3,no)+el(67,58,6,'#f9a995',3,no),eyes=eye(38,49)+eye(62,49),paws=box(25,67,12,20,4,ink)+box(63,67,12,20,4,ink)
 let chicken=p('M40 74V89H31M60 74V89H70','none','stroke="#ab5920" stroke-width="5"')+p('M40 33Q22 2 43 14Q50 -3 58 13Q81 2 65 33Z',red)+el(50,52,34,baby?'#ffdf69':white,30)+el(21,61,11,cream,13)+el(79,61,11,cream,13)+cheek+eyes+p('M41 59L50 54L59 59L50 65Z',gold)
 let ears=p('M28 31Q10 17 6 30Q7 49 30 43M71 31Q89 17 94 30Q94 49 69 43',k==1?ink:'#e4ad7d')
 let cow=paws+el(51,59,35,white,24)+p('M27 32Q12 27 18 8Q23 20 39 18M73 32Q88 27 82 8Q77 20 61 18',gold)+ears+box(20,18,60,58,22,white)+p('M22 40Q22 20 49 19Q44 39 22 40',ink)+el(63,44,12,'#a8755a',15,no)+eyes+el(50,65,25,'#ffafae',13)+el(40,65,2,ink)+el(60,65,2,ink)
 let sheep=paws+list(11,i=>g('rotate('+360*i/11+' 50 48)',el(50,20,14,white)))+el(50,48,35,white,32,no)+ears+el(50,49,26,'#e3ad83',25)+eyes+cheek+p('M46 58Q50 65 54 58')+el(36,26,11,white)+el(63,25,11,white)+el(50,22,12,white)
 let bee=el(26,43,21,'#bef8ff',15)+el(74,43,21,'#bef8ff',15)+p('M39 37L30 15M61 37L70 15')+el(30,15,4,ink)+el(70,15,4,ink)+el(50,54,28,gold,29)+p('M24 64Q49 72 76 64L70 74Q50 81 30 74Z',ink)+cheek+eyes+p('M46 56Q50 61 54 56')
 return svg(shadow+[chicken,cow,sheep,bee][k],baby?w*.84:w,'0 0 100 100',3)
}
function pasturePos(i){return [286+i%3*207,335+Math.floor(i/3)*148]}
function drawRanch(){return list(6,i=>{let a=L().pets[i],t=a?seconds(a.due):0,ready=a&&a.due&&!t;return '<button class="pen" style="'+pos(...pasturePos(i))+'" onclick="ranchAction('+i+')">'+(!a?gEmpty():critter(a.k,121,!a.times&&!a.due)+(ready?'<span class="produce">'+item(a.k+12,52)+'</span>':''))+'<span class="out">'+(!a?'＋ 领养':breeds[a.k][0]+' · '+(ready?'收'+goods[a.k+12][0]:t?t+' 秒':'喂食'))+'</span></button>'})+'<button class="farmhint" onclick="market()">通用饲料 × '+L().feed+'　·　点动物喂食，点谷仓领养幼崽</button>'}
function gEmpty(){return svg(el(50,75,46,'#9d6c3155',17,'stroke="#fff4bd" stroke-dasharray="6 6"')+p('M50 60V88M36 74H64','none','stroke="white" stroke-width="5"'),118)}
function nursery(){panel('铃铛牧场　'+cash(S.gold),grid(list(4,i=>'<div class="cell shop">'+critter(i,102,true)+breeds[i][0]+'<small>爱吃'+goods[breeds[i][1]][0]+'　·　'+breeds[i][2]+' 秒</small>'+row(item(12+i,37),goods[12+i][0]) +btn('领养 '+breeds[i][3]+' 币','adopt('+i+')','green')+'</div>'))+'<p>已入住 '+L().pets.length+' / 6　·　第一次喂食后长大，之后每次喂食都会产出。</p>'+row(btn('饲料铺','market()'),btn('去菜园','go(3)')),888)}
function adopt(k){if(L().pets.length>=6)return toast('牧场满了，可以把成年动物送去寄养');if(!spend(breeds[k][3]))return;L().pets.push({k,due:0,times:0});hide();gain(0,5,'领养了'+breeds[k][0])}
function ranchAction(i){let a=L().pets[i];if(!a)return nursery();let [n,k,d]=breeds[a.k],t=seconds(a.due)
 if(a.due&&!t){a.due=0;a.times++;let num=a.bonus?3:2;change(12+a.k,num);L().bonus+=num;advanceTask(1);burst(...pasturePos(i),goods[12+a.k][1],'+'+num);gain(0,9,goods[12+a.k][0]+' × '+num);return}
 panel(n+' · 采收过 '+a.times+' 次',row(critter(a.k,132),item(a.k+12,72))+'<p>'+(t?'正在长大，'+t+' 秒后可以收获'+goods[a.k+12][0]:'喂一份'+goods[k][0]+'可收获 3 份'+goods[a.k+12][0]+'，通用饲料可收获 2 份。<br>等待 '+d+' 秒，离开牧场也会继续生长。')+'</p>'+row(t?btn('摸摸它','pat('+i+')'):btn(goods[k][0]+' × '+qty(k),'feedAnimal('+i+',1)','green'),t?'':btn('通用饲料 × '+L().feed,'feedAnimal('+i+',0)'),btn('饲料铺','market()'))+(a.times&&!t?'<p>'+btn('送去寄养','retire('+i+')')+'</p>':''))
}
function feedAnimal(i,f){let a=L().pets[i],k=breeds[a.k][1];if(a.due)return;if(f&&!qty(k))return toast('需要'+goods[k][0]+'，可以去菜园种');if(!f&&!L().feed)return market();if(f)change(k,-1);else L().feed--;a.due=Date.now()+breeds[a.k][2]*1000;a.bonus=!!f;a.pat=false;hide();gain(0,2,'吃饱啦，等一会儿回来收吧')}
function pat(i){let a=L().pets[i];if(a.pat)return toast('它已经舒舒服服地睡着了');a.pat=true;a.due=Math.max(1,a.due-9000);hide();gain(0,1,'摸摸头，等待减少 9 秒')}
function retire(i){panel('送去寄养','<p>寄养后这只动物会离开牧场，腾出一个位置。<br>寄养站会送你 25 币，之后需要重新领养。</p>'+row(btn('留下','hide()'),btn('确认送走','sendAnimal('+i+')')))}
function sendAnimal(i){if(!L().pets[i]?.times||L().pets[i].due)return;L().pets.splice(i,1);hide();gain(25,0,'寄养站接走了小伙伴')}
function market(){panel('农具与饲料铺　'+cash(S.gold),row('<div class="cell shop">'+icon('soilbag',74)+'肥料 × '+L().fert+btn('5 包 · 25 币','supply(0)')+'</div>','<div class="cell shop">'+icon('wheat',74)+'饲料 × '+L().feed+btn('5 袋 · 30 币','supply(1)')+'</div>')+'<p>一份玉米或小麦也能磨成三袋饲料。</p>'+row(btn('磨玉米 × '+qty(2),'mill(2)'),btn('磨小麦 × '+qty(5),'mill(5)'),btn('买种子','seeds()')))}
function supply(i){if(!spend(i?30:25))return;L()[i?'feed':'fert']+=5;save();hud();beds();market()}
function mill(i){if(V().build[3])return grind(i);if(!qty(i))return toast('没有'+goods[i][0]);change(i,-1);L().feed+=3;gain(0,2,'通用饲料 × 3');market()}
const recipes=[
 ['草莓奶冻',[1,13],12,115],['田园煎蛋',[0,12],10,92],['玉米浓汤',[2,13],13,112],['番茄炒蛋',[3,12],12,108],
 ['西瓜冰沙',[4,15],15,149],['蜂蜜吐司',[5,15],14,127],['南瓜焗饭',[6,13,12],18,205],['蓝莓派',[7,5,12],17,172],
 ['葵花脆饼',[8,5,12],19,163],['玫瑰花茶',[9,15],16,145],['薰衣甜筒',[10,13,15],22,228],['番茄鱼汤',[3,17],18,103]]
function dishIcon(i,w=58){let c=['#ff95b8','#ffd94c','#ffc43b','#ff7651','#ff847a','#c67e38','#ff9639','#938de6','#e6992a','#f594bb','#ca98f5','#ff9a6a'][i];return svg(el(50,79,46,'#b7d9e1',12)+el(50,76,42,white,9)+p('M10 42Q12 86 50 82Q87 85 90 42Z',white)+el(50,43,40,c,17)+g('translate(20 -6) scale(.58)',icons[goods[recipes[i][1][0]][1]])+p('M32 64Q50 76 71 63','none','stroke="#4bc0db" stroke-width="4"'),w,'0 0 100 100',3)}
const kitchenTable=svg(box(18,60,8,31,3,'#a66642')+box(76,60,8,31,3,'#a66642')+box(5,41,90,29,9,'#ee7263')+el(50,43,45,'#fff2bf',15)+p('M8 48Q18 70 26 55Q37 78 49 58Q64 78 75 55Q83 70 92 48',cream),167,'0 0 100 100',2.4).replace('height="167"','height="107" preserveAspectRatio="none"')
const potSvg=svg(box(5,47,90,11,4,'#784833')+box(13,39,74,43,16,'#dd7132')+box(43,18,14,15,5,'#79402c')+p('M9 42Q48 7 91 42Z','#f9a657')+box(8,37,84,8,4,gold)+shine(29,54),83)
function drawCafe(){
 let pots=list(2,i=>{let a=L().pots[i],t=a?seconds(a.due):0;return '<button class="pen" style="'+pos(156+i*118,294)+'width:114px;height:103px" onclick="stove('+i+')">'+(a&&!t?dishIcon(a.k,85):potSvg)+'<span class="out">'+(!a?'灶台 '+(i+1):t?t+' 秒':'出锅！')+'</span></button>'})
 return pots+list(3,i=>{let j=L().guests[i],a=L().cooked[j];return '<button class="station" style="'+pos(237+i*238,463)+'" onclick="table('+i+')"><div class="server">'+animal(140,['#ebaa63','#fff0d3','#d2baee'][i],[2,4,6][i],shirts[i],i==1?1:2)+'</div><div class="table">'+kitchenTable+'</div><div class="dish">'+dishIcon(j,64)+'</div><span class="order">'+(a?'可以上菜！':recipes[j][0])+'</span><span class="out">'+['阿榛','桃桃','晚安'][i]+' · '+(a?'上菜':'点单')+'</span></button>'})+'<button class="farmhint" onclick="menu()">餐厅 '+Math.floor(L().served/3+1)+' 星　·　已招待 '+L().served+' 桌　·　点灶台做菜，点客人上菜</button>'
}
function missing(i){return recipes[i][1].filter(k=>!qty(k))}
function menu(stoveId=-1){panel('蜂蜜餐厅 · '+(stoveId<0?'菜谱':'第 '+(stoveId+1)+' 口灶'),grid(list(12,i=>{let [n,req,d,c]=recipes[i];return '<div class="cell recipe">'+row(dishIcon(i,42),n,'<small>'+c+' 币</small>')+'<small>'+req.map(k=>'<span class="'+(!qty(k)?'notice':'')+'">'+goods[k][0]+'×'+qty(k)+'</span>').join('　')+'</small>'+btn(missing(i).length?'查看缺料':'开火 · '+d+' 秒','cook('+i+','+stoveId+')',missing(i).length?'':'green')+'</div>'}))+'<div style="margin-top:12px">'+row(btn('成品仓库','bag(2)'),btn('菜园','go(3)'),btn('牧场','go(8)'))+'</div>',993)}
function cook(i,s=-1){
 let req=missing(i);if(req.length)return panel('还缺这些食材',grid(req.map(j=>'<div class="cell">'+item(j,65)+goods[j][0]+btn(j<12?'去菜园':j<16?'去牧场':'去钓鱼','go('+(j<12?3:j<16?8:1)+')')+'</div>').join(''))+'<p>每道菜所列食材各用一份。收获后就能来烹饪了。</p>'+btn('回菜谱','menu()'))
 if(s<0)s=L().pots.indexOf(null);if(s<0||L().pots[s])return toast('两口灶都在忙，等铃响来收菜吧')
 let [n,q,t]=recipes[i];q.forEach(k=>change(k,-1));L().pots[s]={k:i,due:Date.now()+t*1000};hide();gain(0,2,n+' 开始烹饪')
}
function stove(i){let a=L().pots[i];if(!a)return menu(i);let t=seconds(a.due);if(t)return toast(recipes[a.k][0]+' 还要 '+t+' 秒');L().cooked[a.k]++;L().pots[i]=null;gain(0,4,recipes[a.k][0]+' 出锅啦！点客人上菜')}
function table(i){let j=L().guests[i];panel('第 '+(i+1)+' 桌 · '+['阿榛','桃桃','晚安'][i],row(dishIcon(j,112),'<div><h3>想吃'+recipes[j][0]+'</h3>现成 '+L().cooked[j]+' 份　·　收入 '+recipes[j][3]+' 币</div>')+'<p>按点单上菜另有小费。也可以推荐今天做好的菜。</p>'+row(btn('换位客人','nextGuest('+i+')'),L().cooked[j]?btn('上菜','serve('+i+','+j+')','green'):btn('去做这道菜','cook('+j+')','green'))+'<p></p>'+grid(L().cooked.map((n,k)=>n&&k!=j?btn(recipes[k][0]+' × '+n,'serve('+i+','+k+')','slim'):'').join('')),720)}
function nextGuest(i){L().guests[i]=(L().guests[i]+1)%12;hide();gain()}
function serve(i,j){if(!L().cooked[j])return;let tip=L().guests[i]==j?20+Math.min(50,L().served*3):0;L().cooked[j]--;L().served++;advanceTask(2);L().guests[i]=(j+3+L().served)%12;hide();gain(recipes[j][3]+tip,15,tip?'客人很满意！含小费 '+tip+' 币':'客人吃饱啦')}


// 邻居、育种与订单
const friends=[['田田',[2,4,1,3,0,5],5],['桃桃',[7,1,6,4,9,0],9],['晚安',[8,10,9,7,3,6],10]]
function drawFriend(){let [n,types]=friends[guest];return types.map((kind,i)=>{let until=L().visits[guest*6+i],ready=until&&seconds(until)>0,c={kind,phase:ready?1:i%3==0?1:3,end:ready?until:0,pest:!ready&&i%3==2};return plot(i,c,333+i%3*185,370+Math.floor(i/3)*115,true)}).join('')+'<button class="farmhint" onclick="friendsPage()">'+n+'的菜园　·　好感 '+L().friend[guest]+'　·　'+(L().gifts[guest]?'有回礼！点红信箱':'可以摘熟果、浇水和除虫')+'</button>'}
function visitField(i){let x=guest*6+i,l=L(),q=friends[guest][1][i];if(seconds(l.visits[x]))return toast('这块田歇一会儿，'+seconds(l.visits[x])+' 秒后再来');l.visits[x]=Date.now()+90000;let msg;if(i%3==1){change(q,1);msg='分享了'+goods[q][0]+' × 1'}else{l.helpers++;msg=i%3==2?'帮忙赶走了小虫':'帮忙浇了水'}l.friend[guest]++;if(l.friend[guest]%3==0)l.gifts[guest]++;gain(0,4,msg+'　好感 +1')}
function friendsPage(){panel('邻居通讯录',grid(friends.map(([n,a,k],i)=>'<div class="cell shop">'+animal(91,['#fcdeab','#fff0d3','#bb9eee'][i],[2,4,5][i],shirts[i],1)+n+'　♥ '+L().friend[i]+'<small>回礼 '+L().gifts[i]+' 封</small>'+btn('去串门','visit('+i+')','green')+'</div>').join(''))+'<p>这里住着三位小镇居民。每互动三次，信箱里就会有回礼。<br>这是单人游戏中的邻居，菜园会在 90 秒后更新。</p>'+btn('回自己家','go(3)'),704)}
function visit(i){guest=i;residents[11][0][2]=friends[i][0];residents[11][0][3]=['#fcdeab','#fff0d3','#bb9eee'][i];residents[11][0][4]=[2,4,5][i];go(11)}
function mailbox(){let [n,,k]=friends[guest];panel(n+'的回信','<div class="paper">'+['今天记得来摘西瓜，靠篱笆那颗最甜。走之前帮我浇一下地好吗？','想尝尝用自家种的玫瑰泡的茶吗？我在信封里藏了些花种。','等到傍晚，薰衣草的香味会飘到月灯森林。下次一起来听水晶唱歌吧。'][guest]+'</div><p>现有回礼 '+L().gifts[guest]+' 封　·　每封含 '+goods[k][0]+'种子 × 2 和肥料 × 1</p>'+row(btn('其他邻居','friendsPage()'),btn('收下回礼','receive()','green')))}
function receive(){if(!L().gifts[guest])return toast('帮忙浇水、除虫或摘果，攒满三次就有回礼');L().gifts[guest]--;S.seeds[friends[guest][2]]+=2;L().fert++;hide();gain(0,3,'种子和肥料放好了')}
const crosses=[[8,1,9],[9,7,10],[8,9,11],[10,4,11]]
function drawGlass(){return list(3,i=>{let a=L().pots2[i],t=a?seconds(a.due):0;return '<button class="growpot" style="'+pos(337+i*244,462)+'" onclick="greenhouse('+i+')">'+svg(p('M14 58H86L74 93H26Z','#bc6436')+box(9,50,82,15,6,'#f99a55')+el(50,51,39,'#7d3d21',9)+(!a?'':g('translate(19 -4) scale(.62)',t?icons.bud:icons[crops[a.k][1]]))+g('translate(40 67) scale(.2)',star),137,'0 0 100 100',2.7)+'<span class="out">'+(!a?'＋ 培育':t?t+' 秒':'收取'+crops[a.k][0]+'种子')+'</span></button>'})+'<button class="farmhint" onclick="journal()">花粉配对能得到稀有种子　·　点喷泉领每日花种</button>'}
function greenhouse(i=-1){
 if(i<0)i=L().pots2.indexOf(null)
 if(i<0)return toast('三个花盆都在使用，点成熟花盆收种子')
 let a=L().pots2[i];if(a){if(seconds(a.due))return toast('再等 '+seconds(a.due)+' 秒，花就开啦');S.seeds[a.k]+=3;L().pots2[i]=null;gain(0,12,crops[a.k][0]+'种子 × 3');return}
 panel('玻璃温室 · 花粉配对',grid(crosses.map(([x,y,z],j)=>'<div class="cell" style="width:307px">'+row(item(x,52),'＋',item(y,52),'→',item(z,65))+'<small>'+goods[x][0]+' × '+qty(x)+'　'+goods[y][0]+' × '+qty(y)+'</small>'+btn('培育'+goods[z][0],'cross('+i+','+j+')','green')+'</div>').join(''))+'<p>每种材料各消耗一份。30 秒后得到三袋种子。<br>收获的虹光花可在委托板兑换奖励。</p>'+btn('买种子','seeds()'),735)}
function cross(i,j){let [x,y,z]=crosses[j];if(L().pots2[i])return;if(!qty(x)||!qty(y))return toast('需要各一份成熟的'+goods[x][0]+'和'+goods[y][0]);change(x,-1);change(y,-1);L().pots2[i]={k:z,due:Date.now()+30000};hide();gain(0,3,'花粉已经落进土里')}
function fountain(){if(L().today==day())return toast('今天的花种已领过，明天再来');L().today=day();[8,9,10].forEach(i=>S.seeds[i]+=2);gain(0,2,'向日葵、玫瑰、薰衣草种子各 2 袋')}
const ordersData=[
 ['野餐篮',[[0,2],[1,1]],112],['早餐铺',[[12,1],[2,2]],124],['花店橱窗',[[8,2],[9,1]],164],
 ['蓝莓软糖',[[7,2],[15,1]],202],['船长的便当',[[3,2],[17,1]],142],['冷饮小车',[[4,2],[13,1]],184],['棉绒围巾',[[14,2],[10,1]],264],
 ['礼堂装饰',[[6,2],[8,2]],218],['学校午餐',[[5,3],[12,2]],180],['彩虹邮票',[[11,1],[9,1]],250],
 ['下午茶会',[[16,1],[13,1]],202],['夜市甜品',[[1,2],[15,1]],158],['丰收花车',[[2,3],[6,1]],168],['农场早点',[[12,1],[0,1]],95]]
const readyOrder=k=>ordersData[k][1].every(([i,n])=>qty(i)>=n)
function orders(){panel('松果镇 · 庄园委托',grid(L().tickets.map((k,i)=>{let [n,q,r]=ordersData[k];return '<div class="cell board"><b>'+n+'</b>'+q.map(([j,count])=>row(item(j,49),'<span class="'+(qty(j)<count?'notice':'')+'">'+goods[j][0]+'　'+qty(j)+' / '+count+'</span>')).join('')+cash(Math.round(r*(1+.2*Math.max(0,V().build[1]-1))))+row(btn('换单','replaceOrder('+i+')','slim'),btn('交货','deliver('+i+')','slim '+(readyOrder(k)?'green':'')))+'</div>'}).join(''))+'<p>已送达 '+L().sent+' 单　·　每单另送一包肥料和 16 经验</p>'+row(btn('回菜园','go(3)'),btn('丰收图鉴','journal()'),btn('庄园纪念册','albumLand()','green')),858)}
function replaceOrder(i){let a=L().tickets,j=a[i];do{j=(j+1)%ordersData.length}while(a.includes(j));a[i]=j;save();orders()}
function deliver(i){let k=L().tickets[i],[title,req,n]=ordersData[k];if(!readyOrder(k))return toast('材料还不够，红色显示的是缺少的货物');req.forEach(([j,count])=>change(j,-count));L().sent++;L().fert++;advanceTask(5);gain(Math.round(n*(1+.2*Math.max(0,V().build[1]-1))),16,title+' 送到了，肥料 +1');replaceOrder(i)}
const achievements=[
 ['菜园新手',()=>L().grown.reduce((a,b)=>a+b,0),12,'收获作物','farm'],['牧场搭档',()=>L().bonus,8,'采收畜产','milk'],['宴会主厨',()=>L().served,6,'招待客人','cake'],
 ['邻里之星',()=>L().helpers,9,'帮邻居照料','water'],['特快专递',()=>L().sent,6,'完成委托','mail'],['花房主人',()=>L().grown.filter(Boolean).length,12,'解锁作物','rainbow']]
function albumLand(){panel('庄园纪念册',grid(achievements.map(([name,value,target,desc,k],i)=>'<div class="cell board" style="min-height:160px">'+row(icon(k,54),name)+'<small>'+desc+'　'+value()+' / '+target+'</small>'+meter(value()/target*100)+btn(L().earned.includes(i)?'已盖章':value()>=target?'领取 100 币':'继续努力','prize('+i+')','slim '+(value()>=target?'green':''))+'</div>').join(''))+'<p>每枚纪念章另送一袋虹光花种子、三包肥料。</p>'+row(btn('庄园委托','orders()'),btn('职业手册','jobs()')),872)}
function prize(i){let a=achievements[i];if(L().earned.includes(i)||a[1]()<a[2])return;L().earned.push(i);S.seeds[11]++;L().fert+=3;gain(100,20,'盖章成功！');albumLand()}
function farmGuide(){panel('庄园手册 · '+level()+' 级','<p>先点「一键照料」收菜，再点空地播种。每一轮都要浇三次水，等水滴出现再浇。施肥能缩短等待并增产，遇到虫子点一下就能赶走。</p><p>玉米喂奶牛，胡萝卜喂蛋鸡。牛奶和鸡蛋能送去餐厅。缺材料时可以去邻居家摘些成熟的果子，也能到温室领花种。</p><p>每 48 经验升一级。升到 2 级可购买更多种子，3 级可买薰衣草。虹光花需要在温室培育。</p>'+row(btn('看图鉴','journal()'),btn('纪念册','albumLand()'),btn('去餐厅','go(9)','green')),675)}
const lessons=[
 ['园艺课','farm','在菜园时，每 6 秒替你浇一块地或赶一次虫。','遇到叶子上的小瓢虫，应该先用什么工具？',['除虫工具','收获篮','种子袋']],
 ['潜水课','water','可从晴帆湖的灯塔下潜，和伙伴一起找珍珠。','潜水前要检查什么？',['氧气余量','邮票颜色','雪橇速度']],
 ['烹饪课','cake','伙伴会替你把煮好的菜收进餐厅仓库。','做一盘田园煎蛋，需要哪两样食材？',['鸡蛋和胡萝卜','草莓和牛奶','番茄和鱼']]]
function school(){let f=S.flags;panel('林间课堂 · '+safe(S.pet),row(buddy(75,stage()),'已获 '+lessons.filter((l,i)=>f['class'+i]).length+' / 3 张证书')+'<div style="height:15px"></div>'+grid(list(3,i=>{
 let [name,k,desc]=lessons[i],learned=f['class'+i],now=f.studying==i+1,t=seconds(f.bell||0)
 let action=learned?(i==1?'dive()':'autoPet('+i+')'):now?(t?'school()':'exam('+i+')'):'enrol('+i+')'
 return '<div class="cell board">'+icon(k,69)+'<b>'+name+'</b><small style="height:53px">'+desc+'</small>'+btn(learned?(i==1?'下潜寻宝':f['working'+i]?'暂停帮忙':'启用帮忙'):now?(t?'上课中 '+t+' 秒':'参加测验'):'报名 · 20 秒',action,'green slim')+'</div>'}))+'<p>课程免费，每次学一门。上课期间可以去别处玩。<br>潜水找到的珍珠可换种子和肥料。</p>'+row(btn('珍珠商店 · '+(f.pearls||0)+' 颗','pearlShop()'),btn('照顾伙伴','pet()')),873)
 if(f.studying&&seconds(f.bell)){let node=[...document.querySelectorAll('.board button')][f.studying-1],timer=setInterval(()=>{let left=seconds(f.bell);if(!left){school();return}node.textContent='上课中 '+left+' 秒'},500);cleanup=()=>clearInterval(timer)}
}
function enrol(i){if(S.flags.studying)return toast('小鸟还在上课，先完成那门测验吧');S.flags.studying=i+1;S.flags.bell=Date.now()+20000;save();school()}
function exam(i){if(S.flags.studying!=i+1||seconds(S.flags.bell))return;let [name,k,desc,q,a]=lessons[i];panel(name+' · 结课小测',row(buddy(114,stage()))+'<p>'+q+'</p>'+grid(shuffle([0,1,2]).map(j=>btn(a[j],'answerClass('+i+','+j+')')).join('')),646)}
function answerClass(i,j){if(S.flags.studying!=i+1||seconds(S.flags.bell))return;if(j)return toast('再想一想吧');S.flags['class'+i]=true;S.flags['working'+i]=true;S.flags.studying=0;S.bond++;gain(0,12,'获得'+lessons[i][0]+'证书，亲密度 +1');actors();school()}
function autoPet(i){let k='working'+i;S.flags[k]=!S.flags[k];save();school()}
setInterval(()=>{if(!S.flags.class0||!S.flags.working0||scene!=3||$('shade').children.length)return;let i=S.farm.findIndex(c=>[2,4].includes(fieldState(c)));if(i<0)return;let r=till(i,fieldState(S.farm[i]));if(r){gain(0,r[2]);burst(...bedPos(i),r[0],safe(S.pet)+'帮忙了')}},6000)
setInterval(()=>{if(!S.flags.class2||!S.flags.working2)return;let i=L().pots.findIndex(a=>a&&!seconds(a.due));if(i<0)return;let a=L().pots[i];L().cooked[a.k]++;L().pots[i]=null;gain(0,4,safe(S.pet)+'已收好'+recipes[a.k][0])},1700)
icons.pearl=el(50,49,37,'#ecd8fc')+el(47,45,32,'#ffeffa',31,no)+el(35,33,12,white,8,no)+g('translate(55 2) scale(.39)',star)
function pearlShop(){panel('湖底的珍珠铺',row(icon('pearl',75),'你有 '+(S.flags.pearls||0)+' 颗珍珠')+'<p>从晴帆湖潜入水下，在贝壳里寻找珍珠。</p>'+grid(btn('3 颗换 4 包肥料','tradePearl(0)'),btn('6 颗换 2 袋虹光花种','tradePearl(1)'),btn('10 颗换 150 币','tradePearl(2)'))+'<p>'+btn('去寻宝','dive()','green')+'</p>')}
function tradePearl(i){let n=[3,6,10][i];if(!(S.flags.pearls>=n))return toast('珍珠还不够，去晴帆湖找找吧');S.flags.pearls-=n;if(i==0)L().fert+=4;if(i==1)S.seeds[11]+=2;gain(i==2?150:0,0,'兑换成功');pearlShop()}
let swim=()=>{}
function dive(){
 if(!S.flags.class1)return school()
 const shell=svg(p('M50 79Q28 79 10 48Q1 31 19 30Q17 13 34 20Q49 0 64 19Q87 12 82 32Q102 34 86 53Q68 81 50 79Z','#ffa6c4')+p('M50 72L20 32M50 73L36 23M50 73L63 23M50 73L81 36','none','stroke="#df5788"')+el(50,76,37,'#ffccd7',12)+g('translate(29 43) scale(.42)',icons.pearl),64)
 const jelly=svg(p('M28 55Q4 74 31 87M51 55Q31 65 52 91M75 55Q57 71 76 88','none','stroke="#ffc0e1" stroke-width="7"')+p('M9 55Q10 10 50 10Q91 10 91 55Q80 71 68 55Q49 72 33 55Q22 68 9 55','#f58fd3')+eye(35,41)+eye(64,41)+shine(38,23),64)
 let coral=list(31,i=>'<div style="position:absolute;bottom:-20px;left:'+i*27+'px;transform:scale('+(0.6+i%5*.18)+') rotate('+(i%2?17:-20)+'deg)">'+svg(p('M52 99Q-8 12 49 1Q31 41 62 56Q94 21 86 4Q112 47 52 99Z',i%2?'#259e9a':'#41bf92','stroke="#086475"'),85)+'</div>')
 panel('晴帆湖 · 珍珠潜水湾','<div id="air"></div><div id="sea" style="position:relative;touch-action:none;cursor:crosshair;width:800px;height:340px;margin:10px auto;border:4px solid #80462c;border-radius:26px;overflow:hidden;background:repeating-linear-gradient(115deg,transparent 0 67px,#caffff19 72px 100px,transparent 110px 180px),linear-gradient(#73efef,#169eca,#12538c)">'+coral+list(24,i=>'<div style="position:absolute;left:'+i*37%775+'px;top:'+i*79%302+'px;opacity:.42;border:2px solid white;width:'+(i%12+6)+'px;height:'+(i%12+6)+'px;border-radius:50%"></div>')+'<div id="diver" style="position:absolute;left:80px;border-radius:50%;border:3px solid #bbffffbd;box-shadow:inset 5px 4px 4px #ffffff9c;background:#7cecff66">'+buddy(62,stage())+'</div></div><div>上下移动鼠标、触摸水面或按 ↑ ↓，接贝壳，避开水母。碰到水母会损失 3 秒氧气。</div><p style="margin-bottom:0">'+btn('带珍珠上岸','swim(0)')+'</p>',892)
 let y=154,target=y,t=20,n=0,objs=[],next=0,id,last=performance.now(),count=0
 function finish(){S.flags.pearls=(S.flags.pearls||0)+n;gain(0,n,'珍珠已装进口袋');panel('潜水归来',row(icon('pearl',96))+'<p>这次找到 '+n+' 颗珍珠，共有 '+S.flags.pearls+' 颗。</p>'+row(btn('珍珠商店','pearlShop()'),btn('再下一次水','dive()','green')))}
 swim=d=>{if(!d)return finish();target=clamp(target+55*d,0,262)}
 cleanup=()=>{cancelAnimationFrame(id);swim=()=>{}}
 $('sea').onpointermove=$('sea').onpointerdown=e=>{target=clamp((e.clientY-$('sea').getBoundingClientRect().top)/scale-35,0,262)}
 function diveLoop(now){let dt=clamp((now-last)/1000,0,.05);last=now;t-=dt;next-=dt;if(t<=0)return finish();y+=clamp(target-y,-380*dt,380*dt);$('diver').style.top=y+'px'
 if(next<=0){let bad=++count%3==0,o=document.createElement('div'),h=18+Math.random()*228;o.style.cssText='position:absolute;top:'+h+'px;left:810px';o.innerHTML=bad?jelly:shell;$('sea').append(o);objs.push({o,h,bad,x:800});next=.95}
 for(let a of objs){a.x-=dt*224;a.o.style.left=a.x+'px';if(Math.hypot(a.x-80,a.h-y)<48){if(a.bad){t-=3;tone(-6);$('sea').animate([{filter:'hue-rotate(100deg)'},{filter:'none'}],300)}else{n++;tone(19)}a.x=-100}if(a.x< -70)a.o.remove()}
 objs=objs.filter(a=>a.x>=-70);$('air').innerHTML=row('氧气 '+Math.max(0,Math.ceil(t))+' 秒',meter(5*t),'珍珠 × '+n);id=requestAnimationFrame(diveLoop)}
 id=requestAnimationFrame(diveLoop)
}
document.addEventListener('keydown',e=>{if(!$('sea'))return;if(e.key=='ArrowUp'||e.key=='ArrowDown'){e.preventDefault();swim(e.key=='ArrowUp'?-1:1)}})
spots[1].push([832,194,136,119,'潜水湾','dive()'])
spots[5].push([393,230,140,133,'林间课堂','school()'])


names.push('铃铛牧场','蜂蜜餐厅','玻璃温室','邻居花园')
keys.push('milk','cake','rose','home')
stars.push([782,167],[365,190],[848,162],[913,249])
ground.push(352,418,409,367)
tunes.push([7,4,2,4,7,12,9,7,4,0,2,0,4,0,7,0],[7,12,16,14,12,7,4,0,5,9,12,11,7,4,2,0],[12,14,16,19,21,0,19,12,16,14,12,7,9,0,7,0],[4,7,12,9,7,4,2,0,4,5,9,7,4,2,0,0])
spots[3]=[[240,275,218,108,'种子铺','seeds()'],[861,257,153,112,'农具铺','market()'],[1090,216,145,64,'摘苹果','apple()']]
spots.push(
 [[281,256,307,111,'领养小动物','nursery()'],[950,243,239,90,'饲料铺','market()'],[1130,345,116,89,'去钓鱼','go(1)']],
 [[206,242,245,101,'厨房菜谱','menu()'],[617,288,270,151,'餐厅仓库','bag(2)'],[1025,366,239,162,'结算委托','orders()']],
 [[189,325,223,162,'种子铺','seeds()'],[593,293,249,166,'花种喷泉','fountain()'],[1000,333,272,164,'花粉配对','greenhouse()']],
 [[222,280,231,135,'换个邻居','friendsPage()'],[619,277,151,127,'红信箱','mailbox()'],[1044,264,168,107,'摘苹果','apple()']])
residents[3][0][0]=120
residents[3][0][1]=483
residents[3][0][7]='先收下田里成熟的胡萝卜和草莓吧！<br>每块地要浇三轮水，遇到小虫点一下就行。'
residents[3][0][8]='翻开庄园手册'
residents[3][0][9]='farmGuide()'
residents.push([[113,492,'奶糖','#f9d28a',2,'#499dd6',2,'幼崽第一次吃饱就会长大。<br>喂它爱吃的食物，收成会多一份！','看看小动物','nursery()']],[],[[1063,506,'小茉','#ffe7cd',4,'#e68187',1,'用向日葵和玫瑰的花粉配对，能得到虹光花。','看看配方','greenhouse()']],[[125,495,'田田','#fcdeab',2,'#e57543',1,'熟了的果子可以摘走，缺水的苗就拜托你了！','查看信箱','mailbox()']])
spots[0][2][4]='蜂蜜餐厅'
spots[0][2][5]='go(9)'
spots[2].push([785,300,90,123,'菜园','go(3)'])

let bell=''
setInterval(()=>{
 if(isLand())beds()
 let now=L().pots.map(a=>a&&seconds(a.due)==0?'1':'0').join('')
 if(now!=bell&&now.includes('1')&&bell&&[...now].some((d,i)=>d=='1'&&bell[i]=='0')){ding();if(!$('shade').children.length)toast('叮！餐厅的菜做好啦，记得出锅')}
 bell=now
},550)


// 河谷新家。保留旧物品编号，第二批作物从物品 20 开始。
const gid=k=>k<12?k:k+8,V=()=>S.valley
const moreNames='白萝卜 卷心菜 茄子 红辣椒 黄瓜 土豆 甜椒 豌豆 青葱 西兰花 菜花 香菇 苹果 水蜜桃 甜橙 葡萄 柠檬 菠萝 樱桃 香梨 火龙果 香蕉 石榴 猕猴桃 郁金香 雏菊 荷花 牵牛花 鸢尾 百合 康乃馨 牡丹 薄荷 棉花 稻米 冰晶花 黄甜椒 樱桃萝卜 莲藕 芦笋 秋葵 紫薯 生菜 苦瓜 姜 竹笋 花生 青豆 牛油果 无花果 芒果 木瓜 荔枝 杨桃 蓝葡萄 椰子 柿子 榴莲 山竹 树莓 奶白菜 小葱 洋葱 大蒜 菠菜 芹菜 南瓜花 丝瓜 芋头 西葫芦 娃娃菜 红薯 黑莓 桑葚 杨梅 雪莲果 枇杷 梅子 西梅 金橘 百香果 哈密瓜 柚子 红枣 罗勒 迷迭香 香菜 香茅 茴香 紫苏 鼠尾草 百里香 肉桂 香草荚 八角 胡椒 燕麦 荞麦 高粱 大麦 黑米 小米 油菜 大豆 红豆 绿豆 芝麻 甜菜 山茶花 风信子 栀子花 绣球花 铃兰 金盏花 睡莲 蝴蝶兰 天堂鸟 紫藤 彼岸花 月见草 贝珠花 潮心瓜 蓝晶莓 海星果 珊瑚穗 日光桃 金螺椒 霞翼花 极光梨 月牙藤 星灯果 雪绒蕊'.split(' ')
moreNames.forEach((n,i)=>{let lv=1+(i%6),t=18+lv*6+Math.floor(i/6)*3,v=t-3+i%3*4;crops.push([n,'new'+i,lv*3+2,t,lv,v]);goods.push([n,'new'+i,v])})
const categories=['田园经典','蔬菜菌菇','四季果园','花卉粮作','新鲜蔬菜','丰饶果林','菜园新味','山野果实','芳香草木','五谷丰登','空岛花信','潮汐珍种']
const atlas=[[[0,358,720,1079,1448],[0,405,677,1086]],[[0,364,725,1085,1448],[0,356,710,1086]],[[0,356,718,1081,1448],[0,351,718,1086]],[[0,361,724,1084,1448],[0,348,713,1086]],[[0,361,719,1085,1448],[0,352,715,1086]]]
atlas.push([[0,360,724,1084,1448],[0,360,710,1086]],[[0,358,720,1080,1448],[0,352,713,1086]])
for(let k=0;k<6;k++)atlas.push([[0,362,724,1086,1448],[0,362,724,1086]])
const cropSheet6=i=>i<5?20+i:i<7?45+i:46+i
function sprite(i,w,h=0){
 let tile=Math.floor(i/12),[xs,ys]=atlas[tile],x=i%4,y=Math.floor(i%12/4),sx=xs[x],sy=ys[y],sw=xs[x+1]-sx,sh=ys[y+1]-sy
 return '<i class="spr a'+tile+'" style="width:'+w+'px;height:'+(h||w*sh/sw)+'px;background-size:'+144800/sw+'% '+108600/sh+'%;background-position:'+sx*100/(1448-sw)+'% '+sy*100/(1086-sh)+'%"></i>'
}
const styleAtlas=document.createElement('style');styleAtlas.textContent=list(13,i=>'.a'+i+'{background-image:url('+art[cropSheet6(i)]+')}')+list(20,i=>'.bg'+i+'{background-image:url('+art[i]+')}')+'.worldsheet{background-image:url('+art[25]+')}';document.head.append(styleAtlas)
const jobs3=['河谷百货','东岸木场','琥珀矿洞','潮汐海湾','星轨天台','匠心工坊','彩蝶花谷','落日秘岛']
names.push(...jobs3);keys.push('gift','plant','gem','pearl','star','lamp','rose','coin')
stars[3]=[1102,162];stars.push([674,189],[441,178],[788,218],[937,145],[625,125],[829,271],[303,177],[484,219])
ground.push(493,406,398,422,389,434,415,403)
tunes.push(...tunes.slice(0,8).map((a,i)=>a.slice(i+2).concat(a.slice(0,i+2)).map(n=>n?n+2:0)))
const lots=Array.from({length:24},(_,i)=>12+i%6+Math.floor(i/6)*10)
function blankValley(){return{land:lots.slice(),build:[0,0,0,0],mat:[12,8,2,0,0,0],seen:Array(20).fill(0),last:3,quest:0,clues:[],marks:[],tickets:0,bonusDay:'',shopDay:'',tasks:[0,0,0,0,0,0],daily:[],day:'',fishTank:[],bugs:Array(8).fill(0),stars:0,flights:0,album:[],quality:1,weather:0,volume:70,flags:[],designs:[],cropBook:[],custom:0,style:0,pack:0,helper:0,market:0,sale:0,story:0,orient:[],homeTheme:0}}
function validateValley(a,v){if(!a){if(v.farm.length>12)throw Error('旧存档');return null}
 let d=blankValley(),num=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e12
 for(let k of Object.keys(d)){let x=a[k];if(Array.isArray(d[k])){if(!Array.isArray(x)||x.length<d[k].length||x.length>128||!x.every(num))throw Error(k)}
 else if(typeof d[k]=='string'){if(typeof x!='string'||x.length>15)throw Error(k)}
 else if(!num(x))throw Error(k);d[k]=x}
 if(d.land.length!==v.land.plots||d.land.some(i=>i>59)||new Set(d.land).size!=d.land.length||d.build.some(n=>n>3)||d.last>19||d.quest>10||d.volume>100||d.weather>3||d.homeTheme>3||d.custom>3||d.style>3||v.farm.length!=60)throw Error('数据不完整')
 return d
}
function settle(newGame){
 if(!V()){
  S.valley=blankValley();L().plots=24;S.gold+=120
  if(newGame){let order=[8,8,2,2,36,36,48,3,0,0,72,72,1,1,64,71,97,97,6,6,110,5,7,7]
   S.farm=order.map((kind,i)=>[21,22,23].includes(i)?null:{kind,end:1,phase:[10,11,16,17,18,19,20].includes(i)?1:3,pest:i==17})}
  else for(let i=12;i<18;i++)S.farm[i]={kind:[12,13,24,25,36,37][i-12],end:1,phase:3}
 }
 while(S.farm.length<60)S.farm.push(null)
 while(S.seeds.length<48)S.seeds.push(3)
 while(S.seeds.length<120)S.seeds.push(1)
 while(S.seeds.length<crops.length)S.seeds.push(0)
 while(L().grown.length<crops.length)L().grown.push(0)
 while(L().store.length<goods.length)L().store.push(0)
 if(V().day!=day()){V().day=day();V().daily=[];V().tasks=[0,0,0,0,0,0]}
}
const mats=['原木','石料','晶石','彩贝','星砂','丝线']
const matIcon=['wood','rock','gem','pearl','star','wool']
Object.assign(icons,{
gem:p('M5 39L23 14H78L96 39L51 91Z','#4ed7eb')+p('M5 39H95L50 91L30 39L50 14L69 39L50 91','#9ef3ff')+p('M5 39L31 39L51 90Z','#3399ea')+p('M51 90L69 39H95Z','#2965cc')+shine(31,24),
wood:g('rotate(-26 50 50)',box(10,25,80,53,20,'#b86831')+p('M23 32H68M19 44H66M22 66H67','none','stroke="#e8a356"')+el(69,51,23,'#ffe09c',26)+el(69,51,12,'#ffbc71',15)+el(69,51,4,'#af6b35')),
rock:p('M8 71L19 34L51 15L79 25L95 68L73 83L25 81Z','#928e9a')+p('M19 34L51 15L79 25L56 46Z','#e0deed')+p('M56 46L79 25L95 68L73 83Z','#706178'),
hammer:g('rotate(37 50 50)',box(40,26,19,70,6,'#df8735')+box(12,11,76,29,7,'#8caaba')+box(13,9,15,33,5,'#d3eef3')+box(74,9,15,33,5,'#d3eef3')+shine(52,20,15)),
spade:g('rotate(38 50 50)',box(44,23,12,53,5,'#e9953c')+box(33,5,34,21,8,'#ffd366')+p('M24 55H76Q79 82 50 96Q21 82 24 55Z','#b6d6dd')+p('M50 56V80')),
shop:box(13,33,74,55,6,'#ffdb8e')+box(24,52,25,36,3,'#57b3c4')+box(56,54,22,21,3,'#5ac5cb')+list(5,i=>p('M'+(17+i*13)+' 13h13L'+(5+18*(i+1))+' 37q-9 21 -18 0Z',i%2?'#fff5cd':'#ef5d49')),
sunny:el(50,50,30,gold)+list(8,i=>g('rotate('+i*45+' 50 50)',p('M50 4V12','none','stroke="#d58526" stroke-width="7"')))+shine(40,35),
gear:el(50,50,36,'#88b9ba')+list(8,i=>g('rotate('+i*45+' 50 50)',box(43,4,14,15,3,'#8bb5c2')))+el(50,50,18,white),
book:box(13,15,76,78,7,'#ab6636')+box(10,11,77,74,6,'#fff2c5')+box(10,7,76,70,8,'#36a992')+p('M25 10V74')+g('translate(30 18) scale(.47)',star)+p('M60 76V94L68 89L76 94V76',red),
arrow:p('M31 14L69 50L31 86','none','stroke-width="14"')})
function advanceTask(i,n=1){if(!V())return;if(V().day!=day())settle(false);V().tasks[i]+=n}
function addon(k){return V().flags.includes(k)}
function unlock(k){if(!addon(k))V().flags.push(k)}
function allowScene(i){if(i==13&&!V().build[1]){buildPage(1);return false}if(i==19&&(!V().stars||!V().flights)){islandGate();return false}return true}
function matLine(){return '<div class="materials">'+mats.map((name,i)=>'<span>'+icon(matIcon[i],29)+name+' '+V().mat[i]+'</span>').join('')+'</div>'}
const pill=(label,action,on=false)=>btn(label,action,'slim '+(on?'green':'')),tabs=(labels,at,fn)=>'<div class="tabs">'+labels.map((s,i)=>pill(s,fn+'('+i+')',i==at)).join('')+'</div>'


function hud(){
 let farm=scene==3,land=isLand(),v=V()
 $('game').classList.toggle('land',land);$('game').classList.toggle('valley',farm);$('game').dataset.weather=v.weather;$('game').dataset.room=scene==2?v.custom:'none'
 let xp=level()==12?48:L().xp%48
 const avatar='<button class="idplate" onclick="profile()"><span class="portrait">'+me(100)+'</span><span class="identity">'+safe(S.name)+' <i>Lv.'+level()+'</i></span><span class="coins">'+cash(S.gold)+'</span><span class="exp"><i style="width:'+xp/48*100+'%"></i></span></button>'
 let center='<button class="placard" onclick="worldMap()"><i>✦</i> '+names[scene]+' <i>✦</i></button>'
 let left='<div class="quick">'+'<span title="'+taskText()+'">'+nav('book','旅途','journey()',false,canQuest())+'</span>'+nav('shop','百货','go(12)')+nav('mail','委托','orders()',false,L().tickets.some(readyOrder))+'</div>'
 let right='<div class="skyTools">'+nav('news','松果报','news()',false,S.daily!=day())+nav('gift','每日','dailyPage()',false,hasDaily())+nav('gear','设置','settings()')+'</div>'
 let routes=land?'<div class="shortcuts">'+[3,8,9,10,11].map((n,i)=>'<button class="'+(scene==n?'current':'')+'" onclick="go('+n+')">'+['菜园','牧场','餐厅','温室','串门'][i]+'</button>').join('')+'</div>':''
 let dock=nav('map','地图','worldMap()',true)+nav('bag',farm?'仓库':'背包','bag()')
 if(farm)dock+=[['bud','自动'],['pack','种子'],['can','浇水'],['soilbag','施肥'],['bug','除虫'],['basket','收获'],['spade','开垦']].map(([k,t],i)=>nav(k,t,'chooseTool('+i+')').replace('class="nav ','class="nav '+(i==tool?'chosen ':'')).replace('</button>',(i==3?'<i class="count">'+L().fert+'</i>':'')+'</button>')).join('')+nav('water','一键照料','batch()')
 else dock+=nav('chat','说话','talk()')+nav('star','装扮','closet()')+nav('farm','菜园','go(3)')+nav('fish','钓鱼','go(1)')+nav('gift','游乐','arcade()')
 dock+=nav('pet','伙伴','pet()')+nav('home','回家','rooms()',true)
 let editBar=editing?'<div class="tip">点选家具，再点地板　'+(selected>=0?pill('收起','removeFurn()')+' ':'')+pill('家具','furniture()')+' '+pill('复原','undoRoom()')+' '+pill('完成','edit(false)',true)+'</div>':''
 $('hud').innerHTML=avatar+center+right+left+routes+'<div id="nav" class="'+(farm?'farmTools':'')+'">'+dock+'</div>'+editBar+exits()+(farm?'<button class="fieldJournal" onclick="journal()">'+icon('book',30)+'作物图鉴</button>':'')
}
const mapSlots=[[4,128,148],[14,403,148],[16,646,148],[7,860,148],[6,1080,148],[5,149,300],[13,363,300],[0,602,300],[12,842,300],[17,1082,300],[2,145,449],[3,364,449],[10,603,449],[11,855,449],[9,1084,449],[18,151,608],[8,377,608],[1,658,608],[15,884,608],[19,1101,608]]
function worldMap(){
 hide();$('shade').innerHTML='<div class="worldsheet"><button class="round close" aria-label="关闭" onclick="hide()">×</button><div class="mapHeading">松果群岛</div>'+mapSlots.map(([id,x,y])=>'<button class="isle '+(scene==id?'here':'')+'" style="'+pos(x,y)+'" onclick="go('+id+')"><span>'+(scene==id?'♟ ':id==13&&!V().build[1]||id==19&&(!V().stars||!V().flights)?'◇ ':'')+names[id]+(S.took.includes(id)?' <b>★</b>':'')+'</span></button>').join('')+'<div class="mapStats">踏足 '+V().seen.filter(Boolean).length+' / 20　　金星 '+S.took.length+' / 20　　◇ 待解锁</div><button class="mapIndex btn" onclick="indexPage()">地点索引</button></div>'
}
function indexPage(){let notes=['服装店 · 同桌的信','钓鱼 · 潜水','布置房间','种植 · 营造所','雪橇 · 猜谜','水晶 · 课堂','翻牌 · 气球','分拣 · 留声机','动物 · 产奶','烹饪 · 上菜','花粉配对','帮忙 · 回礼','百货 · 建材','采木 · 造船','挖矿 · 晶石','拾贝 · 出航','连星 · 星砂','裁缝 · 家具','捕蝶 · 丝线','宝箱 · 遗迹'];panel('旅行索引',grid(list(20,i=>'<button class="cell directory" onclick="go('+i+')"><b>'+names[i]+'</b><small>'+notes[i]+'</small></button>'))+'<p style="margin-bottom:0">'+btn('看全景地图','worldMap()')+'</p>',1010)}
function guide(){panel('松果邮局 · 河谷新家','<p>按 M 看地图，按 Esc 关闭窗口。点地面可走动，点建筑或居民互动。点头像能改名、备份和导入存档。</p><p>用底栏的开垦工具，沿田边的 ＋ 扩地。点河上的断桥修桥，在东岸木场采木，回来升级住所。点「旅途」查看冒险目标和收藏。</p>'+grid(btn('农场手册','farmGuide()'),btn('职业手册','jobs()'),btn('七封信','letters()'),btn('冒险旅途','journey()'),btn('旅行索引','indexPage()')))}
function settings(){panel('偏好与存档 · '+['河谷新家','第二家园','自由建造'][slotKeys.indexOf(key)],'<h3>户外天气</h3>'+row(['晴空','细雨','黄昏','星夜'].map((s,i)=>pill(s,'weather('+i+')',i==V().weather)).join(''))+'<p>天气只改变景色，矿洞和室内保持原有照明。</p>'+row(btn(S.sound?'关闭声音':'开启声音','sound();settings()'),'<input aria-label="音量" style="accent-color:#2b9887" type="range" min="0" max="100" value="'+V().volume+'" oninput="V().volume=+this.value;save()">',btn('选音乐','records()'))+'<hr><p>单机自动保存 · 请在清理浏览器数据前导出存档。</p>'+grid(btn('切换存档','slotsPage()','green'),key==slotKeys[2]?btn('补充物资','sandboxRefill()'):'',btn('居民证与备份','profile()'),btn('游戏帮助','guide()'),btn('全屏切换','fullScreen()'),btn('岛民护照','achievementsLink()'),btn('留影','photoMode()')),677)}
function fullScreen(){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('请用浏览器的全屏功能'))}catch{toast('请用浏览器的全屏功能')}}
function weather(i){V().weather=i;save();hud();settings()}
function photoMode(){hide();$('game').classList.add('photo');let b=document.createElement('button');b.id='photoBack';b.textContent='退出留影';b.className='btn';b.onclick=()=>{b.remove();$('game').classList.remove('photo')};$('game').appendChild(b);toast('已隐藏界面，可用系统截图保存。按 Esc 退出。')}
function records(){panel('留声机',grid(list(20,i=>pill(names[i],'tune('+i+')',S.tune==i)))+'<p>'+btn('跟随地点切歌','tune(-1)',S.tune<0?'green':'')+'</p>',770)}
function atmosphere(t){
 if(![0,1,3,4,6,8,11,13,15,19].includes(scene))return
 let m=V().weather
 if(m==1){ctx.fillStyle='#3675a531';ctx.fillRect(0,0,1200,700);ctx.strokeStyle='#ecfaff9c';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<145;i++){let x=(i*221+t*.067)%1200,y=(i*107+t*.47)%710;ctx.moveTo(x,y);ctx.lineTo(x+2,y+14)}ctx.stroke()}
 if(m==2||m==3){let a=ctx.createLinearGradient(0,0,0,675);a.addColorStop(0,m==2?'#ff783f55':'#14155299');a.addColorStop(1,m==2?'#a931451f':'#30277859');ctx.fillStyle=a;ctx.fillRect(0,0,1200,675);if(m==3){for(let i=0;i<35;i++){ctx.fillStyle='rgba(255,253,144,'+(.6+.35*Math.sin(i+t*.002))+')';ctx.beginPath();ctx.arc((i*211+t*.014)%1200,90+i*79%470+10*Math.sin(i+t*.001),2,0,7);ctx.fill()}}}
}
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('photoBack'))$('photoBack').click()})


// 以每格的四邻关系绘制连成一整块的土地
const neighbours=id=>[id>=10?id-10:-1,id%10<9?id+1:-1,id<50?id+10:-1,id%10?id-1:-1].filter(j=>j>=0)
const frontiers=()=>[...new Set(V().land.flatMap(neighbours))].filter(id=>!V().land.includes(id)).sort((a,b)=>a-b)
function geom(){let focus=V().land.every(id=>id%10>=2&&id%10<=7&&id>=10&&id<50)&&tool!==6;return focus?[99,68]:[77,54]}
function centerCell(id){let [w,h]=geom(),r=Math.floor(id/10),x=id%10;return [469+(x-4.5)*w,399+(r-2.5)*h]}
function bedPos(i){return centerCell(V().land[i]??0)}
function earth(){
 let [w,h]=geom(),s='',border='',light='',seams=''
 for(let id of V().land){let [cx,cy]=centerCell(id),x=cx-w/2,y=cy-h/2
 let [top,right,bottom,left]=[id-10,id%10==9?-1:id+1,id+10,id%10==0?-1:id-1].map(n=>!V().land.includes(n))
 let a='M'+x+' '+y+'h'+w,b='M'+(x+w)+' '+y+'v'+h,c='M'+(x+w)+' '+(y+h)+'h-'+w,d='M'+x+' '+(y+h)+'v-'+h
 border+=(top?a:'')+(right?b:'')+(bottom?c:'')+(left?d:'')
 light+=(top?a:'')+(left?d:'')
 seams+=(!bottom?c:'')+(!left?d:'')
 s+='<rect x="'+x+'" y="'+y+'" width="'+(w+.25)+'" height="'+(h+.25)+'" fill="url(#loam)"/>'+list(4,k=>'<path d="M'+(x+10+k*(w-18)/3)+' '+(y+9)+'q-5 '+(h/2-9)+' 0 '+(h-18)+'" fill="none" stroke="#7f391d" stroke-opacity=".24" stroke-linecap="round" stroke-width="6"/>')+list(11,i=>el(x+6+(i*31+id*7)%(w-11),y+4+(id*23+i*17)%(h-9),1.8,i%2?'#7b3d2799':'#ffd28c99',1.1,no))
 }
 return '<svg class="earth" width="1200" height="700" viewBox="0 0 1200 700"><defs><linearGradient id="loam" x2="0" y2="1"><stop stop-color="#99441c"/><stop offset=".2" stop-color="#bf632e"/><stop offset=".64" stop-color="#ce783b"/><stop offset="1" stop-color="#ab5024"/></linearGradient></defs><g stroke-linecap="round" stroke-linejoin="round">'+p(border,'none','stroke="#784023" stroke-width="17" transform="translate(0 3)"')+p(border,'none','stroke="#f5b568" stroke-width="13"')+p(border,'none','stroke="#8f4a2b" stroke-width="7"')+s+p(seams,'none','stroke="#833f21" stroke-width="2.5" opacity=".65"')+p(light,'none','stroke="#ffb76c" stroke-width="3"')+'</g></svg>'
}
function cropTile(i){
 let [x,y]=bedPos(i),[w,h]=geom(),c=S.farm[i],a=fieldState(c),ready=a==5,k=c?.kind??0,t=!c?'播种':a==5?'收获':a==4?'除虫':a==2?'浇水':seconds(c.end)+' 秒',n=c?crops[k][0]+' · '+t:'空地 · 播种',sz=Math.round(w*.88)
 let artCrop=!c?'<b class="sowplus">+</b>':ready?sprite(k+12,sz):c.phase==0?svg(el(50,69,26,'#754226',10)+el(42,63,7,cream,5)+el(60,60,6,gold,4),47):sprout(i,c.phase)
 return '<button class="tile '+(a==3?'wet':'')+'" style="'+pos(x,y)+'width:'+w+'px;height:'+h+'px;z-index:'+Math.floor(y/50)+'" aria-label="田地 '+(i+1)+' '+n+'" data-plot="'+i+'" onclick="field('+i+')"><span class="harvest">'+artCrop+'</span>'+(c?.fert?'<em class="littleSpark">✦</em>':'')+(a==4||a==2?'<b class="need">'+icon(a==4?'bug':'water',24)+'</b>':a==3?'<b class="clocktag">'+t+'</b>':'')+'<b class="tooltext">'+n+'</b></button>'
}
function drawField(){
 let [w,h]=geom(),l=L(),z=V().build
 let bld=(k,x,y,size,obj,title,act)=>'<button class="building bld'+k+'" style="'+pos(x,y)+'width:'+size+'px" onclick="'+act+'">'+sprite(obj,size)+'<strong>'+title+'</strong></button>'
 let scatter=[[79,249,9,34],[56,411,8,45],[83,490,36,36],[899,209,38,46],[1104,507,9,42],[897,555,8,38],[232,187,36,35],[694,189,36,29],[70,563,10,50]]
 let grass=frontGarden()+scatter.filter((_,i)=>[3,6,7].includes(i)).map(([x,y,k,w])=>'<i class="tuft" style="'+pos(x,y)+'">'+sprite(k+12,w)+'</i>').join('')
 let structures=bld(0,145,221,192,z[0],['建造小屋','木屋','花园别墅','蓝顶城堡'][z[0]],'buildPage(0)')+bld(2,344,201,107+z[2]*7,8,'水井'+(z[2]?'  Lv.'+z[2]:''),'buildPage(2)')+bld(3,555,202,136+z[3]*6,9,'风车磨坊','buildPage(3)')+bld(4,775,210,147,11,'种子铺','seeds()')+bld(1,984,361,201,4+z[1],z[1]?'前往东岸':'修复木桥',z[1]?'crossBridge()':'buildPage(1)')
 let edge=tool===6?frontiers().map(id=>'<button class="claim" style="'+pos(...centerCell(id))+'width:'+w+'px;height:'+h+'px" onclick="newField('+id+')">＋</button>').join(''):''
 return grass+structures+earth()+edge+list(l.plots,cropTile)+'<button class="landSign" onclick="building()">'+icon('hammer',31)+'建造</button><button class="landCount" onclick="chooseTool(6)">'+icon('spade',26)+l.plots+' / 60</button>'+(tool==6?'<button class="farmhint" onclick="chooseTool(0)">'+(l.plots==60?'全部开垦完成':'点田边的 ＋ 开垦  ·  每格 '+plotPrice()+' 币')+'　完成</button>':'')
}
function plotPrice(){return 18+Math.floor((L().plots-24)/6)*7}
function newField(id){if(!frontiers().includes(id))return;let cost=plotPrice();if(S.gold<cost)return toast('开垦需要 '+cost+' 币。到仓库卖些蔬果吧');V().land.push(id);L().plots++;focusPlot();if(L().plots==60)tool=0;advanceTask(3);gain(-cost,3,'新增一块田　−'+cost+' 币')}
const structures=[
 ['小屋',['野营帐篷','暖灯木屋','花园别墅','蓝顶城堡'],['木屋附带一套新家具，开启个人宅邸。','扩建二楼，获得第二间可独立布置的房间。','加盖塔楼，获得第三间房和一顶星钻冠。'],[[45,5,3,0],[210,15,8,1],[480,26,20,5]]],
 ['河桥',['断桥','松木桥','石拱桥','花灯桥'],['跨过小河，开放东岸木场。','桥面加固，小镇货车可以通行。交付庄园委托多得 20% 报酬。','夜间点亮花灯。东岸收木翻倍，委托报酬提高 40%。'],[[35,5,3,0],[145,8,14,1],[340,18,18,3]]],
 ['水井',['老水井','石砌井','灌溉井','丰收井'],['浇水后生长快 10%，可以从井里打水灌溉。','缩短 20% 等待时间。一键照料能自动赶走虫子并接着浇水。','缩短 30% 等待时间，每块田收成再加一份。'],[[55,4,5,0],[180,9,12,1],[295,14,16,3]]],
 ['风车',['老风车','饲料磨坊','肥料工坊','种子工坊'],['玉米和小麦每份磨出五袋饲料。','可把多余的庄稼制成肥料。','可把每份收成交给磨坊，留下两袋同种种子。'],[[65,6,3,0],[145,8,6,2],[305,15,12,4]]]]
function building(){panel('河谷营造所',matLine()+grid(list(4,k=>{let z=V().build[k],a=structures[k];return '<button class="cell project" onclick="buildPage('+k+')">'+sprite(k==0?z:k==1?4+z:k+6,124,106)+'<b>'+a[1][z]+'</b><small>'+('★'.repeat(z)+'☆'.repeat(3-z))+'</small></button>'}))+'<p>建材可以从木场和矿洞采集，或到百货采购。点击建筑查看升级效果。</p>'+row(btn('营造册','R.works6()'),btn('建材柜台','supplies()'),btn('庭院装饰','yard()'),btn('去矿洞','go(14)'),btn('扩建农田','go(3);chooseTool(6)','green')),910)}
function buildPage(k){let z=V().build[k],a=structures[k],d=a[3][z],can=d&&S.gold>=d[0]&&d.slice(1).every((n,i)=>V().mat[i]>=n)
 panel(a[0]+' · '+a[1][z],row(sprite(k<2?k*4+z:k+6,145,130),z<3?'➜':'',z<3?sprite(k<2?k*4+z+1:k+6,183,151):'')+'<p>'+(z<3?'<b>'+a[1][z+1]+'</b>　'+a[2][z]:'已升至最高级　★★★')+'</p>'+(z<3?'<div class="bill">'+d.map((n,i)=>n?'<span class="'+((i?V().mat[i-1]:S.gold)<n?'notice':'')+'">'+icon(i?matIcon[i-1]:'coin',29)+(i?mats[i-1]:'金币')+' '+(i?V().mat[i-1]:S.gold)+' / '+n+'</span>':'').join('')+'</div>':'')+'<p>'+row(btn('营造所','building()'),btn('建材','supplies()'),z<3?btn(k==1&&!z?'修桥':!z?'开始建造':'加固升级','construct('+k+')',can?'green':''):'')+'</p>'+row(k===0&&z?btn('进入家里','rooms()','green'):k==1&&z?btn('前往东岸','go(13)','green'):k===2&&z?btn('灌溉全田','go(3);irrigate()','green'):k==3?btn('加工收成','milling()','green'):btn('回到家园','go(3)')),719)}
function construct(k){let v=V(),z=v.build[k],d=structures[k][3][z];if(!d)return;if(S.gold<d[0]||d.slice(1).some((n,i)=>v.mat[i]<n))return toast('还缺红色标出的材料，可以去百货或矿洞');d.slice(1).forEach((n,i)=>v.mat[i]-=n);v.build[k]++;if(!k&&z==0)for(let i of [6,7,8])if(!S.owned.includes(i))S.owned.push(i);if(k==0&&z==2&&!S.hats.includes(11))S.hats.push(11);advanceTask(3);hide();if(scene!=3)go(3);if(R.active)R.farmBuild6(k);gain(-d[0],20,structures[k][1][z+1]+' 落成！');let el=document.querySelector('.bld'+k);el?.animate([{transform:'scale(.55) rotate(-4deg)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:680});sparkle(el)}
function sparkle(el){if(!el)return;let x=el.offsetLeft,y=el.offsetTop-50;for(let i=0;i<15;i++){let star=document.createElement('div');star.style.cssText='position:absolute;pointer-events:none;z-index:39;'+pos(x,y);star.innerHTML=icon('star',16+i%4*5);$('world').append(star);star.animate([{transform:'translate(0,0)'},{transform:'translate('+Math.cos(i*1.26)*145+'px,'+(Math.sin(i*1.26)*105-55)+'px) rotate(220deg)',opacity:0}],{duration:900+i*30});setTimeout(()=>star.remove(),1400)}}
function irrigate(){let n=0;S.farm.forEach((c,i)=>{if(fieldState(c)==2){till(i,2);n++}});gain(0,n,n?'灌溉了 '+n+' 块地':'暂时不用浇水')}
function milling(){panel('风车磨坊',row(sprite(9,121),'<div>饲料 '+L().feed+' 袋　肥料 '+L().fert+' 包<p>每份玉米或小麦可磨出 '+(V().build[3]?5:3)+' 袋饲料。</p></div>')+row(btn('磨玉米','grind(2)'),btn('磨小麦','grind(5)'))+'<p>磨坊二级可制肥，三级可留种。在仓库点击作物图案加工。</p>'+row(btn('去仓库','bag()'),btn('升级风车','buildPage(3)','green')))}
function grind(i){if(!qty(i))return toast('缺少'+goods[i][0]);change(i,-1);L().feed+=V().build[3]?5:3;gain(0,2,'饲料已入库');milling()}


// 河谷百货、种子和仓库
let shelfPage=0,seedTarget=-1,bagPage=0,bookPage=0
function seedHome6(){if(!R.active)return go(3);hide();if(scene!==3)R.enter(3)}
function seeds(i=-1){seedTarget=i;seedShelf(shelfPage)}
function seedShelf(page){
 shelfPage=page;let buy=seedTarget==-1
 panel((buy?'种子百货':'挑选种子')+'　'+cash(S.gold),tabs(categories,page,'seedShelf')+grid(list(12,m=>{
 let k=12*page+m,[name,_,c,t,l]=crops[k],stock=S.seeds[k],label=islandLocked6(k)?(k<132?'空岛寻种':'海岛寻种'):k==11?'花粉培育':level()<l?l+' 级可购':c+' 币 / 袋'
 let b=buy?(islandLocked6(k)?pill('寻找种源','islandInfo6('+k+')',true):k===11?pill('去温室','go(10)'):level()<l?pill('升到 '+l+' 级','farmGuide()'):row(pill('买 1','buySeed('+k+',1)'),pill('买 5','buySeed('+k+',5)',true))):pill(!stock?'补种子':seedTarget==-2?'连续播种':'种在这里','plant('+seedTarget+','+k+')',!!stock)
 return '<div class="cell catalog">'+row(sprite(k+12,51),'<span>'+name+' × '+stock+'<small>'+t+' 秒 · '+(perennial6(k)?'收三季 · ':'')+label+'</small></span>')+b+'</div>'}))+'<div class="foot">'+row(pill(buy?'全部柜台':'去买种子',buy?'mall()':'seeds()'),pill(buy?'回菜园':'作物图鉴',buy?'seedHome6()':'journal()'),pill(buy?'选择种子':'整片播种',buy?'seedHome6();seeds(-2)':'plantAllPage()',true))+'</div>',963)
}
function buySeed(k,n){if(islandLocked6(k))return islandInfo6(k);let c=crops[k],cost=c[2]*n;if(k==11||level()<c[4]||S.gold<cost)return toast('松果币不足');S.seeds[k]+=n;V().market+=n;gain(-cost,0,c[0]+'种子 × '+n);seedShelf(shelfPage)}
function plant(i,k){if(!S.seeds[k]&&islandLocked6(k))return islandInfo6(k);if(!S.seeds[k])return k==11?go(10):seeds();choice=k;hide();tool=i==-2?1:0;if(i>=0){let r=till(i,1);if(r)burst(...bedPos(i),r[0],r[1])}gain()}
function plantAllPage(){panel('整片播种',tabs(categories,shelfPage,'fillShelf')+grid(list(12,n=>{let k=shelfPage*12+n;return '<button class="cell catalog" onclick="fillBeds('+k+')">'+row(sprite(k+12,53),crops[k][0]+' × '+S.seeds[k])+'</button>'}))+'<p>用同一种种子填满空地，种子用完就停。不会覆盖已经种好的地。</p>'+pill('买种子','seeds()'),961)}
function fillShelf(i){shelfPage=i;plantAllPage()}
function fillBeds(k){if(!S.seeds[k])return toast('这袋种子用完了');choice=k;let n=0;for(let i=0;i<L().plots;i++)if(till(i,1))n++;tool=0;hide();gain(0,0,n?'播下 '+n+' 袋'+crops[k][0]:'没有空地了')}
function cropPrice(j){let i=j<12?j:j-8;return i>=12&&i%6==todayIndex()%6?Math.ceil(goods[j][2]*1.5):goods[j][2]}
function todayIndex(){return Math.floor(new Date(day()+'T12:00:00Z').getTime()/86400000)}
function bag(tab=0){if(tab==0)return storage(0);if(tab==1)return storage(12);storage(13)}
function storage(i){
 bagPage=i;let ids=i<12?Array.from({length:12},(_,k)=>gid(k+12*i)):Array.from({length:8},(_,k)=>k+12)
 let cards=i==13?list(12,k=>'<div class="cell catalog">'+row(dishIcon(k,48),recipes[k][0]+' × '+L().cooked[k])+'<small>售价 '+recipes[k][3]+' 币</small></div>'):ids.map(j=>{let n=qty(j),a=i<12?cropPrice(j):goods[j][2]
 return '<div class="cell catalog"><button onclick="details('+j+')" class="row">'+item(j,52)+'<span>'+goods[j][0]+' × '+n+'<small>'+(a>goods[j][2]?'今日高价 ':'')+a+' 币 / 份</small></span></button>'+row(pill('卖 1','sell('+j+',1)'),pill('全卖','sell('+j+',0)'))+'</div>'}).join('')
 panel('我的仓库　'+cash(S.gold),tabs([...categories,'牧渔','成品'],i,'storage')+grid(cards)+'<div class="foot">'+row(pill('建材 '+V().mat.reduce((a,b)=>a+b,0),'supplies()'),pill('烤蛋糕','cafe()'),pill('餐厅','go(9)'),pill('庄园委托','orders()'),i<12?pill('批量出售','sellPage()',true):pill('渔获图鉴','album()',true))+'</div>',991)}
function details(j){let k=j<12?j:j-8;panel(goods[j][0],row(item(j,116),'仓库中有 '+qty(j)+' 份')+(j>=12&&j<20?'<p>牧场、湖边和烘焙屋的收获，可以售出或用于任务。</p>':'<p>每份收成可制成两包肥料，或留两袋同种种子。</p>'+row(btn('制肥 · 磨坊二级','processCrop('+k+',0)'),btn('留种 · 磨坊三级','processCrop('+k+',1)')))+'<p>'+btn('回仓库','storage('+bagPage+')')+'</p>')}
function processCrop(k,r){if(V().build[3]<2+r)return buildPage(3);if(!qty(gid(k)))return toast('没有存货');change(gid(k),-1);if(r)S.seeds[k]+=2;else L().fert+=2;gain(0,2,r?'得到两袋种子':'制成两包肥料');storage(bagPage)}
function sell(j,n=1){if(!qty(j))return toast('仓库里没有'+goods[j][0]);n=n||qty(j);change(j,-n);let sum=n*(j>=12&&j<20?goods[j][2]:cropPrice(j));V().sale+=sum;gain(sum,0,'已售出 '+goods[j][0]+' × '+n);storage(bagPage)}
function bulkSell(commit=false){let n=0,sum=0;for(let i=0;i<12;i++){let j=gid(bagPage*12+i),q=Math.max(0,qty(j)-2);n+=q;sum+=q*cropPrice(j);if(commit)change(j,-q)}if(!n)return toast('这一页没有超过两份的余货');if(!commit)return panel('批量出售','<p>只卖「'+categories[bagPage]+'」中的余货，每种保留两份。<br>共 '+n+' 份，预计可得 '+sum+' 币。</p>'+row(btn('返回','storage('+bagPage+')'),btn('确认出售','bulkSell(true)','green')));V().sale+=sum;gain(sum,0,'出售 '+n+' 份');storage(bagPage)}
function sellPage(){bulkSell(false)}
function journal(){cropIndex(shelfPage)}
function cropIndex(page){
 bookPage=page;let done=L().grown.filter(Boolean).length,complete=L().grown.slice(page*12,page*12+12).every(Boolean)
 panel('田野图鉴 · '+done+' / 144',tabs(categories,page,'cropIndex')+grid(list(12,m=>{let i=page*12+m,j=gid(i);return '<div class="cell catalog '+(L().grown[i]?'on':'')+'">'+row(item(j,56),'<span>'+crops[i][0]+'<small>收获 '+L().grown[i]+' · 种子 '+S.seeds[i]+'</small></span>')+'<small>'+crops[i][3]+' 秒　'+(cropPrice(j)>goods[j][2]?'今日高价 ':'')+cropPrice(j)+' 币</small></div>'}))+'<div class="foot">'+row(pill('种子铺','shelfPage='+page+';seeds()'),pill('仓库','storage('+page+')'),pill('纪念册','albumLand()'),pill(V().cropBook.includes(page)?'本册已领取':complete?'领取本册奖励':'集齐一册领 300 币','bookReward('+page+')',complete))+'</div>',984)}
function bookReward(page){if(V().cropBook.includes(page))return;if(!L().grown.slice(page*12,page*12+12).every(Boolean))return toast('还要亲手收获这一册里的所有作物');V().cropBook.push(page);V().mat[2]+=4;gain(300,25,'作物全收集！晶石 × 4');cropIndex(page)}
const counters=[['种子百货','pack','seeds()'],['营造建材','hammer','supplies()'],['衣帽专柜','star','closet()'],['家具展厅','chair','furniture()'],['牧场领养','milk','go(8);nursery()'],['农具饲料','soilbag','market()'],['工艺定制','gem','go(17);crafts()'],['珍珠商店','pearl','pearlShop()'],['高价收购','coin','hotSale()']]
function mall(){panel('河谷百货　'+cash(S.gold),grid(counters.map(([name,k,act])=>'<button class="cell storeEntry" onclick="'+act+'">'+icon(k,52)+name+'</button>').join(''))+'<p>每天高价收购 22 种作物。十二个货架收录了 144 种种子，最后两册要去岛上寻种。</p>'+row(pill('逛大厅','go(12)'),pill('摆摊卖货','R.market6.open()'),pill('今日试种包','freePack()',true)),819)}
function hotSale(){panel('今日收购 · 1.5 倍',grid(list(22,n=>{let k=12+n*6+todayIndex()%6,j=gid(k);return '<div class="cell storeEntry">'+item(j,55)+'<div>'+crops[k][0]+' × '+qty(j)+'<br>'+pill('卖 '+cropPrice(j)+' 币','sellHot('+j+')')+'</div></div>'}))+'<p>'+btn('回百货','mall()')+'</p>',834)}
function sellHot(j){if(!qty(j))return toast('仓库里没有存货');change(j,-1);V().sale+=cropPrice(j);gain(cropPrice(j),0,goods[j][0]);hotSale()}
function freePack(){if(V().shopDay==day())return toast('今天的试种包已领取');V().shopDay=day();for(let n=0;n<18;n++)S.seeds[12+n*6+todayIndex()%6]+=2;gain(0,0,'18 种今日高价作物种子各两袋')}
function supplies(){panel('建材柜台　'+cash(S.gold),matLine()+grid(list(6,i=>'<div class="cell storeEntry">'+icon(matIcon[i],53)+'<div>'+mats[i]+' × '+V().mat[i]+'<br>'+([0,1,2].includes(i)?pill('买 5 份 · '+[30,35,90][i]+' 币','buyMat('+i+')'):pill('去收集','go('+[13,14,14,15,16,18][i]+')'))+'</div></div>'))+'<p>在家园的营造所建房、修桥或升级水井和磨坊。</p>'+row(btn('营造所','building()'),btn('大百货','mall()'),btn('去采矿','go(14)','green')),837)}
function buyMat(i){let c=[30,35,90][i];if(S.gold<c)return toast('松果币不足，去卖些收成吧');V().mat[i]+=5;gain(-c,0,mats[i]+' × 5');supplies()}
hats.push(p('M16 33L19 19L30 25L41 16L56 24L72 15L80 32Z',green)+[20,48,72].map(x=>g('translate('+(x-12)+' 9) scale(.24)',blossom('#ff8fb1'))).join(''),p('M17 31Q10 4 45 14Q65 3 79 19L72 30Z','#ff7963')+box(22,25,53,10,4,'#842e2b')+el(47,10,5,green),p('M20 33Q-4 26 15 13Q20 1 35 9Q44 -5 61 7Q83 1 84 23Q83 33 71 34Z',white)+box(20,25,55,10,5,cream),p('M17 30Q40 1 79 22L71 32Z','#4478b4')+box(21,25,51,8,3,white)+g('translate(36 7) scale(.23)',icons.pearl),p('M22 30L12 8L37 19L47 0L59 19L83 9L71 32Z',gold)+g('translate(35 10) scale(.26)',icons.gem),p('M9 31L40 21L65 1Q89 7 66 22L86 36Z','#7560cf')+g('translate(47 12) scale(.24)',star))
hn.push('花园花环','苹果贝雷帽','甜心厨师帽','海员帽','星钻冠','星夜巫师帽');prices.push(85,110,160,0,0,0)
shirts.push('#7ac646','#854e3c','#cdf6e8','#ea4e40','#303857')
function hatHint(k){return ({3:'收齐七封信',4:'报纸里的礼物',6:'集齐八颗星',10:'工坊制作',11:'建成城堡',12:'秘岛宝藏'})[k]||''}
function closet(){outfit(S.hat>6?1:0)}
function outfit(pg){panel('衣帽专柜　'+cash(S.gold),row(me(119),'<div class="col">'+tabs(['邮差衣橱','河谷新装'],pg,'outfit')+row(list(shirts.length,i=>'<button title="上衣颜色 '+(i+1)+'" style="background:'+shirts[i]+';border:3px solid '+(S.shirts==i?'#67311a':'white')+';border-radius:50%;width:31px;height:31px" onclick="wear('+i+');outfit('+pg+')"></button>'))+'</div>')+grid(list(pg?6:7,k=>{let i=pg?7+k:k;return '<button class="cell costume '+(i==S.hat?'on':'')+'" onclick="head('+i+')">'+animal(80,'#ed9348',i,shirts[S.shirts])+hn[i]+'<small>'+(i==S.hat?'穿戴中':S.hats.includes(i)?'穿戴':prices[i]?prices[i]+' 币':hatHint(i))+'</small></button>'})),810)}

// 家具和独立楼层
Object.assign(icons,{
 desk:box(15,45,10,46,3,'#a46036')+box(72,45,10,46,3,'#a46036')+box(10,34,80,30,4,'#df8241')+box(5,29,90,12,4,'#ffc268')+box(25,42,50,18,4,'#ffc568')+el(50,51,3,gold),
 bed:box(10,11,80,68,9,'#b85e32')+box(15,20,70,52,8,cream)+box(23,24,54,18,7,white)+box(12,45,76,34,6,'#5ed7c8')+box(6,66,88,23,6,'#d68848')+g('translate(39 43) scale(.22)',star),
 bookcase:box(16,5,68,89,3,'#ba6133')+list(3,i=>g('translate(0 '+i*26+')',list(6,j=>box(23+j*9,12+j%2*3,8,19-j%2*3,2,shirts[(i+j)%6]))+box(18,30,64,6,1,'#ffb75d'))),
 clock:box(28,14,45,76,5,'#a85231')+box(18,82,65,12,3,'#dda34d')+el(50,32,27,cream)+p('M50 20V32L61 36')+el(50,70,7,gold),
 tea:el(53,77,44,'#8b562c',12)+el(53,71,44,'#edad50',12)+el(75,43,17,'none',16,'stroke-width="8"')+p('M11 24H72Q72 69 43 69Q12 69 11 24',aqua)+el(42,24,32,'#85421e',9),
 globe:box(43,44,14,41,4,'#99532d')+el(50,84,35,'#b76c42',8)+el(50,37,33,aqua)+p('M18 32Q40 21 40 5L66 9L55 32L39 37L35 50L22 53ZM63 45L81 29L79 51L65 65Z',green),
 rack:box(11,24,78,63,9,'#a8f7fa')+box(9,18,82,13,2,'#558591')+box(9,80,82,11,2,'#398892')+g('translate(18 29) scale(.56)',icons.fish),
 crystal:box(11,77,78,12,4,'#d39641')+g('translate(6 0) scale(.87)',icons.gem),
 loom:box(15,62,70,28,5,'#9e552f')+g('translate(10 0) scale(.79)',icons.wool),
 harp:p('M14 15Q70 40 86 12L66 85H36Z',gold)+list(5,i=>p('M'+(32+i*9)+' 33V69','none','stroke-width="2"'))+box(24,81,57,11,3,'#b96534')
})
decor.push(['desk','枫木书桌',147],['bed','薄荷床',177],['bookcase','胡桃书柜',129],['clock','摆钟',122],['tea','茶杯凳',93],['globe','地球仪',104],['rack','海湾鱼缸',138],['crystal','矿晶灯',111],['loom','云朵线筐',97],['harp','星光竖琴',142])
const roomNames=['我的树屋','暖灯木屋','阁楼书房','观星塔楼']
function rooms(){panel('回家',grid(list(4,i=>'<button class="cell project" onclick="'+(i<=V().build[0]?'enterRoom('+i+')':'buildPage(0)')+'">'+(i?sprite(i,118,108):icon('home',108))+roomNames[i]+'<small>'+(i<=V().build[0]?'进入房间':'小屋 '+i+' 级解锁')+'</small></button>'))+'<p>每间房都有独立摆设，已拥有的家具可在不同房间分别使用。</p>'+row(btn('升级小屋','buildPage(0)'),btn('家具展厅','furniture()'),btn('回到菜园','go(3)','green')),904)}
let undoHistory=[]
function enterRoom(i){if(!S.rooms)S.rooms=[[],[[6,306,481],[7,887,483],[8,205,448]],[[6,455,450],[8,890,510]],[[2,971,456],[1,438,502]]]
 S.rooms[V().custom]=structuredClone(S.furn);V().custom=i;S.furn=structuredClone(S.rooms[i]);undoHistory=[];names[2]=roomNames[i];go(2)}
function furniture(){furnPage(0)}
function furnPage(page){panel('家具展厅　'+cash(S.gold),tabs(['暖木系列','珍藏系列'],page,'furnPage')+grid(list(8,n=>{let i=page*8+n;return '<div class="cell furnitureBox">'+icon(decor[i][0],64)+decor[i][1]+pill(S.owned.includes(i)?'布置':i<12?'购买 '+(i<6?45:95)+' 币':'去制作',i>=12&&!S.owned.includes(i)?'go(17);crafts()':'placeItem('+i+')',true)+'</div>'}))+'<p style="margin:12px 0 0">'+row(btn('选择房间','rooms()'),btn('回到房间','enterRoom(V().custom)'))+'</p>',849)}
function placeItem(i){if(scene!=2)enterRoom(V().custom);addFurn(i)}
function rememberRoom(){if(undoHistory.length>14)undoHistory.shift();undoHistory.push(structuredClone(S.furn))}
function undoRoom(){if(!undoHistory.length)return toast('没有上一步');S.furn=undoHistory.pop();edit(true)}
function loadRooms(a){if(!a)return null;if(!Array.isArray(a)||a.length!=4||a.some(q=>!Array.isArray(q)||q.length>16||q.some(f=>!Array.isArray(f)||f.length!=3||!f.every(Number.isSafeInteger)||f[0]<0||f[0]>=decor.length)))throw Error('房间');return a}


// 河谷探险与材料加工
function lootMaterial(i,n){V().mat[i]+=n;advanceTask(4,n)}
function harvestMaterials(n,m,title){lootMaterial(n,m);gain(0,4,title+' · '+mats[n]+' × '+m)}
let gatherChoice=()=>{}
function dig(mode=0){
 let sand=mode==1,turns=8,taken=0,board=shuffle(Array.from({length:30},(_,i)=>i<8?2:i<23?1:0)),seen=[],result=[0,0]
 let tile=sand?'#f9cf85':'#9690ad'
 panel(sand?'退潮的沙滩':'矿石寻脉','<div id="digStat"></div><div class="digGrid '+(sand?'sand':'')+'">'+list(30,i=>'<button style="background-color:'+tile+'" id="dig'+i+'" onclick="gatherChoice('+i+')">'+icon(sand?'star':'rock',44)+'</button>')+'</div><small>每轮可以挖八次。数字表示周围八格中稀有材料的数量，找到的材料直接入库。</small><p style="margin-bottom:0">'+row(btn('再来一轮','dig('+mode+')'),btn('查看材料','supplies()'))+'</p>',722)
 function stats(){$('digStat').textContent='剩余 '+turns+' 次　·　'+(sand?'彩贝':'石料')+' × '+result[0]+'　'+(sand?'珍珠':'晶石')+' × '+result[1]}
 stats();gatherChoice=i=>{
 if(!turns||seen.includes(i))return;let b=$('dig'+i);seen.push(i);turns--;let q=board[i],rare=board.reduce((a,v,j)=>a+(j!=i&&v==2&&Math.abs(j%6-i%6)<=1&&Math.abs(Math.floor(j/6)-Math.floor(i/6))<=1?1:0),0)
 b.style.backgroundColor=q==2?'#ffe497':'#fff4da';b.innerHTML=(q==0?'':icon(sand?(q==2?'pearl':'rose'):q==2?'gem':'rock',43))+'<b>'+rare+'</b>'
 if(q==2){result[1]++;if(sand)S.flags.pearls=(S.flags.pearls||0)+1;else lootMaterial(2,1)}
 if(q==1){result[0]+=2;lootMaterial(sand?3:1,2)}
 if(q>0)tone(8+q*4)
 stats();save();if(!turns){if(!sand)unlock(12);let i=sand?3:1;lootMaterial(i,2);result[0]+=2;stats();gain(15,7,'探索完成！额外获得'+mats[i]+' × 2')}}
}
let sawCut=()=>{}
function woodGame(){
 let n=0,sum=0,tar=25+Math.random()*50,frame=0,x=0,start=performance.now()
 panel('东岸木场 · 量木材','<p>对准绿线点「截取」，越靠近正中得到的原木越多。</p>'+row(icon('wood',96),'<b id="woodscore">0 / 5</b>')+'<div class="bar lumber"><div id="target" class="zone" style="left:'+(tar-14)+'%;width:28%"></div><div id="pointer" class="needle"></div></div>'+btn('截取','sawCut()','green'))
 function loop(t){x=49-48*Math.cos((t-start)/453);$('pointer').style.left=x+'%';frame=requestAnimationFrame(loop)}
 loop(start);cleanup=()=>{cancelAnimationFrame(frame);sawCut=()=>{}}
 sawCut=()=>{let q=Math.abs(tar-x),amt=(q<5?4:q<14?3:1)*(V().build[1]==3?2:1);sum+=amt;n++;lootMaterial(0,amt);save();tone(q<14?12:2);if(n==5){unlock(11);gain(20,9,'木材已运回家园');return panel('木场收工',row(icon('wood',125),'共收集 '+sum+' 份原木')+row(btn('去建造','building()'),btn('再来一次','woodGame()','green')))}tar=(tar+35)%64+18;$('target').style.left=(tar-14)+'%';$('woodscore').textContent=n+' / 5　·　原木 × '+sum}
}
const starsPath=[[[105,134],[204,218],[311,178],[409,254],[498,130],[637,97]],[[60,203],[156,117],[242,177],[320,86],[405,189],[538,128],[638,211]],[[82,228],[159,115],[313,71],[376,179],[490,114],[584,58],[648,230],[470,286]]]
let starTouch=()=>{}
function stargaze(){let n=V().stars%3,coords=starsPath[n],at=0,seq=shuffle(Array.from({length:coords.length},(_,i)=>i)),points=seq.map(i=>coords[i])
 panel('星轨天台 · '+['风筝座','飞鱼座','花冠座'][n],'<p>依次点击数字，把今晚的星星连起来。</p><div class="cosmos bg16"><svg width="730" height="352"><polyline id="tether" fill="none" stroke="#ffe899" stroke-width="4"/></svg>'+points.map(([x,y],i)=>'<button class="starp" id="star'+i+'" style="'+pos(x,y)+'" onclick="starTouch('+i+')">'+(i+1)+'</button>').join('')+'</div><p style="margin:8px 0 0">已点亮 '+V().stars+' 组星座　·　星砂 × '+V().mat[4]+'</p>',812)
 starTouch=i=>{if(i!=at)return toast('接下来点第 '+(at+1)+' 颗星');$('star'+i).classList.add('lit');tone([0,4,7,9,12,16,19,24][i],.8);at++;$('tether').setAttribute('points',points.slice(0,at).map(a=>a.join(',')).join(' '));if(at==seq.length){V().stars++;harvestMaterials(4,3,'星座点亮啦');let id=setTimeout(()=>panel('星砂入袋',row(icon('star',99),'获得 3 份星砂，航船可以辨认方向了。')+row(btn('去海湾','go(15)'),btn('继续观星','stargaze()','green'))),740);cleanup=()=>clearTimeout(id)}}
}
const butterflyNames=['柑橘凤蝶','湖蓝蝶','月光蝶','红珠蝶','紫罗兰蝶','草叶蝶','桃心蝶','金斑蝶']
function butterfly(i,w=70){let c=['#ff9634','#48b2ff','#fff8be','#fe4b4a','#bc75ff','#8cdb62','#ff84b3','#ffcc45'][i];let side=p('M48 50Q-8 -1 7 50Q11 60 26 61Q6 87 32 89Q48 86 48 57Z',c)+el(22,42,7,cream)+el(33,74,4,white);return svg(side+g('translate(100 0) scale(-1 1)',side)+p('M50 75V33L40 19M50 33L61 19','none','stroke-width="5"'),w)}
function butterflyGame(){
 let n=0,got=0,kind=0,timer
 panel('花谷捕蝶','<p id="bugstat">花丛里一次会飞过八只蝴蝶，点中它们收集丝线。</p><div class="butterGarden bg18" id="patch"></div><div style="margin-top:10px">'+btn('查看蝶谱','bugAlbum()')+'</div>',787)
 function wave(){if(n>=8){gain(12,got*2,'采集完成');return bugAlbum()}n++;let kind=pick([0,1,2,3,4,5,6,7]);$('patch').innerHTML='<button class="wing" style="'+pos(40+Math.random()*560,32+Math.random()*207)+'">'+butterfly(kind,91)+'</button>'
 let el=$('patch').firstChild;el.onclick=()=>{if(!el.isConnected)return;el.remove();got++;V().bugs[kind]++;lootMaterial(5,1);save();tone(13);$('bugstat').textContent='第 '+n+' / 8 只　·　'+butterflyNames[kind]+'　·　丝线 +1';clearTimeout(timer);timer=setTimeout(wave,250)}
 timer=setTimeout(wave,1750)}
 cleanup=()=>clearTimeout(timer);wave()
}
function bugAlbum(){let n=V().bugs.filter(Boolean).length;panel('蝶谱 · '+n+' / 8',grid(list(8,i=>'<div class="cell" style="width:152px"><span style="filter:'+(V().bugs[i]?'none':'grayscale(1) opacity(.4)')+'">'+butterfly(i,75)+'</span>'+butterflyNames[i]+' × '+V().bugs[i]+'</div>'))+'<p>每捕到一只蝴蝶便得到一束丝线。图鉴中的蝴蝶都会放归花谷。</p>'+row(btn('继续捕蝶','butterflyGame()'),btn('去手作','go(17);crafts()')),757)}
const works=[['海湾鱼缸',12,[3,0,0,4,0,0]],['矿晶灯',13,[0,3,3,0,0,0]],['云朵线筐',14,[1,0,0,0,0,4]],['星光竖琴',15,[3,0,1,0,3,1]],['海员帽',-1,[0,0,0,3,0,2]],['远航帆船',-2,[10,4,0,3,2,2]]]
function matsText(q){return q.map((n,i)=>n?'<span class="'+(V().mat[i]<n?'notice':'')+'">'+mats[i]+' × '+n+'</span>':'').filter(Boolean).join('　')}
function crafts(){panel('匠心工坊',matLine()+grid(works.map(([n,k,q],i)=>'<div class="cell craftBox">'+row(k>0?icon(decor[k][0],54):k==-1?animal(59,'#ed9348',10):icon('map',54),n)+'<small>'+matsText(q)+'</small>'+pill(addon(20+i)?'已完成':'制作','createWork('+i+')',!addon(20+i))+'</div>').join(''))+'<p style="margin-bottom:0">'+row(btn('建材','supplies()'),btn('采丝线','go(18)'),btn('去海湾','go(15)'))+'</p>',966)}
function createWork(i){let [n,k,q]=works[i];if(addon(20+i))return toast('已经制作过了');if(q.some((x,j)=>x>V().mat[j]))return toast('红色材料还不足，点击建材查看来源');q.forEach((x,j)=>V().mat[j]-=x);unlock(20+i);if(k>0)S.owned.push(k);if(k==-1){S.hats.push(10);S.hat=10;actors()}if(k==-2)V().flights=1;gain(0,18,n+' 制作完成');crafts()}
function islandGate(){if(V().stars&&V().flights)return go(19);panel('远航 · 落日秘岛','<p>航船需要星座指路。先在天台连出星座，再到工坊造船。</p>'+row(icon('star',72),V().stars?'星图已绘制':'未绘制星图',icon('map',72),V().flights?'帆船已下水':'尚未造船')+'<p>'+matsText(works[5][2])+'</p>'+row(btn('去观星','go(16)'),btn('去造船','go(17);crafts()','green')))}
function vault(){let done=addon(50);panel('岛主的宝箱',row(icon('gift',121),done?'你已经拿到星夜巫师帽啦。':'宝箱里有星夜巫师帽和 500 币。')+'<p>到访全部 20 个地点即可打开。已到访 '+V().seen.filter(Boolean).length+' 处。</p>'+row(btn('旅行地图','worldMap()'),done?btn('换装','closet()'):btn('开箱','openVault()','green')))}
function openVault(){if(addon(50))return;if(!V().seen.every(Boolean))return toast('还要前往 '+names[V().seen.indexOf(0)]+' 等地点');unlock(50);S.hats.push(12);S.hat=12;actors();gain(500,30,'你找到岛主的宝藏啦！');vault()}
function arcade(){panel('游乐手册',grid([['翻翻乐','pairs()'],['气球摊','balloons()'],['抛竿钓鱼','fishing()'],['雪橇速降','skiIntro()'],['水晶回声','echoStart()'],['萤火石桥','fireflies()'],['包裹分拣','sortGame()'],['潜水湾','dive()'],['花谷捕蝶','butterflyGame()'],['退潮拾贝','dig(1)'],['矿石寻脉','dig()'],['星座连线','stargaze()']].map(([n,a],i)=>'<button class="gamecard bg'+[6,6,1,4,5,5,7,1,18,15,14,16][i]+'" onclick="'+a+'"><span class="out">'+n+'</span></button>').join('')),907)}


// 建设任务、日常和旅行日记
const chapters=[
 ['破旧的营地','先把帐篷换成一间暖灯木屋。院里有一箱旧木料和石头，足够盖房，也够把桥面补好。','建成小屋','buildPage(0)',()=>V().build[0]>0],
 ['河对岸的来信','每当夜色降临，东岸木场的窗户总会准时亮起来。把断桥修好，就能把信交给木匠。','修复木桥','buildPage(1)',()=>V().build[1]>0],
 ['木匠的约定','老木匠把一棵倒下的树分给了我们。他说，木纹里藏着整座森林的年纪。','在东岸完成一次量木','go(13);woodGame()',()=>addon(11)],
 ['一片新田','木材还有剩余，沿着旧田埂再开四格地，种些远道而来的蔬果吧。','扩到 28 格','go(3);chooseTool(6)',()=>L().plots>=28],
 ['星星落进山谷','山那边的矿洞一直在发光。完成一轮矿石寻脉，看看是不是星星掉进了山里。','完成一次采矿','go(14);dig()',()=>addon(12)],
 ['绣在翅膀上的花','花谷的彩蝶一共有八种颜色。把三种颜色记进蝶谱，收藏一点它们留下的丝线。','记录三种蝴蝶','go(18);butterflyGame()',()=>V().bugs.filter(Boolean).length>=3],
 ['潮水留下的信物','海风里有远方的味道。去海滩捡一些彩贝，留着给新船做装饰。','拥有三枚彩贝','go(15);dig(1)',()=>V().mat[3]>=3||V().flights],
 ['抬头看星星','在天台上，星星一颗颗连起来，变成了一条通向远方的航线。','完成一张星图','go(16);stargaze()',()=>V().stars>=1],
 ['第一艘船','把从山谷、花田和海岸收集到的东西带到工坊去。我们终于要一起出海了。','制作远航帆船','go(17);crafts()',()=>V().flights],
 ['海风的另一头','岛主留下了一个箱子，要用整座群岛的回忆打开它。等你回来，一定记得讲给我听。','到访 20 处并开箱','islandGate()',()=>addon(50)]]
const canQuest=()=>V().quest<chapters.length&&chapters[V().quest][4]()
function journey(){let i=V().quest,q=chapters[i]
 panel('河谷手记 · '+Math.min(10,i+1)+' / 10','<div class="chapter bg'+[3,3,13,3,14,18,15,16,17,19,0][i]+'"><span class="out">'+(q?q[0]:'欢迎回家')+'</span></div><p>'+(q?q[1]:'你把帐篷变成了家，还亲手修好小桥，走遍了整座群岛。<br>去邮局看看吧，阿榛还替你留着七封信。')+'</p>'+row(q?btn(canQuest()?'领取 '+(65+20*i)+' 币和材料':q[2],canQuest()?'claimQuest()':q[3],'green'):btn('七封信','letters()','green'),btn('世界地图','worldMap()'))+'<hr>'+grid(pill('岛民护照','achievementsLink()'),pill('七封时光信','letters()'),pill('职业手册','jobs()'),pill('丰收纪念册','albumLand()'),pill('蝶谱','bugAlbum()'),pill('渔获图鉴','album()'),pill('游乐手册','arcade()')),738)}
function claimQuest(){if(!canQuest())return;let i=V().quest++;V().mat[0]+=3;V().mat[1]+=2;gain(65+i*20,10,'原木 +3　石料 +2');journey()}
const tasks3=[['收获 5 格作物',5,3],['收集 2 次畜产',2,8],['招待 2 桌客人',2,9],['开垦或营造一次',1,3],['收集 6 份材料',6,14],['交付 2 份委托',2,3]]
function hasDaily(){if(V().day!=day())settle(false);return tasks3.some(([,n],i)=>V().tasks[i]>=n&&!V().daily.includes(i))}
function dailyPage(){if(day()!=V().day)settle(false);if(L().plots===60&&V().build.every(n=>n===3))V().tasks[3]=1;panel('小镇日历 · '+day(),grid(tasks3.map(([n,t,where],i)=>'<div class="cell dailyBox">'+n+'　'+Math.min(t,V().tasks[i])+' / '+t+meter(V().tasks[i]/t*100)+pill(V().daily.includes(i)?'已领取':V().tasks[i]>=t?'领 50 币和肥料':'前往','checkTask('+i+')',V().tasks[i]>=t&&!V().daily.includes(i))+'</div>').join(''))+'<p>每天按设备日期刷新。今天的集市也有六种作物在高价收购。</p>'+row(btn('看报纸','news()'),btn('今日收购','hotSale()'),btn('试种礼包','freePack()')),905)}
function checkTask(i){if(V().daily.includes(i))return;let [,n,where]=tasks3[i];if(V().tasks[i]<n){if(i==5)return orders();if(i==3)return building();return go(where)}V().daily.push(i);L().fert+=2;gain(50,5,'肥料 × 2');dailyPage()}
function news(){panel('松 果 报　·　河谷专刊','<small>松果镇报社　　第 '+(8+todayIndex()%360)+' 期　　主编 / 桃桃</small><hr><h3>东岸木场重新开张</h3>'+row('<button onclick="newsGift()">'+icon('bag',93)+'</button>','<div style="text-align:left">河对岸的老木匠寄来了一张造船图纸。<br>先把木桥补好，再带着彩贝去工坊看看。<br>听说邮袋底下，还藏着一件粉色小礼物。</div>')+'<hr><p>今天的高价收购<br>'+Array.from({length:6},(_,i)=>crops[12+todayIndex()%6+i*6][0]).join('　')+'</p>'+row(btn('每日委托','dailyPage()'),btn('读时光信','letters()'),btn(S.daily==day()?'今天已领取':'领今日补给','daily()','green')),694)}


// 田园陈设、出行、交易和收集
const yardStyles=['雏菊小径','葡萄藤廊','海湾庭院','星光花园']
function yard(){
 panel('庭院布置　'+cash(S.gold),grid(list(4,i=>'<button class="cell project '+(i==V().style?'on':'')+'" onclick="placeYard('+i+')">'+(i==2?icon('pearl',79):sprite([49,39,43,59][i],85))+yardStyles[i]+'<small>'+(i==V().style?'使用中':i==0||addon(70+i)?'切换':(100+80*i)+' 币')+'</small></button>'))+'<p>改变田边花丛、屋前小径和装饰。购买过的庭院可以反复切换。</p>'+row(btn('营造所','building()'),btn('回菜园','go(3)')),921)}
function placeYard(i){if(i&&!addon(70+i)){if(!spend(100+80*i))return;unlock(70+i)}V().style=i;save();go(3);toast('换上了'+yardStyles[i])}
function frontGarden(){
 let a=V().style,shade=['#ffde99','#f1cda3','#ffe3c3','#b8c8f1'][a],flowers=[[37,8,36],[27,9,10],[39,38,41],[11,47,40]][a]
 let path='<svg width="1200" height="700" class="earth gardenPath" style="filter:none">'+list(19,i=>{let x=153+i*42,y=221+4*Math.cos(i*.8);return el(x,y,17,shade,6,'stroke="#985731" stroke-width="1.4" opacity=".72"')+el(x-3,y-2,9,'#fff9cf99',1.9,no)})+'</svg>'
 let points=[[105,339],[120,389],[105,441],[131,519],[208,560],[755,565],[799,530],[807,309],[899,211],[455,204],[500,201],[449,189],[1026,505],[906,546]]
 return path+points.map(([x,y],i)=>{if((tool==6||geom()[0]<90)&&i<=7)return '';let k=flowers[i%3];return '<i class="tuft" style="'+pos(x,y)+'">'+(a==2&&i%2?icon('pearl',27):sprite(k+12,i==10?54:34+i%3*5))+'</i>'}).join('')
}
function crossBridge(){
 if(!V().build[1])return buildPage(1)
 if(scene!=3)return go(13)
 let meEl=$('player'),pe=$('pal'),game=$('game');if(!meEl||game.classList.contains('crossing'))return
 game.classList.add('crossing');let a=X,b=Y;dx=X;dy=Y;let start=performance.now()
 function walk(now){let r=Math.min(1,(now-start)/910);if(r<.45){X=a+(907-a)*r/.45;Y=b+(295-b)*r/.45}else{X=907+(r-.45)*383;Y=295-Math.sin((r-.45)/.55*Math.PI)*20}dx=X;dy=Y;meEl.style.cssText=pos(X,Y);pe.style.cssText=pos(X-58,Y+11);meEl.classList.add('walk')
 if(r<1&&scene==3)return requestAnimationFrame(walk);game.classList.remove('crossing');if(scene==3)go(13)}
 requestAnimationFrame(walk)
}
const lanes=[[12,7],[15,4],[3,0],null,[1,16],[18,14],[0,17],[16,0],[3,9],[8,0],[3,18],[3,10],[0,17],[3,14],[5,16],[1,19],[14,7],[12,18],[10,5],[15,3]]
function exits(){let a=lanes[scene];if(!a||editing)return '';return a.map((i,n)=>'<button class="lane '+(n?'laneR':'laneL')+'" onclick="go('+i+')" title="前往'+names[i]+'">'+(n?'':'‹ ')+names[i]+(n?' ›':'')+'</button>').join('')}
function startScene(kind){if(kind!=3&&kind!=2&&kind!=13)return;let d=$('player');if(!d)return;d.animate([{opacity:.5,translate:'-50% -104%'},{opacity:1,translate:'-50% -100%'}],{duration:240})}
function focusPlot(){if(scene!=3||!$('player'))return;if(X>844&&X<932&&geom()[0]<90){X=dx=903;Y=dy=488;place()}}
function sprout(i,phase){
 let a=1+i%3,leafcol=['#85db47','#b4eb56','#8dce46'][a-1]
 let left=p('M49 88Q1 88 6 35Q55 30 49 88',leafcol)+p('M48 86L19 50','none','stroke="#48842f" stroke-width="4"')+p('M15 44Q29 41 36 55','none','stroke="#e4ff9f" stroke-width="4"')
 return svg(el(51,87,33,'#50210945',8,no)+p('M49 87Q45 54 56 23','none','stroke="#486223" stroke-width="7"')+g('translate(5 -17) scale(.92)',left)+g('translate(99 -29) scale(-.9 .94)',left)+g('translate(4 42) scale(.60 .53)',left)+g('translate(96 36) scale(-.62 .58)',left)+(phase==2?g('translate(26 -2) scale(.52)',blossom(['#fffbee','#ffacc2','#feef79'][a-1],6)):'')+el(48,89,8,'#825729',4,no),phase==1?geom()[0]*.52:geom()[0]*.67,'0 0 100 100',3.5)
}
function taskText(){let item=chapters[V().quest];if(!item)return '群岛探险已完成';return (canQuest()?'领奖 · ':'旅途 · ')+item[2]}
function weatherUpdate(){let f=v=>document.documentElement.style.setProperty('--light',v);f(V().weather==3?'#33478466':'transparent')}
function achievementsLink(){panel('岛民护照',row(me(120),'<div class="col">'+safe(S.name)+' · '+(S.title<0?'旅行者':jobsList[S.title][1])+'<span>到访 '+V().seen.filter(Boolean).length+' / 20　金星 '+S.took.length+' / 20</span></div>')+grid([['作物图鉴',L().grown.filter(Boolean).length,144,'journal()'],['蝴蝶图鉴',V().bugs.filter(Boolean).length,8,'bugAlbum()'],['伙伴证书',[0,1,2].filter(i=>S.flags['class'+i]).length,3,'school()'],['建造进度',V().build.reduce((a,b)=>a+b,0),12,'building()'],['时光信件',S.stamps.length,7,'letters()'],['职业称号',S.badges.length,6,'jobs()']].map(([label,n,m,a])=>'<button class="cell" onclick="'+a+'">'+label+'　'+n+' / '+m+meter(n/m*100)+'</button>').join(''))+'<p style="margin-bottom:0">'+btn('河谷手记','journey()')+'</p>',829)}


// 独立的本地存档。切换前先落盘，保留旧版默认键。
const slotKeys=['pinepost.v6.1','pinepost.v6.2','pinepost.v6.free']
function slotsPage(){panel('本机存档 · 三个独立世界',grid(slotKeys.map((id,i)=>{
 let a;try{a=JSON.parse(localStorage.getItem(id))}catch{}
 return '<div class="cell slot '+(id==key?'on':'')+'">'+sprite([1,2,3][i],101,100)+'<b>'+['河谷新家','第二家园','自由建造'][i]+'</b><small>'+(id==key?'正在游玩':a?safe(a.name)+' · '+(a.land?.plots||0)+' 格田':i==2?'60 格成熟田 · 全套建材':'从帐篷开始')+'</small>'+pill(id==key?'继续游玩':a?'切换存档':'开始新档','switchWorld('+i+')',id==key)+'</div>'}).join(''))+'<p>切换时先保存当前进度。自由建造提供充足金币、种子和建材，<br>保留房屋和断桥给你亲手建造。三个世界的进度互不影响。</p>'+row(btn('导入或导出当前档','profile()'),btn('返回设置','settings()')),806)}
function switchWorld(i){
 if(slotKeys[i]==key)return hide()
 try{
 let k=slotKeys[i],loaded=JSON.parse(localStorage.getItem(k)||'null')
 localStorage.setItem(key,JSON.stringify(S));localStorage.setItem('pinepost.v6.current',k)
 hide();key=k;S=loaded||structuredClone(init);guest=0;choice=0;tool=0;shelfPage=0;bagPage=0;undoHistory=[];bell='';S.last=loaded?.last||Date.now()
 migrate();settle(!loaded)
 if(i==2&&!loaded){
 S.gold=99999;V().mat.fill(999);V().land=Array.from({length:60},(_,j)=>j);S.farm=Array.from({length:60},(_,j)=>({kind:84+j,end:1,phase:3}));S.seeds.fill(80)
 L().plots=60;L().xp=528;L().feed=200;L().fert=200
 }
 names[2]=roomNames[V().custom]||roomNames[0];residents[11][0][2]=friends[0][0];residents[11][0][3]='#fcdeab';residents[11][0][4]=2
 go(V().last);toast('当前存档 · '+['河谷新家','第二家园','自由建造'][i])
 }catch{toast('存档切换失败，请检查本地存储空间')}
}
function sandboxRefill(){if(key!=slotKeys[2])return;V().mat.fill(999);S.seeds.fill(80);L().feed=200;L().fert=200;S.gold=99999;gain(0,0,'建材、种子和金币已补充');settings()}


const newProfile=!S.land&&!S.flags.harvest&&!S.farm.some(Boolean)
migrate();settle(newProfile)
spots[3]=[];residents[3]=[]
spots.push(
 [[303,460,255,242,'种子百货','seeds()'],[598,365,260,225,'全部柜台','mall()'],[913,459,226,222,'衣帽专柜','closet()'],[93,338,130,173,'家具展厅','furniture()'],[1118,340,127,151,'建材铺','supplies()']],
 [[289,337,297,207,'建造图纸','building()'],[657,308,177,155,'风车加工','milling()'],[1011,384,199,153,'量木取材','woodGame()']],
 [[172,329,210,144,'材料铺','supplies()'],[598,307,241,173,'矿石寻脉','dig()'],[990,320,194,132,'晶石加工','go(17);crafts()']],
 [[189,350,214,187,'珍珠商店','pearlShop()'],[567,288,255,130,'退潮拾贝','dig(1)'],[1082,295,171,151,'出海','islandGate()']],
 [[200,337,219,159,'航海日志','journey()'],[590,304,208,113,'星图航线','islandGate()'],[958,296,261,175,'星座连线','stargaze()']],
 [[180,358,222,170,'换装','closet()'],[578,323,248,189,'制作台','crafts()'],[971,328,250,148,'家具展厅','furniture()']],
 [[183,388,211,190,'蝴蝶图鉴','bugAlbum()'],[631,344,263,157,'花谷捕蝶','butterflyGame()'],[1035,254,188,134,'丝线工坊','go(17);crafts()']],
 [[117,367,170,171,'回到家园','go(3)'],[622,278,233,145,'旅行手记','journey()'],[1016,354,243,184,'藏宝箱','vault()']]
)
const guides3=[
 ['铃铃','种子有十二个货架，看到标着今日高价的作物了吗？<br>种上一片，回来我收。','逛商店','mall()'],
 ['木匠松伯','从这里运回原木，记得给老桥打上石墩。<br>等花灯亮起来，每次都能多运一车。','量木取材','woodGame()'],
 ['岩豆','石头下的数字，表示周围八格里有几块晶石。数字越大，越值得找。','采集矿石','dig()'],
 ['白帆','退潮后的沙子里埋着做船的彩贝。造好了船，别忘了去天台记下航线。','去拾贝','dig(1)'],
 ['星子','从第一颗星开始，按顺序把它们连起来，航线就藏在星星中间。','画星图','stargaze()'],
 ['针针','丝线在花谷，晶石在矿洞。你把材料找齐了，我就教你做心爱的家具。','看看图纸','crafts()'],
 ['绒绒','不用把蝴蝶关进瓶子里，记录下颜色，就让它飞回花园吧。','去捕蝶','butterflyGame()'],
 ['船长豆沙','把旅行中认识的每一个地方都记下来，宝箱就会打开。','看宝箱','vault()']]
guides3.forEach(([n,t,l,a],i)=>residents.push([[i?337:425,i?467:526,n,['#ffdda3','#c17e52','#e3be8c','#f4efcf','#c59de5'][i%5],[4,2,6,1,5,4,2,6][i],shirts[i],i%2?2:1,t,l,a]]))
names[2]=roomNames[V().custom]||roomNames[0]
go(newProfile?3:V().last,true);requestAnimationFrame(tick)

