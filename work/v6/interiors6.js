// 回廊宅邸。两层各六间，坐标以整层为单位。小屋沿用旧版摆设和产权。
const interiors6=(()=>{
 const districts=[
 ['钟楼商馆','整点钟','帽子铺',closet,0,21,0,9],['白帆会馆','水纹','渔获图鉴',album,1,50,3,14],
 ['松枝大宅','栗香','原有房间',rooms,2,36,0,11],['风车别馆','麦穗','种子仓库',seeds,3,17,0,15],
 ['雪岭旅社','初雪','滑雪场',skiIntro,4,59,4,17],['月灯藏馆','萤光','萤火石桥',fireflies,5,22,2,13],
 ['彩灯剧院','晚霞','摩天轮',wheel,6,20,5,17],['云端驿馆','云卷','七封信',letters,7,49,4,16],
 ['牧铃客栈','奶香','动物商店',nursery,8,57,0,12],['蜜糖公馆','蜂蜜','点心屋',cafe,9,13,0,11],
 ['花房公馆','露珠','玻璃温室',greenhouse,10,48,5,15],['南瓜别馆','丰收','邻居通讯录',friendsPage,11,18,0,9],
 ['穹顶商廊','金叶','百货商店',mall,12,38,2,9],['林间工坊','松木','建材柜台',supplies,13,35,0,12],
 ['矿灯旅馆','琥珀','建材柜台',supplies,14,46,2,12],['海湾旅舍','贝壳','珍珠铺',pearlShop,15,51,3,14],
 ['星轨研究所','星光','留声机',records,16,52,4,13],['匠心画室','靛蓝','匠心工坊',crafts,17,54,5,16],
 ['彩蝶花厅','花瓣','蝴蝶图鉴',bugAlbum,18,55,5,11],['夕阳行馆','落日','庄园委托',orders,19,37,3,14]]
 // Each site has a local service desk and a different starting wing.
 const entry=[3,10,0,1,8,6,7,5,8,2,1,0,3,4,9,10,7,4,6,11]
 const roomsI=['会客厅','玻璃花房','果酱厨房','礼品街','装帧工房','邮务大厅','蝴蝶暖房','星象台','伙伴阁','矿物陈列室','水生馆','夕照露台']
 const backgrounds=[2,10,9,12,17,7,18,16,11,42,43,19],emblem=[33,21,28,24,20,23,15,26,10,30,14,32]
 const notes=['布置家具，或给盆栽换上新花','在花盆里种下果实，成熟后采收','用两份鲜果熬一瓶果酱','向客人出售礼盒，赚取松果币','把果酱装进礼盒，送往礼品街','收寄委托，找出遗落的信件','在花丛间找回迷路的小动物','记住亮起次序，依次点亮星灯','照顾伙伴，攒下亲密度','调整矿物的排列，打开收藏箱','在水面收集闪光的漂流物','收集全馆印章，领取纪念品']
 const labels=['花盆','果酱','礼盒'],lights=['赤','蓝','紫'],products=['香梨','莓果','橘子']
 const pics=[43,13,38],$i=s=>root.querySelector(s),get=k=>Math.max(0,Math.floor(nflag('in6'+k)||0)),put=(k,v=1)=>flag('in6'+k,Math.max(0,Math.floor(v))),inc=(k,v=1)=>put(k,get(k)+v)
 const local=k=>get(zone+'_'+k),set=(k,v=1)=>put(zone+'_'+k,v),num=a=>a.toString(2).split('1').length-1
 const btn=(k,s,c='')=>'<button class="iBtn '+c+'" data-i6="'+k+'">'+s+'</button>',mark=(n,w=48)=>stamp5(n,w,w)
 const flower=(n,w)=>sprite(n,w,w),itemPic=(j,w)=>j<3?flower(pics[j],w):mark(j<6?19:28,w)
 const readStock=j=>get('g'+j),give=(j,n)=>inc('g'+j,n),stockName=j=>products[j%3]+['','酱','礼盒'][Math.floor(j/3)]
 let zone,home,room,levelI,order,root,track,hero,tray,heldI,px,py,face,dir,camera,frameID,prevI,walkingTo,keys,opened,dialog,activeI,timer,buttons,near,noticeTimer,stamp,modeI,memo,editID,editedI,roomIndex
 const building=()=>districts[zone],rname=r=>r===0&&zone===2?roomNames[V().custom]:roomsI[r],wind=()=>zone%3
 function open(i=scene){
  airScreen(42,'<div class="iWorld"><div class="iStrip"></div><i class="iAim"></i><div class="iActor"></div></div><header class="iTop"></header><div class="iDirections"></div><aside class="iNote"></aside><footer class="iTray"></footer><section class="iDialog"></section><div class="iNotice" role="status"></div>','iWing')
  root=$('shade').querySelector('.iWing');track=$i('.iStrip');hero=$i('.iActor');tray=$i('.iTray');dialog=$i('.iDialog')
  zone=clamp(Math.floor(+i||0),0,19);home=entry[zone];order=[0,1,2,4,3,5,8,6,7,9,10,11]
  let spot=order.indexOf(home);if(spot>5)order=order.slice(6).concat(order.slice(0,6))
  // The front door is at the centre. Both directions lead to open rooms.
  let start=order.indexOf(home);order=[...Array.from({length:6},(_,i)=>order[(i+start+4)%6]),...order.slice(6)]
  root.style.backgroundImage='none';root.style.backgroundColor='#633a25'
  keys=new Set();opened='';modeI='';activeI=true;editedI=false;walkingTo=null;stamp='';prevI=performance.now()
  jump(home);root.onclick=click;window.addEventListener('keydown',down,true);window.addEventListener('keyup',up,true);window.addEventListener('blur',stop)
  cleanup=()=>{activeI=false;clearTimeout(timer);clearTimeout(noticeTimer);cancelAnimationFrame(frameID);window.removeEventListener('keydown',down,true);window.removeEventListener('keyup',up,true);window.removeEventListener('blur',stop);root.onclick=null;resetSky();if(editedI&&scene===2&&!active){objects();hud()}}
  frameID=requestAnimationFrame(frame)
 }
 function stop(){keys.clear();walkingTo=null}
 function down(e){
  let k=e.key.toLowerCase();if(e.altKey||e.ctrlKey||e.metaKey||!['arrowup','arrowdown','arrowleft','arrowright','w','s','a','d','e',' ','escape','m','shift'].includes(k))return
  e.preventDefault();e.stopImmediatePropagation()
  if(k==='escape'){if(!e.repeat)opened?close():modeI?reset():hide();return}
  if(opened)return
  if(k==='m'&&!e.repeat)return plan()
  if(k===' '||k==='e'){if(!e.repeat&&near)act(near);return}
  if(modeI==='edit'||modeI==='song')return
  keys.add(k);walkingTo=null
 }
 function up(e){keys.delete(e.key.toLowerCase())}
 function jump(r){
  stop();clearTimeout(timer);dialog.innerHTML='';opened='';modeI='';roomIndex=order.indexOf(r);room=r;levelI=Math.floor(roomIndex/6);px=1200*(roomIndex%6)+600;py=548;camera=1200*(roomIndex%6);face=0;dir=1;near=null;editID=-1;memo={};enterRoomI()
  track.innerHTML=order.slice(levelI*6,levelI*6+6).map((k,i)=>'<div class="iRoom" style="left:'+i*1200+'px" data-room="'+k+'"><div class="iArt '+(backgrounds[k]<20?'bg'+backgrounds[k]:'')+'" style="'+(backgrounds[k]>=20?'background-image:var(--p'+backgrounds[k]+');':'')+'"></div><div class="iProps"></div>'+(i?'<div class="iJoin"></div>':'')+'</div>').join('')
  paint();$i('.iWorld').animate([{opacity:.45},{opacity:1}],{duration:270});draw()
 }
 function enterRoomI(){near=null;set('visited',local('visited')|1<<room);save();head()}
 function title(){return (levelI+1)+'F　'+building()[0]+'　·　'+(roomIndex%6+1)+' / 6'}
 function head(){
  $i('.iTop').innerHTML='<div class="iHouse">'+mark(emblem[room],54)+'<div><b>'+rname(room)+'</b><small>'+title()+'</small></div></div><div class="iTools">'+btn('ledger',mark(29,30)+' 印册 '+num(local('stamps'))+'/12')+btn('map',mark(18,34)+' 导览')+btn('store',mark(19,32)+' 货袋')+btn('exit','出门　×','green')+'</div>'
  $i('.iNote').innerHTML='<b>'+building()[1]+'馆印</b>　'+(local('stamps')&1<<room?'已收集　·　':'')+notes[room]
  let n=roomIndex%6;$i('.iDirections').innerHTML=(n?btn('go'+order[roomIndex-1],'‹　'+rname(order[roomIndex-1]),'left'):'')+(n<5?btn('go'+order[roomIndex+1],rname(order[roomIndex+1])+'　›','right'):'')
  foot()
 }
 function foot(){
  if(modeI==='edit'){tray.innerHTML='<b>'+(editID<0?'点选要移动的家具':decor[editID][1]+'　·　点击地板摆放')+'</b>'+btn('furn','添家具')+btn('remove','收起选中')+btn('done','完成','green');return}
  if(modeI==='song'){tray.innerHTML='<b>'+(memo.listening?'看清亮起的次序…':'依次点亮星灯　'+memo.step+' / '+memo.seq.length)+'</b>'+btn('replay','再看一次')+btn('done','退出');return}
  let center=near?btn('use','E　'+near.label,'green'):'<small>点物件互动　·　方向键行走</small>'
  tray.innerHTML='<div class="iMoney">'+mark(31,32)+S.gold+'</div>'+btn('level',mark(27,31)+(levelI?'下楼':'上楼'))+center+btn('desk',building()[2])+btn('route','经营路线','green')
 }
 function say(t){
  let el=$i('.iNotice');clearTimeout(noticeTimer);el.textContent=t;noticeTimer=setTimeout(()=>el.textContent='',2800)
 }
 function boxI(name,contents,key='panel',wide=false){
  stop();opened=key;dialog.innerHTML='<article class="'+(wide?'iWide':'')+'" role="dialog" aria-label="'+name+'"><button data-i6="close" class="iX" aria-label="关闭">×</button><small>'+building()[0]+'　·　'+rname(room)+'</small><h2>'+name+'</h2>'+contents+'</article>'
 }
 function close(){opened='';dialog.innerHTML='';foot()}
 function reset(){stop();clearTimeout(timer);modeI='';memo={};editID=-1;close();paint();head()}
 function badge(r=room){let b=1<<r;if(local('stamps')&b)return '';set('stamps',local('stamps')|b);inc('all');return '　·　新馆印！'}
 function reward(g,x,msg,r=room){let a=badge(r);S.gold+=g;L().xp+=x;save();hud();ding();reset();say(msg+(g?'　+'+g+' 币':'')+a)}
 function plan(){
  boxI('宅邸导览',list(2,n=>'<div class="iFloor"><b>'+(n+1)+'F</b>'+order.slice(n*6,n*6+6).map((k,i)=>btn('go'+k,'<i class="iThumb '+(backgrounds[k]<20?'bg'+backgrounds[k]:'')+'" style="'+(backgrounds[k]>=20?'background-image:var(--p'+backgrounds[k]+')':'')+'">'+(local('stamps')&1<<k?'<em>✓</em>':'')+'</i>'+rname(k),room===k?'iNow':'')).join('')+'</div>')+'<p>点击图景直达。也可以顺着长廊走到隔壁，按住 Shift 快走。</p>','map',true)
 }
 function ledger(){
  boxI('馆印册　'+num(local('stamps'))+' / 12','<div class="iGrid">'+roomsI.map((n,k)=>btn('go'+k,mark(emblem[k],46)+'<span>'+rname(k)+'<small>'+(local('stamps')&1<<k?'已收集':notes[k])+'</small></span>',local('stamps')&1<<k?'iDone':'')).join('')+'</div><p>已走访 '+num(local('visited'))+' 个房间　·　全部地区累计 '+get('all')+' 枚　'+btn('go11','前往领奖','green')+'</p>','ledger',true)
 }
 function route(){
  boxI('一份礼盒的旅程','<div class="iRoute">'+[1,2,4,3].map((k,j)=>btn('go'+k,mark(emblem[k],62)+'<b>'+(j+1)+' · '+rname(k)+'</b><small>'+['花盆免费种果','两份果熬一瓶酱','配上礼纸装盒','找客人卖货'][j]+'</small>')).join('')+'</div><p>本馆推荐 '+stockName(wind()+6)+'。回廊里的货袋由所有地区共用，果实也能从庄园仓库调入。</p>'+btn('store','查看货袋','green'))
 }
 function store(){
  boxI('回廊货袋','<div class="iGrid">'+list(9,i=>btn('go'+[2,4,3][Math.floor(i/3)],itemPic(i,45)+'<span>'+stockName(i)+' × '+readStock(i)+'<small>前往'+roomsI[[2,4,3][Math.floor(i/3)]]+'</small></span>'))+'</div><p>礼纸 × '+get('paper')+'　·　累计售出 '+get('sold')+' 件礼盒　·　松果币 '+S.gold+'</p>'+btn('route','经营路线','green'),'store',true)
 }
 let lastDrift=-1,pots=''
 const potState=()=>[0,1,2].map(j=>+!!(get('pot'+j)&&get('pot'+j)<=Date.now())).join('')
 function paint(){
  lastDrift=floatSpot();pots=potState();buttons=[]
  order.slice(levelI*6,levelI*6+6).forEach((r,j)=>{
   let props='',offset=j*1200
   function obj(code,label,x,y,art,cl='',style=''){
    let id=buttons.length;buttons.push({id,code,label,x:x+offset,y,r})
    props+='<button data-i6="obj'+id+'" aria-label="'+label+'" class="iObj '+cl+'" style="left:'+x+'px;top:'+y+'px;z-index:'+Math.round(y)+';'+style+'">'+art+(label?'<b>'+label+'</b>':'')+'</button>'
   }
   function deco(x,y,art,cl=''){props+='<div class="iDec '+cl+'" style="left:'+x+'px;top:'+y+'px;z-index:'+Math.round(y)+'">'+art+'</div>'}
   const photo=(k,w)=>ill6(Math.floor(k/10),k%10,w,w)
   const person=(cmd,n,x,y,k)=>obj(cmd,n,x,y,mark(k,128),'iPerson')
   if(r===0){
    if(zone===2)S.furn.forEach(([k,x,y])=>{if(!decor[k])return;let size=decor[k][2],art=icon(decor[k][0],size)
     props+='<button aria-label="'+decor[k][1]+'" class="iDec iFurn '+(editID===k?'iChosen':'')+'" data-i6="pick'+k+'" style="left:'+x+'px;top:'+y+'px;z-index:'+(k===0?5:y)+'">'+art+'</button>'})
    else {deco(205,467,mark(38,180));deco(968,473,mark(34,175));deco(821,535,flower(building()[5],102))}
    obj('plant','窗边花盆',799,384,flower(local('plant')||building()[5],90));obj(zone===2?'edit':'wardrobe',zone===2?'布置小屋':'换上新装',457,380,mark(20,62))
   }
   if(r===1)for(let k=0;k<3;k++){let t=get('pot'+k),ready=t&&t<=Date.now();obj('grow'+k,ready?'采收 '+products[k]:t?'生长中':products[k]+'花盆',278+k*312,461+(k===1?-38:0),'<div class="iPot">'+flower(pics[k],t&&!ready?62:113)+'</div>',ready?'iGlow':'')}
   if(r===2){obj('cook','熬果酱',243,405,mark(30,77));person('import','果品商',892,503,15);obj('pouch','原料架',402,546,mark(38,168))}
   if(r===3){obj('upgrade','经营改良',259,510,mark(38,185));person('sell',stockName(6+demand()),743,493,building()[7]);obj('pouch','查看货袋',930,542,mark(28,104))}
   if(r===4){obj('paper','裁礼纸',230,494,mark(20,115));obj('wrap','包装礼盒',854,468,mark(28,127));deco(996,480,flower(building()[5],108))}
   if(r===5){person('mail','投递委托',421,480,9);for(let k=0;k<3;k++)obj('letter'+k,['花纹信','浆果信','柑橘信'][k],679+k*138,565,mark(23,87),'','filter:hue-rotate('+[130,0,33][k]+'deg)')}
   if(r===6){for(let k=0;k<5;k++){let x=218+185*k,y=440+(k%2)*124;obj('hunt'+k,'花丛 '+(k+1),x,y,(k===lost()?'<em>'+photo(480+zone%9,71)+'</em>':'')+flower(48+(zone+k)%9,121),'iBush')}}
   if(r===7){person('song','开始合奏',234,491,13);for(let k=0;k<4;k++)obj('note'+k,['一','二','三','四'][k],460+k*158,489+43*Math.sin(k),photo(467,106),'iBulb iB'+k,'--bulb:'+(k*77)+'deg')}
   if(r===8){person('pet','伙伴小屋',326,479,10);obj('feed','喂食',803,514,flower(36,122));obj('bath','沐浴',983,427,mark(22,85))}
   if(r===9){for(let k=0;k<3;k++)obj('rock'+k,lights[rock(k)]+'晶',276+k*196,461+48*(k%2),photo(460+rock(k),126));obj('check','检验排列',960,526,photo(466,146))}
   if(r===10){for(let k=0;k<3;k++)obj('drift'+k,k===floatSpot()?'闪光！':'打捞',303+k*288,434-47*(k%2),photo(470+[1,4,7][k],126),k===floatSpot()?'iGlow iWave':'iWave')}
   if(r===11){obj('claim','馆印珍藏',1000,498,mark(28,104));person('guest','馆长',471,472,16);obj('ledger','馆印册',706,536,mark(29,93))}
   if(r===home&&r!==0&&r!==6)deco(115,567,flower(building()[5],89))
   if(!(modeI==='edit'&&r===0))obj('lift',levelI?'下楼':'上楼',1052,527,mark(27,92),'iLift')
   $i('[data-room="'+r+'"] .iProps').innerHTML=props
  })
  root.classList.toggle('iEdit',modeI==='edit');near=null;foot()
 }
 function draw(t=0,walk=false){
  let z=.86+(py-389)/780
  $i('.iWorld').style.transform='translate3d('+(-camera)+'px,0,0)'
  hero.style.cssText='left:'+px+'px;top:'+py+'px;z-index:'+round(py)+';transform:translate(-50%,-100%) scale('+dir*z+','+z+')'
  let pic=room===10?90:face+(walk?[1,0,2,0][floor(t/100)%4]:0)
  if(hero.dataset.pic!=pic){hero.dataset.pic=pic;hero.innerHTML=room===10?ill6(47,0,170,147):nflag('wear')?me(123):mark(pic,124)}
  hero.firstChild.style.transform='translateY('+(walk?-abs(sin(t/67))*6:2*sin(t/490))+'px)'
  let aim=$i('.iAim');if(walkingTo)aim.style.cssText='left:'+walkingTo.x+'px;top:'+walkingTo.y+'px;display:block';else aim.style.display='none'
 }
 function frame(t){
  if(!activeI)return;let dt=Math.min(.055,Math.max(0,t-prevI)/1000);prevI=t
  let dx=0,dy=0
  if(!opened&&modeI!=='edit'&&modeI!=='song'){
   const pushed=(a,b)=>+(keys.has(a)||keys.has(b))
   dx=pushed('d','arrowright')-pushed('a','arrowleft');dy=pushed('s','arrowdown')-pushed('w','arrowup')
   let speed=(keys.has('shift')?840:495)*dt,fire
   if(walkingTo){dx=walkingTo.x-px;dy=walkingTo.y-py;if(hypot(dx,dy/.66)<=speed){px=walkingTo.x;py=walkingTo.y;fire=walkingTo.action;walkingTo=null;dx=dy=0}}
   let len=hypot(dx,dy/.66);if(len){px=clamp(px+dx/len*speed,77,7123);py=clamp(py+dy/len*speed,393,593);face=abs(dx)>abs(dy)?3:dy<0?6:0;dir=face===3&&dx>0?-1:1}
   let r=levelI*6+floor(px/1200);if(r!==roomIndex){roomIndex=r;room=order[r];enterRoomI()}
   camera+=(clamp(px-600,0,6000)-camera)*Math.min(1,dt*10)
   let dist=145,best=null
   for(let b of buttons)if(b.r===room){let d=hypot(px-b.x,(py-b.y)/.87);if(d<dist){dist=d;best=b}}
   if(best!==near){near=best;foot()}
   if(fire)act(fire)
  }
  if(!activeI)return
  if(!opened&&!modeI&&floor(t/600)!==stamp){stamp=floor(t/600);if((room===10&&lastDrift!==floatSpot())||room===1&&pots!==potState())paint()}
  draw(t,dx||dy);frameID=requestAnimationFrame(frame)
 }
 function click(e){
  let code=e.target.closest('button')?.dataset.i6
  if(!code){
   if(opened||modeI==='song'||e.target.closest('footer,header,aside'))return
   let r=root.getBoundingClientRect(),x=(e.clientX-r.left)*1200/r.width+camera,y=(e.clientY-r.top)*700/r.height
   if(modeI==='edit')return move(x%1200,y)
   walkingTo={x:clamp(x,77,7123),y:clamp(y,393,593)};return
  }
  if(code.startsWith('obj')){
   let b=buttons[+code.slice(3)];if(!b)return
   if(modeI==='song'){if(b.r===room&&b.code.startsWith('note'))act(b);return}
   if(modeI==='edit')return
   let x=clamp(b.x+(px<b.x?-94:94),1200*floor(b.x/1200)+60,1200*floor(b.x/1200)+1140)
   walkingTo={x,y:clamp(b.y+25,410,583),action:b};return
  }
  if(code.startsWith('go'))return jump(+code.slice(2))
  if(code.startsWith('pick'))return select(+code.slice(4))
  if(code==='level')return jump(order[(roomIndex+6)%12])
  if(code==='exit')return hide()
  if(code==='desk'){if(zone===2&&active){hide();go(2)}return building()[3]()}
  if(code==='use')return near&&act(near)
  if(code==='map'){if(modeI)reset();return plan()}
  if(code==='close')return close()
  if(code==='done')return reset()
  if(modeI==='song'&&code!=='replay')reset()
  if(code==='replay')return play()
  if(code==='store')return store()
  if(code==='route')return route()
  if(code==='ledger')return ledger()
  if(code==='furn')return stockFurn()
  if(code==='remove')return remove()
  let k=+code.slice(-1)
  if(code.startsWith('set'))return select(+code.slice(3))
  if(code.startsWith('plant')){set('plant',48+k);reward(0,1,'窗边换上了新花');return}
  if(code.startsWith('blend'))return make(k)
  if(code.startsWith('pack'))return pack(k)
  if(code.startsWith('take'))return supply(k)
  if(code.startsWith('sale'))return sell(k)
  if(code.startsWith('cut'))return cut(k)
  if(code==='buy')return upgrade(true)
  if(code==='collect')return claim(true)
 }
 const demand=()=>((get('sold')+zone)%3),lost=()=>floor(noise(local('caught')+117,zone+41)*5),floatSpot=()=>floor(performance.now()/1800+zone)%3
 const rock=k=>(local('stone'+k)+k+zone+1)%3,answer=k=>(k+zone+local('rocks'))%3
 function act({r,code}){
  if(r!==room)return;let k=+code.slice(-1)
  stop()
  if(code==='lift')return jump(order[(roomIndex+6)%12])
  if(code==='edit'){modeI='edit';px=(roomIndex%6)*1200+600;camera=px-600;paint();say('选择家具，再点想摆放的位置。');return}
  if(code==='plant')return boxI('给窗边换一盆花','<div class="iRoute">'+list(4,j=>btn('plant'+j,flower(48+j,97)+['郁金香','雏菊','荷花','牵牛花'][j]))+'</div><p>每处会客厅单独保存窗台布置。</p>')
  if(code==='wardrobe')return closet()
  if(code.startsWith('grow')){
   let t=get('pot'+k)
   if(t>Date.now())return say('再等 '+ceil((t-Date.now())/1000)+' 秒，就可以摘下果实。')
   if(!t){put('pot'+k,Date.now()+1000*(8-2*get('tier')));save();paint();return say('已种下'+products[k]+'，也可以先去别的花盆播种。')}
   let n=2+(k===wind()?1:0);put('pot'+k,0);give(k,n);reward(0,2,products[k]+' × '+n+'　可去果酱厨房');return
  }
  if(code==='cook'||code==='wrap'){let cook=code==='cook'
   return boxI(cook?'铜锅熬酱':'装帧台','<div class="iRoute">'+list(3,j=>btn((cook?'blend':'pack')+j,itemPic(j,80)+'<b>'+stockName(j+(cook?3:6))+'</b><small>'+stockName(j+(cook?0:3))+' '+readStock(j+(cook?0:3))+' / '+(cook?2:1)+'</small>'))+'</div><p>'+(cook?'每两份同种鲜果可熬一瓶果酱。':'每瓶酱另需一张礼纸。现有 '+get('paper')+' 张。')+'</p>'+btn(cook?'go1':'go2',cook?'前往花房':'去熬果酱','green'))
  }
  if(code==='pouch')return store()
  if(code==='import')return boxI('庄园鲜果换购','<div class="iRoute">'+[31,1,26].map((a,j)=>btn('take'+j,flower(pics[j],84)+'<b>'+goods[gid(a)][0]+' × '+qty(gid(a))+'</b><small>换 '+stockName(j)+' × 2</small>')).join('')+'</div><p>点选后从仓库取出一份农产，换两份回廊鲜果。</p>')
  if(code==='paper'){let a=2+floor(Math.random()*6);memo.cut=a;return boxI('裁纸台','<div class="iPaper">'+list(a,()=>'<i></i>')+'</div><p>每个金色格子长一寸。沿哪条刻度裁下整段？</p><div class="iLine">'+[a-1,a,a+1].sort(()=>Math.random()-.5).map(n=>btn('cut'+n,n+' 寸')).join('')+'</div>')}
  if(code==='sell')return boxI('礼品街的客人','<div class="iLine">'+mark(building()[7],102)+'<p>我在找'+stockName(demand()+6)+'，愿意多出 25 币。</p></div><div class="iRoute">'+list(3,j=>btn('sale'+j,itemPic(j+6,64)+'<b>'+stockName(j+6)+' × '+readStock(j+6)+'</b><small>售出得 '+quote(j)+' 币</small>'))+'</div>'+btn('go4','去装帧工房','green'))
  if(code==='upgrade')return upgrade()
  if(code==='mail')return boxI('分拣员的口信','<div class="iLine">'+mark(9,114)+'<p>帮我在地上三封信里找出「'+['花纹信','浆果信','柑橘信'][local('letters')%3]+'」，送回失物招领处吧。</p></div>'+btn('close','我来找','green'))
  if(code.startsWith('letter')){if(k!==local('letters')%3)return say('这封信另有收件人。问问分拣员吧。');set('letters',local('letters')+1);inc('paper');return reward(4,2,'已寄还　礼纸 +1')}
  if(code.startsWith('hunt')){if(k!==lost())return say('只有一阵草叶响。留意花丛后探出的脑袋。');set('caught',local('caught')+1);return reward(7,2,'小家伙找到回家的路了！')}
  if(code==='song'){modeI='song';camera=(roomIndex%6)*1200;memo={seq:Array.from({length:3+Math.min(3,local('concert'))},()=>floor(Math.random()*4))};return play()}
  if(code.startsWith('note')){tone([0,4,7,12][k]);if(modeI!=='song')return say('找星象师开始合奏。');if(memo.listening)return
   if(k!==memo.seq[memo.step]){memo.step=0;foot();return say('再从第一音开始吧。')}
   memo.step++;foot();if(memo.step===memo.seq.length){set('concert',local('concert')+1);lootMaterial(4,1);reward(8,4,'合奏完成　星砂 +1')}return
  }
  if(code==='pet')return pet()
  if(code==='bath'||code==='feed'){
   let food=code==='feed',key=food?'full':'clean'
   if(food&&!readStock(wind()))return boxI('给伙伴加餐','<p>需要一份'+products[wind()]+'。花房提供免费种子。</p>'+btn('go1','去花房','green'))
   if(food)give(wind(),-1);S[key]=Math.min(100,S[key]+28);if(!(local('stamps')&1<<8)||food)S.bond++
   return reward(0,0,(food?'饱腹 ':'清洁 ')+round(S[key])+' / 100')
  }
  if(code.startsWith('rock')){set('stone'+k,(local('stone'+k)+1)%3);save();paint();return say('目标　'+list(3,j=>lights[answer(j)]+'　'))}
  if(code==='check'){
   if([0,1,2].some(j=>rock(j)!==answer(j)))return say('从左到右点成　'+list(3,j=>lights[answer(j)]+'　'))
   set('rocks',local('rocks')+1);lootMaterial(2,1);return reward(4,2,'矿物归位　晶石 +1')
  }
  if(code.startsWith('drift')){if(k!==floatSpot())return say('水花散了，等下一次闪光再靠近。');lootMaterial(3,1);return reward(3,1,'捞起一枚彩贝')}
  if(code==='ledger')return ledger()
  if(code==='guest'){let fresh=badge();save();head();return boxI('馆长手记','<div class="iLine">'+mark(16,116)+'<p>'+building()[0]+'的纪念印上刻着'+building()[1]+'纹样。每间房都能收集一枚，集齐后到露台右侧开礼盒。'+fresh+'</p></div>'+btn('ledger','查看馆印册','green'))}
  if(code==='claim')return claim()
 }
 function play(){
  clearTimeout(timer);memo.listening=true;memo.step=0;foot()
  let i=0,flash=()=>{if(!activeI||modeI!=='song')return
   if(i>=memo.seq.length){memo.listening=false;foot();return}
   let k=memo.seq[i++];tone([0,4,7,12][k],.36)
   $i('.iB'+k).animate([{filter:'brightness(1)'},{filter:'brightness(2) drop-shadow(0 0 18px #fffacd)',scale:1.22},{filter:'brightness(1)'}],{duration:480})
   timer=setTimeout(flash,675)}
  timer=setTimeout(flash,500)
 }
 function supply(j){let k=gid([31,1,26][j]);if(!qty(k))return say('仓库缺少'+goods[k][0]);change(k,-1);give(j,2);save();close();say(stockName(j)+' × 2')}
 function make(j){if(readStock(j)<2)return say('两份鲜果才能装满一瓶。先去玻璃花房吧。');give(j,-2);give(j+3,1);reward(0,2,stockName(j+3)+' +1　下一站去装帧工房')}
 function cut(k){if(k!==memo.cut)return say('再数一遍金色格子。');inc('paper',2);reward(0,1,'礼纸 +2　可以包装礼盒了')}
 function pack(j){if(!readStock(j+3))return say('去果酱厨房熬一瓶酱。');if(!get('paper'))return say('先点左边的裁纸台，裁一张礼纸。');give(j+3,-1);inc('paper',-1);give(j+6,1);reward(0,3,stockName(j+6)+' +1　可送去礼品街')}
 const quote=j=>42+get('tier')*10+(j===demand()?25:0)
 function sell(k){if(!readStock(k+6))return say('这种礼盒还没有存货。');let pay=quote(k);give(k+6,-1);inc('sold');reward(pay,5,'售出'+stockName(k+6))}
 function upgrade(confirm=false){let k=get('tier'),fee=80+100*k
  if(k>=3)return say('已升至三级，礼盒额外售价 +30 币。')
  if(!confirm)return boxI('礼品街改良　'+k+' / 3','<div class="iLine">'+mark(38,119)+'<p>每级果实成熟快 2 秒，礼盒售价多 10 币。所有地区通用。</p></div>'+btn('buy','支付 '+fee+' 币升级','green'))
  if(S.gold<fee)return say('松果币不够，先去接待客人吧。');S.gold-=fee;inc('tier');save();hud();reset();say('礼品街升到 '+(k+1)+' 级')
 }
 function claim(confirm=false){
  let n=num(local('stamps')),k=local('prize'),goal=[4,8,12][k]
  if(!goal)return say('本馆纪念品已全部领取。')
  if(!confirm)return boxI('纪念品柜','<div class="iLine">'+mark(28,103)+'<p>收集 '+goal+' 枚馆印，领取 '+[30,75,140][k]+' 币和 '+mats[building()[6]]+' × '+(k+1)+'。<br>已收集 '+n+' / 12　·　和馆长交谈可得露台印。</p></div>'+btn(n>=goal?'collect':'ledger',n>=goal?'领取纪念品':'查看馆印','green'))
  if(n<goal)return;set('prize',k+1);lootMaterial(building()[6],k+1);reward([30,75,140][k],6,'纪念品已入库　'+mats[building()[6]]+' +'+(k+1))
 }
 function stockFurn(){
  boxI('树屋家具库','<div class="iCabinet">'+decor.map(([k,n],j)=>btn('set'+j,icon(k,46)+'<b>'+n+'</b><small>'+(S.owned.includes(j)?'选用':j<12?(j<6?'45':'95')+' 币购买':'工坊制作')+'</small>')).join('')+'</div><p>与原有房间共享家具。选择后点地板摆放。</p>','furn',true)
 }
 function select(k){
  if(modeI!=='edit'||!decor[k])return
  if(!S.owned.includes(k)&&!S.furn.some(f=>f[0]===k)){
   if(k>=12)return say('这件家具需要在匠心工坊制作。')
   let fee=k<6?45:95;if(S.gold<fee)return say('松果币不足。');S.gold-=fee;S.owned.push(k);save();hud()
  }
  editID=k;close();paint();say('选中'+decor[k][1]+'，点地板摆放。')
 }
 function move(x,y){
  if(editID<0)return say('点场景里的家具，或从家具库挑选。')
  if(y<350)return say('请摆在地板上。')
  rememberRoom();let a=S.furn.find(f=>f[0]===editID)
  if(!a){a=[editID,0,0];S.furn.push(a);S.furn.sort((a,b)=>a[0]-b[0])}
  a[1]=clamp(round(x),118,1082);a[2]=clamp(round(y),389,570);S.flags.moved=true;editedI=true;editID=-1;let msg=badge(0);save();head();paint();say('摆放已保存'+msg)
 }
 function remove(){let i=S.furn.findIndex(f=>f[0]===editID);if(i<0)return say('请先点选已摆放的家具。');rememberRoom();S.furn.splice(i,1);editedI=true;editID=-1;save();paint();say('家具已收回。')}
 return {open}
})()
