// 居民感知：声音有范围，视线会被树木和建筑遮挡。对不在现场的人不排队。
const villagers6=['阿榛','船长豆沙','小茸','站长橡果','阿雪','晚安','柚子','邮差阿榛','奶糖','桃桃','小茉','田田','铃铃','木匠松伯','岩豆','白帆','星子','针针','绒绒','船长豆沙']
const samePerson6=i=>({0:7,7:0,1:19,19:1})[i]??i
const friendOf6=i=>clamp(floor(Math.max(nflag('heart'+i),nflag('heart'+samePerson6(i)))),0,9999),guest6=()=>clamp(floor(nflag('walkPal')),0,20)-1
const villageLetter6=()=>clamp(floor(nflag('env')),0,20)-1
const outbox6=()=>villageLetter6()<0?-1:voices6[villageLetter6()][9]
const friendNames6=i=>friendOf6(i)>=10?'挚友':friendOf6(i)>=5?'好朋友':friendOf6(i)>=2?'熟人':'新邻居'
function addHeart6(i,n){let v=Math.min(friendOf6(i)+n,9999);flag('heart'+i,v);flag('heart'+samePerson6(i),v)}
function faceArt6(i){return i===3?9:i===19?51:50+i-(i>3?1:0)}
for(let j=0;j<18;j++){let a=59+floor(j/9);rects[50+j]=[a,...grid6[a][j%9]]}
let villageCast6=[],villageSave6=null,worldTick6=0,seenAt6=0,hearing6=[],replies6=[],handleHelp6=false,priorWeather6=-1
let latestLook6=-1
function villageReset6(){
 villageCast6=objects4.filter(o=>o.type==='npc').sort((a,b)=>a.town-b.town)
 villageSave6=S;hearing6=[];replies6=[];seenAt6=T;priorWeather6=V().weather;latestLook6=-1
 for(let o of villageCast6){
  if(o.baseY===undefined)o.baseY=o.y
  o.x=o.homeX;o.y=o.baseY;o.title=villagers6[o.town]
  o.mind={i:o.town,walk:[],home:pt(o.homeX,o.y),look:true,phase:'idle',from:worldTick6,until:worldTick6,reply:'',speak:0,near:false,travel:false,next:worldTick6+3300+o.town*237,step:0}
 }
}
function notice6(kind,o=player,detail=-1,who=-1){
 if(!active||handleHelp6||villageSave6!==S)return
 let t=worldTick6
 if(['water','letter','gift','clap','follow','market','fair','pal'].includes(kind)){
  hearing6=hearing6.filter(h=>h.kind!=='wave');for(let o of villageCast6)if(o.mind?.event?.kind==='wave'&&o.mind.phase!=='idle'){o.mind.phase='idle';o.mind.walk=[];o.mind.until=t}
 }
 if(kind==='water'&&hearing6.some(h=>h.kind===kind&&t-h.t<800))return
 hearing6.push({kind,x:o.x,y:o.y,t,detail,who});if(hearing6.length>15)hearing6.shift()
}
function greetNPC6(i){
 if(nflag('wave'+i)!==dayID()){flag('wave'+i,dayID());addHeart6(i,1)}
 save();hide();float('嗨，'+villagers6[i]+'！');notice6('wave',player,0,i)
}
function localLine6(m,line,time=2450){
 m.reply=line;m.speak=worldTick6+time
 if(line)replies6.push({t:worldTick6,i:m.i,line})
 if(replies6.length>18)replies6.shift()
}
function moveMind6(o,p,state,speed=197){
 const m=o.mind
 let a=pathfind(p,o)
 if(!a?.length)return false
 m.walk=a;m.phase=state;m.speed=speed;m.from=worldTick6
 return true
}
function idea6(o,h){
 const m=o.mind
 m.event=h;m.walk=[];m.phase='look';m.from=worldTick6;m.until=worldTick6+395+(m.i%4)*60
 m.look=h.x>o.x;m.speak=0
}
function thingsToDo6(o){
 let m=o.mind,i=m.i,h=m.event,t=worldTick6,dist=D(player,o),warm=friendOf6(i),who=villagers6[i]
 function stay(line,action='react',ms=2000){
  m.phase=action;m.from=t;m.until=t+ms;localLine6(m,line,ms)
 }
 function stepNear(line){
  localLine6(m,line,2100)
  let spot=pt(player.x+(o.x<player.x?-1:1)*101,player.y-37)
  if(dist>152&&moveMind6(o,spot,'approach',229))return
  stay(line,'bounce',2100)
 }
 if(h.kind!=='arrive'&&h.kind!=='return'&&h.kind!=='follow'&&h.kind!=='mail')flag('saw'+i,['','wave','water','pick','jump','dance','hammer','gift','post','rain','seed','throw','ride','clap','sun','letter'].indexOf(h.kind)>0?['','wave','water','pick','jump','dance','hammer','gift','post','rain','seed','throw','ride','clap','sun','letter'].indexOf(h.kind):0)
 if(h.kind==='market')return stepNear('开张啦！下次给我留一份。')
 if(h.kind==='fair')return stay('我也会跳游园会的舞！','dance',2870)
 if(h.kind==='pal')return stepNear('小家伙回来了，给我看看照片！')
 if(h.kind==='water'){
  if(!warm)return stay('想不想一起浇？先打个招呼吧！')
  if(m.lastHelp&&t-m.lastHelp<15000)return stay('水壶还没灌满呢。')
  let jobs=V().land.map((z,j)=>({...bedCenter(z),j})).filter(p=>fieldState(S.farm[p.j])===2).sort((a,b)=>D(a,o)-D(b,o))
  if(!jobs.length)return stay('叶尖都挂上小水珠啦！','bounce')
  let point=jobs[0];m.job=point;m.lastHelp=t
  localLine6(m,'那一棵还渴着，我来！')
  if(moveMind6(o,pt(point.x+63,point.y+48),'help',231))return
  return stay('田埂有点挤，下回我帮你。')
 }
 if(h.kind==='pick'){
  let fav=h.detail===voices6[i][1]
  if(fav)return stepNear('咦，是我最喜欢的'+crops[h.detail][0]+'！')
  if(warm>=3&&nflag('seedThanks'+i)!==dayID()){
   flag('seedThanks'+i,dayID());S.seeds[voices6[i][1]]+=2;save();glow(o)
   return stepNear('给你留了两包'+crops[voices6[i][1]][0]+'种子。')
  }
  return stay('这茬'+crops[h.detail][0]+'长得真好！','bounce')
 }
 if(h.kind==='gift'||h.kind==='letter'){glow(o);return stay(h.kind==='gift'?'我会好好收着的！':'快看，回信写好了！','heart',2600)}
 if(h.kind==='rain'){
  let p=pt(m.home.x-123,m.home.y-47)
  localLine6(m,'下雨啦，去屋檐躲躲。')
  if(moveMind6(o,p,'shelter',240))return
 }
 if(h.kind==='sun')return stay(V().weather===3?'我把灯点亮了！':'又能出门散步啦。')
 if(h.kind==='jump')return stay(warm?'看谁跳得高！':'嘿！','bounce',1580)
 if(h.kind==='dance'||h.kind==='clap')return stay(h.kind==='clap'?'下次我能猜到你的招！':'一、二……一起转！','dance',2740)
 if(h.kind==='throw'){let dx=h.x<o.x?1:-1;localLine6(m,'哎哟，差点被溅到！');if(moveMind6(o,pt(o.x+dx*88,o.y+42),'dodge',325))return}
 if(h.kind==='hammer'){
  localLine6(m,h.detail===1?'桥通了！我去看一眼。':'完工啦！让我逛逛。',2490)
  if(moveMind6(o,pt(h.x-124,h.y+84),'admire',213))return
 }
 if(h.kind==='mail'||h.kind==='post')return stepNear(outbox6()===i?'信上有我的名字！':'邮差来了，路上小心。')
 if(h.kind==='ride'){
  localLine6(m,'借过，给车让条路！');if(moveMind6(o,pt(o.x,o.y+(player.y>o.y?-1:1)*103),'dodge',332))return
 }
 if(h.kind==='seed')return stay('种子盖薄薄一层土就好。')
 if(h.kind==='wave')return stepNear(warm>3?safe(S.name)+'，这边！':voices6[i][13])
 if(h.kind==='follow')return stepNear('说好了，一起去'+names[voices6[i][7]]+'！')
 if(h.kind==='return')return stepNear(warm?'你回来啦，我认得你的脚步。':'我们刚才碰见过！')
 if(nflag('mail')&&stops()[nflag('mail')-1]===i){
   let box=objects4.find(a=>a.town===i&&a.type==='mail')
   if(box){localLine6(m,'红信箱在这边，跟我来！');if(moveMind6(o,pt(box.x+54,box.y+51),'guide',191))return}
  }
 if(warm>=2)return stepNear(safe(S.name)+'，你来啦！')
 stay(voices6[i][13],'wave',2070)
}
function enact6(o){
 let m=o.mind,i=m.i,t=worldTick6
 if(m.phase==='help'){
  m.phase='pour';m.from=t;m.until=t+975;m.look=false
  return
 }
 if(m.phase==='pour'){
  let j=m.job?.j,valid=scene===3&&j!=null&&fieldState(S.farm[j])===2
  if(valid){
   handleHelp6=true;try{till(j,2)}finally{handleHelp6=false}
   flag('helpCount'+i,nflag('helpCount'+i)+1);save();overlay()
  }
  localLine6(m,valid?'浇好啦，轮到你了。':'你已经照料过啦！')
 }
 if(m.phase==='approach'){m.from=t;m.phase='wave';m.until=t+920;return}
 if(m.phase==='guide'){m.phase='wave';m.from=t;m.until=t+2500;localLine6(m,'点红信箱就可以投递啦！');return}
 if(m.phase==='admire'){m.from=t;m.phase='bounce';m.until=t+1620;localLine6(m,'结实！太棒了。');return}
 m.phase='idle';m.from=t;m.next=t+(m.travel?200:2300)+(i%3)*620
}
function sense6(o,dt){
 let m=o.mind,t=worldTick6,i=m.i,d=D(o,player),busy=m.phase!=='idle'&&m.phase!=='routine'&&m.phase!=='follow'
 let bound=m.travel?660:560
 let hazard=target?.type==='npc'&&target.town===i||document.querySelector('.gzVisit')&&scene===i
 if(hazard){m.look=player.x>o.x;return}
 if(t>=m.until&&m.phase==='look')thingsToDo6(o)
 else if(t>=m.until&&!m.walk.length&&m.phase!=='idle')enact6(o)
 if(!busy){
  let found=hearing6.find(h=>{
   if(h.t< (m.after??-1)||h.who>=0&&h.who!==i)return false
   let range=({hammer:1140,water:1220,pick:1040,seed:720,throw:306,ride:389})[h.kind]||612
   return D(h,o)<range&&(['hammer','water','pick','rain','sun','ride','post','seed'].includes(h.kind)||D(o,h)<177||straight(o,h))
  })
  if(found){m.after=t+1;idea6(o,found)}
  else if(!m.near&&d<318&&(d<172||straight(o,player))){
   m.near=true;flag('sight'+i,nflag('sight'+i)+1)
   idea6(o,{...player,kind:outbox6()===i?'mail':m.travel?'follow':nflag('sight'+i)>1?'return':'arrive'})
  }else if(d>bound){m.near=false}
 }
 if(m.walk.length){
  let p=m.walk[0],gap=D(o,p),len=Math.min(m.speed*dt,gap)
  if(abs(p.x-o.x)>.35)m.look=p.x>o.x
  if(gap>0){o.x+=(p.x-o.x)*len/gap;o.y+=(p.y-o.y)*len/gap}
  m.step+=len*.061
  if(gap<=len+.1){m.walk.shift();if(!m.walk.length)enact6(o)}
 }else if(m.phase==='idle'&&t>m.next){
  m.next=t+(m.travel?390:5220)
  if(m.travel){
   if(d>163)moveMind6(o,pt(player.x+(o.x<player.x?-100:100),player.y-45),'follow',mounted?1300:540)
  }else if(D(o,m.home)>154){moveMind6(o,m.home,'routine',135)}
  else if(d>207){
   let a=(i*7+floor(t/5600))*2.4,p=pt(m.home.x+cos(a)*102,m.home.y+sin(a)*72)
   if(pass(p.x,p.y)&&straight(o,p))moveMind6(o,p,'routine',90)
  }else m.look=player.x>o.x
 }
 o.z=proj(o.x,o.y)
}
function neighbors6(call){
 if(villageSave6!==S||villageCast6.length!==20)villageReset6()
 let dt=clamp((T-seenAt6)/1000,0,.07);seenAt6=T;worldTick6+=dt*1000
 if(V().weather!==priorWeather6){notice6(V().weather===1?'rain':'sun');priorWeather6=V().weather}
 hearing6=hearing6.filter(h=>worldTick6-h.t<4200)
 for(let o of villageCast6){
  const m=o.mind,travel=guest6()===m.i
  if(travel!==m.travel||travel&&D(o,player)>912){
   m.travel=travel;m.walk=[];m.phase='idle';m.near=false;m.from=worldTick6
   let p=travel?pt(player.x+109,player.y-53):m.home
   if(!pass(p.x,p.y)&&travel)p=pt(player.x-95,player.y+34)
   Object.assign(o,p);o.z=proj(o.x,o.y)
  }
  if(!travel&&(guest6()===samePerson6(m.i)||D(o,player)>3600))continue
  sense6(o,dt)
  if(study6&&o.mind.phase!=='pour'&&o.mind.phase!=='help'&&m.speak<worldTick6&&m.phase!=='look')continue
  if(study6&&o.x<F+169&&o.x>F-691&&o.y>G-57&&o.y<G+518&&!['help','pour'].includes(m.phase))continue
  if(laying<0)call(o.x,o.y,-1,105,{...o})
 }
}
function npcMood6(o,x,y,h){
 const m=o.mind;if(!m)return
 let a=worldTick6-m.from,v=y-h-14,b=sin(T*.005)*3
 if(m.phase==='look'){
  blob(c,x,v+b,16,16,'#824923');blob(c,x,v+b-2,14,14,'#ffdf72')
  c.fillStyle='#6b391a';c.font='900 22px system-ui';c.textAlign='center';c.fillText('?',x,v+b+5)
 }else if(m.phase==='wave'||m.phase==='heart'||m.phase==='dance'){
  picture(img(m.phase==='heart'?'rose':m.phase==='dance'?'star':'mail'),x+(m.look?51:-51),v+51+sin(a*.017)*10,32,34)
 }else if(m.phase==='pour')picture(img('can'),x-41,y-26,62,58,true)
 if(m.phase!=='look'&&m.speak>worldTick6){
  let p=screen(o.x,o.y)
  labels.push([m.reply,clamp(p.x,124,width-124),clamp(p.y-(h+31)*zoom,104,height-71),1])
 }
 if(V().weather===3){
  let q=x-39,r=y-29,halo=c.createRadialGradient(q,r,1,q,r,58);halo.addColorStop(0,'#ffda80eb');halo.addColorStop(1,'#ffe09300');blob(c,q,r,58,58,halo);blob(c,q,r,9,12,'#ffee9e')
 }
}


// 二十处街坊，信件、约定与回忆卡留在当前存档。
const nb6=(v,label,cl='')=>'<button class="nbB6 '+cl+'" data-neighbor="'+v+'">'+label+'</button>'
const nbAvatar6=(i,w,h=w)=>stamp5(faceArt6(i),w,h)
const spotsCount6=k=>villagers6.filter((n,i)=>nflag(k+i)).length
const sceneFace6=i=>i===19?'style="background-image:var(--p40)"':''
function bindNeighbor6(fn){
 $('shade').firstChild.onclick=e=>{
  let k=e.target.closest('[data-neighbor]')?.dataset.neighbor
  if(!k)return
  if(k==='exit')return hide()
  if(k==='book')return diary6()
  if(k==='fair')return fair6.open()
  if(k==='market')return market6.open()
  if(k==='pal')return companion6.open()
  if(k==='daily')return dailyPage()
  if(k.startsWith('find'))return meet6(+k.slice(4))
  if(k.startsWith('pic'))return keepsake6(+k.slice(3))
  fn?.(k)
 }
}
function diary6(){
 let l=villageLetter6(),j=guest6()
 let heading='<header class="nbHead6"><div>'+stamp5(29,65,63)+'<div><h2>街坊手账</h2><small>聊过天 '+spotsCount6('story')+' / 20　捎信 '+spotsCount6('sentLetter')+' / 20　合影 '+spotsCount6('outing')+' / 20</small></div></div><nav>'+nb6('market','河畔夜市'+(nflag('marketSales')?' · '+nflag('marketSales')+' 单':''))+nb6('fair','星夜游园会'+(nflag('fairWins')?' · '+nflag('fairWins')+' 局':''))+nb6('pal','伙伴旅行社'+(nflag('palTrips')?' · '+nflag('palTrips')+' 次':''))+nb6('daily','每日任务')+nb6('exit','合上 ×')+'</nav></header>'
 let footer='<div class="nbTrail6">'+(l>=0?nb6('find'+outbox6(),'信件　'+villagers6[l]+' → '+villagers6[outbox6()]+' ›','moss'):'<span>和街坊聊聊，帮他们送一封私信。</span>')+(j>=0?nb6('talk','同行　'+villagers6[j]+' · 去'+names[voices6[j][7]]+' ›'):'<span>好感达到 2 点可以结伴出游。</span>')+'</div>'
 let cards=villagers6.map((n,i)=>{
  let done=nflag('outing'+i),met=nflag('story'+i),here=scene===i,post=i===outbox6()
  return '<div class="nbCard6 '+(here?'here':'')+'">'+nb6('find'+i,nbAvatar6(i,79,86)+'<div><b>'+n+'</b><small>'+names[i]+'</small><small>'+(post?'有信待送':guest6()===i?'一起出游中':(met?'♥ '+friendOf6(i)+'　':'')+(here?'见面':'去拜访'))+'</small></div>')+(done?nb6('pic'+i,'合影','photo'):'')+'</div>'
 }).join('')
 airScreen(45,heading+'<div class="nbBoard6">'+cards+'</div>'+footer,'village6')
 bindNeighbor6(k=>{if(k==='talk'&&j>=0)resident(j)})
}
function meet6(i){
 if(!Number.isInteger(i)||i<0||i>19)return
 if(guest6()===i)return resident(i)
 if(guest6()===samePerson6(i)){flag('walkPal',0);save()}
 if(!allowScene(i))return
 if(!active||scene!==i||D(player,villageCast6[i]||landing(i))>605)enter(i,landing(i))
 let o=villageCast6[i];if(!o||D(player,o)<211||study6)return resident(i)
 hide();choose(o)
}
function keepsake6(i){
 if(!nflag('outing'+i))return
 let d=voices6[i],n=d[7]
 airScreen(45,'<div class="nbPost6"><div class="bg'+n+'">'+stamp5(0,186,211)+nbAvatar6(i,199,214)+'</div><h2>'+names[n]+'　·　和'+villagers6[i]+'一起</h2><p>「'+d[8]+'」</p><nav>'+nb6('book','街坊手账')+nb6('exit','收好照片','moss')+'</nav></div>','village6')
 bindNeighbor6()
}
const observations6=['','和我挥了挥手','给菜地浇水','采了一篮收成','在路上跳了起来','跳了一小段舞','修好了家里的设施','送了我一份礼物','投递了邮件','碰上了雨天','播下了种子','在路边投了东西','驾车从我旁边经过','和我玩了拍手','看过天空变色','送来了手写信']
function resident(i,tab='main',speech=''){
 if(!Number.isInteger(i)||i<0||i>=20)return
 let d=voices6[i],name=villagers6[i],m=nflag('story'+i),fav=d[1],h=friendOf6(i),asked=villageLetter6(),receiving=outbox6()===i,withMe=guest6()===i,hasLetter=nflag('sentLetter'+i),dest=d[7]
 let giftGiven=nflag('giftDay'+Math.min(samePerson6(i),i))===dayID(),arrived=withMe&&scene===dest
 let last=nflag('saw'+i)
 let recent=(last&&observations6[last])?'上回你'+observations6[last]+'。':''
 let invite=withMe?arrived?'留下合影':'去'+names[dest]:h>=2?'约去'+names[dest]:'同行 · 需 2 点'
 let side=nb6('goOut',invite,'moss')+(withMe?nb6('back','告别'):'')+(nflag('outing'+i)?nb6('pic'+i,'看合影'):'')
 let lead=speech||(receiving?'你拿的信封好眼熟，是'+villagers6[asked]+'写给我的吗？':arrived?'到了！过来，往这边靠一点。':m?recent+'还记得你说「'+d[m===1?3:5]+'」吗？我昨天又想起那件事啦。':d[2])
 let options=''
 if(tab==='main'){
  options=m?nb6('memory','再听听那天的事')+nb6('wave','挥手问候'):nb6('one',d[3],'moss')+nb6('two',d[5])
  if(receiving)options=nb6('receive','递上那封信','moss')+options
 }else if(tab==='memory'){lead=d[2];options=nb6('old',d[m===1?3:5],'moss')+nb6('main','回来聊聊')}
 else if(tab==='gift'){
  lead=giftGiven?'今天的礼物已经收到啦，明天再来吧。':'我最喜欢'+crops[fav][0]+'。你挑的别的东西，我也想尝尝！'
  let picks=crops.map((_,k)=>k).filter(k=>qty(gid(k))>0&&k!==fav)
  options=giftGiven?nb6('main','知道啦'):'<div class="give6">'+[fav,...picks].map(k=>nb6('give'+k,sprite(k+12,49,47)+'<span>'+crops[k][0]+' × '+qty(gid(k))+(k===fav?' ♥':'')+'</span>')).join('')+'</div>'
 }else if(tab==='send'){
  let to=d[9]
  lead=hasLetter?'回信上说，'+d[11]:asked>=0?'你的邮包里有给'+villagers6[outbox6()]+'的信，先把那封送到吧。':'帮我捎句话给'+villagers6[to]+'吧。信上写着「'+d[10]+'」'
  options=hasLetter?nb6('main','收好回信'):asked>=0?nb6('find'+outbox6(),'去送信','moss')+nb6('withdraw','退回信件'):nb6('accept','好，我去送','moss')+nb6('main','下次再去')
 }else if(tab==='receipt'){options=nb6('find'+d[9],'现在过去','moss')+nb6('exit','稍后再送')}
 else options=nb6('main','接着聊')+nb6('exit','回到街上','moss')
 let body='<div class="nbMeet6"><aside class="bg'+i+'" '+sceneFace6(i)+'><div class="nbName6">'+name+'　<small>'+d[0]+'</small></div><div class="nbFigure6">'+nbAvatar6(i,245,274)+'</div><div class="nbRelation6">'+friendNames6(i)+'　♥ '+h+'</div></aside>'+
 '<article><header><span>'+names[i]+'　／　'+name+'</span>'+nb6('book','街坊手账')+nb6('exit','×')+'</header><div class="nbsay6">'+lead+'</div><div class="nbChoices6">'+options+'</div>'+
 '<div class="nbThinks6">'+(nflag('helpCount'+i)?'帮你浇了 '+nflag('helpCount'+i)+' 块田　':'')+(nflag('clapPlays'+i)?'一起拍手 '+nflag('clapPlays'+i)+' 局　':'')+(nflag('giftOnce'+i)?'收过你送的'+crops[nflag('giftOnce'+i)-1][0]:recent||'喜欢 '+crops[fav][0])+'</div>'+
 '<div class="nbMenu6">'+nb6('main','聊天')+nb6('gift','送礼')+nb6('clap','默契拍手')+nb6(receiving?'receive':'send',receiving?'交信':hasLetter?'回信':'帮忙捎信')+nb6('shop',i===3?'邮路与委托':'本地委托')+side+'</div></article></div>'
 airScreen(45,body,'village6 conversation6')
 bindNeighbor6(k=>{
  const show=(line,page='say')=>resident(i,page,line),done=(n,g=0)=>{addHeart6(i,n);gain(g,n)}
  if(k==='shop')return oldResident6(i)
  if(k==='main'||k==='memory'||k==='gift'||k==='send')return resident(i,k)
  if(k==='clap')return clap6.open(i)
  if(k==='wave')return greetNPC6(i)
  if(k==='one'||k==='two'||k==='old'){
   let c=k==='old'?m:k==='one'?1:2
   if(!m){flag('story'+i,c);done(2);notice6('wave',player,0,i)}
   return show(d[c===1?4:6]+(!m?'　♥ +2':''))
  }
  if(k.startsWith('give')){
   let c=+k.slice(4);if(giftGiven||qty(gid(c))<1)return toast('仓库里还没有，先去种一份吧。')
   change(gid(c),-1);flag('giftDay'+Math.min(samePerson6(i),i),dayID());flag('giftOnce'+i,c+1)
   let yes=c===fav
   if(yes){V().mat[i%6]+=2;S.seeds[fav]+=2}
   done(yes?4:1);notice6('gift',player,0,i)
   return show(yes?d[12]+'　回礼有两袋种子和两份'+mats[i%6]+'。♥ +4':'谢谢你送的'+crops[c][0]+'，我会记得的。♥ +1')
  }
  if(k==='accept'&&asked<0&&!hasLetter){flag('env',i+1);save();return show('我把信交给你了。'+villagers6[d[9]]+'就在'+names[d[9]]+'。','receipt')}
  if(k==='withdraw'){flag('env',0);save();return show('信已经退回寄件人，可以改天再送。')}
  if(k==='receive'&&receiving&&villageLetter6()===asked){
   flag('env',0);flag('sentLetter'+asked);addHeart6(asked,2);done(2,85);notice6('letter',player,asked,i)
   return show(voices6[asked][11]+'　回信已收入寄件人的手账。双方 ♥ +2')
  }
  if(k==='back'){flag('walkPal',0);save();hide();return float('下次见，'+name+'！')}
  if(k==='goOut'){
   if(!withMe){
    if(h<2)return toast('回应街坊的小烦恼，就可以邀请同行。')
    flag('walkPal',i+1);save();hide();if(!active)enter(i,landing(i));overlay();notice6('follow',player,0,i);return toast(name+'加入了队伍。按 K 约去'+names[dest]+'。')
   }
   if(!arrived){if(!allowScene(dest))return;enter(dest,landing(dest));return toast('点同行的'+name+'，留下合影吧！')}
   if(!nflag('outing'+i)){flag('outing'+i);L().fert+=3;done(3,52)}
   return keepsake6(i)
  }
 })
}

