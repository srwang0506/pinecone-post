// 溪谷复兴。旧区的项目使用固定位置，建设与库存按存档中的绝对时间结算。
const revive6=(()=>{
 // 名称、图号、产物、活动收成、机件、手艺、开张日
 const sites=[
 ['报时钟楼',0,1,5,'clock','校准钟摆','报时音乐会'],
 ['白帆灯屋',14,3,4,'beam','安装反光镜','水上迎灯'],
 ['松针育苗圃',5,0,24,'bloom','整修玻璃顶','树苗交换日'],
 ['南田水磨坊',12,0,2,'wheel','装回水轮','丰收磨面会'],
 ['白雪缆车站',44,1,47,'lift','张紧缆索','初雪夜游'],
 ['萤草蘑菇屋',42,4,7,'glow','接通萤灯','萤光夜读'],
 ['彩糖乐亭',43,5,1,'carnival','重装八音盒','旋转木马节'],
 ['云梭飞行站',241,4,45,'sky','补缀风向袋','试飞开放日'],
 ['牧草风磨',236,0,5,'wind','搭好风帆','牧草收割日'],
 ['榛果焙坊',6,1,6,'steam','清扫烤炉','面包分享会'],
 ['百合泉庭',8,5,41,'water','疏通泉眼','花种交换会'],
 ['丁香花架',17,5,36,'bloom','牵好葡萄藤','花园茶话会'],
 ['穹顶交易所',1,2,8,'clock','重开玻璃厅','旧物换货市'],
 ['桦木水车间',242,0,0,'wheel','换上桦木桨叶','木艺体验日'],
 ['晶簇采石场',13,2,17,'mine','铺设矿车道','晶石鉴赏会'],
 ['月螺贝工房',38,3,26,'water','清理贝壳池','潮汐音乐会'],
 ['银河测星台',11,4,10,'stars','打磨天顶镜','流星观测夜'],
 ['织梦缝纫铺',7,5,45,'thread','换新织梭','彩布展'],
 ['蝶舞花榭',17,5,9,'butter','编扎花门','彩蝶放归日'],
 ['霞光货栈',36,3,29,'beam','修复船坞','夕阳船市']]
 const rank=i=>clamp(floor(nflag('rvLevel'+i)),0,3),get=(k,i)=>Math.max(0,floor(nflag('rv'+k+i)||0)),put=(k,i,v=1)=>flag('rv'+k+i,Math.max(0,floor(v)))
 const tiers=['勘察旧址','修复开张','增建作坊','节庆地标'],speeds=[0,75,52,34],capacities=[0,4,8,12],duration=l=>[10,15,20][l],projectCost=l=>[[20,2,2,0],[65,5,4,1],[135,8,7,3]][l]
 const spot=[],colours=['#e97c3e','#3aa88c','#e4942b','#af6bb5','#578bc7']
 const cycle=i=>speeds[rank(i)]*1000,cap=i=>capacities[rank(i)],clock=()=>Date.now(),due=i=>get('Due',i)
 // 每个地区三种轮作，二十份图纸合计覆盖四十八种新品。
 const seedLists=[[96,106,119],[79,84,100],[75,85,97],[108,111,113],[87,112,109],[102,103,101],[116,117,118],[92,110,81],[115,114,83],[105,104,107],[77,78,98],[89,90,91],[93,94,95],[74,73,82],[80,72,76],[99,84,87],[103,102,95],[88,90,118],[86,101,96],[92,107,91]]
 const recipe=(i,l=rank(i))=>{let seed=seedLists[i][Math.max(0,l-1)];return seed<crops.length&&seed<S.seeds.length?seed:sites[i][3]}
 const product=(i,l=rank(i))=>mats[sites[i][2]]+' × '+(l===3?2:1)+'　'+crops[recipe(i,l)][0]+'种子 × '+(l===3?2:1)
 const current=(i,t=clock())=>!rank(i)?0:Math.min(cap(i),get('Stock',i)+floor(Math.max(0,t-(get('At',i)||t))/cycle(i)))
 function bank(i,t=clock()){
  if(!rank(i))return
  let saved=get('At',i)||t,n=current(i,t)
  put('Stock',i,n);put('At',i,n===cap(i)?t:Math.min(t,saved+floor(Math.max(0,t-saved)/cycle(i))*cycle(i)))
 }
 function settle(i){
  let end=due(i),l=rank(i);if(!end||end>clock()||l>=3)return false
  bank(i,end);put('Due',i,0);put('Level',i,l+1);put('At',i,end);put('Stock',i,get('Stock',i)+1);put('Built',i,end);put('Just',i)
  L().xp+=8+4*l;advanceTask(3);save();return true
 }
 function place(){
  let near=Array.from({length:20},()=>[])
  for(let o of objects4){if(!o.type||o.type==='apple')continue;let i=area(o.x,o.y);if(abs(o.x-centers[i].x)<1800&&abs(o.y-centers[i].y)<1900)near[i].push(o)}
  let positions=[]
  for(let i=0;i<20;i++){
   let choices=i===3?[[-465,1165],[420,1160],[-1200,470],[-1300,-280]]:[[-308,773],[335,783],[-750,482],[813,473],[-426,-910],[378,-917],[-911,-380],[951,-389],[-1133,425],[1110,468]]
   if(i!==3&&i%2)choices=choices.map(([x,y])=>[-x,y])
   for(let side of [1,-1])for(let k=0;k<4;k++)choices.push([side*(462+163*k),-1175])
   let pos=choices.map(([x,y])=>offset(i,x,y)).find(q=>![[0,0],[0,160],[152,0],[-152,0],[0,-102]].some(([x,y])=>water(q.x+x,q.y+y))&&roadDist(q.x,q.y)>126&&!near[i].some(o=>abs(o.x-q.x)<177+o.w*.45&&o.y>q.y-279&&o.y<q.y+125+o.w*.8))
   positions.push(pos||offset(i,-1213,-1107))
  }
  // 保留已有的可互动点，移除院落正中的随机树丛。
  objects4=objects4.filter(o=>{
   if(o.type&&o.type!=='apple')return true
   let p=positions[area(o.x,o.y)]
   return !(abs(o.x-p.x)<169+o.w*.38&&o.y>p.y-238&&o.y<p.y+166+o.w*.75)
  })
  for(let i=0;i<20;i++){
   let {x,y}=positions[i]
   spot[i]=add(x,y,234,188,75,{type:'revive',town:i,title:sites[i][0],walled:true})
   update(spot[i]);add(x-156,y+21,29,70);add(x+154,y+19,27,69)
  }
 }
 function update(o){
  let i=o.town
  settle(i)
  let l=rank(i),working=due(i)>0
  o.id=l?sites[i][1]:234;o.w=l?221+l*26:188;o.lamp=l>0;o.title=sites[i][0]+' · '+(working?'施工中':!l?'待修复':current(i)?'可收取':l+' 级')
 }
 function draw(o){
  let i=o.town,l=rank(i),built=clock()-get('Built',i)
  c.save();c.translate(o.x,o.z+6)
  if(abs(player.x-o.x)<o.w*.58&&proj(player.x,player.y)<o.z-5)c.globalAlpha=.5
  details(c,i,T,o.w,l)
  c.restore()
  if(built<1600&&built>0&&get('Just',i)){put('Just',i,0);glow(o)}
 }
 function spriteR(g,id,x,y,w,h=0,rotate=0,flip=false){
  let a=img(id);if(!a[0]?.naturalWidth)return
  if(!h)h=w*clamp(a[4]/a[3],.66,1.8)
  g.save();g.translate(x,y-h/2);if(rotate)g.rotate(rotate);if(flip)g.scale(-1,1)
  g.drawImage(...a,-w/2,-h/2,w,h);g.restore()
 }
 function spokes(g,x,y,r,t,wind){
  g.save();g.translate(x,y);if(!wind)g.scale(.78,1);g.rotate(t)
  for(let k=0;k<(wind?4:8);k++){
   g.rotate(PI/(wind?2:4))
   line(g,[[0,0],[r,0]],'#623316',wind?6:4);line(g,[[0,0],[r,0]],'#dca54f',wind?3:2)
   if(wind){polygon(g,[[r*.22,-1],[r,-1],[r,-r*.23],[r*.4,-r*.16]],'#ffefb1');line(g,[[r*.85,-1],[r*.85,-r*.2]],'#d64d2d',5)}
   else stamp(g,r-7,-8,1,11,16,'#b37639','#603813')
  }
  if(!wind)for(let [w,color] of [[7,'#5e381e'],[4,'#ebb467']]){g.beginPath();g.arc(0,0,r-5,0,2*PI);g.lineWidth=w;g.strokeStyle=color;g.stroke()}
  blob(g,0,0,8,8,'#61351c');blob(g,0,0,5,5,'#fad066');g.restore()
 }
 function details(g,i,t,w,l){
  let theme=sites[i][4],q=t*.001,n=clock(),building=due(i)>0,b=building?clamp(1-(due(i)-n)/(duration(l)*1000),0,1):0
  g.save();g.scale(w/300,w/300)
  let h=300*clamp(img(l?sites[i][1]:234)[4]/img(l?sites[i][1]:234)[3],.66,1.8),flower=colours[i%5]
  if(!l){spriteR(g,28,-114,3,88);spriteR(g,220,90,2,83);spriteR(g,31,148,-4,64);spriteR(g,28,164,6,58)}
  if(l){
   if(theme==='wheel'){spokes(g,i===3?97:72,-h*.36,53,q*.72,false)
    for(let j=0;j<14;j++){let a=(j*.23+q*1.44)%1;blob(g,113+sin(j*7)*a*41,-34+a*48-sin(a*PI)*33,3.3,3.8,'#b9effeda')}}
   if(theme==='wind')spokes(g,-5,-h*.59,137,q*.59,true)
   if(theme==='clock'){
    let y=-h*.56;blob(g,-2,y,28,28,'#8a501d');blob(g,-2,y,25,25,'#fbe8ac')
    for(let j=0;j<12;j++){let a=j*PI/6;blob(g,-2+cos(a)*21,y+sin(a)*21,1.6,1.6,'#66381b')}
    for(let k=0;k<2;k++){let angle=q*(k?.06:.63),r=k?12:18;line(g,[[-2,y],[-2+r*sin(angle),y-r*cos(angle)]],'#57402f',k?4:2)}
   }
   if(theme==='beam'){
    let z=-h*.75,len=170*sin(q*.82)
    polygon(g,[[16,z],[len,z-23],[len,z+18]],'#ffe57c59');blob(g,16,z,11,12,'#fff8ab')
   }
   if(theme==='water'||theme==='bloom'||theme==='butter'||theme==='glow'||theme==='stars'){
    for(let j=0;j<18;j++){
     let a=(q*.4+j*.13)%1,x=sin(j*4.3+q*.67)*137,y=-17-a*h*.9
     if(theme==='water'){x=(j%2?1:-1)*a*143;y=-5-Math.sin(a*PI)*134}
     let size=sin(PI*a)*4
     blob(g,x,y,size*2,size*2,theme==='water'?'#65e6fc74':'#ffe67b52')
     blob(g,x,y,size,size,theme==='water'?'#e8ffff':'#ffffcd')
    }
    if(theme==='butter'||theme==='bloom')for(let j=0;j<3;j++){let a=q*1.7+j*2.45,x=sin(a)*126,y=-132+cos(a)*59;for(let f of [-1,1])blob(g,x+f*5,y,3+2*cos(t*.02),7,j?'#ffafc8':'#9edeef',f*.48)}
   }
   if(theme==='steam'||theme==='mine'||theme==='thread')for(let j=0;j<9;j++){
    let a=(q*.55+j/9)%1;blob(g,66+24*sin(a*3)-18*a,-h*.76-85*a,8+a*21,8+a*16,'rgba(255,250,221,'+(.42*(1-a))+')')
   }
   if(theme==='sky'||theme==='lift'||theme==='carnival'||theme==='mine'){
    let x=sin(q*.77)*123,y=theme==='mine'?7:theme==='carnival'?-15:-h-12+sin(q*2)*6
    if(theme==='lift')line(g,[[-168,-h-84],[0,-h-74],[164,-h-84]],'#60371e',3)
    spriteR(g,theme==='sky'?232:theme==='mine'?303:theme==='lift'?227:210,x,y,75,64,sin(q*2)*.055,cos(q*.77)<0)
   }
   if(l>=2){spriteR(g,30,-130,7,54);spriteR(g,34,132,17,97);spriteR(g,112+sites[i][3],-79,13,59,55)}
   if(l===3){
    for(let d of [-1,1]){line(g,[[d*149,4],[d*149,-192]],'#60381d',8);line(g,[[d*149,4],[d*149,-192]],'#d69343',4);blob(g,d*149,-191,7,7,'#ffe6a6')}
    let points=Array.from({length:17},(_,k)=>[-149+k*18.625,-187+31*sin(PI*k/16)])
    line(g,points,'#67351e',2.6)
    for(let k=0;k<16;k++){let [x,y]=points[k];polygon(g,[[x,y],[x+16,points[k+1][1]],[x+9+sin(q*3+k)*3,y+18]],['#ffb935','#e66345',flower,'#fff5bc'][k%4])}
   }
  }
  if(building){
   for(let d of [-1,1]){let x=d*154;line(g,[[x,6],[x,-239]],'#4b2519',12);line(g,[[x,6],[x,-239]],'#c98142',7)}
   for(let j=0;j<3;j++){let y=-51-74*j;line(g,[[-166,y],[166,y]],'#633617',12);line(g,[[-166,y-2],[166,y-2]],'#edb568',6)
    for(let d of [-1,1])blob(g,d*153,y,5,5,'#fde596')}
   for(let i=0;i<8;i++)line(g,[[-129,-i*26],[-96,-i*26]],'#d19340',5)
   for(let d of [-129,-96])line(g,[[d,0],[d,-205]],'#754421',5)
   spriteR(g,212,-44,7-150*b,95,110);spriteR(g,220,24,-38-150*b,63,62,.68*sin(q*10))
   for(let j=0;j<7;j++){let a=(q*2+j/7)%1;blob(g,27+a*39*cos(j),-51-150*b-24*sin(a*PI),2+3*(1-a),3,'#fff099')}
   stamp(g,-95,-267,8,190,18,'#482914','#d5914c');stamp(g,-92,-264,6,184*b,12,'#fcd451')
  }else if(l===3&&clock()-get('Party',i)<11000){
   let f=(clock()-get('Party',i))*.001
   spriteR(g,200+neighbour5(i),-71,-4+sin(8*f)*5,73,81,sin(5*f)*.085)
   spriteR(g,210,67,-39+sin(5*f)*10,64)
   for(let j=0;j<34;j++){
    let t=(j*.114+f*.31)%1,x=(noise(j,18)-.5)*371+sin(f*4+j)*24,y=-335+333*t
    g.save();g.translate(x,y);g.rotate(t*17+j);g.fillStyle=colours[j%5];g.fillRect(-2,-4,5,11);g.restore()
   }
  }else if(current(i)>0){
   let y=-h-38+sin(q*3)*6;blob(g,0,y,29,29,'#6b4227');blob(g,0,y,26,26,'#fff3c7');spriteR(g,228,0,y+20,46,43)
  }
  g.restore()
 }
 let root,stageRV,section,front,ctx,raf,notice,hideTimer,idx,tab,closed,layoutKey,displayAt
 const button=(k,t,s='',disabled=false)=>'<button data-rv="'+k+'" class="rvBtn '+s+'" '+(disabled?'disabled':'')+'>'+t+'</button>'
 const artRV=(id,w=78)=>id>=200?stamp5(id-200,w,w):'<i class="rvArt" style="'+cssSprite(id)+';width:'+w+'px;height:'+w+'px"></i>'
 const countRV=()=>sites.reduce((n,s,i)=>n+rank(i),0),locked=i=>i===13&&!V().build[1]||i===19&&(!V().stars||!V().flights)
 const seedDisplay=(i,l)=>{let k=recipe(i,l);return 12+k<atlas.length*12?sprite(12+k,49,49):stamp5(19,46)}
 function open(i=scene){
  clearTimeout(tt);$('toast').textContent=''
  airScreen(45,'<div class="rvBackdrop"></div><div class="rvTop"></div><div class="rvBody"></div><div class="rvNotice" role="status"></div>','rvScene')
  root=$('shade').querySelector('.rvScene');idx=clamp(floor(+i||0),0,19);section=root.querySelector('.rvBody');front=root.querySelector('.rvTop');notice=root.querySelector('.rvNotice')
  tab=0;closed=false;layoutKey='';displayAt=0;root.onclick=click;window.addEventListener('keydown',key,true)
  cleanup=()=>{closed=true;clearTimeout(hideTimer);cancelAnimationFrame(raf);root.onclick=null;ctx=null;window.removeEventListener('keydown',key,true);resetSky()}
  refresh();raf=requestAnimationFrame(frame)
 }
 function use(o){open(o.town)}
 function key(e){if(!['Escape','ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return
  if(e.key==='Escape'){if(!tab)return hide();tab=0}else{idx=(idx+(e.key==='ArrowLeft'?19:1))%20;tab=0}
  refresh()
 }
 function msg(s){notice.textContent=s;clearTimeout(hideTimer);hideTimer=setTimeout(()=>notice.textContent='',3000)}
 function visit(i,keep=false){
  if(locked(i))return allowScene(i)
  if(typeof cargoActive6==='function'&&cargoActive6())return msg('货运途中请先完成配送。')
  let o=spot[i];if(!o){enter(i);o=spot[i]}
  if(!o)return
  let p=pt(o.x,o.y+134);for(let offset of [0,-54,54,-118,118])if(pass(o.x+offset,o.y+134)){p=pt(o.x+offset,o.y+134);break}
  enter(i,p);if(keep)return open(i)
  glow(o);toast('抵达'+sites[i][0]+'，点击建筑或按 E 查看。')
 }
 function track(i){let at=clock(),l=rank(i);return due(i)?'施工 '+Math.max(0,ceil((due(i)-at)/1000))+' 秒':current(i)?'可收 '+current(i)+' 批':l?'第 '+l+' 级':'待修复'}
 function refresh(){
  sites.forEach((s,i)=>settle(i))
  let i=idx,l=rank(i),busy=due(i)>0,n=current(i),a=sites[i],total=countRV(),fee=projectCost(l)
  root.style.setProperty('--rvHue',colours[i%5]);root.querySelector('.rvBackdrop').className='rvBackdrop bg'+i
  front.innerHTML='<div class="rvTitle">'+stamp5(20,54,56)+'<div><b>溪谷复兴</b><small>全境建设　'+total+' / 60 级</small></div></div><div class="rvCash">'+stamp5(31,37)+S.gold+'</div>'+button('all',tab===1?'返回项目':'全境设施',tab===1?'green':'')+button('events',tab===2?'返回项目':'庆典手册',tab===2?'green':'')+button('exit','离开　×','dark')
  ctx=null
  if(tab===1){
   section.innerHTML='<div class="rvBook"><div class="rvHeading"><h2>沿线设施</h2><small>点击图纸查看项目，选择「前往现场」抵达建筑。</small></div><div class="rvGrid">'+sites.map(([title,id],j)=>button('open'+j,artRV(id,64)+'<span><b>'+title+'</b><small>'+names[j]+'</small><small class="rvState" data-unit="'+j+'">'+(locked(j)?'待通行':track(j))+'</small></span>',i===j?'chosen':'')).join('')+'</div></div>';return
  }
  if(tab===2){
   let done=sites.filter((s,j)=>rank(j)===3).length
   section.innerHTML='<div class="rvBook"><div class="rvHeading"><h2>庆典手册　'+done+' / 20</h2><small>三级设施可举办庆典，给居民送来指定收成即可领取活动酬谢。</small></div><div class="rvAwards">'+[1,5,12,25,40,60].map((target,j)=>button('claim'+j,stamp5([28,19,32,29,39,33][j],76,77)+'<b>总等级 '+target+'</b><small>'+(get('Award',j)?'已领取':total>=target?'领取 '+(60+45*j)+' 币':'还需 '+(target-total)+' 级')+'</small>',total>=target&&!get('Award',j)?'green':'',total<target||!!get('Award',j))).join('')+'</div><div class="rvHeading"><h2>各地开放日</h2><small>每交付一次可收获下一份活动订单。</small></div><div class="rvFest">'+sites.map((a,j)=>button('open'+j,a[6],rank(j)===3?'green':'')).join('')+'</div></div>';return
  }
  let job=eventCrop(i),money=eventPrice(i),need=qty(gid(job)),project=l===3&&!busy?'筹备'+a[6]:busy?'正在'+a[5]:[a[5],'添置设备','布置节庆街灯'][l]
  section.innerHTML='<div class="rvPanel"><div class="rvView"><div class="rvImage bg'+i+'"></div><div class="rvViewTop">'+button('prev','‹','dark')+'<div><small>'+names[i]+'　·　'+String(i+1).padStart(2,'0')+' / 20</small><b>'+a[0]+'</b></div>'+button('next','›','dark')+'</div><canvas width="1036" height="724" class="rvCanvas"></canvas><div class="rvLevels">'+[1,2,3].map(j=>'<b class="'+(l>=j?'rvReached':busy&&l+1===j?'rvWorking':'')+'">'+j+' 级 · '+tiers[j]+'</b>').join('')+'</div></div><div class="rvInfo"><div class="rvHeading"><h2>'+project+'</h2><b>'+tiers[l]+'</b></div>'+
  (busy?'<div class="rvBuild"><div class="rvLine" id="rvClock"></div><div class="rvTrack"><i></i></div><small>帮工一次缩短 5 秒，离开现场也会继续施工。</small>'+button('assist',stamp5(20,33,31)+' 搭把手','green')+'</div>':l<3?'<div class="rvCosts">'+fee.map((v,j)=>v?'<div class="'+((j?V().mat[j-1]:S.gold)<v?'rvLack':'')+'">'+(j?icon(matIcon[j-1],37):stamp5(31,39))+'<span><small>'+(j?mats[j-1]:'松果币')+'</small>'+(j?V().mat[j-1]:S.gold)+' / '+v+'</span></div>':'').join('')+'</div><div class="rvLine">'+button('build',l?'升级到 '+(l+1)+' 级':'动工修复','green')+button('buy','买建材')+'<small>工期 '+duration(l)+' 秒</small></div>':
  '<div class="rvEvent">'+sprite(job+12,83,83)+'<div><b>'+crops[job][0]+'　仓库 '+need+' / 1</b><small>交付一份，获得 '+money+' 币和 2 份肥料。</small><small>已举办 '+get('Fest',i)+' 场活动</small></div></div><div class="rvLine">'+button('host','交付并举办','green',need<1)+button('sow','领活动种子','',get('Ticket',i)>get('Fest',i))+'</div>')+
  '<div class="rvDivider"></div><div class="rvHeading"><h2>'+(l?'生产货架':'首批产出')+'</h2><small>'+(l?'每 '+speeds[l]+' 秒一批':'开张即送一批')+'</small></div><div class="rvEvent">'+seedDisplay(i,l||1)+'<div><b>'+product(i,l||1)+'</b><small id="rvOutput">'+(l?'':'修复后自动生产，离线也可积攒。')+'</small></div></div><div class="rvLine">'+button('collect','领取产出','green',!n)+button('feed','用收成加产','',!l||busy)+'<small>'+(l?cap(i)+' 批封顶':'修复后开放')+'</small></div></div></div><div class="rvFoot"><div>'+stamp5(neighbour5(i),60,64)+'<span><b>'+names[i]+' · '+a[6]+'</b><small>'+(l===3?'收成可兑换活动报酬。':'三级后开放庆典。每次竣工都可立即收一批。')+'</small></span></div>'+button('supply','物资调度')+button('farm','回农场')+button('visit',locked(i)?'查看通行条件':'前往现场','green')+'</div>'
  stageRV=section.querySelector('canvas');ctx=stageRV.getContext('2d');displayAt=0;timers()
 }
 function timers(){
  let i=idx,l=rank(i),t=clock(),busy=due(i),n=current(i)
  if(tab===1){section.querySelectorAll('[data-unit]').forEach(el=>{let k=+el.dataset.unit;el.textContent=locked(k)?'待通行':track(k)});return}
  if(tab)return
  if(busy){
   let rem=Math.max(0,busy-t)
   section.querySelector('#rvClock').textContent='距离完工　'+ceil(rem/1000)+' 秒'
   section.querySelector('.rvTrack i').style.width=clamp(100-100*rem/(duration(l)*1000),0,100)+'%'
  }
  if(!l)return
  section.querySelector('#rvOutput').textContent='库存 '+n+' / '+cap(i)+(n>=cap(i)?'　货架已满':'　再过 '+ceil((cycle(i)-Math.max(0,t-get('At',i))%cycle(i))/1000)+' 秒增加一批')
  section.querySelector('[data-rv="collect"]').disabled=!n
 }
 function frame(t){
  if(closed)return
  if(t-displayAt>200){
   displayAt=t
   if(settle(idx)){refresh();ding();msg(sites[idx][0]+' 完工！首批物资已上架。')}
   else timers()
  }
  if(ctx){
   let g=ctx,l=rank(idx),busy=due(idx)>0,id=l?sites[idx][1]:234,ratio=img(id)[4]/img(id)[3],w=Math.min(l?221+14*l:211,232/ratio)
   g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,518,362);g.translate(259,332)
   blob(g,0,0,194,22,'#341d1863');blob(g,-5,-2,171,16,'#23140f33')
   if(busy&&l===0){let k=clamp(1-(due(idx)-clock())/(duration(0)*1000),0,1);g.save();g.globalAlpha=.15+k*.55;spriteR(g,sites[idx][1],0,-14,236);g.restore()}
   spriteR(g,id,0,0,w);details(g,idx,t,w,l)
   let elapsed=clock()-get('Built',idx)
   if(elapsed<2100&&elapsed>=0){
    for(let j=0;j<36;j++){let q=elapsed/2100,x=sin(j*8)*q*239,y=-83-q*108-sin(q*PI)*(.7+cos(j*.33)*.5)*230+318*q*q;blob(g,x,y,4*(1-q),5*(1-q),colours[j%5],q*PI*4+j)}
   }
  }
  raf=requestAnimationFrame(frame)
 }
 function eventCrop(i){return [sites[i][3],recipe(i),[1,0,6,8][i%4]][get('Fest',i)%3]}
 function eventPrice(i){return 65+goods[gid(eventCrop(i))][2]}
 function build(){
  let i=idx,l=rank(i)
  if(l===3||due(i))return
  if(locked(i))return allowScene(i)
  let [money,...m]=projectCost(l)
  if(S.gold<money||m.some((n,k)=>n>V().mat[k]))return msg('材料还不够，可补齐建材，或去物资调度换取。')
  S.gold-=money;m.forEach((n,k)=>V().mat[k]-=n)
  put('Due',i,clock()+duration(l)*1000);put('Just',i,0)
  save();hud();refresh();tone(3,.4);tone(11,.35,.04,.14)
 }
 function collect(){
  let i=idx,t=clock(),l=rank(i),n=current(i,t)
  if(!n)return
  bank(i,t);put('Stock',i,0);let k=recipe(i),units=n*(l===3?2:1)
  S.seeds[k]=(S.seeds[k]||0)+units;lootMaterial(sites[i][2],units)
  put('Harvest',i,get('Harvest',i)+n);L().xp+=n;save();hud();refresh();ding();msg('已入库　'+mats[sites[i][2]]+' × '+units+'　'+crops[k][0]+'种子 × '+units)
 }
 function suppliesRV(feed=false){
  let i=idx,l=rank(i),opts=[]
  if(feed){for(let k=0;k<crops.length;k++)if(qty(gid(k))>0)opts.push(k);opts.sort((a,b)=>goods[gid(a)][2]-goods[gid(b)][2])}
  let body=feed?'<p>交付一份以下收成，生产货架立即增加两批。优先展示价值较低的农产。</p><div class="rvExchange">'+opts.slice(0,8).map(k=>button('food'+k,sprite(k+12,49,49)+'<b>'+crops[k][0]+'</b><small>仓库 '+qty(gid(k))+'</small>')).join('')+'</div>'+(!opts.length?'<p>暂时没有可换的收成，去农场收获吧。</p>':''):
  '<p>五份一捆，与庄园建材柜台同价。也可在野外采集，或收取其他设施的产出。</p><div class="rvExchange">'+[0,1,2].map(k=>button('mat'+k,icon(matIcon[k],48)+'<b>'+mats[k]+' × 5</b><small>'+[30,35,90][k]+' 币</small>')).join('')+'</div><p>仓库　'+[0,1,2].map(k=>mats[k]+' '+V().mat[k]).join('　')+'</p>'
  section.innerHTML='<div class="rvBook rvShort"><div class="rvHeading"><h2>'+(feed?'农场合约':'物资调度')+'</h2><b>余额　'+S.gold+' 币</b></div>'+body+'<div class="rvLine">'+button('return','返回设施','green')+button('farm','回农场')+'</div></div>';ctx=null;tab=3
 }
 function purchase(k){
  let price=[30,35,90][k];if(S.gold<price)return msg('松果币不足。')
  S.gold-=price;V().mat[k]+=5;save();hud();refresh();msg(mats[k]+' +5')
 }
 function click(e){
  let b=e.target.closest('[data-rv]');if(!b||b.disabled)return
  let k=b.dataset.rv,i=idx,l=rank(i),j=+k.replace(/^\D+/,'')
  if(k==='exit')return hide()
  if(k==='prev'||k==='next'||k.startsWith('open')){idx=k.startsWith('open')?j:(idx+(k==='prev'?19:1))%20;tab=0;return refresh()}
  if(k==='all'||k==='events'||k==='return'){let v=k==='all'?1:k==='events'?2:0;tab=tab===v?0:v;return refresh()}
  if(k.startsWith('claim')){
   if(get('Award',j)||countRV()<[1,5,12,25,40,60][j])return
   put('Award',j);let cash=60+j*45;S.gold+=cash;save();hud();refresh();ding();return msg('复兴补助 +'+cash+' 币')
  }
  if(k==='farm'){if(typeof cargoActive6==='function'&&cargoActive6())return msg('完成货运后可返回。');return enter(3,landing(3))}
  if(k==='visit')return visit(i)
  if(k==='build')return build()
  if(k==='assist'){
   if(!due(i))return
   put('Due',i,Math.max(clock(),due(i)-5000));tone(4,.16);tone(11,.23,.04,.11)
   if(settle(i)){ding();refresh();msg('修缮完成！第一批物资已上架。')}else{timers();msg('搭好了支架，工期缩短 5 秒。')}return
  }
  if(k==='collect')return collect()
  if(k==='supply')return suppliesRV()
  if(k.startsWith('mat')){tab=0;purchase(j);if(tab===0&&!ctx)refresh();return}
  if(k==='buy'){
   let need=projectCost(l).slice(1).map((v,k)=>Math.ceil(Math.max(0,v-V().mat[k])/5)),fee=need.reduce((s,v,k)=>s+v*[30,35,90][k],0)
   if(!fee)return msg('建材已经备齐，可以开工。')
   return suppliesRV()
  }
  if(k==='feed'){if(!l||due(i)||current(i)+2>cap(i))return msg('请先领取货架上的产出，留出两个位置。');return suppliesRV(true)}
  if(k.startsWith('food')){
   if(!qty(gid(j))||!l||due(i)||current(i)+2>cap(i))return msg('货架或仓库有变化，请返回项目查看。')
   bank(i);change(gid(j),-1);put('Stock',i,get('Stock',i)+2);tab=0;save();refresh();msg('农场合约已交付，货架 +2 批');return
  }
  if(k==='host'){
   let n=eventCrop(i),p=eventPrice(i);if(l!==3||!qty(gid(n)))return
   change(gid(n),-1);put('Fest',i,get('Fest',i)+1);put('Party',i,clock());L().fert+=2;L().xp+=9;S.gold+=p;save();hud();ding();refresh();msg(sites[i][6]+' 圆满落幕　+'+p+' 币　肥料 +2');return
  }
  if(k==='sow'&&l===3&&get('Ticket',i)<=get('Fest',i)){
   let n=eventCrop(i);put('Ticket',i,get('Fest',i)+1);S.seeds[n]++;save();refresh();msg(crops[n][0]+'种子 +1　种下收获后可举办庆典。')
  }
 }
 return {open,place,draw,update,use}
})()
