// 伙伴旅行社。旅行单使用绝对时间，饱腹、清洁与亲密度沿用同一只小鸟。
const companion6=(()=>{
 const routes=[
  [11,'南瓜小径',0,24,0,['落叶邮票','我在最红的枫叶上踩了一个脚印。隔壁阿姨说，这样就能当邮票啦。',23],['蘑菇野餐','围巾的一头挂在篱笆上，一头挂在苹果枝上，正好当我们俩的吊床。',15]],
  [1,'白帆栈桥',3,4,0,['水面的小路','船长把面包屑撒成一条线。我沿着它低低地飞，船也跟在后面。',14],['第二片蓝天','我看见水底也有一个我。两只小鸟同时伸出翅膀，一起把云推开。',22]],
  [18,'蝴蝶温房',5,1,0,['花粉口袋','小蝴蝶送了我一只黄手套。回家才发现，是翅膀尖上沾满了花粉。',11],['一场花雨','我帮花匠摇了三下铃。第一下叫醒蜜蜂，第二下招来风，第三下落了一场花雨。',39]],
  [8,'牧铃草坡',0,2,1,['赶羊迟到了','我总共数到十一只羊，最后一只在树下，披着我的影子打瞌睡。',12],['装满风的帽子','守门员帮我把草帽绑在风车上。转完第一圈，它就闻起来像烤面包。',36]],
  [4,'雪松山屋',1,5,1,['雪人看门','山屋外的雪人替我看守行李。我把胡萝卜借给它，一直到春天。',17],['热可可的雾','我在冻住的窗户上画了一张地图。每次端起杯子，大路就变成一条河。',18]],
  [15,'潮声灯塔',3,26,2,['一勺海风','白帆教我把海螺贴在耳边。里面有浪，也有厨房里汤勺碰到碗的声音。',26],['送灯回家','我从天黑飞到灯塔亮起。最后一条船靠岸的时候，守塔人冲我挥了挥帽子。',14]],
  [5,'月光树洞',2,7,3,['萤火借宿','我分了半边睡袋给一只萤火虫。晚上不用开灯，它也不怕黑了。',34],['跟着琴声走','我敲了一下蓝石头。远处有只夜鸟敲了两下，跟着它走就能找到石桥。',13]],
  [16,'银河观测台',4,6,4,['望远镜里的家','只要把望远镜倒过来，就能看见一颗很小很亮的星。我觉得那是我们的窗户。',16],['写给地面的信','我把第一颗流星寄给你。等你拆信的时候，记得先许一个愿。',32]]
 ]
 const get=k=>Math.max(0,floor(nflag('pal'+k)||0)),set=(k,v=1)=>flag('pal'+k,Math.max(0,floor(v))),inc=(k,v=1)=>set(k,get(k)+v)
 const user=()=>safe(S.pet),trips=()=>get('Trips'),due=()=>get('Due'),away=()=>!!due()&&Date.now()<due(),ready=()=>due()>0&&!away()
 const destination=()=>clamp(get('Route'),0,7),duration=(i,m)=>Math.max(9,(i===0?16:26+i*8)+m*24-Math.min(8,get('Skill'))),price=(i,m)=>14+i*2+m*9,canVisit=i=>trips()>=routes[i][4]
 const known=(i,j)=>!!(get('Album')&1<<(i*2+j)),count=()=>get('Album').toString(2).split('1').length-1,progress=()=>clamp((Date.now()-get('Start'))/Math.max(1,due()-get('Start')),0,1)
 const btn=(cmd,s,style='',off=false)=>'<button data-pal="'+cmd+'" class="cpBtn '+style+'" '+(off?'disabled':'')+'>'+s+'</button>'
 const bird=w=>stamp5(10,w,round(w*.85)),pic=(k,w=48)=>stamp5(k,w,w),cropIcon=(k,w)=>sprite(12+k,w,w)
 const nextSeed=(i,m)=>{let k=72+(i*5+m*9)%48;return k<crops.length&&k<S.seeds.length?k:routes[i][3]}
 let root,side,stageUI,footer,overlayUI,hintUI,header,idx,style,modeC,raf,cancelled,last,timer,mini,foodPage
 function open(){
  decay();save();airScreen(45,'<div class="cpBackdrop"></div><div class="cpTop"></div><div class="cpPost"><div class="cpWindow"></div><div class="cpSide"></div></div><div class="cpRail"></div><div class="cpShade"></div><div class="cpMsg" role="status"></div>','cpTravel')
  root=$('shade').querySelector('.cpTravel');header=root.querySelector('.cpTop');side=root.querySelector('.cpSide');stageUI=root.querySelector('.cpWindow');footer=root.querySelector('.cpRail');overlayUI=root.querySelector('.cpShade');hintUI=root.querySelector('.cpMsg')
  idx=due()?destination():routes.findIndex((r,i)=>canVisit(i)&&(!known(i,0)||!known(i,1)));if(idx<0)idx=destination()
  style=due()?get('Style')%2:+known(idx,0);modeC='plan';mini=null;last=-1;cancelled=false;foodPage=0
  window.addEventListener('keydown',key,true);root.onclick=click
  cleanup=()=>{clearTimeout(timer);cancelled=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',key,true);root.onclick=null;mini=null;resetSky()}
  render();raf=requestAnimationFrame(frame)
 }
 function key(e){
  if(e.ctrlKey||e.metaKey||e.altKey||!['Escape','ArrowRight','ArrowLeft',' '].includes(e.key))return
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return
  if(e.key==='Escape'){if(overlayUI.innerHTML)overlayUI.innerHTML='';else if(modeC!=='plan')reset();else hide();return}
  if(overlayUI.innerHTML)return
  if(mini&&mini.type==='flight'&&e.key===' ')return flap()
  if(!due()&&e.key!==' ')select((idx+(e.key==='ArrowRight'?1:7))%8)
 }
 function say(s){clearTimeout(timer);hintUI.textContent=s;timer=setTimeout(()=>hintUI.textContent='',2450)}
 function reset(){mini=null;modeC='plan';overlayUI.innerHTML='';render()}
 function select(i){
  if(due())return say('请先接'+user()+'回家，之后可以再选路线。')
  idx=i;style=+known(i,0);reset();stageUI.animate([{opacity:.25},{opacity:1}],{duration:310})
 }
 function sheet(title,body,wide=false){
  clearTimeout(timer);hintUI.textContent=''
  overlayUI.innerHTML='<article class="'+(wide?'cpWide':'')+'">'+btn('close','×','cpX')+'<h2>'+title+'</h2>'+body+'</article>'
 }
 function stat(name,value,fill,color){return '<span class="cpStat"><span>'+name+'　'+value+'</span><i><u style="background:'+color+';width:'+clamp(fill,0,100)+'%"></u></i></span>'}
 function render(){
  let a=routes[idx],t=duration(idx,style),full=price(idx,style),k=nextSeed(idx,style),ok=canVisit(idx),start=get('Style')%2
  header.innerHTML='<div class="cpTitle">'+pic(19,55)+'<div><b>伙伴旅行社</b><small>'+trips()+' 次旅行　·　飞行 '+Math.min(8,get('Skill'))+' 级</small></div></div><div class="cpStats">'+stat('饱腹',round(S.full),S.full,'#f4a053')+stat('清洁',round(S.clean),S.clean,'#70c0ef')+stat('亲密',S.bond,S.bond/8*100,'#f58389')+'</div>'+btn('album',pic(29,28)+' 相册 '+count()+'/16')+btn('exit','离开　×','dark')
  let routeMode=modeC==='plan',l=due()?'旅行中':ok?'可出发':'未开放'
  stageUI.innerHTML='<div class="cpLandscape bg'+(modeC==='wash'?1:modeC==='flight'?7:a[0])+'"></div><div class="cpSceneHead"><span>'+(!routeMode?modeC==='wash'?'溪边浴场':'飞行操场':(names[a[0]]+'　·　'+(style?'深度游':'短途游')))+'</span><b>'+(!routeMode?modeC==='wash'?'泡泡浴':'追风训练':a[1])+'</b></div><div class="cpPet '+(away()?'cpAway':'')+'">'+bird(170)+'</div><div class="cpInteractive"></div><div class="cpLine"></div>'
  if(routeMode){
   let hand=get('Focus'),reward=baseOffer(idx,style)
   side.innerHTML='<div class="cpName">'+bird(71)+'<div><small>'+['绒绒雏鸟','薄荷飞羽','星冠飞羽'][stage()]+'</small><h2>'+user()+'</h2></div><b>'+(ready()?'已归来':l)+'</b></div>'+
   (due()?'<div class="cpPlan"><strong>'+a[1]+'　·　'+(start?'深度游':'短途游')+'</strong><p class="cpUpdate"></p><div class="cpMeter"><i></i></div><small>旅行会在离线时继续，回来后可接它回家。</small></div><div class="cpPrimary">'+(ready()?btn('claim','接'+user()+'回家','green'):btn('exit','让它慢慢玩','green'))+'</div>':
   '<div class="cpChoices">'+[0,1].map(n=>btn('mode'+n,(n?'深度游':'短途游')+'　'+duration(idx,n)+' 秒<small>'+(known(idx,n)?'照片已收录':'新照片')+'　·　饱腹 −'+price(idx,n)+'</small>',style===n?'chosen':'')).join('')+'</div><div class="cpInfo">'+cropIcon(k,52)+'<div><b>'+crops[k][0]+'种子　·　'+mats[a[2]]+'</b><small>预计 '+reward+' 币　·　'+(hand?'训练加成已就绪':'训练成功多带一包种子')+'</small></div></div><div class="cpPrimary">'+btn('depart',!ok?'完成 '+a[4]+' 次旅行后开放':S.full<full?'先喂饱'+user():S.clean<15?'先洗个澡':'整理背包，出发','green',!ok)+'</div>')+
   '<div class="cpActions">'+(due()?btn('postcards','沿途明信片')+btn('album','翻看照片'):btn('food',cropIcon(1,31)+' 喂食')+btn('wash',pic(22,30)+' 洗澡')+btn('train',pic(32,35)+' 训练'))+'</div>'
   let desc=stageUI.querySelector('.cpLine')
   desc.innerHTML=due()?'<span class="cpJourney"></span>':'<span>'+user()+' 想尝尝'+crops[a[3]][0]+'，带着香味出发会有惊喜。</span>'
   if(due())updateProgress()
  }
  footer.innerHTML=routes.map((r,i)=>btn('pick'+i,'<div class="cpMini bg'+r[0]+'">'+(!canVisit(i)?'<em>'+r[4]+' 趟开放</em>':known(i,0)&&known(i,1)?'<em>✓</em>':'')+'</div><span>'+r[1]+'</span>',(i===idx?'chosen ':'')+(!canVisit(i)?'cpLocked':''))).join('')
 }
 function baseOffer(i,m){return 24+i*7+24*m+(get('Snack')===routes[i][3]+1?18:0)}
 function updateProgress(){
  let p=progress(),bar=side.querySelector('.cpMeter i');if(!bar)return
  let text=p<.23?'沿着风向标离开车站':p<.56?'找到了野餐的好地方':p<.81?'正在拍一张纪念照':p<1?'带着礼物往家飞':'回来啦！快打开背包'
  bar.style.width=p*100+'%';side.querySelector('.cpUpdate').textContent=text
  stageUI.querySelector('.cpJourney').textContent=ready()?'行李已到达　·　领取后可以再次出发':'剩余 '+Math.max(0,ceil((due()-Date.now())/1000))+' 秒　·　飞行进度 '+round(p*100)+'%'
 }
 function depart(){
  if(due()||!canVisit(idx))return
  decay();if(S.full<price(idx,style))return food()
  if(S.clean<15)return game('wash')
  let now=Date.now();set('Route',idx);set('Style',style);set('Start',now);set('Due',now+duration(idx,style)*1000);set('Pay',baseOffer(idx,style));set('Extra',get('Focus'));set('Focus',0);set('Snack',0)
  S.full-=price(idx,style);S.clean=Math.max(0,S.clean-(style?14:8));save();hud();render();ding();say('出发啦！关掉游戏也会继续旅行。')
 }
 function claim(){
  if(!ready())return
  let i=destination(),a=routes[i],m=get('Style')%2,k=nextSeed(i,m),fresh=!known(i,m),coins=get('Pay'),num=1+m+get('Extra'),xp=5+m*5,old=stage()
  set('Due',0);flag('palTrips',nflag('palTrips')+1);notice6('pal');set('Album',get('Album')|1<<(2*i+m));inc('Visited'+i)
  S.bond+=1+m;S.seeds[k]=(S.seeds[k]||0)+num;lootMaterial(a[2],1+m);L().xp+=xp;S.gold+=coins
  save();hud();ding();render()
  photo(i,m,(fresh?'新照片！　':'故地重游　')+'+'+coins+' 币　经验 +'+xp+'　亲密 +'+(1+m)+'<br>'+crops[k][0]+'种子 × '+num+'　'+mats[a[2]]+' × '+(1+m)+(stage()>old?'　长大啦！':''))
 }
 function photo(i,m,bonus=''){
  let a=routes[i],q=a[5+m]
  sheet(q[0],'<div class="cpPhoto bg'+a[0]+'">'+pic(q[2],115)+bird(125)+'<span>'+a[1]+'　/　'+(m?'深度游':'短途游')+'</span></div><p>“'+q[1]+'”</p><small>—— '+user()+'</small>'+(bonus?'<div class="cpGift">'+bonus+'</div>':'')+'<div class="cpRow">'+btn('album','翻开相册')+btn('close','收好','green')+'</div>')
 }
 function album(){
  sheet('旅行相册　'+count()+' / 16','<div class="cpGrid">'+routes.map((a,i)=>[0,1].map(m=>btn('photo'+(i*2+m),'<div class="cpMini bg'+a[0]+'">'+(known(i,m)?pic(a[5+m][2],48):'<em>'+(m?'深度游':'短途游')+'</em>')+'</div>'+(known(i,m)?a[5+m][0]:a[1]),known(i,m)?'':'cpLocked')).join('')).join('')+'</div><div class="cpRow">'+[4,8,16].map((v,j)=>btn('badge'+j,get('Badge'+j)?'纪念章已领':v+' 张 · '+(v*13)+' 币',count()>=v?'green':'',!!get('Badge'+j)||count()<v)).join('')+'</div>',true)
 }
 function food(){
  if(due())return
  let fave=routes[idx][3],opts=Array.from({length:crops.length},(_,k)=>k).filter(k=>qty(gid(k))&&((k<=7)||(k>=12&&k<36)||k===46||(k>=48&&k<=95&&k!==78)||k>=108&&k<120))
  opts.sort((a,b)=>(a===fave?-1:b===fave?1:a-b));let pages=Math.max(1,ceil(opts.length/8));foodPage=clamp(foodPage,0,pages-1)
  sheet('喂给'+user()+'吃','<p>本次推荐'+crops[fave][0]+'。喂一份加 42 饱腹，喂对口味时下趟多带 18 币。</p><div class="cpGrid cpFood">'+opts.slice(foodPage*8,foodPage*8+8).map(k=>btn('eat'+k,cropIcon(k,67)+'<b>'+crops[k][0]+' × '+qty(gid(k))+'</b>',k===fave?'chosen':'')).join('')+'</div>'+(!opts.length?'<p>暂时没有食物，先吃些车站提供的小米。</p>':'')+'<div class="cpRow">'+(pages>1?btn('prev','‹')+(foodPage+1)+' / '+pages+btn('next','›'):'')+btn('ration','免费小米 · 饱腹补至 40','green',S.full>=40)+'</div>',true)
 }
 function eat(k){
  if(due())return
  if(k<0){if(S.full>=40)return;S.full=40}
  else{let id=gid(k);if(qty(id)<1)return;change(id,-1);set('Snack',k+1);S.full=Math.min(100,S.full+42);S.bond++}
  save();hud();reset();say(k===routes[idx][3]?'最喜欢这个味道！下趟多带 18 币。':'吃饱啦！');tone(12)
  stageUI.querySelector('.cpPet').animate([{rotate:'-8deg'},{rotate:'15deg',translate:'0 -28px'},{rotate:'0deg'}],{duration:545})
 }
 function game(type){
  if(due())return
  if(type==='flight'&&S.full<8)return food()
  modeC=type;mini={type,n:0,ok:0,t:performance.now(),cool:0};render()
  hintUI.textContent=''
  let wash=type==='wash',play=stageUI.querySelector('.cpInteractive')
  side.innerHTML='<div class="cpName">'+pic(wash?22:32,66)+'<div><small>'+user()+'的练习簿</small><h2>'+(wash?'擦亮羽毛':'穿过风圈')+'</h2></div></div><p>'+(wash?'点掉小鸟周围的六个泡泡，洗掉旅途的灰尘。':'小鸟飞入绿色风圈时点「拍翅」，也可按空格。五次机会命中三次就能升级。')+'</p><div class="cpMarks">'+list(wash?6:5,()=>'<i></i>')+'</div><small>'+(wash?'清洁补满，洗去污渍时亲密 +1。':'消耗 8 饱腹。升级缩短飞行时间，成功后下趟额外带一包种子。')+'</small><div class="cpRow">'+btn('reset','回车站')+(wash?'':btn('flap','拍翅　空格','green'))+'</div>'
  if(wash){play.innerHTML=list(6,k=>'<button class="cpBubble" aria-label="泡泡 '+(k+1)+'" data-pal="soap'+k+'" style="left:'+([21,32,49,68,80,70][k])+'%;top:'+([49,76,35,39,60,79][k])+'%;--n:'+k+'"><i></i></button>')}
  else {play.innerHTML='<span class="cpRing"></span>';aim()}
 }
 function aim(){
  mini.x=142+Math.random()*358;mini.t=performance.now();stageUI.querySelector('.cpRing').style.left=mini.x+'px'
 }
 function flightX(t){return 66+521*(1-abs(((t-mini.t)/(1400-mini.n*91))%2-1))}
 function flap(){
  if(!mini||mini.type!=='flight')return
  let t=performance.now();if(t-mini.t<120)return
  let win=abs(flightX(t)-mini.x)<61;if(win)mini.ok++
  side.querySelectorAll('.cpMarks i')[mini.n++].className=win?'hit':'miss';tone(win?15:0)
  if(mini.n<5)return aim()
  let ok=mini.ok>=3,n=mini.ok;S.full=Math.max(0,S.full-8);S.clean=Math.max(0,S.clean-4)
  if(ok){set('Skill',Math.min(8,get('Skill')+1));set('Focus');S.bond++;ding()}
  save();hud();reset();say('命中 '+n+' 次。'+(ok?'训练成功，亲密 +1！':'再试一次，等飞进绿圈再拍翅。'))
 }
 function soap(k,b){
  if(!mini||mini.type!=='wash'||b.disabled)return
  b.disabled=true;let a=b.animate([{scale:1},{scale:1.28},{scale:.3,opacity:0}],{duration:230,fill:'forwards'});tone(5+k*2,.26)
  side.querySelectorAll('.cpMarks i')[mini.n++].className='hit'
  if(mini.n===6){let grew=S.clean<100;S.clean=100;if(grew)S.bond++;save();hud();ding();reset();say('羽毛干净啦！'+(grew?'亲密 +1':''))}
 }
 function frame(t){
  if(cancelled)return
  if(mini&&mini.type==='flight'){let el=stageUI.querySelector('.cpPet');el.style.left=flightX(t)+'px';el.style.top=235+8*sin(t*.008)+'px'}
  if(floor(t/350)!==last){last=floor(t/350)
   if(due()){if(ready()&&!side.querySelector('[data-pal="claim"]')){render();ding();say(user()+' 回来啦！')}else updateProgress()}
  }
  raf=requestAnimationFrame(frame)
 }
 function click(e){
  let b=e.target.closest('[data-pal]');if(!b||b.disabled||overlayUI.innerHTML&&!overlayUI.contains(b))return
  let c=b.dataset.pal,k=+c.replace(/^\D+/,'')
  if(c==='exit')return hide()
  if(c==='close'){overlayUI.innerHTML='';return}
  if(c==='reset')return reset()
  if(c==='album')return album()
  if(c==='food'){foodPage=0;return food()}
  if(c==='next'||c==='prev'){foodPage+=c==='next'?1:-1;return food()}
  if(c==='wash'||c==='train')return game(c==='wash'?'wash':'flight')
  if(c==='flap')return flap()
  if(c==='depart')return depart()
  if(c==='claim')return claim()
  if(c==='ration')return eat(-1)
  if(c==='postcards')return sheet('沿途明信片','<div class="cpPhoto bg'+routes[idx][0]+'">'+bird(133)+'</div><p>'+user()+' 的行程已过 '+floor(100*progress())+'%。回家后就可以拆开旅行背包。</p>'+btn('close','知道啦','green'))
  if(c.startsWith('pick'))return select(k)
  if(c.startsWith('mode')&&!due()){style=k;render();return}
  if(c.startsWith('eat'))return eat(k)
  if(c.startsWith('soap'))return soap(k,b)
  if(c.startsWith('photo')){
   let i=floor(k/2),m=k%2
   if(known(i,m))return photo(i,m)
   if(due())return say('接伙伴回家后，可以来这里补拍。')
   select(i);style=m;render();return
  }
  if(c.startsWith('badge')){
   let n=[4,8,16][k];if(count()<n||get('Badge'+k))return
   set('Badge'+k);S.gold+=13*n;save();hud();ding();album();say('纪念稿酬 +'+n*13+' 币')
  }
 }
 return {open}
})()
