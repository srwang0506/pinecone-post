// 晴帆湖 · 自由航行、渔汛、放流与湖畔水族馆
const lake6=(()=>{
 const get=k=>Math.max(0,floor(nflag('l6'+k))),set=(k,v)=>flag('l6'+k,Math.max(0,floor(v))),inc=(k,n=1)=>set(k,get(k)+n)
 const species=[
  ['蓝尾鱼',120,850,0,0,'银鳞鱼苗跟着渡船来，成群躲进船桨的影子。','晴帆栈桥 · 全天','番茄鱼汤的食材'],
  ['珊瑚鱼',270,1340,1,1,'暮色照亮尾鳍时，橘色斑纹会连成一片。','珊瑚滩 · 全天','珊瑚鱼入仓'],
  ['金灯鱼',250,1600,2,2,'每到傍晚，第一盏从水下亮起的小灯。','萤芦湾 · 黄昏','金灯鱼入仓'],
  ['青须鲶',830,5200,2,0,'它用长须试探芦苇根间的水流，听到桨声就装睡。','萤芦湾 · 清晨或月夜','渔市收购'],
  ['桃花蝶',280,1230,1,1,'两片薄薄的鳍像花瓣，会在同伴身边跳舞。','珊瑚滩 · 黄昏或月夜','渔市收购'],
  ['紫球鲀',620,2600,4,2,'湖心的深蓝水眼里，偶尔会冒出一串圆气泡。','星坠潭 · 全天','渔市收购'],
  ['翡翠梭',590,3170,3,1,'每当山泉撞上白石，它便迎着浪花跃上半空。','白石瀑 · 清晨或黄昏','渔市收购'],
  ['月纱龙',2600,9720,4,2,'只有沿岸洄游通道恢复后，才肯张开一身月光。','星坠潭 · 月夜 · 放流 3 尾','渔市收购']
 ]
 const tides=['清晨','黄昏','月夜'],lures=['细蚯蚓','甜玉米','草莓泥'],harbors=[
  ['晴帆栈桥',.131,.833,'木桩旁的静水',0],['珊瑚滩',.907,.863,'温暖的浅水礁',1],['萤芦湾',.102,.121,'沿岸萤火点点',3],['白石瀑',.909,.121,'洄游的急流',6],['星坠潭',.507,.491,'湖底的暗流',5]
 ]
 const W=5400,H=3360,stops=harbors.map(([n,u,v])=>pt(W*u,H*v)),fish=(i,w,h=w)=>ill6(47,i+1,w,h),weight=w=>w<1000?w+' 克':(w/1000).toFixed(2)+' 公斤'
 const bt=(action,label,type='',id=0,disabled=false)=>`<button class="${type}" data-lake="${action}" data-i="${id}" ${disabled?'disabled':''}>${label}</button>`,coin=(v=S.gold)=>stamp5(31,26,26)+v
 const known=()=>species.filter((_,i)=>get('count'+i)).length,residents=()=>species.flatMap((_,i)=>get('tank'+i)?[i]:[])
 function open(){
  airScreen(43,`<canvas class="lcSea" aria-label="晴帆湖，点击湖水划船，点击鱼群驶近抛竿"></canvas><div class="lcHUD"></div><div class="lcPlay"></div><div class="lcNote" role="status"></div><div class="lcOver"></div>`,'lakeStage')
  const root=document.querySelector('.lakeStage'),q=s=>root.querySelector('.lc'+s),cv=q('Sea'),g=cv.getContext('2d'),ratio=Math.min(window.devicePixelRatio||1,1.55),bg=pic6(43),clean=cleanup
  cv.width=1200*ratio;cv.height=700*ratio
  const level=clamp(buff6(1),0,3),gear=i=>clamp(get('gear'+i),0,3),cycle=()=>get('tide')%3,charge=()=>get('clock')%3,inside=(x,y)=>pt(clamp(x,363,W-351),clamp(y,276,H-274)),roundStart=()=>floor(get('landed')/3)
  let boat=get('extent')&&get('x')?inside(get('x'),get('y')):pt(stops[0].x-189,stops[0].y+48),cx=clamp(boat.x-560,0,W-1200),cy=clamp(boat.y-365,0,H-700),vx=0,vy=0,face=1,goal=null,dest=-1,hover=-1,keys=new Set(),time=0,last=0,still=false,waves=[],notice=0,phase='sail',tab='',plate=0,game=null,press=false,rod=false,raf=0,steering=0
  const saveBoat=()=>{set('extent',1);set('x',round(boat.x));set('y',round(boat.y));save()},closest=()=>stops.reduce((n,s,i)=>D(s,boat)<D(stops[n],boat)?i:n,0),activeSpot=()=>D(stops[closest()],boat)<=240+gear(0)*25?closest():-1
  let current=-2,bait=get('bait')%3
  const piers=[
   ['棕榈邮渡',627,1580,36,'从西岸捎一袋春笋，东边的小熊还在等着开饭。','春笋'],
   ['莲心茶市',1610,939,238,'刚烘好的茶要赶第一班船，趁香气还热。','莲心茶'],
   ['北风船会',2730,420,234,'软木塞、新桨和一整叠手写的水路地图。','备用船桨'],
   ['琥珀工坊',3870,1010,16,'得让这六盏风灯赶在日落前挂起来。','手工风灯'],
   ['珊瑚灯塔',4700,1710,14,'灯塔爷爷把珍藏的航海日记借给了西岸孩子。','航海日记'],
   ['风铃水车',2680,2790,242,'磨坊把今天的头一袋麦粉送给茶市做松饼。','新磨麦粉']
  ].map(([n,x,y,id,text,goods],i)=>({n,x,y,id,text,goods,i}))
  const regatta=[[3200,540],[3330,890],[2870,1050],[2490,870],[2090,1150],[1900,1540],[2240,1840],[2260,2240],[2720,2480],[3230,2240],[3480,1810],[3210,1480]].map(([x,y])=>pt(x,y))
  const post=()=>get('courier')-1,receiver=()=>get('send')-1,record=()=>get('recordRace')?(get('recordRace')/100).toFixed(2)+' 秒':'未参赛'
  let race=null,harbor=-1,areaName=-1,drift=null,drifting=false,banner='',flotsam=[],waterTile=null
  const closePier=()=>piers.findIndex(p=>D(p,boat)<232),onJob=()=>race||post()>=0,objective=()=>race?regatta[race.next]:post()>=0?piers[receiver()]:null
  const areaAt=()=>{let d=Infinity,name='';[...stops,...piers].forEach((p,i)=>{if(D(p,boat)<d){d=D(p,boat);name=p.n||harbors[i][0]}});return name}
  const canGather=j=>get('supply'+j)!==1+floor(get('landed')/3)+get('deliveries')+get('races')||get('when'+j)!==dayID()
  
  function collect(j){
   if(!canGather(j))return
   let k=flotsam[j].kind;set('supply'+j,1+floor(get('landed')/3)+get('deliveries')+get('races'));set('when'+j,dayID());inc('salvage')
   if(!k)V().mat[0]++;else if(k===1)V().mat[3]+=2;else if(k===2)inc('bait1',3);else inc('bait2',3)
   let stamp=get('salvage')%5===0
   if(stamp)mark()
   note(['捞到原木 × 1','打开贝篮，彩贝 × 2','收到甜玉米饵 × 3','找到草莓饵 × 3'][k]+(stamp?'　打捞五次，湖区印记 +1':'　·　打捞 '+(get('salvage')%5)+' / 5'));tone(16);saveBoat()
  }
  function currentPier(i){return pt(piers[i].x-122,piers[i].y+116)}
  function stopRace(){race=null;goal=null;dest=-1;keys.clear();vx=vy=0;hud()}
  function quick(p){
   if(D(boat,p)<480)return
   let d=D(boat,p)
   boat=inside(p.x+(boat.x-p.x)*313/d,p.y+(boat.y-p.y)*313/d);cx=clamp(boat.x-584,0,W-1200);cy=clamp(boat.y-360,0,H-700)
   vx=vy=0;waves=[];tone(14,.15);tone(19,.16,.025,.12)
  }
  function delivery(i){
   if(post()===-1){let k=(i+2+get('deliveries')%3)%6;set('courier',i+1);set('send',k+1);saveBoat();panel();note('沿着金色箭头前往'+piers[k].n+'，可按住 Shift 加速。');return}
   if(receiver()!==i)return
   let cash=44+round(D(piers[post()],piers[i])/98);set('courier',0);set('send',0);inc('deliveries');mark(2);gain(cash,6);saveBoat();panel();note('货物签收！获得 '+cash+' 币、2 枚湖区印记。新一批物资漂到了湖里。')
  }
  function startRace(){
   panel();boat=currentPier(2);race={next:0,t:0};vx=vy=0;hud();note('穿过 12 道金色浮标。按住 Shift 或拖动水面加速！')
  }
  function tallyRace(){
   if(!race)return
   let p=objective()
   if(D(boat,p)>111)return
   race.next++;tone(9+race.next)
   if(race.next>=regatta.length){
    let t=round(100*race.t),best=!get('recordRace')||get('recordRace')>t
    if(best)set('recordRace',t)
    let fast=t<=2000;inc('races');mark(fast?3:1);gain(fast?120:65,6);stopRace();saveBoat();note((best?'新纪录！':'完赛！')+(t/100).toFixed(2)+' 秒　'+(fast?'金帆奖 120 币、3 枚湖区印记':'65 币、1 枚湖区印记'))
   }
  }
  for(let a=0;a<8;a++)for(let b=0;b<5;b++){
   let p=pt(500+a*606+noise(a,b)*230,361+b*579+noise(b+3,a)*245)
   if([...stops,...piers].some(v=>D(p,v)<290))continue
   flotsam.push({...p,kind:(b+3*a)%4})
  }
  const food=b=>b===1?2:1
  if(bait&&!get('bait'+bait))bait=0
  const ready=(i,z,t=cycle())=>[i===0&&z===0,i===1&&z===1,i===2&&z===2&&t===1,i===3&&z===2&&t!==1,i===4&&z===1&&t!==0,i===5&&z===4,i===6&&z===3&&t!==2,i===7&&z===4&&t===2&&get('free')>=3][i]
  const school=(z,t=cycle())=>{
   let ids=species.map((_,i)=>i).filter(i=>ready(i,z,t))
   if(!ids.length)ids.push(0)
   if(ids.length>1&&get('turn'+z)%2===0)ids.reverse()
   return ids[0]
  }
  function note(s){q('Note').textContent=s;notice=time+3.5;q('Note').classList.add('show')}
  const mark=(amount=1)=>{award6(1,amount)}
  function buoy(){return [pt(.19*W,.86*H),pt(.287*W,.468*H),pt(.50*W,.245*H),pt(.72*W,.485*H),pt(.59*W,.738*H)][get('mail')%5]}
  const mailbox=()=>get('post')!==roundStart()+1||get('postDay')!==dayID()
  function handleMail(){
   let i=get('mail')%5
   inc('mail');set('post',roundStart()+1);set('postDay',dayID());V().mat[3]+=2;inc('bait'+(1+i%2),3);saveBoat();mark();tone(16)
   panel('mail',i)
  }
  function tide(rest=false){inc('tide');if(!rest)set('clock',0);if(rest)note('系船小憩，转眼已是'+tides[cycle()]+'。鱼群换了位置。');saveBoat()}
  function hud(){
   let z=closest(),n=activeSpot(),over=phase!=='sail'
   current=n<0?-1:z;harbor=closePier();areaName=areaAt()
   q('HUD').innerHTML=`<div class="lcCap">${stamp5(26,58,58)}<div><b>晴帆湖</b><span>${tides[cycle()]}　·　${3-charge()} 竿后换汛</span></div></div><div class="lcSector">${areaName}</div><div class="lcTools"><div>${coin()}</div>${bt('area','地区总览','lcDark')}${bt('leave','回到原野','lcDark')}</div>${over?'':`<div class="lcMenu">${[['map',18,'航图'],['tour',23,'水驿'],['book',29,'鱼谱'],['dock',20,'船坞'],['tank',22,'水族馆']].map(([s,k,t])=>bt(s,stamp5(k,48,43)+'<b>'+t+'</b>','lcTool')).join('')}</div><aside>${bt('map','<canvas class="lcCompass" width="360" height="210"></canvas>','lcMini')}<div>${onJob()?'沿金线前进':mailbox()?'湖上有漂流信':'再钓 '+(3-charge())+' 尾有新信'}</div></aside>`}`
   root.classList.toggle('lcOnRoute',!!onJob());if(over)return
   if(onJob()){
    banner='';q('Play').innerHTML=`<div class="lcDials lcJob">${stamp5(race?26:23,49)}<div class="lcLocation"><b class="lcTarget"></b><small>按住 Shift 或拖动水面加速　·　跟随金色箭头</small></div>${!race&&harbor===receiver()?bt('deliver','交货','lcGold',harbor):bt('quit',race?'退出比赛':'退回货物','lcQuit')}</div>`;return
   }
   if(harbor>=0){q('Play').innerHTML=`<div class="lcDials">${stamp5(23,43)}<div class="lcLocation"><b>${piers[harbor].n}</b><small>${harbor===2?'参加水上竞速或运送货物':'可接水上货运委托'}　·　空格靠岸</small></div>${bt('pier','靠 岸','lcGold',harbor)}</div>`;return}
   q('Play').innerHTML=`<div class="lcDials">${bt('dock',bait===0?stamp5(19,44,44):item(food(bait),43), 'lcRound')}<div class="lcLocation"><b>${n<0?'沿湖航行':harbors[z][0]}<em>${lures[bait]} ${bait?'× '+get('bait'+bait):'∞'}</em></b><small>${n<0?'Shift 加速　·　M 航图快行　·　捞取漂浮物':'点水面划船　·　点鱼群或按空格抛竿'}</small></div>${bt('cast',n<0?'找鱼群':'抛　竿','lcGold')}</div>`
  }
  function mapPins(){return flotsam.map(({x,y},j)=>canGather(j)?'<i class="lcDot" style="left:'+(x*100/W)+'%;top:'+(y*100/H)+'%"></i>':'').join('')+piers.map(p=>'<div style="left:'+(p.x*100/W)+'%;top:'+(p.y*100/H)+'%">'+bt('visit',p.n,'lcGreen',p.i)+'</div>').join('')}
  function panel(s='',i=0){
   drifting=false;tab=s;plate=i;keys.clear();goal=null;dest=-1;vx=vy=0;press=false
   let out=q('Over');out.innerHTML='';root.classList.toggle('reading',!!s)
   if(!s){hud();return}
   let a='',title='',sub=''
   if(s==='map'){
    title='晴帆航图';sub='点击鱼群或水驿搭乘快船。橘色信封是漂流信，金色小点是水上补给。'
    a=`<div class="lcChart"><div class="lcAtlas">${mapPins()}${stops.map(({x,y},k)=>`<div style="left:${100*x/W}%;top:${100*y/H}%">${bt('go',harbors[k][0],'lcDark',k)}</div>`).join('')}${mailbox()?`<div style="left:${get('mail')%5===0?25:100*buoy().x/W}%;top:${100*buoy().y/H}%">${bt('go',stamp5(23,36,29),'lcRound',5)}</div>`:''}<i style="left:${100*boat.x/W}%;top:${100*boat.y/H}%"></i></div><div class="lcList">${harbors.map(([n,x,y,d],k)=>bt('go',fish(school(k),51,43)+`<div>${n}<small>${species[school(k)][0]}　${get('seen'+k)?'到访过':'未到访'}</small></div> ›`,'lcRow',k)).join('')}</div></div><footer>${bt('rest','小憩至'+tides[(cycle()+1)%3],'lcLight')}${mailbox()?bt('go','寻漂流信','lcGold',5):'<span>每钓 3 尾或隔日刷新。</span>'}${bt('tour','六座水驿','lcGreen')}<small>WASD 划船　·　Shift 加速</small></footer>`
   }else if(s==='tour'){
    title='六驿水路';sub=`已到访 ${piers.filter(p=>get('pier'+p.i)).length} / 6 站　·　送达 ${get('deliveries')} 件　·　湖上打捞 ${get('salvage')} 次　·　竞速纪录 ${record()}`
    a=`<div class="lcPierList">${piers.map(p=>bt('visit',stamp5([23,15,26,20,14,36][p.i],63,67)+'<div><b>'+p.n+'</b><small>'+(p.i===2?'水上竞速　·　':p.goods+'　·　')+(get('pier'+p.i)?'再访':'快航')+'</small></div>','lcRow',p.i)).join('')}</div><footer>${bt('map','返回航图','lcLight')}<small>每次送货、每次完赛或每钓 3 尾鱼都会补充漂流物。每打捞 5 次获得 1 枚湖区印记。</small></footer>`
   }else if(s==='pier'){
    let p=piers[i],to=piers[(i+2+get('deliveries')%3)%6]
    title=p.n;sub='水驿货运　·　亲自掌舵，按指引送到下一座水驿。途中不能使用快航。'
    a=`<div class="lcLetter">${stamp5([14,15,17,12,9,11][i],137,161)}<div><h2>${p.goods}　→　${to.n}</h2><p>${p.text}</p><small>报酬 ${44+round(D(p,to)/98)} 币　·　湖区印记 × 2</small></div></div><footer>${bt('deliver','接下货单','lcGold',i)}${i===2?bt('race','挑战 12 道浮标','lcGreen'):bt('tour','水驿航线','lcLight')}</footer>${i===2?'<small>按金色箭头穿过 12 道浮标。20 秒内可获得金帆奖。个人纪录　'+record()+'</small>':''}`
   }else if(s==='quit'){
    title=race?'退出比赛？':'退回货物？';sub='本次行程将取消，之前的成绩会保留。';a=bt('close','继续航行','lcGreen')+'　'+bt('abort','确认取消','lcLight')
   }else if(s==='book'){
    title='晴帆鱼谱';sub=`已发现 ${known()} / 8 种　 ·　起竿 ${get('landed')} 次　 ·　放流 ${get('free')} 尾　 ·　湖区印记 ${rank6(1)}`
    let f=species[i],z=f[3],found=get('count'+i),ok=ready(i,z),at=school(z)===i
    a=`<div class="lcPages"><div class="lcGrid">${species.map(([n],k)=>bt('book',fish(k,100,70)+`<span>${n}</span><small>${get('count'+k)?'钓获 '+get('count'+k)+' 尾':'尚未记录'}</small>`,'lcFish '+(get('count'+k)?'':'lcGhost ')+(i===k?'lcChosen':''),k)).join('')}</div><div class="lcRecord"><small>湖区档案　/　0${i+1}</small><div>${fish(i,218,137)}</div><h2>${f[0]}</h2><p>${f[5]}</p><b>${f[6]}</b><small>偏爱${lures[f[4]]}　·　${found?'纪录 '+weight(get('best'+i)):'尚无重量纪录'}</small>${!ok?bt('rest','小憩至'+tides[(cycle()+1)%3],'lcLight'):at?bt('go','前往'+harbors[z][0],'lcGold',z):bt('go','在'+harbors[z][0]+'再钓 1 尾','lcGold',z)}</div></div>`
   }else if(s==='dock'){
    title='栈桥船坞';sub=`${S.gold} 币　 ·　原木 ${V().mat[0]}　 ·　石料 ${V().mat[1]}　 ·　湖区建设 ${level} 级，每级减轻 8% 拉力`;
    a=`<div class="lcDock"><section><h3>渔具改造</h3>${['伸缩鱼竿','韧性钓线','柳木双桨'].map((n,k)=>{let l=gear(k),price=cost(k);return `<div class="lcRow">${stamp5([20,30,26][k],46)}<div>${n}　${'◆'.repeat(l)+'◇'.repeat(3-l)}<small>${['抛投距离 +25，收线更快','每级减轻 12% 拉力','每级航速 +18%'][k]}</small></div>${l<3?bt('fix',price[0]+' 币<br><small>'+(k===1?'石料':'原木')+' × '+price[1]+'</small>','lcLight',k):'<em>已满级</em>'}</div>`}).join('')}</section><section><h3>装配鱼饵</h3>${lures.map((n,k)=>`<div class="lcRow">${k===0?stamp5(19,45):item(food(k),45)}<div>${n} × ${k?get('bait'+k):'∞'}<small>${k?goods[food(k)][0]+' '+qty(food(k))+' 份可用':'随取随用'}</small></div>${k?bt('make','制 5 份','lcLight',k):''}${bt('bait',bait===k?'使用中':'装上',bait===k?'lcGreen':'lcLight',k)}</div>`).join('')}</section></div><footer><small>偏爱的饵能让鱼更快咬钩，个头也更大。用一份农场作物制成五份饵。</small>${bt('rest','小憩至'+tides[(cycle()+1)%3],'lcGold')}</footer>`
   }else if(s==='tank'){
    title='湖畔水族馆';let list=residents(),n=eggs()
    sub=`入住 ${list.length} / 8 种　·　每种鱼留一尾　·　每 5 分钟收集每尾鱼带回的 1 枚彩贝，最多储存 6 轮`
    a=`<canvas class="lcAquarium" width="892" height="287"></canvas><footer>${list.length?`<small>下轮还有 <b class="lcSeconds"></b> 秒　·　彩贝可在工坊打造家具</small>${bt('earn','领取彩贝 × '+n,'lcGold',0,!n)}`:`<small>还没有鱼入住。钓到鱼后，选择「送去水族馆」。</small>${bt('close','出发垂钓','lcGold')}`}${bt('book','查看鱼谱','lcLight')}</footer>`
   }else if(s==='mail'){
    let letters=[['漂在湖上的第一张票根','我把两张票根卷进了瓶子，一张留给去看电影的你，一张留给等到散场的我。','下封信藏在西岸芦苇附近。'],['没有寄出的回信','老渡口拆了以后，送信的小船照旧每天划过窗前。我发现船底多了一行蓝色小鱼。','下一封会从北边顺流漂来。'],['从上游来的风','今天我从瀑布往下看，才知道那些蓝色小鱼画的是一条回家的路。','去东边的水道找下一只漂流瓶。'],['旧事如潮','你还记得桥下那盏灯吗？月光透过灯罩的时候，我才看清，那是一条鱼。','最后一封就在南岸的浅滩。'],['晴帆电影院','把白帆撑起来吧！你在船尾摇放映机，我在船头装胶片。整片湖水都是我们的观众。','下一只瓶子会带来新一轮来信。']][i]
    title='水上来信　·　'+(i+1)+' / 5';sub='船长豆沙的漂流瓶';a=`<div class="lcLetter">${stamp5(23,130,115)}<div><h2>${letters[0]}</h2><p>${letters[1]}</p><small>${letters[2]}</small></div></div><footer><span>彩贝 +2　${lures[1+i%2]} +3　湖区印记 +1</span>${bt('close','收好信件','lcGold')}</footer>`
   }else if(s==='catch'){
    let {id,grams,best,newly,bonus}=game,f=species[id]
    title=newly?'鱼谱新发现':best?'刷新重量纪录':'鱼上钩啦';sub=harbors[game.z][0]+'　·　'+tides[cycle()]+'　·　'+(bonus?'漂亮的提钩！':'稳稳收线')
    a=`<div class="lcPrize">${fish(id,315,226)}<div><h2>${f[0]}　${weight(grams)}</h2><p>${f[5]}</p><small>第 ${get('count'+id)} 尾　·　个人纪录 ${weight(get('best'+id))}</small><b>湖区印记 +${newly?2:1}</b></div></div><footer>${bt('claim',id<3?'放入仓库':'卖出 · '+sale()+' 币','lcGold',0)}${bt('claim',get('tank'+id)?'已经入住':'送去水族馆','lcLight',1,!!get('tank'+id))}${bt('claim','放流 · 肥料 +1','lcGreen',2)}</footer>`
   }
   out.innerHTML=`<article class="lcCard lc-${s}" role="dialog" aria-label="${title}"><header><h2>${title}</h2><small>${sub}</small>${s==='catch'?'':bt('close','×','lcClose')}</header>${a}</article>`
   if(s==='tank'&&residents().length)fillTime()
  }
  const now=()=>floor(Date.now()/1000),paid=()=>clamp(floor((now()-get('since'))/300),0,6),eggs=()=>get('shells')+paid()*residents().length
  function fillTime(){q('Seconds').textContent=paid()===6?'0':300-clamp(now()-get('since'),0,1800)%300}
  const sale=()=>30+floor(game.grams/40),cost=k=>[(gear(k)+1)*[55,65,50][k],2+gear(k)*2]
  function claim(k){
   let id=game.id,price=0,msg=''
   if(k===0){if(id<3){change(17+id,1);msg=species[id][7]}else{price=sale();msg='渔市已收购'+species[id][0]+'，收入 '+price+' 币'}}
   else if(k===1){if(get('tank'+id))return;set('shells',eggs());set('since',now());set('tank'+id,game.grams);msg='水族馆迎来了'+species[id][0]}
   else{inc('free');L().fert++;msg='已放流 '+get('free')+' 尾，获得肥料 1 袋。'+(get('free')===3?'月纱龙回到星坠潭了！':'')}
   set('pending',0);inc('clock');if(!charge()){tide();msg+='　'+tides[cycle()]+'汛已至。'}
   phase='sail';game=null;gain(price,4);panel();note(msg)
  }
  function command(s,k){
   if(tab==='catch'){if(s==='claim')claim(k);return}
   if(s==='leave')return hide()
   if(s==='area')return region6(1)
   if(s==='cancel')return clearCast('收竿休息，鱼群还在这里。')
   if(phase!=='sail')return
   if(s==='close')return panel()
   if(s==='quit')return panel('quit')
   if(s==='abort'){if(race)stopRace();else{set('courier',0);set('send',0);saveBoat()}panel();return}
   if(s==='deliver'&&closePier()===k)return delivery(k)
   if(onJob())return note('完成行程后可再使用快航。')
   if(s==='visit'){panel();goal=currentPier(k);dest=6+k;quick(goal);return}
   if(s==='pier'&&k===closePier())return panel(s,k)
   if(s==='race'&&closePier()===2)return startRace()
   if(['book','map','dock','tank','tour'].includes(s))return panel(s,k)
   if(s==='go'){panel();route(k,false);if(goal)quick(goal);return}
   if(s==='cast')return cast()
   if(s==='rest'){tide(true);return panel(tab,plate)}
   if(s==='fix'){
    let [money,num]=cost(k),j=k===1?1:0
    if(gear(k)>=3)return
    if(S.gold<money||V().mat[j]<num)return note('材料不足，可在百货商店购买，或去木场和矿洞采集。')
    V().mat[j]-=num;inc('gear'+k);gain(-money,2);note('改造完工！');return panel('dock')
   }
   if(s==='make'){
    if(!qty(food(k)))return note('农场里种些'+goods[food(k)][0]+'吧。拾取漂流信也能获得鱼饵。')
    change(food(k),-1);inc('bait'+k,5);save();tone(12);return panel('dock')
   }
   if(s==='bait'){
    if(k&&!get('bait'+k))return note('先用农作物制作鱼饵。')
    bait=k;set('bait',k);save();panel('dock')
   }
   if(s==='earn'&&eggs()){let n=eggs();V().mat[3]+=n;set('since',now());set('shells',0);save();tone(14);panel('tank');note('已收集 '+n+' 枚彩贝。')}
  }
  function route(k,goFish){
   let p=k===5?buoy():stops[k];dest=k;rod=goFish
   if(k===5)goal=pt(p.x,p.y)
   else if(D(boat,p)<=235+gear(0)*25&&D(boat,p)>123){goal=null;dest=-1;if(goFish)cast(k);else note('已在'+harbors[k][0]+'，按空格抛竿。')}
   else goal=inside(p.x+(p.x>W*.60?-165:p.x<W*.3?165:boat.x>p.x?165:-165),p.y+(k%2?40:-35))
  }
  function cast(z=closest()){
   if(phase!=='sail')return
   if(D(boat,stops[z])>240+gear(0)*25||D(boat,stops[z])<120)return route(z,true)
   let id=school(z),f=species[id],favored=bait===f[4]
   game={id,z,t:0,delay:(favored?1.5:2.45)+Math.random()*.9,power:[.71,.81,.86,.92,.93,1,1.07,1.12][id],favored,tension:.17,progress:0,slack:0,bonus:false,run:0}
   vx=vy=0;goal=null;dest=-1;keys.clear();face=stops[z].x>boat.x?1:-1
   phase='wait';tone(5,.3,.04);notice=0;hud();castUI()
  }
  function castUI(){
   let t=phase==='wait'?'等浮漂沉入水中':phase==='bite'?'咬钩啦！马上提竿':'按住收线，过紧就松手',hint=phase==='wait'?'等到铃响再提竿':phase==='bite'?'点一下，或按空格':'保持拉力在绿色区域'
   q('Play').innerHTML=`<div class="lcDials lcGame"><div class="lcLocation"><b class="lcWhat">${t}</b><small class="lcHow">${hint}</small></div><div class="lcMeter">${phase==='fight'?'<div class="lcForce"><i></i></div><div class="lcDistance"><i></i></div>':'<div class="lcDistance"><i></i></div>'}</div>${bt('reel',phase==='fight'?'按住收线':phase==='wait'?'等一等':'提　竿','lcGold')}${bt('cancel','放弃','lcQuit')}</div>`
  }
  function clearCast(msg){phase='sail';press=false;game=null;hud();note(msg)}
  function action(){
   if(tab)return
   if(phase==='sail'){if(post()>=0&&harbor===receiver())return delivery(harbor);if(onJob())return;if(harbor>=0)return panel('pier',harbor);return cast()}
   if(phase==='wait')return note('还没咬钩，等铃响！')
   if(phase==='bite'){
    game.bonus=game.t<.68;game.t=0;game.progress=.055+(game.bonus?.09:0);phase='fight';tone(10);castUI()
   }
   if(phase==='fight')press=true
  }
  function caught(){
   let {id,z,favored,bonus}=game,f=species[id],grams=round(f[1]+(f[2]-f[1])*Math.min(1,.67*Math.random()+(favored?.2:.03)+(bonus?.13:.04)))
   Object.assign(game,{grams,newly:!get('count'+id),best:grams>get('best'+id)})
   if(game.best)set('best'+id,grams)
   if(bait){inc('bait'+bait,-1);if(!get('bait'+bait))set('bait',bait=0)}
   inc('count'+id);inc('turn'+z);inc('landed');S.flags.fish=true;if(id<3)S.flags['fish'+id]=(S.flags['fish'+id]||0)+1
   set('pending',id+1);set('grams',grams);set('water',z);set('new',+game.newly);set('record',+game.best);set('bonus',+game.bonus)
   mark(game.newly?2:1);saveBoat();phase='land';tone(14);tone(19,.35,.04,.16);panel('catch')
  }
  function fight(dt){
   let a=game;a.t+=dt
   if(phase==='wait'&&a.t>=a.delay){phase='bite';a.t=0;notice=0;tone(18,.2);tone(22,.3,.07,.12);castUI()}
   if(phase==='bite'&&a.t>2.4)return clearCast('鱼松口了，下次听到铃声立刻提竿。')
   if(phase!=='fight'){q('Distance i').style.width=100*(phase==='wait'?a.t/a.delay:1-a.t/2.4)+'%';return}
   let run=sin(a.t*(1.6+.18*a.id)-.6)>.59,force=a.power*(1-.08*level)*(1-.12*gear(1)),tension=a.tension=clamp(a.tension+(press?.305*force+(run?.16*force:0):-.455)*dt,0,1)
   if(tension>=1)return clearCast('线绷断了。拉力接近红区时松手片刻！')
   a.slack=tension<.065?a.slack+dt:0
   if(a.slack>2.9)return clearCast('鱼钻回水草里了。按住收线，别让线一直松着。')
   let speed=(.286+gear(0)*.040)/a.power
   a.progress=clamp(a.progress+(press?speed*(run?.61:1)*(tension>.2&&tension<.74?1:.57):-.027)*dt,0,1)
   if(a.progress>=1)return caught()
   q('Force i').style.left=100*tension+'%';q('Distance i').style.width=100*a.progress+'%'
   let tip=tension>.74?'快松手！拉力过高':tension<.13?'按住收线，别让线松开':run?'鱼在冲刺，留意拉力':'按住收线，过紧就松手'
   if(q('What').textContent!==tip){q('What').textContent=tip;if(tension>.74)tone(5,.14)}
   q('How').textContent=`拉力 ${round(100*tension)}%　·　收线 ${round(100*a.progress)}%`
  }
  function move(dt){
   const key=(a,b)=>+(keys.has(a)||keys.has(b));let dx=key('d','arrowright')-key('a','arrowleft'),dy=key('s','arrowdown')-key('w','arrowup'),speed=418*(1+gear(2)*.18)*(keys.has('shift')||drifting?1.72:1)
   if(dx||dy){goal=null;dest=-1;drifting=false}else if(drifting&&drift){goal=inside(drift.x+cx,drift.y+cy);dest=-1}
   if(goal){dx=goal.x-boat.x;dy=goal.y-boat.y;speed=Math.min(dest>=0?670:speed,5*D(boat,goal));if(D(boat,goal)<15){let k=dest;goal=null;dest=-1;vx=vy=0;dx=dy=0;if(k>=6){set('pier'+(k-6),1);saveBoat();return panel('pier',k-6)}if(k>=0&&k<5){face=stops[k].x>boat.x?1:-1;if(rod)return cast(k);saveBoat();note('抵达'+harbors[k][0]+'，按空格抛竿。')}}}
   const r=hypot(dx,dy)||1,v=1-Math.exp(-dt*9);vx+=(dx/r*speed-vx)*v;vy+=(dy/r*speed*.84-vy)*v
   if(abs(vx)>22)face=vx>0?1:-1
   boat=inside(boat.x+vx*dt,boat.y+vy*dt)
   if(!onJob()&&mailbox()&&(dest===5||dest<0)&&D(boat,buoy())<77)return handleMail()
   if(race){race.t+=dt;tallyRace()}else flotsam.forEach((p,i)=>{if(D(boat,p)<84)collect(i)})
   let h=closePier();if(h>=0&&!get('pier'+h)){set('pier'+h,1);saveBoat()}
   if(hypot(vx,vy)>46&&time-steering>.089){steering=time;waves.push([boat.x-vx*.094,boat.y-vy*.074+8,time])}
   let z=activeSpot();if(z>=0&&!get('seen'+z)){set('seen'+z,1);saveBoat()}
   if(current!==z||h!==harbor||areaAt()!==areaName)hud()
   if(onJob()){
    let text=race?'竞速　'+(race.next+1)+' / 12　'+race.t.toFixed(1)+' 秒':piers[post()].goods+' → '+piers[receiver()].n+'　'+round(D(boat,objective())/10)+' 米'
    if(q('Target')&&text!==banner){q('Target').textContent=text;banner=text}
   }
  }
  function ripple(x,y,w,h,col,alpha=1){g.save();g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=2.2;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.stroke();g.restore()}
  function star(x,y,w,cl){polygon(g,[[x-w,y],[x-1,y-1],[x,y-w*1.48],[x+1,y-1],[x+w,y],[x+1,y+1],[x,y+w*1.48],[x-1,y+1]],cl)}
  function flash(x,y,w,cl){let grad=g.createRadialGradient(x,y,1,x,y,w);grad.addColorStop(0,cl);grad.addColorStop(1,'#ffe19800');g.fillStyle=grad;g.fillRect(x-w,y-w,w*2,w*2)}
  function smallMap(){
   let a=q('Compass');if(!a)return
   let m=a.getContext('2d');m.setTransform(2,0,0,2,0,0)
   if(bg.naturalWidth)m.drawImage(bg,0,0,180,105)
   m.fillStyle='#14354b4b';m.fillRect(0,0,180,105)
   for(let p of stops){let x=p.x*180/W,y=p.y*105/H;blob(m,x,y,3,3,'#fff9b3')}
   for(let p of piers){stamp(m,p.x*180/W-2.8,p.y*105/H-2.8,1,5.6,5.6,'#b3f1b0','#235041')}
   if(onJob()){let p=objective();line(m,[[boat.x*180/W,boat.y*105/H],[p.x*180/W,p.y*105/H]],'#ffdf8c',2);blob(m,p.x*180/W,p.y*105/H,4,4,'#ffc750')}
   if(!onJob()&&mailbox()){let p=buoy();blob(m,p.x*180/W,p.y*105/H,4.3,4.3,'#f69454')}
   m.strokeStyle='#fffddeab';m.lineWidth=1;m.strokeRect(cx*180/W,cy*105/H,1200*180/W,700*105/H)
   let x=boat.x*180/W,y=boat.y*105/H;blob(m,x,y,5.5,5.5,'#fffbf0');blob(m,x,y,3.5,3.5,'#d9532e')
  }
  function caption(x,y,str,active){
   let w=18*str.length+34
   stamp(g,x-w/2,y-17,15,w,34,active?'#fff0c6':'#103e49dd',active?'#854e2f':'#ffe6a4')
   g.textAlign='center';g.font='bold 17px "PingFang SC",sans-serif';g.fillStyle=active?'#3a5248':'#fff5d3';g.fillText(str,x,y+6)
  }
  function drawFish(p,z){
   let hot=z===hover||dest===z,cl=z===4?'#c7afea':'#deffed',id=school(z)
   g.save();g.translate(p.x,p.y)
   for(let k=0;k<3;k++){
    let u=(time*.37+k/3)%1;ripple(0,0,53+u*55,22+u*25,cl,(1-u)*.88)
   }
   blob(g,0,4,85,32,'#05516544')
   for(let j=2;j>=0;j--){let t=.86*time+j*2+z,x=sin(t)*54,y=cos(t)*18,w=j===0?78:53
    g.save();g.translate(x,y);g.rotate(.17*sin(t*3));g.globalAlpha=j===0?.9:.59;chip6(g,47,id+1,0,0,w,w*.73,cos(t)<0);g.restore()}
   for(let k=0;k<6;k++){let u=(time*.65+k*.19)%1;let x=sin(8*k+time)*73,y=cos(k*41)*19-u*29;ripple(x,y,2+3*u,2+3*u,'#e5fcff',1-u)}
   if(phase==='sail'&&!onJob()&&D(boat,p)>92&&visible(p.x,p.y-67,-55))caption(0,-67+sin(time*2+z)*2,hot?species[id][0]+'　抛竿':harbors[z][0],hot)
   g.restore()
  }
  function drawLine(){
   let a=game,z=stops[a.z],u=phase==='wait'?Math.min(1,a.t/.59):1,pressure=phase==='fight'?a.tension:0
   let x=boat.x+face*39,y=boat.y-58,bx=x+(z.x-x)*u*(1-a.progress*.74)+sin(time*3)*pressure*19,by=y+(z.y-y)*u*(1-a.progress*.74)+sin(time*4)*3-322*u*(1-u)+pressure*10*sin(time*6)
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+face*53,y-92+pressure*40,x+face*72,y-72+pressure*44);g.strokeStyle='#583320';g.lineWidth=5;g.stroke();g.strokeStyle='#fbc665';g.lineWidth=2;g.stroke()
   g.beginPath();g.moveTo(x+face*72,y-72+pressure*44);g.quadraticCurveTo((x+bx)*.5+face*26,(by+y)*.5+12-pressure*64,bx,by);g.strokeStyle=pressure>.76?'#ff7254':'#fffcdf';g.lineWidth=2;g.stroke()
   if(u===1)for(let j=0;j<3;j++){let v=(time*(phase==='wait'?.65:1.6)+j/3)%1;ripple(bx,by,10+v*39,6+v*15,'#ffffff',1-v)}
   blob(g,bx,by-4,9,10,'#743536');blob(g,bx,by-5,7,8,'#fc5939');blob(g,bx,by-9,7,4,'#fff6df');blob(g,bx-2,by-4,2,2,'white')
   if(phase==='fight'){g.save();g.translate(bx,by+7);g.rotate(sin(time*6)*.22);chip6(g,47,a.id+1,0,0,90,66,face>0);g.restore()}
   if(phase==='bite'){flash(bx,by,69,'#ffd55bba');caption(bx,by-60+sin(time*12)*5,'！提竿',true)}
  }
  // 中段用原画里的浅水纹理平铺，岸边与深潭按接近原尺寸的比例叠入。
  function prepareWater(){
   if(!bg.naturalWidth)return
   function artboard(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
   let tile=artboard(868,704)
   for(let i of [-1,1])for(let j of [-1,1]){
    tile.save();tile.translate(434,352);tile.scale(i,j);tile.drawImage(bg,195,286,382,300,0,0,434,352);tile.restore()
   }
   let mix=artboard(898,824)
   for(let i of [-1,1])for(let j of [-1,1]){
    mix.save();mix.translate(449,412);mix.scale(i,j);mix.drawImage(bg,1086,227,334,385,0,0,449,412);mix.restore()
   }
   let sheets=[]
   for(const [x,y,w,h,cutX,cutY,cutW,cutH,anchorX,anchorY] of [
    [0,0,927,681,0,0,772,563,0,0],[W-1240,0,1240,864,910,0,762,570,1,0],[0,H-926,1220,926,0,301,848,640,0,1],[W-1236,H-883,1236,883,884,379,788,562,1,1],[W/2-877,H/2-566,1754,1132,282,25,1080,860,.5,.5]
   ]){
    let a=artboard(w,h);a.drawImage(bg,cutX,cutY,cutW,cutH,0,0,w,h)
    a.save();a.translate(w*anchorX,h*anchorY);a.scale(w,h)
    let r=anchorX===.5?.5:1,gr=a.createRadialGradient(0,0,r*.44,0,0,r*1.035)
    gr.addColorStop(0,'#fff');gr.addColorStop(.43,'#fffc');gr.addColorStop(1,'#fff0')
    a.globalCompositeOperation='destination-in';a.fillStyle=gr;a.fillRect(-2,-2,4,4);a.restore()
    sheets.push({x,y,w,h,img:a.canvas})
   }
   waterTile={shore:sheets,a:g.createPattern(tile.canvas,'repeat'),b:g.createPattern(mix.canvas,'repeat')}
  }
  function visible(x,y,w=115,h=w){return x>cx-w&&x<cx+1200+w&&y>cy-h&&y<cy+700+h}
  function surface(){
   if(!waterTile)prepareWater()
   if(!waterTile){g.fillStyle='#268694';g.fillRect(cx,cy,1200,700);return}
   g.fillStyle=waterTile.a;g.fillRect(cx,cy,1200,700)
   g.globalAlpha=.49;g.fillStyle=waterTile.b;g.fillRect(cx,cy,1200,700);g.globalAlpha=1
   for(let {x,y,w,h,img:patch} of waterTile.shore)if(visible(x+w*.5,y+h*.5,w/2,h/2))g.drawImage(patch,x,y)
   for(let i=0;i<10;i++){
    let x=500+noise(i,14)*4300,y=400+noise(i,53)*2600
    if(!visible(x,y,677))continue
    let gr=g.createRadialGradient(x,y,12,x,y,660)
    gr.addColorStop(0,['#3a57a175','#aaca615d','#76457569','#09598778'][i%4]);gr.addColorStop(1,'#04769700')
    g.fillStyle=gr;g.fillRect(x-660,y-660,1320,1320)
   }
   // 沿岸长草、睡莲、飞萤与随流出现的鱼群
   for(let k=0;k<78;k++){
    let x=315+noise(k,497)*4730,y=166+noise(33,k)*3026
    if(!visible(x,y,144)||stops.some(p=>D(p,{x,y})<235)||piers.some(p=>D(p,{x,y})<206))continue
    if(k%3===0){
     for(let v=0;v<4;v++){let u=.22*time+v*.18+k;g.save();g.globalAlpha=.32;chip6(g,47,1+k%7,x+130*sin(u),y+v*16+20*cos(u*4),42+v*6,37,cos(u)<0);g.restore()}
     continue
    }
    for(let i=0;i<12;i++){
     let u=x+noise(i,k+611)*146-73,v=y+noise(i,k+18)*55
     if(i<7){
      g.beginPath();g.moveTo(u,v);g.quadraticCurveTo(u-15,v-14,u-17+sin(time+i)*6,v-32);g.quadraticCurveTo(u-11,v-11,u,v);g.fillStyle='#60935573';g.fill()
     }else{
      let w=13+noise(k,i)*18;blob(g,u+4,v+5,w,w*.57,'#0a494b66');blob(g,u,v,w,w*.57,'#45835d');blob(g,u-2,v-2,w-1,w*.55,i%2?'#85b647':'#99c057');blob(g,u-5,v-7,w*.53,3,'#efffb44d')
      if(i===9){for(let j=0;j<8;j++){let a=.78*j;blob(g,u+8*cos(a),v-5+5*sin(a),9,4,j%2?'#f2adc9':'#ffdfef',a)}blob(g,u,v-6,5,4,'#ffe66e')}
     }
    }
   }
  }
  function wharf(p){
   let {x,y,id,i}=p;if(!visible(x,y,180,278))return
   g.save();g.translate(x,y)
   blob(g,0,44,147,41,'#06455288')
   for(let k=-7;k<8;k++){
    let a=k*18;polygon(g,[[a,-14],[a+17,-14],[a+19,58],[a,58]],k%3===0?'#7d4827':'#915934')
    stamp(g,a,-18,2,17,70,k%3?'#d39757':'#dbab74','#815131')
    line(g,[[a+2,-16],[a+4,49]],'#ebcd8f',1.8);blob(g,a+7,46,1.8,1.5,'#79533f')
   }
   for(let a of [-123,122]){
    line(g,[[a,-51],[a,68]],'#653a23',16);line(g,[[a+2,-50],[a+2,65]],'#b1793f',9);blob(g,a,-51,10,5,'#edc891')
    blob(g,a,-18,13,6,'#8c6139');blob(g,a,-23,12,5,'#f5d38d')
    ripple(a,68,20,5,'#defce8',.66)
   }
   let sprite=img(id),w=179,h=w*sprite[4]/sprite[3]
   if(sprite[0].naturalWidth)g.drawImage(...sprite,-w*.5,31-h,w,h)
   if(phase==='sail'&&!race&&visible(x,y-174,-54))caption(0,-174,receiver()===i?'在此交货':hover===6+i?'靠岸 · '+p.n:p.n,hover===6+i||receiver()===i)
   g.restore()
  }
  function detail(){
   piers.forEach(wharf)
   if(!race)flotsam.forEach((p,i)=>{
    if(!visible(p.x,p.y)||!canGather(i))return
    let y=p.y+sin(time*2.3+i)*4,x=p.x,icon=asset([19,28,28,19][p.kind])
    ripple(x,y+16,34,11,'#fff7d4',.87);blob(g,x,y+17,26,8,'#184f5088')
    if(icon[0].naturalWidth)g.drawImage(...icon,x-25,y-27,50,45)
    star(x+19,y-22,7+sin(time*4+i)*2,'#fff4ad')
   })
   if(!onJob())return
   let p=objective(),dx=p.x-boat.x,dy=p.y-boat.y,d=D(boat,p),angle=Math.atan2(dy,dx)
   if(race){
    for(let i=race.next;i<Math.min(regatta.length,race.next+3);i++){
     let v=regatta[i];if(!visible(v.x,v.y,150))continue
     let first=i===race.next
     flash(v.x,v.y,114,first?'#fbd054bf':'#aafff239')
     ripple(v.x,v.y,102,66,first?'#ffe38c':'#f0ffed80')
     for(let n of [-1,1]){let u=v.x+100*n,y=v.y+4*sin(time*3+n)
      ripple(u,y,23,9,'#fff9d5');line(g,[[u,y],[u,y-54]],'#704824',5);polygon(g,[[u,y-57],[u+28,y-47],[u,y-35]],first?'#ff653f':'#8cbfc1');blob(g,u,y-10,14,17,'#c84c2a');blob(g,u,y-8,15,7,'#fff5bd')
     }
     if(first)caption(v.x,v.y-65,'第 '+(i+1)+' 道',true)
    }
   }
   if(d>123){
    g.save();g.translate(boat.x+cos(angle)*172,boat.y+sin(angle)*170);g.rotate(angle)
    polygon(g,[[22,0],[-10,18],[-5,0],[-10,-18]],'#84451e')
    polygon(g,[[17,0],[-6,13],[-1,0],[-6,-13]],'#ffdb66');g.restore()
   }
  }
  function lakeView(dt){
   let aim=game?stops[game.z]:race?objective():boat
   cx+=dt*8*(clamp(boat.x*.6+aim.x*.4-584,0,W-1200)-cx);cy+=dt*8*(clamp(boat.y*.6+aim.y*.4-360,0,H-700)-cy)
   g.setTransform(ratio,0,0,ratio,0,0);g.translate(-cx,-cy)
   surface()
   if(cycle()){g.fillStyle=cycle()===1?'#fd762d3d':'#0b18478c';g.fillRect(cx,cy,1200,700);if(cycle()===2)flash(boat.x,boat.y,227,'#ffc65d88')}
   for(let j=0;j<1270;j++){
    let x=(.064+.88*noise(j,21))*W+sin(time*.6+j)*8,y=(.071+.86*noise(86,j))*H+cos(j+time*.77)*4
    if(x<cx-38||x>cx+1240||y<cy-20||y>cy+720)continue
    let w=sin(.93*time+j*37)**8*(4+noise(j,2)*7)
    if(j%5===0){if(w>2)star(x,y,w*.71,'#ffffdc');if(cycle()===2)flash(x,y,w+8,'#fff38555')}
    else blob(g,x,y,w*1.35,1.25,'#edffff79')
   }
   if(goal){g.beginPath();g.moveTo(boat.x,boat.y);g.lineTo(goal.x,goal.y);g.setLineDash([3,11]);g.strokeStyle='#fff7c0db';g.lineWidth=3;g.stroke();g.setLineDash([]);ripple(goal.x,goal.y,20,10,'#fff2c8')}
   detail()
   if(!race)stops.forEach((p,k)=>{if(abs(p.x-cx-600)<733&&abs(p.y-cy-350)<453)drawFish(p,k)})
   if(!onJob()&&mailbox()){
    let {x,y}=buoy();y+=sin(time*2)*5;flash(x,y,69,'#ffdd7099');ripple(x,y+19,39,11,'#fff0c8',.67);let img5=asset(23);if(img5[0].naturalWidth)g.drawImage(...img5,x-32,y-24,64,46);star(x+28,y-24,7,'#fff9aa');if(phase==='sail')caption(x,y-49,'漂流信',hover===5)
   }
   waves=waves.filter(([x,y,t])=>{let a=(time-t)/1.5;if(a>=1)return false;ripple(x,y,23+49*a,7+22*a,'white',.41*(1-a));return true})
   let {x,y}=boat;blob(g,x,y+9,81,22,'#09273470');ripple(x,y+7,86+sin(time*2)*5,24+sin(time*2)*2,'#e4ffffab')
   g.save();g.translate(x,y-46+sin(time*2.6)*3);g.rotate(.024*sin(time*2.5)+vy*.00022*face);chip6(g,47,0,0,0,173,141,face<0);g.restore()
   if(game&&phase!=='land')drawLine();smallMap()
  }
  function aquarium(){
   let t=q('Aquarium').getContext('2d'),list=residents(),grad=t.createLinearGradient(0,0,0,287);grad.addColorStop(0,'#83d6c8');grad.addColorStop(.62,'#317c91');grad.addColorStop(1,'#194a63');t.fillStyle=grad;t.fillRect(0,0,892,287)
   for(let i=0;i<8;i++)polygon(t,[[i*119,0],[i*119+49,0],[i*119-62+sin(time*.34)*36,287],[i*119-216,287]],'#ffffe510')
   for(let i=0;i<54;i++){
    let x=892*noise(i,1),y=(287-((noise(i,127)*287+time*25)%287)),r=2+noise(i,233)*3
    blob(t,x+sin(i+time)*5,y,r,r,'#d4ffff48');blob(t,x+sin(i+time)*5-1,y-2,r/3,r/3,'#ddfffca8')
    if(i<17){let y0=232-noise(i,32)*53;t.beginPath();t.moveTo(x,304);t.bezierCurveTo(x-30,235,x+24,244,x+sin(time+i)*15,y0);t.quadraticCurveTo(x-15,240,x-15,304);t.fillStyle=i%2?'#2f9584':'#438670';t.fill()}
   }
   for(let j=0;j<62;j++)blob(t,j*15,284+sin(j*2.5)*7,13+noise(31,j)*15,9+noise(j,2)*10,j%2?'#91b19c':'#7e9883')
   list.forEach((k,i)=>{let p=time*(.16+noise(k,22)*.16)+1.22+i*1.42,x=447+sin(p)*353,y=56+79*(i%3)+13*sin(p*4);chip6(t,47,k+1,x,y,125,80,cos(p)<0)})
   if(list.length){fillTime();let b=root.querySelector('[data-lake="earn"]');b.disabled=!eggs();if(b.textContent!=='领取彩贝 × '+eggs())b.textContent='领取彩贝 × '+eggs()}
  }
  function frame(timestamp){
   if(still)return
   let dt=clamp((timestamp-last)/1000,0,.055);last=timestamp;time+=dt
   if(notice<=time)q('Note').classList.remove('show')
   if(!tab){if(phase==='sail')move(dt);else fight(dt);lakeView(dt)}else if(tab==='tank')aquarium()
   raf=requestAnimationFrame(frame)
  }
  function cursor(e){let r=cv.getBoundingClientRect();return pt((e.clientX-r.left)*1200/r.width+cx,(e.clientY-r.top)*700/r.height+cy)}
  function hit(p){let near=piers.findIndex(h=>abs(p.x-h.x)<106&&p.y>h.y-216&&p.y<h.y+74);if(near>=0)return near+6;if(mailbox()&&D(p,buoy())<78)return 5;return stops.findIndex(s=>abs(s.x-p.x)<106&&p.y-s.y>=-96&&p.y-s.y<=56)}
  cv.onpointermove=e=>{let p=cursor(e);if(drift&&e.buttons===1){if(hypot(p.x-cx-drift.x,p.y-cy-drift.y)>7)drifting=true;drift=pt(p.x-cx,p.y-cy)}hover=hit(p);cv.style.cursor=hover<0?'crosshair':'pointer'}
  cv.onpointerleave=()=>hover=-1
  cv.onpointerdown=e=>{if(tab||e.button!==0)return;e.preventDefault();if(phase!=='sail')return action();let p=cursor(e),z=hit(p);drift=null;if(!onJob()&&z>=6){goal=currentPier(z-6);dest=z;return}if(!onJob()&&z>=0)return route(z,true);drift=pt(p.x-cx,p.y-cy);goal=inside(p.x,p.y);dest=-1}
  root.onpointerdown=e=>{if(e.button===0&&e.target.closest('[data-lake="reel"]')){e.preventDefault();action()}}
  root.onclick=e=>{let b=e.target.closest('[data-lake]');if(b&&b.dataset.lake!=='reel')command(b.dataset.lake,+b.dataset.i)}
  function down(e){
   if(e.ctrlKey||e.metaKey||e.altKey)return
   let k=e.key.toLowerCase(),short={m:'map',b:'book',g:'dock',t:'tank',p:'tour'}
   if(!['escape','shift',' ','e','enter','w','a','s','d','arrowright','arrowleft','arrowup','arrowdown','1','2','3','4','5','6',...Object.keys(short)].includes(k))return
   if(k==='enter'&&e.target.closest?.('[data-lake]')&&e.target.dataset.lake!=='reel')return
   e.stopImmediatePropagation();e.preventDefault();if(e.repeat)return
   if(tab==='catch'){if(['1','2','3','enter','escape'].includes(k))claim(k==='2'?1:k==='3'?2:0);return}
   if(k==='escape'){if(tab)panel();else if(onJob())panel('quit');else if(phase!=='sail')command('cancel');else hide();return}
   if(tab){if(onJob())return;if(k in short)panel(tab===short[k]?'':short[k]);else if(tab==='map'&&k>='1'&&k<='6'&&(k!=='6'||mailbox()))command('go',+k-1);else if(tab==='book'&&['arrowleft','arrowright'].includes(k))panel('book',(plate+(k==='arrowleft'?7:1))%8);return}
   if(k===' '||k==='e'||k==='enter')action();else if(phase==='sail'){if(k in short)command(short[k],0);else keys.add(k)}
  }
  function up(e){let k=e.key.toLowerCase();keys.delete(k);if([' ','e','enter'].includes(k))press=false}
  function release(){press=false;drifting=false;drift=null}
  function blur(){keys.clear();release();saveBoat()}
  let listeners=[[document,'keydown',down],[document,'keyup',up],[window,'pointerup',release],[window,'pointercancel',release],[window,'blur',blur],[window,'pagehide',saveBoat]]
  listeners.forEach(([el,t,f])=>el.addEventListener(t,f,true))
  cleanup=()=>{still=true;cancelAnimationFrame(raf);listeners.forEach(([el,t,f])=>el.removeEventListener(t,f,true));saveBoat();clean()}
  hud();if(get('pending')>=1&&get('pending')<=8){phase='land';game={id:get('pending')-1,z:clamp(get('water'),0,4),grams:get('grams'),newly:get('new'),best:get('record'),bonus:get('bonus')};panel('catch')}
  raf=requestAnimationFrame(frame)
 }
 return {open}
})();
