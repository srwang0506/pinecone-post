// 苜蓿农庄。动物的收获和放牧冷却按现实时间结算，离开不会变饿或降低亲密。
const meadow6=(()=>{
 const get=k=>floor(nflag('md6'+k)),put=(k,v=1)=>flag('md6'+k,Math.max(0,round(v))),inc=(k,n=1)=>put(k,get(k)+n)
 // 名字、品种、身高、偏好的作物、产物、领养费、草场、生产秒数
 const pets=[
 ['绒球','小鸡',74,0,12,0,0,24,'喜欢站在花瓣上，歪着脑袋找虫子。'],
 ['燕麦','奶牛',134,2,13,0,1,48,'每次听见牛铃，就抬头看看草坡。'],
 ['棉糖','绵羊',107,5,14,0,2,54,'白云慢慢飘，它也慢慢走。'],
 ['桃酥','粉猪',99,6,-1,65,1,42,'爱在橡树底下找果子，地里的落叶都翻松了。'],
 ['泡芙','白鸭',84,46,12,75,2,34,'洗过羽毛，总要跑到池边照照镜子。'],
 ['奶盖','小山羊',99,13,13,110,0,46,'矮矮的石墙是它最喜欢的平衡木。'],
 ['肉桂','柯基牧羊犬',86,17,-2,138,1,72,'会数脚印。它一来，跟在你身后的队伍跑得更快。'],
 ['栗子','矮脚马',132,24,-3,165,0,85,'长大后能陪你跑遍整座农庄。'],
 ['芝麻','灰兔',72,0,-4,90,2,39,'起风的时候，它总把小耳朵埋进草丛。']]
 const greens=[['朝露花原',1080,1080,'#e4c56c'],['橡果缓坡',4840,1510,'#b3d66a'],['白柳池畔',2940,4010,'#78cca3']]
 const adult=j=>get('bond'+j)>=12,age=j=>get('bond'+j)>=30?'挚友':adult(j)?'长大了':get('bond'+j)>=5?'熟悉':'幼年'
 const own=j=>j<3||!!get('adopt'+j),deed=j=>get('due'+j),ready=j=>deed(j)>0&&!seconds(deed(j)),product=j=>pets[j][4]>=0?goods[pets[j][4]][0]:['肥料','牧场津贴','原木','胡萝卜种子'][-pets[j][4]-1]
 function open(){
  const w=6000,h=4800,pos=pt(3010,2350),home=pt(3010,2350),r=rng(8172),sz=1.5
  const z=(x,y)=>y*.76+cos(x*.0025+y*.002)*35+sin(x*.004-y*.003)*32-104*exp2((x-4790)/1280,(y-1370)/1040)
  const undo=(x,v)=>{let y=v/.76;for(let n=0;n<6;n++)y+=(v-z(x,y))/.76;return y}
  const allowed=(x,y)=>x>135&&x<w-135&&y>145&&y<h-145
  let spr=[],herbs=[],keys=new Set(),party=-1,waypoint=null,modalType='',t=0,running=true,then=performance.now(),anim,face=0,flip=false,stride=0,moving=false,cam=pt(pos.x,z(pos.x,pos.y)-77),marked=[],hover=null,wash=null,last='',lastSec=0,popTo=0,chosen=-1,cheers=[]
  const sceneitem=(x,y,id,d,tag=null)=>spr.push({x,y,z:z(x,y),id,d,tag}),mark=(type,name,x,y,j=0)=>({type,name,x,y,j})
  const spots=[mark('adopt','领养小屋',2710,2160),mark('feed','饲料磨坊',3375,2160),mark('achieve','牧场委托',3320,2520)]
  const sites=greens.map(([n,x,y],j)=>mark('grass',n,x,y,j))
  let bounds=[[-121,110],[128,-5],[-336,70],[356,226],[-40,333],[580,42],[-592,7],[283,555],[-383,528]]
  const group=pets.map(([n],j)=>{let s=pt(home.x+bounds[j][0],home.y+bounds[j][1]);if(allowed(get('x'+j),get('y'+j)))s=pt(get('x'+j),get('y'+j))
   return {...mark('pet',n,s.x,s.y,j),den:s,tx:s.x,ty:s.y,wait:1+r()*2,facing:j%2===0,v:0}})
  const farms=()=>group.filter(a=>own(a.j))
  if(allowed(get('x'),get('y'))){pos.x=get('x');pos.y=get('y');cam=pt(pos.x,z(pos.x,pos.y)-77)}
  if(get('lead')&&own(get('lead')-1))party=get('lead')-1
  const ground=document.createElement('canvas'),scale=.63,g=ground.getContext('2d');ground.width=w*scale;ground.height=3850*scale;g.scale(scale,scale);g.translate(0,135)
  g.fillStyle='#accc64';g.fillRect(0,-135,w,3850)
  g.globalAlpha=.78;g.fillStyle=mat5(g,35,1000)||'#c4dc6b';g.fillRect(0,-135,w,3850);g.globalAlpha=1
  for(let n=0;n<160;n++){let a=r()*w,b=r()*3850,d=180+r()*470,col=n%3?'#fff69b':'#245e48',gr=g.createRadialGradient(a,b,0,a,b,d);gr.addColorStop(0,col+'61');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(a-d,b-d,d*2,d*2)}
  for(let n=0;n<22000;n++){let x=r()*w,y=r()*3850;blob(g,x,y,r()*5+1,r()*2+1,n%4?'#eaf88c89':'#406d4156');if(n%12===0)line(g,[[x-4,y-4],[x,y+2],[x+2,y-7]],'#4e864873',2)}
  let lanes=[],dirt6=mat5(g,36,810)
  function lane(a,b){
   let l=Array.from({length:83},(_,j)=>{let t=j/82,x=a.x+(b.x-a.x)*t+117*sin(t*2*PI),y=a.y+(b.y-a.y)*t-105*sin(t*PI);return [x,z(x,y)]})
   lanes.push(l);line(g,l,'#9272484a',114);line(g,l,'#fdd993',102);line(g,l,dirt6||'#ebc980',96)
  }
  for(let j=0;j<3;j++){lane(home,sites[j]);lane(sites[j],sites[(j+1)%3])}
  const cropPatch=(x,y,id)=>{for(let j=0;j<3;j++)for(let i=0;i<6;i++){let u=x+i*73,v=y+j*75;blob(g,u,z(u,v),44,22,'#9b6b39ab');sceneitem(u,v,id,70)}}
  function rail(a,b){let len=ceil(D(a,b)/109),last
   for(let k=0;k<=len;k++){let t=k/len,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t,v=z(x,y)
    if(last)for(let off of [-36,-18]){let q=[[last.x,last.v+off],[x,v+off]];line(g,q,'#784622',13);line(g,q,'#f2bd75',8)}
    line(g,[[x,v],[x,v-51]],'#7a4828',16);line(g,[[x-2,v-2],[x-2,v-51]],'#e4a562',9);blob(g,x,v-52,9,6,'#f9d497');last={x,v}
   }
  }
  for(let [j,s] of sites.entries()){
   let {x,y}=s,u=z(x,y);blob(g,x,u,393,201,'#7a9f4b');blob(g,x,u,383,192,greens[j][3]);blob(g,x,u,374,184,'#adde68')
   for(let n=0;n<95;n++){let t=n*2.39,q=320*sqrt(r());let a=x+cos(t)*q,b=u+sin(t)*q*.5;blob(g,a,b,8,4,'#799f55');blob(g,a-2,b-2,5,3,n%2?'#ffecbd':'#fff8d6')}
   rail(pt(x-345,y-287),pt(x+342,y-287));rail(pt(x-349,y-287),pt(x-349,y+56));rail(pt(x+348,y-287),pt(x+348,y+56))
   sceneitem(x,y-214,[17,18,25][j],255);sceneitem(x-175,y-118,31,102,s)
   cropPatch(x-160,y-575,[112,114,117][j])
   for(let n=0;n<18;n++){let t=PI*n/17;sceneitem(x+cos(t)*357,y-sin(t)*223+70,n%3===0?29:27,56+r()*52)}
  }
  for(let n=0;n<2440;n++){
   let x=r()*w,y=r()*h,u=z(x,y)
   if(D(home,{x,y})<691||sites.some(s=>D(s,{x,y})<615)||lanes.some(l=>l.some(([a,b])=>abs(a-x)<129&&abs(b-u)<124)))continue
   let j=n<659?[18,19,20,25,21][n%5]:[27,29,28,27,29][n%5]
   sceneitem(x,y,j,n<659?131+r()*141:36+r()*60)
  }
  for(let t=0;t<4;t++){
   let x=t%2?5490:476,y=t>=2?4310:530
   sceneitem(x,y,[236,16,3,234][t],297);cropPatch(x-176,y+117,[114,113,117,118][t])
  }
  for(let n=0;n<50;n++){
   let x=n===0?2525:n===1?3480:380+r()*(w-760),y=n<2?2430:340+r()*(h-680)
   if(n>=2&&(D(home,{x,y})<620||sites.some(s=>D(s,{x,y})<558)))continue
   let a=mark('hay','采牧草',x,y,n);herbs.push(a);sceneitem(x,y,156,86,a)
  }
  const groupTrees=[[2540,2075,20,247],[3070,1930,18,278],[3570,2110,19,259],[2460,2380,25,205],[3550,2490,20,183],[2450,2700,19,186],[2600,2171,29,107],[2850,2150,27,88],[3510,2170,29,99],[3260,2153,27,76],[2720,2598,29,74],[3260,2650,27,85]]
  groupTrees.forEach(a=>sceneitem(...a))
  rail(pt(2565,2012),pt(3510,2012));rail(pt(2470,2520),pt(2720,2601));rail(pt(3330,2630),pt(3580,2550))
  for(let [j,s] of spots.entries())sceneitem(s.x,s.y,[4,236,32][j],[326,260,89][j],s)
  spr.sort((a,b)=>a.z-b.z)
  function button(k,txt,j=0,cls=''){return '<button type="button" data-md="'+k+'" data-idx="'+j+'" class="'+cls+'">'+txt+'</button>'}
  airScreen(8,`<canvas id="mdWorld" width="1800" height="1050" aria-label="苜蓿农庄"></canvas><header><div class="mdPlaque">${ill6(52,2,62,52)}<div><h2>苜蓿农庄</h2><small id="mdTotal"></small></div></div><nav>${button('book','动物手册')}${button('atlas','牧场地图')}${button('help','？')}${button('exit','回原野',0,'sun')}</nav></header><button id="mdMini" data-md="atlas"><canvas width="183" height="140" id="mdRadar"></canvas><small>看地图　M</small></button><footer><div id="mdTip"></div><nav>${button('feed','饲料磨坊')}${button('adopt','领养')}${button('use','互动　E',0,'sun')}</nav></footer><div id="mdPane"></div><div id="mdPop"></div>`,'meadow6')
  let cv=$('mdWorld'),root=cv.parentElement,ctx=cv.getContext('2d'),pane=$('mdPane'),msg=$('mdPop'),tip=$('mdTip')
  function say(s,n=2.7){msg.textContent=s;msg.classList.add('show');popTo=t+n}
  function saveMe(){put('x',pos.x);put('y',pos.y);put('lead',party+1);for(let a of farms()){put('x'+a.j,a.x);put('y'+a.j,a.y)}save()}
  const status=j=>ready(j)?'可收'+product(j):deed(j)?seconds(deed(j))+' 秒后收获':party===j?'跟随中':'可以喂食'
  const meals=j=>get('meals'+j)
  function refresh(force=false){
   let q=farms().filter(a=>ready(a.j)).length,txt=farms().length+' / 9　·　饲料 '+L().feed+'　·　'+S.gold+' 币'
   if($('mdTotal').textContent!==txt)$('mdTotal').textContent=txt
   let newKey=[q,party,waypoint?.type,waypoint?.name].join('_');if(last===newKey&&!force)return;last=newKey
   tip.innerHTML=waypoint?button('cancel','<b>正在前往 '+(waypoint.name||'草坪')+'</b><small>点此停止寻路</small>'):party>=0?button('guide','<b>带'+pets[party][0]+'去'+greens[pets[party][6]][0]+'　›</b><small>跟着铃声去草场　·　点此带路</small>'):button(q?'book':'achieve','<b>'+(q?q+' 份产物可以收取':'点动物喂食、梳毛或放牧')+'　›</b><small>'+(q?'打开手册，去动物身边收获':'点这里查看牧场委托')+'</small>')
  }
  const go=a=>{close();waypoint=a;keys.clear();refresh()}
  function close(){modalType='';pane.innerHTML='';wash=null;keys.clear();refresh(true)}
  function modal(kind,title,body,sub='铃铛牧场　·　苜蓿农庄'){
   keys.clear();waypoint=null;moving=false;msg.classList.remove('show');modalType=kind
   pane.innerHTML='<section class="md'+kind+'"><div class="mdHead"><div><small>'+sub+'</small><h2>'+title+'</h2></div>'+button('close','×')+'</div>'+body+'</section>'
  }
  function nursery(adopt=false){
   let rows=pets.map(([n,k,h,c,prod,cost],j)=>{let known=own(j)
    return button(known?'visit':'buy',ill6(52,j,93,84)+'<span><b>'+n+' · '+k+'</b><small>'+(known?'♥ '+get('bond'+j)+'　'+age(j):'喜欢'+crops[c][0])+'</small><em>'+(known?status(j)+'　›':'领养 '+cost+' 币')+'</em></span>',j,known?'':'mdNew')}).join('')
   modal('List',adopt?'领养小屋':'动物手册　'+farms().length+' / 9','<div class="mdCards">'+rows+'</div><div class="mdFoot"><small>点已入住的动物可前往照料。每种动物都能陪你去放牧。</small>'+button('achieve','牧场委托',0,'sun')+'</div>','家园共有　·　'+S.gold+' 松果币')
  }
  function inspect(j){
   if(!own(j))return
   chosen=j;let [n,k,h,c,prod,cost,lane,sec,story]=pets[j],b=get('bond'+j),q=deed(j),meal=gid(c),time=seconds(get('grazed'+j)),clean=get('clean'+j)>0,home6=greens[lane][0]
   modal('Care',n+'　·　'+k,`<div class="mdFace">${ill6(52,j,183,158)}<article><b>♥ ${b}　${age(j)}</b><div class="mdBond"><i style="width:${Math.min(b/30*100,100)}%"></i></div><p>${story}</p><small>喜欢${crops[c][0]}　·　${home6}<br>已收取 ${get('yield'+j)} 次${product(j)}　·　${clean?'毛发蓬松':'可以梳毛'}</small></article></div><div class="mdBowl">${q?button('collect',status(j),j,'sun'):button('meal',crops[c][0]+' × '+qty(meal),j,'sun')+button('ration','通用饲料 × '+L().feed,j)}<small>${q?'离开也会继续成长':'喂食后约 '+sec+' 秒可以收获'+product(j)}</small></div><div class="mdFoot">${button('wash','梳毛',j)}${button('lead',party===j?'结束跟随':time?'休息 '+time+' 秒':'去放牧',j)}${button('book','动物手册')}</div><small class="mdHint">亲密达到 12 后长大并增产，达到 30 后加快生产。梳毛和放牧也有帮助。</small>`,'照料记录　·　'+meals(j)+' 次喂食')
  }
  function heart(j,n){inc('bond'+j,n);let a=group[j];cheers.push({x:a.x,y:z(a.x,a.y)-93,until:t+1.7,n});tone(14,.2)}
  function feed(j,fav){
   if(!own(j)||deed(j))return inspect(j)
   let k=gid(pets[j][3]);if(fav?!qty(k):!L().feed)return say(fav?'还没有这种作物，试试通用饲料。':'采牧草或在磨坊做些饲料吧。')
   if(fav)change(k,-1);else L().feed--
   heart(j,fav?3:1);inc('meals'+j);inc('fed');put('special'+j,+fav);put('due'+j,Date.now()+pets[j][7]*(get('bond'+j)>=30?650:1000));gain(0,2);close();say(pets[j][0]+'吃饱了！　亲密 +'+(fav?3:1))
  }
  function collect(j){
   if(!ready(j))return inspect(j)
   let n=1+get('special'+j)+get('clean'+j)+get('bonus'+j)+Number(adult(j)),p=pets[j][4],gold=0
   if(p>=0)change(p,n);else if(p===-1)L().fert+=n;else if(p===-2){gold=22*n;n=gold}else if(p===-3)V().mat[0]+=n;else S.seeds[0]+=n
   for(let k of ['special','clean','bonus','due'])put(k+j,0)
   inc('yield'+j);inc('gifts');heart(j,1);gain(gold,4);close();say(product(j)+' × '+n+'　已收好　·　亲密 +1')
  }
  function mill(){
   modal('Mill','饲料磨坊','<p>磨一份粮食，能得到 '+(V().build[3]?5:3)+' 袋通用饲料。照料时直接喂偏爱的作物，还能增加亲密和产量。</p><div class="mdBowl">'+[2,5,46].map(k=>button('grind',sprite(12+k,45,43)+crops[k][0]+' × '+qty(gid(k)),k)).join('')+'</div><div class="mdFoot">'+button('hay','去找牧草')+button('supply','30 币买 5 袋',0,'sun')+button('farm','回农场')+'</div>','共有 '+L().feed+' 袋饲料　·　'+S.gold+' 松果币')
  }
  const orders=()=>[['把饭碗装满',get('fed'),3,45],['干净的小伙伴',get('brush'),4,62],['牧草的香味',get('grazing'),3,82],['仓库丰收',get('gifts'),9,108],['长大了',farms().filter(a=>adult(a.j)).length,4,170],['九个好朋友',farms().filter(a=>get('bond'+a.j)>=30).length,9,480]]
  function missions(){
   modal('Jobs','牧场委托',orders().map(([name,v,max,gold],j)=>'<div class="mdJob"><b>'+name+'</b><small>'+['喂食','梳毛','放牧','收获','成年','挚友'][j]+' '+Math.min(v,max)+' / '+max+'</small>'+button('reward',get('order'+j)?'已领取':gold+' 币',j,v>=max&&!get('order'+j)?'sun':'')+'</div>').join('')+'<div class="mdFoot">'+button('help','照料手记')+button('book','动物手册')+'</div>')
  }
  function withAnimal(j){
   if(party===j){party=-1;group[j].den=pt(group[j].x,group[j].y);saveMe();close();say('它在原地歇脚，随时可以来找它。');return}
   if(seconds(get('grazed'+j)))return say('刚吃过青草，先让它歇一会儿。')
   if(party>=0)return say('请先把跟随你的'+pets[party][0]+'带到草场。')
   party=j;saveMe();close();say('它跟上你了。走向'+greens[pets[j][6]][0]+'，或点左下角带路。',3.7)
  }
  function graze(l){
   if(party<0)return say('牵一位小伙伴到草场中央，就能一起放牧。')
   let j=party,a=group[j],g=pets[j][6]
   if(g!==l)return say(a.name+'更喜欢'+greens[g][0]+'，点左下角带路。')
   if(D(a,sites[g])>317)return say('等等小伙伴，它正在跑过来。')
   party=-1;a.den=pt(a.x,a.y);a.wait=4.2;a.tx=a.x;a.ty=a.y
   put('grazed'+j,Date.now()+95000);heart(j,4);inc('grazing')
   if(deed(j)){put('bonus'+j);put('due'+j,Math.max(1,deed(j)-19000))}
   else{put('due'+j,Date.now()+pets[j][7]*720);inc('meals'+j)}
   gain(0,4);saveMe();refresh();say(a.name+'在草丛里打了个滚。亲密 +4　·　'+(get('bonus'+j)?'额外产物 +1':'免费饱餐一顿'),4)
  }
  function brush(j){
   if(get('clean'+j))return say('已经梳过毛啦。收获后再来吧。')
   modal('Wash','给'+pets[j][0]+'梳毛','<div id="mdWashPad">'+ill6(52,j,315,240)+'<canvas id="mdBrush" width="480" height="276"></canvas></div><div class="mdFoot"><small id="mdWashText">拖动小刷子拂去五团灰尘，也可以逐个点击。</small>'+button('rub','轻刷　空格')+button('back','返回照料',j)+'</div>')
   let board=$('mdBrush'),g=board.getContext('2d')
   wash={j,dots:[[157,101],[238,79],[302,127],[210,167],[271,195]],g,u:370,v:205}
   function stroke(e){if(!wash)return;let a=board.getBoundingClientRect();wash.u=(e.clientX-a.left)*480/a.width;wash.v=(e.clientY-a.top)*276/a.height;if(e.buttons||e.type==='pointerdown')rub(false)}
   board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);stroke(e)};board.onpointermove=stroke
  }
  function rub(auto=true){
   if(!wash||modalType!=='Wash')return
   let {j,dots,u,v}=wash,k=auto?0:dots.findIndex(([x,y])=>hypot(x-u,y-v)<42)
   if(k<0)return;dots.splice(k,1);tone(15-dots.length*2,.22)
   if(dots.length){$('mdWashText').textContent='还剩 '+dots.length+' 处，慢慢来。';return}
   put('clean'+j);inc('brush');heart(j,2);gain(0,2);close();say(pets[j][0]+'的毛发蓬松起来了　·　亲密 +2　下次收获 +1')
  }
  function drawWash(){
   let {g,dots,u,v}=wash;g.clearRect(0,0,480,276)
   for(let [x,y] of dots){
    blob(g,x,y,30,30,'#fff3cfb5');for(let k=0;k<5;k++)blob(g,x+9*sin(k*1.257),y+8*cos(k*1.257),10+k,11+k,'#905329ac')
    blob(g,x-6,y-7,6,5,'#f1db9daa')
   }
   g.save();g.translate(u,v);g.rotate(-.43);for(let k=-2;k<=2;k++)line(g,[[k*6,-4],[k*6,12]],'#fff3bf',5)
   stamp(g,-20,-16,8,40,16,'#db8050','#713f2c');stamp(g,-7,-46,6,14,32,'#b9733e','#713f2c');g.restore()
  }
  const hayFree=a=>a.type!=='hay'||get('hay'+a.j)<Date.now()
  function nearby(){return [...farms(),...spots,...sites,...herbs.filter(hayFree)].sort((a,b)=>D(a,pos)-D(b,pos))[0]}
  function visit(a){
   if(!a)return
   switch(a.type){
    case 'pet':return inspect(a.j)
    case 'adopt':return nursery(true)
    case 'achieve':return missions()
    case 'feed':return mill()
    case 'grass':return graze(a.j)
    case 'hay':if(!hayFree(a))return;put('hay'+a.j,Date.now()+110000);L().feed++;gain(0,1);refresh();return say('鲜牧草打成了饲料　+1 袋')
   }
  }
  function map6(can,small=false){
   let g=can.getContext('2d'),a=can.width/w,b=can.height/3850;g.drawImage(ground,0,0,can.width,can.height)
   let X=p=>p.x*a,Y=p=>(z(p.x,p.y)+135)*b
   for(let s of herbs.filter(hayFree))blob(g,X(s),Y(s),small?1.8:4,small?1.8:4,'#fff4a8')
   for(let o of [...sites,...spots]){
    let x=X(o),y=Y(o);if(small){blob(g,x,y,4,4,'#294c37');blob(g,x,y,2,2,'#fff2c4');continue}
    if(spots.includes(o))continue
    let highlight=party>=0&&o.j===pets[party][6]
    stamp(g,x-58,y-19,16,116,32,highlight?'#913c23':'#24543f','#ffe59b');g.fillStyle='#fff7df';g.font='bold 16px sans-serif';g.textAlign='center';g.fillText(o.name,x,y+3)
   }
   if(!small){
    for(let a of spr){
     if(a.id>26||a.d<150||a.id>17&&floor(a.x)%5!==0||sites.some(s=>D(s,a)<390))continue
     let art=img(a.id),k=a.id<18?32:18
     if(art[0]?.naturalWidth)g.drawImage(...art,X(a)-k/2,Y(a)-k,k,k)
    }
    stamp(g,X(home)-45,Y(home)-63,14,90,28,'#723d24','#ffe59b');g.fillStyle='#fff7df';g.fillText('农庄',X(home),Y(home)-44)
    for(let a of farms())chip6(g,52,a.j,X(a),Y(a)-3,42,38)
   }
   if(waypoint){g.save();g.setLineDash([5,5]);line(g,[[X(pos),Y(pos)],[X(waypoint),Y(waypoint)]],'#fffbed',small?2:3);g.restore()}
   blob(g,X(pos),Y(pos),small?5:8,small?5:8,'#fff8e7');blob(g,X(pos),Y(pos),small?3:5,small?3:5,'#d94428')
  }
  function atlas6(){
   modal('Atlas','牧场地图','<canvas id="mdAtlas" width="740" height="435"></canvas><div class="mdFoot">'+button('home','回农庄')+sites.map(a=>button('pasture',a.name,a.j,party>=0&&pets[party][6]===a.j?'sun':'')).join('')+'</div>','点地图可直接步行前往　·　红点是你，浅黄点是牧草')
   let m=$('mdAtlas');map6(m)
   m.onclick=e=>{let q=m.getBoundingClientRect(),x=(e.clientX-q.left)*w/q.width,y=undo(x,(e.clientY-q.top)*3850/q.height-135),p=pt(clamp(x,141,w-141),clamp(y,155,h-155))
    go(sites.find(s=>D(s,p)<400)||herbs.find(s=>hayFree(s)&&D(s,p)<89)||p)}
  }
  function help(){
   modal('Help','跟着牛铃去散步','<p><b>走近动物</b>　点地面或用 WASD、方向键行走。Shift 快跑。点动物，或按 E 走近并照料它。按 M 打开地图。</p><p><b>喂食与梳毛</b>　采集闪光的牧草、去磨坊加工粮食，或直接喂偏爱的作物。掌心轻轻拂去灰尘，下次收获再多一份。</p><p><b>一起放牧</b>　选「去放牧」，带它走进喜欢的草场。空腹时可以免费吃草，饱餐后放牧还能加快生产。点左下角可自动带路。</p><p><b>农庄的朋友</b>　长大的矮脚马让你跑得更快，柯基会帮忙带队。产物送入原有仓库。离开时成长照常继续，小动物不会生病或降低亲密。</p><div class="mdFoot">'+button('book','看看动物',0,'sun')+'</div>')
  }
  function command(k,j=0){
   switch(k){
    case 'exit':saveMe();return hide()
    case 'close':return close()
    case 'cancel':waypoint=null;return refresh()
    case 'achieve':return missions()
    case 'reward':{let [,v,q,m]=orders()[j];if(get('order'+j))return say('已经收下报酬了。');if(v<q)return say('还差 '+(q-v)+' 次，慢慢来。');put('order'+j);gain(m,5);missions();return say('收到 '+m+' 松果币')}
    case 'help':return help()
    case 'atlas':return atlas6()
    case 'book':return nursery()
    case 'visit':return go(group[j])
    case 'home':return go(home)
    case 'back':return inspect(j)
    case 'buy':{if(own(j))return go(group[j]);let cost=pets[j][5];if(S.gold<cost)return say('还差 '+(cost-S.gold)+' 松果币。');put('adopt'+j);gain(-cost,5);go(group[j]);return say('欢迎'+pets[j][0]+'来到农庄！')}
    case 'adopt':return go(spots[0])
    case 'feed':return go(spots[1])
    case 'farm':saveMe();return enter(3,landing(3))
    case 'grind':if(!qty(gid(j)))return say('仓库里没有'+crops[j][0]+'。');change(gid(j),-1);L().feed+=V().build[3]?5:3;gain(0,2);return mill()
    case 'supply':if(S.gold<30)return say('需要 30 松果币。');L().feed+=5;gain(-30);return mill()
    case 'hay':{let a=herbs.filter(hayFree).sort((a,b)=>D(a,pos)-D(b,pos))[0];if(!a)return say('牧草正在重新生长。');return go(a)}
    case 'meal':return feed(j,true)
    case 'ration':return feed(j,false)
    case 'collect':return collect(j)
    case 'use':return go(nearby())
    case 'lead':return withAnimal(j)
    case 'guide':if(party>=0)return go(sites[pets[party][6]]);break
    case 'pasture':return go(sites[j])
    case 'wash':return brush(j)
    case 'rub':return rub()
   }
  }
  root.onclick=e=>{let b=e.target.closest('[data-md]');if(b){b.blur();command(b.dataset.md,+b.dataset.idx||0)}else if(e.target===pane)close()}
  const local=e=>{let b=cv.getBoundingClientRect();return pt((e.clientX-b.left)*1200/b.width+cam.x-600,(e.clientY-b.top)*700/b.height+cam.y-350)}
  const hit=p=>marked.find(b=>p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h)?.a
  cv.onpointermove=e=>{hover=hit(local(e));cv.style.cursor=hover?'pointer':'default'}
  cv.onpointerdown=e=>{if(e.button||modalType)return;let p=local(e);go(hit(p)||pt(clamp(p.x,141,w-141),clamp(undo(p.x,p.y),155,h-155)))}
  const down=e=>{
   let k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey||e.altKey||!['escape','m','e',' ','b','j','h','enter','a','s','d','w','shift','arrowup','arrowleft','arrowdown','arrowright'].includes(k))return
   if(e.target.tagName==='BUTTON'&&[' ','enter'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return
   if(k==='escape'){if(modalType)close();else if(waypoint)command('cancel');else hide();return}
   if(modalType){if(modalType==='Wash'&&[' ','enter'].includes(k))rub();else if(k==='m'&&modalType==='Atlas')close();return}
   let a={m:'atlas',j:'book',h:'help',e:'use',' ':'use',b:'feed',enter:'use'}[k];if(a)return command(a)
   if(k!=='shift'){waypoint=null;refresh()}keys.add(k)
  },up=e=>keys.delete(e.key.toLowerCase()),blur=()=>{keys.clear();saveMe()}
  function step6(dt){
   const hold=(a,b)=>+(keys.has(a)||keys.has(b))
   let dx=hold('d','arrowright')-hold('a','arrowleft'),dy=hold('s','arrowdown')-hold('w','arrowup'),ride=own(7)&&adult(7)
   let speed=(waypoint?460:302)*(keys.has('shift')?1.45:1)*(ride?1.32:1)
   if(waypoint){
    dx=waypoint.x-pos.x;dy=waypoint.y-pos.y
    let d=waypoint.type==='pet'?89:waypoint.type==='grass'?16:waypoint.type?62:5
    if(hypot(dx,dy)<d){let a=waypoint;waypoint=null;dx=dy=0;visit(a);refresh()}
   }
   let d=hypot(dx,dy),q=waypoint?Math.min(d,speed*dt):speed*dt;moving=d>0
   if(moving){
    pos.x=clamp(pos.x+dx/d*q,141,w-141);pos.y=clamp(pos.y+dy/d*q,155,h-155);face=abs(dx)>abs(dy)?3:dy<0?6:0;flip=face===3&&dx>0;stride+=dt*12
   }
   for(let a of farms()){
    let follow=a.j===party
    if(!follow&&t>a.wait){
     a.tx=clamp(a.den.x+sin(t*2+a.j)*77,155,w-155);a.ty=clamp(a.den.y+cos(t+a.j*1.6)*52,160,h-160);a.wait=t+2.8+r()*5
    }
    let u=follow?pos.x:a.tx,v=follow?pos.y:a.ty,l=hypot(u-a.x,v-a.y),walk=follow?Math.max(0,l-94):l
    a.v=Math.min(walk,dt*(follow?speed*(own(6)?1.42:1.15):45))
    if(a.v>.01){a.facing=u>a.x;a.x+=(u-a.x)/l*a.v;a.y+=(v-a.y)/l*a.v}
   }
   if(party>=0){let k=pets[party][6];if(D(pos,sites[k])<200&&D(group[party],sites[k])<275){if(waypoint===sites[k])waypoint=null;graze(k)}}
   let f=1-Math.exp(-8*dt)
   cam.x=clamp(cam.x+(pos.x-cam.x)*f,600,w-600);cam.y=clamp(cam.y+(z(pos.x,pos.y)-78-cam.y)*f,215,3365)
  }
  let radarTime=0
  function draw(){
   let x=cam.x-600,y=cam.y-350,v=z(pos.x,pos.y)
   ctx.setTransform(sz,0,0,sz,0,0);ctx.save();ctx.translate(-x,-y)
   ctx.drawImage(ground,x*scale,(y+135)*scale,1200*scale,700*scale,x,y,1200,700)
   if(waypoint){
    let p=waypoint,dy=p.y-pos.y,dx=p.x-pos.x,n=ceil(D(p,pos)/24)
    for(let k=0;k<Math.min(45,n);k++){let q=(k+t*4%1)/n,u=pos.x+dx*q,b=z(u,pos.y+dy*q);blob(ctx,u,b,5,4,'#8864349c');blob(ctx,u,b-2,4,3,'#fffacb')}
   }
   let tags=[],objs=spr.filter(o=>abs(o.x-cam.x)<600+o.d*.6&&o.z>y-19&&o.z<y+700+o.d*1.5&&(!o.tag||hayFree(o.tag)))
   for(let a of farms()){let d=pets[a.j][2]*(adult(a.j)?1.12:.92);objs.push({x:a.x,z:z(a.x,a.y),d,tag:a,animal:true})}
   objs.push({x:pos.x,z:v,d:119,hero:true});objs.sort((a,b)=>a.z-b.z);marked=[]
   for(let o of objs){
    let {x:u,z:b,tag:a,d}=o,w=d,h=d
    if(abs(u-cam.x)>830||abs(b-cam.y)>766)continue
    if(o.animal){
     let box=rect6(52,a.j),f=Math.min(d*1.45/box[2],d/box[3]);w=box[2]*f;h=box[3]*f
     blob(ctx,u,b-3,w*.38,10,'#1d332951');let up=(a.v>.1?abs(sin(t*11+a.j))*5:sin(t*2.7+a.j)*1.3)
     chip6(ctx,52,a.j,u,b-h/2-up,d*1.45,d,a.facing)
    }else{
     let art=o.hero?(nflag('wear')?heroArt():asset(moving?face+[0,1,0,2][floor(stride)%4]:0)):img(o.id)
     if(!art[0]?.naturalWidth)continue
     if(o.hero)w=d*art[3]/art[4];else h=d*art[4]/art[3]
     let jumping=o.hero&&moving?abs(sin(stride*1.57))*3:a?.type==='hay'?7+sin(t*3+u)*5:0
     blob(ctx,u,b,d*.36,d*.088,'#23312156')
     if(d>140){blob(ctx,u+28,b-d*.112,d*.54,d*.165,'#23312126',-.1);if(abs(u-pos.x)<d*.59&&v<=b&&v>b-h-40)ctx.globalAlpha=.43}
     ctx.save();ctx.translate(u,b-jumping);if(o.hero&&moving&&flip)ctx.scale(-1,1)
     ctx.drawImage(...art,-w/2,-h,w,h);ctx.restore();ctx.globalAlpha=1
    }
    if(!a)continue
    marked.unshift({x:u-w/2,y:b-h,w,h:h+18,a})
    let focus=hover===a||a.j===party&&a.type==='pet',text=a.name
    if(a.type==='pet'){
     if(ready(a.j)){text='收'+product(a.j);focus=true}
     else if(a.j===party)text='跟随 · '+a.name
     else if(deed(a.j))text=a.name+' '+seconds(deed(a.j))+'秒'
    }
    if(a.type==='hay'){
     let x=u+23,y=b-h+3,r=8+sin(t*3)*3
     line(ctx,[[x-r,y],[x+r,y]],'#fffabb',4);line(ctx,[[x,y-r],[x,y+r]],'#fffabb',4);if(!focus)continue
    }
    tags.push({u,b:b+16,text,focus,a})
   }
   let edge=ctx.createRadialGradient(cam.x,cam.y,120,cam.x,cam.y,731);edge.addColorStop(0,'#fff7c700');edge.addColorStop(.53,'#fff2b315');edge.addColorStop(1,'#22442966');ctx.fillStyle=edge;ctx.fillRect(x,y,1200,700)
   for(let j=0;j<55;j++){let u=x+(j*114.51+sin(j)*49+t*19+6000-cam.x*.32)%1200,v=y+(j*61.51+sin(j+t*2)*5+t*16+2900-cam.y*.25)%700;blob(ctx,u,v,4.5,1.9,j%3?'#fff2c3af':'#ffc3b9b3',j+t)}
   for(let {u,b,text,focus,a} of tags){
    ctx.font='bold 15px "PingFang SC",sans-serif';ctx.textAlign='center'
    let len=ctx.measureText(text).width+27
    stamp(ctx,u-len/2,b-15,14,len,29,focus?'#ffedb8':'#285145ed',focus?'#8e5222':'#fcdea0')
    ctx.fillStyle=focus?'#723313':'#fff5d3';ctx.fillText(text,u,b+5)
    marked.unshift({x:u-len/2,y:b-15,w:len,h:29,a})
   }
   cheers=cheers.filter(a=>a.until>t)
   for(let a of cheers){ctx.font='bold 24px sans-serif';ctx.fillStyle='#ca462b';ctx.textAlign='center';ctx.fillText('♥ +'+a.n,a.x,a.y+(a.until-t-1.7)*43)}
   ctx.restore()
   if(t>radarTime){radarTime=t+.25;map6($('mdRadar'),true)}
  }
  function frame(tm){
   if(!running)return
   let dt=Math.min(.05,(tm-then)/1000);then=tm;t+=dt
   if(t>popTo)msg.classList.remove('show')
   if(!modalType){step6(dt);draw()}else if(modalType==='Wash')drawWash()
   if(t>=lastSec){lastSec=t+1;refresh();if(modalType==='Care'){let el=pane.querySelector('[data-md=collect]');if(el)el.textContent=status(chosen)}}
   anim=requestAnimationFrame(frame)
  }
  document.addEventListener('keydown',down,true);document.addEventListener('keyup',up,true);window.addEventListener('blur',blur)
  cleanup=()=>{running=false;cancelAnimationFrame(anim);saveMe();document.removeEventListener('keydown',down,true);document.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);ground.width=ground.height=1;resetSky()}
  refresh();anim=requestAnimationFrame(frame)
 }
 return {open}
})()
