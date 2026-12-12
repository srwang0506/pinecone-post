// 潮汐群岛 · 驾船，靠泊，步行开发
const sail6=(()=>{
 const W=6800,H=4250,rx=958,ry=579,twopi=Math.PI*2
 const get=k=>Math.max(0,floor(nflag('sail6'+k))),set=(k,v=1)=>flag('sail6'+k,Math.max(0,floor(v))),inc=(k,n=1)=>set(k,get(k)+n)
 const crops6='贝珠花 潮心瓜 蓝晶莓 海星果 珊瑚穗 日光桃 金螺椒 霞翼花 极光梨 月牙藤 星灯果 雪绒蕊'.split(' ')
 const islands=[
  {name:'贝壳屿',x:1430,y:1920,desc:'棕榈摇曳的南海渔村',dock:'拾贝码头',light:'白帆灯塔',shop:'珍珠作坊',art:38,plants:[23,23,25,18],base:'#97c557',sand:'#f7d894',color:'#40826e',keeper:14,mat:3},
  {name:'绯霞岛',x:5310,y:2750,desc:'风车与枫林间的花果港',dock:'晚霞货栈',light:'绯红灯塔',shop:'花蜜磨坊',art:236,plants:[26,20,19,26],base:'#b6be56',sand:'#ffc897',color:'#ab4c31',keeper:15,mat:0},
  {name:'极光礁',x:4040,y:916,desc:'常有星光落下的雪松海岸',dock:'冰湾栈桥',light:'极光灯塔',shop:'星晶工房',art:13,plants:[22,21,24,22],base:'#aecdc4',sand:'#e7eef6',color:'#534f89',keeper:13,mat:2}
 ].map((a,i)=>({...a,i}))
 const coast=(p,a)=>hypot((p.x-a.x)/rx,(p.y-a.y)/ry),near=(p,list)=>list.reduce((best,a)=>!best||D(p,a)<D(p,best)?a:best,null)
 const now=()=>floor(Date.now()/1000),built=i=>nflag('seaBuilt'+i)?1+Math.min(1,get('up'+i)):0
 const done=a=>[0,1,2].filter(k=>built(a.i*3+k)).length,period=i=>[150,180,120][i%3]/Math.max(1,built(i))
 const units=i=>built(i)?clamp(floor((now()-get('since'+i))/period(i)),0,8):0
 const left=i=>Math.max(0,period(i)-Math.max(0,now()-get('since'+i)))
 const waiting=p=>Math.max(0,get('gather'+p.key)-now())
 const btn=(t,label,cls='',i=0)=>'<button type="button" data-atsea="'+t+'" data-val="'+i+'" class="'+cls+'">'+label+'</button>'
 const cropArt=(i,w=43)=>sprite(crops.length>=144?144+i:[21,16,19,20,17,37,27,48,43,56,23,59][i],w,w)
 const startup=()=>islands[0],berth=a=>pt(a.x,a.y+ry+111),foot=a=>pt(a.x,a.y+ry-69)
 const sites=a=>[
  {kind:'build',id:36,x:-194,y:351,n:a.dock,h:175},
  {kind:'build',id:14,x:403,y:-82,n:a.light,h:235},
  {kind:'build',id:a.art,x:-337,y:-181,n:a.shop,h:206},
  {kind:'resource',id:28,x:172,y:260,n:'滩石',type:1,h:77},
  {kind:'resource',id:a.plants[1],x:-517,y:98,n:'原木',type:0,h:144},
  {kind:'resource',id:301,x:68,y:-343,n:'水晶簇',type:2,h:95},
  {kind:'resource',id:306,x:696,y:114,n:'潮汐箱',type:3,h:83},
  {kind:'plant',id:29,x:-670,y:-99,n:crops6[a.i*4],type:a.i*4,h:87},
  {kind:'plant',id:27,x:84,y:-46,n:crops6[a.i*4+1],type:a.i*4+1,h:78},
  {kind:'plant',id:335,x:465,y:275,n:crops6[a.i*4+2],type:a.i*4+2,h:85},
  {kind:'plant',id:29,x:-266,y:-358,n:crops6[a.i*4+3],type:a.i*4+3,h:93},
  {kind:'exit',id:31,x:85,y:ry-47,n:'登船',h:76}
 ].map((p,j)=>({...p,x:p.x+a.x,y:p.y+a.y,j,key:12*a.i+j,build:a.i*3+j,a}))
 const plots=islands.map(sites)
 function open(){
  airScreen(43,'<canvas id="s6world" aria-label="潮汐群岛。方向键或点地面移动，E 互动，M 航图"></canvas><div class="s6head"></div><div class="s6quick"></div><div class="s6guide"></div><div class="s6toast" role="status"></div><div class="s6modal"></div>','sea6')
  let root=$('s6world').parentNode,cv=$('s6world'),g=cv.getContext('2d'),el=n=>root.querySelector('.s6'+n),ratio=clamp(devicePixelRatio||1,1,1.5),clean=cleanup
  cv.width=1200*ratio;cv.height=700*ratio
  const bound=p=>pt(clamp(p.x,136,W-136),clamp(p.y,193,H-116))
  let home=startup(),land=islands[get('land')-1]||null,p=get('x')?bound(pt(get('x'),get('y'))):pt(home.x-210,berth(home).y+87),cam=pt(0,0)
  if(land&&coast(p,land)>1)p=foot(land)
  let vx=0,vy=0,face=3,mirror=false,walk=0,time=0,step=0,hover=null,hitAreas=[],trail=[],lastWave=0,particles=[],auto=null,keys=new Set(),panel='',arg=0,nav=[],lastState='',action=null,modalKey='',wake=0,frameId,stop=false,prev=performance.now(),until=0,jump=null,waterMat=null,grass=null,wind=[]
  const all=()=>islands.reduce((s,a)=>s+done(a),0),isle=()=>land||near(p,islands),ground=a=>plots[a.i]
  const say=(s,t=3)=>{el('toast').textContent=s;until=time+t;el('toast').classList.add('show')}
  const mark=()=>{set('land',land?land.i+1:0);set('x',round(p.x));set('y',round(p.y));save()}
  const pause=()=>{vx=vy=0;nav=[];auto=null;keys.clear()}
  const centre=()=>{cam.x=clamp(p.x-600,0,W-1200);cam.y=clamp(p.y-(land?394:469),0,H-700)}
  const spots=[],features=[],loot=[]
  for(let a of islands){
   let r=rng(9128+a.i*381),props=ground(a)
   for(let j=0;j<305;j++){
    let u=r()*2-1,v=r()*2-1,d=hypot(u,v),x=a.x+u*rx,y=a.y+v*ry
    if(d>.96||d<.20||abs(u)<.13&&v>0||props.some(q=>abs(q.x-x)<134&&abs(q.y-y+30)<118))continue
    let high=d>.56&&r()<.48,k=high?a.plants[floor(r()*4)]:[27,28,29,335][floor(r()*4)]
    if(high&&props.some(q=>abs(q.x-x)<156&&y>q.y&&y-q.y<279))continue
    if(high&&features.some(q=>abs(q.x-x)<136&&abs(q.y-y)<81))continue
    features.push({x,y,k,h:high?123+r()*137:32+r()*46,flip:r()>.5})
   }
   features.push({x:a.x-410,y:a.y+ry-107,k:a.plants[0],h:217,flip:false},{x:a.x+255,y:a.y+ry-85,k:a.plants[1],h:195,flip:true})
   spots.push({x:a.x,y:a.y+ry+28,a,kind:'port',n:a.name})
  }
  for(let k=0;k<72;k++){
   let q=pt(297+noise(k,87)*(W-594),325+noise(42,k)*(H-650))
   if(islands.some(a=>coast(q,a)<1.36))continue
   if(k%3===0)loot.push({...q,kind:'float',key:160+k,n:'漂流补给',h:56})
   else wind.push({...q,dir:k%2?1:-1,id:1+k%7,speed:18+noise(85,k)*22})
  }
  // 船只不穿岛，直线航路受阻时沿海岸外的可航节点绕行。
  const openSea=q=>islands.every(a=>coast(q,a)>1.06)
  function clear(a,b){
   for(let h of islands){
    let x=(a.x-h.x)/rx,y=(a.y-h.y)/ry,dx=(b.x-a.x)/rx,dy=(b.y-a.y)/ry,u=clamp(-(x*dx+y*dy)/(dx*dx+dy*dy||1),0,1)
    if(hypot(x+dx*u,y+dy*u)<1.057)return false
   }
   return true
  }
  const nodes=[]
  for(let a of islands)for(let j=0;j<16;j++){
   let t=twopi*j/16,v=bound(pt(a.x+rx*1.21*cos(t),a.y+ry*1.21*sin(t)))
   if(openSea(v))nodes.push(v)
  }
  function route(to){
   if(clear(p,to))return [to]
   let map=[p,to,...nodes],dist=map.map(()=>Infinity),via=[],used=[];dist[0]=0
   while(true){
    let k=-1;map.forEach((_,j)=>{if(!used[j]&&dist[j]<(k<0?Infinity:dist[k]))k=j})
    if(k<0)return []
    if(k===1)break
    used[k]=true;map.forEach((v,j)=>{if(!used[j]&&dist[k]+D(map[k],v)<dist[j]&&clear(map[k],v)){dist[j]=dist[k]+D(map[k],v);via[j]=k}})
   }
   let r=[];for(let j=1;j>0;j=via[j])r.unshift(map[j]);return r
  }
  function close(){panel='';el('modal').innerHTML='';lastState='';keys.clear();modalKey='';cv.focus({preventScroll:true})}
  function dock(a){
   if(land)return
   pause();land=a;p=foot(a);face=6;mirror=false;trail=[];mark()
   if(!get('seen'+a.i)){set('seen'+a.i);let seed=4*a.i;give(seed,2);gain(0,3);say('初次登岛！'+crops6[seed]+'种子 × 2。点木牌建设码头。',4)}
   else say('抵达'+a.name+'，点击岛上物件步行前往。')
   tone(12);tone(19,.42,.045,.14)
  }
  function sail(){
   let a=land;if(!a)return
   pause();land=null;p=berth(a);face=3;mark();tone(14,.21);say('已离开'+a.name+'，按 M 查看海图。')
  }
  function cruise(a){
   close();if(land===a)return say('你已经在'+a.name+'上了。')
   if(land)sail();pause();nav=route(berth(a))
   if(!nav.length)return recover()
   auto=spots[a.i]
   say('驶往'+a.name+'。按方向键可以接管船舵。',2.3)
  }
  function recover(){pause();let a=isle();p=berth(a);centre();say('已回到'+a.name+'泊位。')}
  function walkTo(a){
   if(!a||!land)return
   pause();let u=a.kind==='exit'?foot(land):pt(a.x+(a.x>p.x?-49:49),a.y+48)
   if(coast(u,land)>.92)u=pt(a.x-(a.x-land.x)*.09,a.y-(a.y-land.y)*.10)
   nav=[u];auto=a
  }
  function give(i,n=1){
   let k=crops.length>=144?132+i:[38,4,7,8,5,25,15,36,31,39,11,47][i]
   S.seeds[k]=(S.seeds[k]||0)+n
   set('native'+i)
  }
  function burst(x,y,bright=false){
   for(let j=0;j<(bright?44:18);j++){let a=Math.random()*twopi,s=36+Math.random()*131;particles.push({x,y,vx:cos(a)*s,vy:sin(a)*s-118,t:0,r:2+Math.random()*4,c:['#ffe886','#fff1bd','#fe9874','#bbefaa'][j%4]})}
   tone(bright?14:10);tone(bright?21:17,.24,.035,.11)
  }
  function canPick(a){return a.kind!=='plant'||a.j<9||built(a.a.i*3+(a.j===9?1:2))}
  function harvest(a){
   if(waiting(a))return say(a.n+'还需 '+waiting(a)+' 秒恢复。')
   if(!canPick(a))return say('先建好'+(a.j===9?a.a.light:a.a.shop)+'，才能采集'+a.n+'。')
   let text=''
   if(a.kind==='plant'){let n=1+Number(done(land)===3);give(a.type,n);text=a.n+'种子 × '+n}
   else if(a.kind==='float'){let k=a.key%2?0:1;lootMaterial(k,2);V().mat[3]++;text='漂流补给　'+mats[k]+' × 2，彩贝 × 1'}
   else{let k=a.type,n=k<2?4:2;lootMaterial(k,n);text=mats[k]+' × '+n}
   set('gather'+a.key,now()+(a.kind==='float'?85:45));inc('harvest');gain(0,2);burst(a.x,a.y-31);say('已收好　'+text);lastState=''
  }
  const prices=[[3,1,0,0,15],[1,3,1,1,30],[4,2,0,2,48]]
  const priceFor=i=>prices[i%3].map((x,k)=>x*(built(i)?2:1)+(k===4?floor(i/3)*11:0))
  const fits=a=>a.every((n,k)=>n<=(k===4?S.gold:V().mat[k]))
  const goodsOf=i=>i%3===0?'补给箱':i%3===1?'星砂':['彩贝','蜂蜜','晶石'][floor(i/3)]
  function produce(i,quiet=false){
   let n=units(i);if(!n)return
   let a=islands[floor(i/3)]
   if(i%3===0){V().mat[0]+=2*n;V().mat[1]+=n}
   if(i%3===1)V().mat[4]+=n
   if(i%3===2){if(a.i===1)change(15,n);else V().mat[a.mat]+=n;for(let j=0;j<n;j++)give(a.i*4+(get('batch'+i)+j)%4);inc('batch'+i,n)}
   set('since'+i,n===8?now():get('since'+i)+period(i)*n)
   if(!quiet){gain(0,n);close();say('收到'+(i%3===0?'原木 × '+(2*n)+'，石料 × '+n:goodsOf(i)+' × '+n+(i%3===2?'，本岛种子 × '+n:'')));burst(p.x,p.y-47)}
  }
  function build(i){
   let a=plots[floor(i/3)][i%3],lv=built(i),cost=priceFor(i)
   if(!land||land!==a.a||D(p,a)>182||lv>=2)return
   if(!fits(cost))return say('材料还不够。岛上可找原木、滩石、水晶和潮汐箱。')
   produce(i,true);cost.slice(0,4).forEach((v,k)=>V().mat[k]-=v)
   flag('seaBuilt'+i,1);if(lv)set('up'+i);set('since'+i,now())
   let id=4*land.i+1+i%3;give(id,2)
   gain(-cost[4],lv?14:10);close();mark();jump={x:a.x,y:a.y,id:i,t:time};burst(a.x,a.y-55,true)
   say(a.n+(lv?'已加固，生产速度翻倍。':'建成！')+'　'+crops6[id]+'种子 × 2',3.7)
  }
  function use(a){
   if(!a)return
   if(a.kind==='port')return cruise(a.a)
   if(a.kind==='exit')return sail()
   if(a.kind==='build')return menu('build',a.build)
   harvest(a)
  }
  function best(){
   if(!land)return near(p,spots)
   return near(p,ground(land).filter(a=>!waiting(a)))
  }
  function interact(){
   if(panel)return
   if(!land)return cruise(auto?.kind==='port'?auto.a:isle())
   let a=best();if(D(p,a)<146)use(a);else walkTo(a)
  }
  const berthTitle=['货运码头','引航灯塔','特产工坊']
  function menu(k,i=0){
   pause();panel=k;arg=i;el('toast').classList.remove('show')
   let heading='',top='',content=''
   if(k==='map'){
    heading='潮汐海图';top='三岛航线　·　已建成 '+all()+' / 9 项'
    content='<div class="s6chart"><canvas id="s6atlas" width="896" height="350"></canvas>'+islands.map((a,j)=>'<div style="left:'+a.x/W*100+'%;top:'+a.y/H*100+'%">'+btn('go',a.name+'　'+done(a)+'/3','s6dark',j)+'</div>').join('')+'</div><footer>'+islands.map((a,j)=>btn('go',(a===land?'已在':'前往')+a.name,j===i?'s6gold':'',j)).join('')+'</footer><small>选一座岛自动航行并登陆　·　按方向键接管　·　按住 Shift 加速</small>'
   }else if(k==='build'){
    let a=plots[floor(i/3)][i%3],lv=built(i),cost=priceFor(i),b=land,rate=period(i),n=units(i)
    heading=a.n+'　'+['待建设','已建成','已加固'][lv];top=b.name+'　·　'+berthTitle[i%3]
    let detail=i%3===0?'打通货运后，每次出海航速提升 10%，每批收取 2 份原木和 1 份石料。':i%3===1?'塔灯会在海面扫出一束光，开放第三种岛植采集，每批还可领 1 份星砂。':'每批产出 1 份'+goodsOf(i)+'和 1 袋本岛种子，依次轮换四种作物。开放第四种岛植。'
    content='<div class="s6project"><canvas id="s6preview" width="220" height="214"></canvas><div><p>'+detail+'</p><b>每 '+rate+' 秒一批　·　离线最多积存 8 批</b><p>'+(lv?'已积存 '+n+' 批　'+(n<8?'下批还需 '+left(i)+' 秒':'仓库已满'):'建成后可领 '+crops6[4*b.i+1+i%3]+'种子 × 2')+'</p></div></div>'+(lv<2?'<div class="s6bill">'+cost.map((v,j)=>v?'<div class="'+((j===4?S.gold:V().mat[j])<v?'lack':'')+'">'+(j===4?'松果币':mats[j])+' '+(j===4?S.gold:V().mat[j])+' / '+v+'</div>':'').join('')+'</div>':'')+'<footer>'+(lv?btn('produce',n?'收取 '+n+' 批':'查看生产',n?'s6gold':'',i):'')+(lv<2?btn('build',lv?'加固提速':'投入材料建设',fits(cost)?'s6gold':'',i):'')+'</footer>'
    modalKey=now()
   }else if(k==='plan'){
    let a=islands[i];heading=a.name+'　·　开发手记';top=a.desc
    content='<div class="s6cards">'+plots[i].slice(0,3).map((s,j)=>btn('goto','<canvas width="129" height="108" class="s6house"></canvas><b>'+s.n+'</b><small>'+(built(s.build)?['','已建成','已加固'][built(s.build)]+'　'+units(s.build)+' 批待领':'待建设')+'</small>','',j)).join('')+'</div><div class="s6flora">'+crops6.slice(i*4,i*4+4).map((n,j)=>btn('goto',cropArt(4*i+j,41)+'<span>'+n+'<small>'+(get('native'+4*i+j)?'已收集':j<2?'可采集':j===2?'修复灯塔':'建立工坊')+'</small></span>','',j+7)).join('')+'</div><footer>'+btn('map','切换岛屿')+(land===a?btn('gather','找建材','s6gold'):btn('go','自动靠岸','s6gold',i))+'</footer>'
   }else{
    heading='航海备忘录';top='潮汐群岛　·　船长豆沙'
    content='<div class="s6project">'+stamp5(14,173,192)+'<div><p><b>掌舵</b>　点击海面或方向键移动，按住 Shift 加速。按 M 打开海图。点岛屿或按 E 自动绕岛、靠岸。</p><p><b>登陆</b>　每座岛有原木、滩石、水晶和潮汐箱。点物件自动走近采集，45 秒后再生。</p><p><b>建设</b>　点木牌投入仓库的材料，建好后再点建筑收取产物或加固。三项全部建成，岛植采集翻倍。</p></div></div><footer>'+btn('close','知道了','s6gold')+'</footer>'
   }
   el('modal').innerHTML='<section role="dialog" aria-label="'+heading+'" class="s6sheet s6'+k+'"><header><div><small>'+top+'</small><h2>'+heading+'</h2></div>'+btn('close','×','s6x')+'</header>'+content+'</section>'
   if(k==='map')chart($('s6atlas'),true)
   if(k==='plan')root.querySelectorAll('.s6house').forEach((c,j)=>stampArt(c.getContext('2d'),plots[i][j].id,65,107,105))
   if(k==='build')stampArt($('s6preview').getContext('2d'),plots[floor(i/3)][i%3].id,110,208,190)
  }
  function choose(t,i){
   if(t==='close')return close()
   if(t==='exit')return hide()
   if(t==='use')return interact()
   if(t==='sail')return walkTo(ground(land)[11])
   if(t==='go')return cruise(islands[i])
   if(t==='build')return build(i)
   if(t==='produce')return units(i)?produce(i):menu('build',i)
   if(t==='goto'){
    if(!land||land.i!==arg)return cruise(islands[arg])
    close();walkTo(ground(land)[i]);return
   }
   if(t==='gather'){
    if(!land)return
    let a=near(p,ground(land).filter(v=>v.kind==='resource'&&!waiting(v)));if(!a)return say('附近的材料采完了，稍后再来。')
    close();return walkTo(a)
   }
   if(t==='jump')return walkTo(ground(land)[i])
   menu(t,isle().i)
  }
  function hud(){
   let a=isle(),focus=best(),next=auto?.kind==='port'?auto.a:null,id=[a.i,land?.i,focus?.key,Number(D(p,focus)<152),next?.i,auto?.key,all(),S.gold,...V().mat,...[0,1,2].map(k=>built(a.i*3+k))].join('/')
   if(lastState===id)return;lastState=id
   el('head').innerHTML='<div class="s6badge">'+stamp5(26,54,52)+'<div><b>潮汐群岛</b><small>'+a.name+(land?'　·　步行':'　·　近海')+'</small></div></div><div class="s6stock">'+stamp5(31,28,28)+S.gold+'　原木 '+V().mat[0]+'　石料 '+V().mat[1]+'　晶石 '+V().mat[2]+'　彩贝 '+V().mat[3]+'</div>'+btn('help','玩法','s6dark')+btn('exit','返回原野','s6dark')
   el('quick').innerHTML=btn('map',stamp5(18,41,40)+'海图','s6icon')+btn('plan',stamp5(29,39,39)+'开发','s6icon')+(land?btn('sail',stamp5(26,40,41)+'回船','s6icon'):'')
   let title=auto?'前往'+auto.n:land?(D(p,focus)<152?focus.n:a.name+'　开发 '+done(a)+' / 3'):a.name+'　·　'+done(a)+' / 3 项建设'
   el('guide').innerHTML=btn('map','<canvas id="s6mini" width="344" height="206"></canvas><small>海图　M</small>','s6mini')+'<div class="s6helm"><div><b>'+title+'</b><small>'+(land?'点击物件调查　·　Shift 奔跑':'点击海面或 WASD 掌舵　·　Shift 加速')+'</small></div>'+btn('use',land?'调查　E':'靠岸　E','s6gold')+'</div>'
  }
  function stampArt(c,k,x,y,h,flip=false,r=0){
   let a=img(k);if(!a[0]?.naturalWidth)return
   let w=h*a[3]/a[4];c.save();c.translate(x,y);c.rotate(r);if(flip)c.scale(-1,1);c.drawImage(...a,-w/2,-h,w,h);c.restore()
  }
  function chart(c,large){
   if(!c)return
   let b=c.getContext('2d'),w=c.width,h=c.height,X=w/W,Y=h/H
   b.fillStyle='#1c738b';b.fillRect(0,0,w,h)
   b.fillStyle='#a9fff229'
   for(let i=0;i<18;i++){b.fillRect(i*w/18,0,1,h);b.fillRect(0,i*h/10,w,1)}
   b.strokeStyle='#ffeec590';b.lineWidth=2;b.setLineDash([6,6]);b.beginPath()
   for(let a of islands)b.lineTo(a.x*X,a.y*Y)
   b.closePath();b.stroke();b.setLineDash([])
   for(let a of islands){
    blob(b,a.x*X,a.y*Y,rx*X,ry*Y,a.sand);blob(b,a.x*X,a.y*Y,rx*X*.85,ry*Y*.8,a.base)
    if(large)stampArt(b,a.art,a.x*X,a.y*Y-4,63)
   }
   for(let q of loot)if(!waiting(q))blob(b,q.x*X,q.y*Y,large?3:2,large?3:2,'#ffe78c')
   blob(b,p.x*X,p.y*Y,10,10,'#fffbe2');blob(b,p.x*X,p.y*Y,7,7,'#fb603c')
  }
  const visible=(q,m=200)=>q.x>cam.x-m&&q.x<cam.x+1200+m&&q.y>cam.y-63&&q.y<cam.y+700+m
  function sea(){
   let bg=pic6(43)
   if(!waterMat&&bg.naturalWidth){
    let c=document.createElement('canvas');c.width=868;c.height=704
    let b=c.getContext('2d')
    for(let i of [-1,1])for(let j of [-1,1]){b.save();b.translate(434,352);b.scale(i,j);b.drawImage(bg,195,286,382,300,0,0,434,352);b.restore()}
    waterMat=g.createPattern(c,'repeat')
   }
   let gr=g.createLinearGradient(0,0,0,H)
   gr.addColorStop(0,'#334e86');gr.addColorStop(.55,'#006998');gr.addColorStop(1,'#008495')
   g.fillStyle=gr;g.fillRect(cam.x,cam.y,1200,700)
   if(waterMat){g.save();g.translate(sin(time*.51)*12,cos(time*.92)*6);g.globalAlpha=.52;g.fillStyle=waterMat;g.fillRect(cam.x-20,cam.y-20,1240,740);g.restore()}
   for(let i=floor(cam.x/80);i<cam.x/80+16;i++)for(let j=floor(cam.y/51);j<cam.y/51+15;j++){
    let h=noise(i,j),t=time*1.7+29*h,x=80*i+h*76+sin(t*.84)*13,y=51*j+noise(j,i)*47+cos(t)*5,r=9+6*cos(t)
    blob(g,x,y,r*1.4,1.6,'#d3feff52',sin(t)*.1)
    if(cos(t)>.42){let d=5*((cos(t)-.42)/.58);blob(g,x+10,y+3,d*1.3,.95,'#fff');blob(g,x+10,y+3,1,d,'#fff')}
   }
   for(let q of wind)if(visible(q)){
    g.globalAlpha=.28
    for(let j=0;j<4;j++)stampArt(g,310+q.id,q.x+q.dir*(sin(time*.55+q.x)*100-j*36),q.y+sin(j*5+time)*22,26+8*cos(j),q.dir<0)
    g.globalAlpha=1
   }
  }
  function shore(a){
   let x=a.x,y=a.y
   function bank(k,color,offset=0){
    g.fillStyle=color;g.beginPath()
    for(let j=0;j<=164;j++){
     let t=twopi*j/164,u=k*(1+.026*sin(t*9+a.i)+.012*cos(t*19)+.007*cos(t*33))
     g.lineTo(x+cos(t)*rx*u,y+sin(t)*ry*u+offset)
    }
    g.closePath();g.fill()
   }
   bank(1.29,'#0cdac322');bank(1.21,'#36dbc844');bank(1.13,'#63f0cc51')
   bank(1.063+sin(time*1.8)*.012,'#edfffb80');bank(1.055+sin(time*1.8)*.011,'#60d8d3')
   bank(1.032,'#e4fff4');bank(1.017,'#d6b67a',4);bank(1,a.sand)
   bank(.886,'#b68e55',13);bank(.884,'#638844',7);bank(.889,a.base)
   grass=grass||mat5(g,35,512)
   if(grass){g.globalAlpha=a.i===2?.24:.54;bank(.88,grass);g.globalAlpha=1}
   let r=rng(2718+a.i)
   for(let j=0;j<540;j++){
    let t=r()*twopi,d=.9+r()*.083
    blob(g,x+cos(t)*rx*d,y+sin(t)*ry*d,r()*6+1,r()*3+1,j%2?'#fffbe778':'#a9755249')
   }
   g.lineCap='round'
   for(let b of ground(a)){
    if(b.kind==='plant')continue
    g.beginPath();g.moveTo(x,y+66);g.quadraticCurveTo(x+(b.x-x)*.6,y+(b.y-y)*.96,b.x,b.y)
    g.lineWidth=b.kind==='build'?66:43;g.strokeStyle='#af804838';g.stroke();g.lineWidth-=6;g.strokeStyle=a.i===2?'#e5f1ef':'#efd294';g.stroke()
    g.lineWidth=2;g.setLineDash([2,17]);g.strokeStyle='#ebad65';g.stroke();g.setLineDash([])
   }
   blob(g,x,y+66,93,62,'#b6935f');blob(g,x,y+62,93,62,a.i===2?'#e5f1ef':'#efd294')
   for(let j=0;j<16;j++)blob(g,x+78*cos(j*twopi/16),y+62+50*sin(j*twopi/16),10,6,'#fff6d395')
   for(let j=0;j<16;j++){
    let t=twopi*j/16,rr=j%2?53:22
    g.beginPath();g.moveTo(x,y+62);g.lineTo(x+rr*cos(t-.32),y+62+rr*.67*sin(t-.32));g.lineTo(x+rr*cos(t),y+62+rr*.67*sin(t));g.fillStyle='#b37237a1';g.fill()
   }
   blob(g,x,y+62,7,5,'#fff1b3')
   let lv=built(a.i*3),z=y+ry-71,w=lv?131:91
   g.fillStyle='#00374f4d';g.fillRect(x-w/2+5,z+14,w,156)
   for(let j=0;j<13;j++){
    g.fillStyle='#7d4023';g.fillRect(x-w/2,z+j*12,w,13);g.fillStyle=j%2?'#ce8b4c':'#e5a45e';g.fillRect(x-w/2,z+j*12,w,10)
    for(let m=0;m<3;m++){g.fillStyle='#90441d7d';g.fillRect(x+(r()-.55)*w*.82,z+j*12+2+r()*7,4+r()*19,1)}
    for(let d of [-1,1])blob(g,x+d*(w/2-10),z+j*12+5,1.9,1.5,'#5d301c')
    if(j%4===0)for(let d of [-1,1]){let x1=x+w*d/2;g.fillStyle='#783c1c';g.fillRect(x1-7,z+12*j-12,14,22);blob(g,x1,z+12*j-12,7,4,'#ffcf91')}
   }
   for(let d of [-1,1])for(let j=0;j<3;j++){
    let u=x+w*d/2,v=z+48*j-8
    g.beginPath();g.moveTo(u,v);g.quadraticCurveTo(u+14*d,v+24,u,v+48);g.strokeStyle='#82491c';g.lineWidth=5;g.stroke();g.strokeStyle='#f6d09b';g.lineWidth=2;g.stroke()
   }
   if(lv)for(let d of [-1,1])stampArt(g,30,x+d*68,z+76,99,d===1)
   if(built(a.i*3+1)){
    let q=ground(a)[1],t=time*.87
    g.save();g.translate(q.x,q.y-201);g.rotate(t);let beam=g.createLinearGradient(0,0,840,0)
    beam.addColorStop(0,'#ffff96a9');beam.addColorStop(1,'#fffcad00');g.fillStyle=beam;g.beginPath();g.moveTo(0,0);g.lineTo(840,-154);g.lineTo(840,154);g.fill();g.restore()
   }
  }
  function label(x,y,s,hot=false){
   g.font='bold 16px sans-serif';g.textAlign='center';g.textBaseline='middle'
   let w=g.measureText(s).width+24
   g.beginPath();g.roundRect(x-w/2,y-16,w,32,13);g.fillStyle=hot?'#fff3bf':'#164850eb';g.fill();g.lineWidth=2;g.strokeStyle=hot?'#a45b23':'#ffdf98';g.stroke()
   g.fillStyle=hot?'#773b20':'#fffada';g.fillText(s,x,y+1)
  }
  function boat(q){
   let x=q.x,y=q.y
   blob(g,x,y+10,78,16,'#05465a55')
   for(let j=0;j<4;j++){
    let w=((time*.55+j/4)%1)
    g.strokeStyle='rgba(218,255,255,'+(.73-w*.7)+')';g.lineWidth=3;g.beginPath();g.ellipse(x,y+4,55+54*w,9+25*w,0,0,twopi);g.stroke()
   }
   stampArt(g,37,x,y+13+sin(time*2.2)*4,138,mirror,sin(time*2.2)*.045)
  }
  function draw(){
   centre();g.setTransform(ratio,0,0,ratio,0,0);g.translate(-cam.x,-cam.y);hitAreas=[];sea()
   let items=[],tags=[]
   for(let a of islands)if(abs(cam.x+600-a.x)<1910&&abs(cam.y+350-a.y)<1200){
    shore(a)
    if(!land){let spot=spots[a.i];if(visible(spot)){tags.push(()=>label(spot.x,spot.y-156,'靠岸　'+a.name,true));hitAreas.push({...spot,y:spot.y-64,w:189,h:232,link:spot})}}
    for(let q of ground(a))if(visible(q,320)&&(land||q.kind!=='exit'))items.push(q)
   }
   for(let q of features)if(visible(q,262))items.push(q)
   for(let q of loot)if(visible(q)&&!waiting(q))items.push(q)
   if(nav.length){
    g.lineWidth=4;g.setLineDash([3,14]);g.strokeStyle='#fff9caca';g.beginPath();g.moveTo(p.x,p.y)
    for(let q of nav)g.lineTo(q.x,q.y);g.stroke();g.setLineDash([])
   }
   for(let q of trail){
    let t=time-q.t;blob(g,q.x+q.dx*t,q.y+q.dy*t,4+t*10,1+t*3,'rgba(223,255,255,'+(.8-t*.75)+')')
   }
   items.push({...p,hero:true});if(land)items.push({...berth(land),moored:true})
   items.sort((a,b)=>a.y-b.y)
   for(let q of items){
    let x=q.x,y=q.y,h=q.h
    if(q.moored||q.hero&&!land){boat(q);continue}
    if(q.hero){blob(g,x,y,30,9,'#413d263c');stampArt(g,200+face+(walk?[0,1,0,2][floor(step)%4]:0),x,y+4-abs(sin(step*1.57))*4,112,mirror);continue}
    if(!q.kind){if(land&&y>p.y&&y-p.y<h&&abs(x-p.x)<h*.5)g.globalAlpha=.29;blob(g,x,y,h*.29,h*.067,'#3d440f38');stampArt(g,q.k,x,y,h,q.flip,sin(time*1.7+x)*.015);g.globalAlpha=1;continue}
    let b=q.kind==='build',lv=b?built(q.build):0,plank=b&&!lv,float=q.kind==='float',wait=waiting(q),active=hover===q||auto===q||D(q,p)<151,locked=!canPick(q)
    if(wait)g.globalAlpha=.38;else if(land&&y>p.y&&y-p.y<h+15&&abs(x-p.x)<h*.47)g.globalAlpha=.51
    if(float)y+=sin(time*2.9+x)*5
    if(plank){
     blob(g,x,y,99,33,'#81543843');blob(g,x,y-6,93,31,'#fad392')
     stampArt(g,28,x-56,y-2,46);stampArt(g,27,x+69,y+13,48);h=106
    }
    if(lv===2){h*=1.07;for(let d of [-1,1])stampArt(g,30,x+88*d,y+13,81)}
    if(b&&jump?.id===q.build&&time-jump.t<.7)h*=1-.41*Math.cos((time-jump.t)*14)*Math.exp(-(time-jump.t)*5)
    blob(g,x,y,h*.33,h*.063,'#4637153b')
    stampArt(g,plank?31:float?306:q.kind==='plant'&&crops.length>=144?532+q.type:q.id,x,y+4,h,false,float?sin(time*2)*.067:0)
    g.globalAlpha=1
    if((land===q.a||float&&!land)){
     let name=b?(lv?(units(q.build)?'可收取 · ':''):'建设 · ')+q.n:wait?wait+' 秒':locked?'待解锁 · '+q.n:q.n
     let yy=y-h-19+sin(x+time*2)*3
     if((b||active||float||q.kind==='exit'||(!wait&&!locked))&&!(abs(x-p.x)<91&&yy>p.y-131&&yy<p.y+14))tags.push(()=>label(x,yy,name,active||plank||b&&units(q.build)>0))
     if(!wait&&!b&&q.kind!=='exit'&&!locked){let r=6+3*sin(time*4+x);blob(g,x+25,y-h+6,r,1.6,'#fffdd7');blob(g,x+25,y-h+6,1.5,r,'#fffdd7')}
     hitAreas.push({x,y:y-h/2-13,w:b?190:112,h:h+56,link:q})
    }
   }
   for(let tag of tags)tag()
   for(let q of particles){g.globalAlpha=1-q.t;blob(g,q.x+q.vx*q.t,q.y+q.vy*q.t+169*q.t*q.t,q.r,q.r*.59,q.c,q.t*10)}g.globalAlpha=1
   if(cam.y<1680){
    for(let j=0;j<70;j++)blob(g,cam.x+(noise(j,51)*1200+time*9)%1200,cam.y+(noise(12,j)*700+time*31)%700,2,2,'#fffdf0ad')
   }
   hud();chart($('s6mini'))
  }
  function move(dt){
   let key=(a,b)=>Number(keys.has(a)||keys.has(b)),dx=key('d','arrowright')-key('a','arrowleft'),dy=key('s','arrowdown')-key('w','arrowup'),m=hypot(dx,dy)
   let target=nav[0],d=target?D(p,target):0,top=land?285:488*(1+.1*islands.filter(v=>built(v.i*3)).length)
   if(keys.has('shift'))top*=1.65
   if(m){nav=[];auto=null;target=null;dx/=m;dy/=m}
   if(target){
    let r=Math.min(d/dt,land?435:auto?.kind==='port'?top*2.32:top)
    vx=(target.x-p.x)*r/(d||1);vy=(target.y-p.y)*r/(d||1)
   }else{
    let t=1-Math.exp(-(land?28:7.5)*dt)
    vx+=(dx*top-vx)*t;vy+=(dy*top-vy)*t
   }
   let speed=hypot(vx,vy)
   walk=speed>15
   if(walk){
    if(land){step+=dt*Math.min(16,speed*.042);face=abs(vx)>abs(vy)*.83?3:vy>0?0:6;mirror=face===3&&vx>0}
    else if(abs(vx)>10)mirror=vx>0
    if(!land&&time-lastWave>.015){
     lastWave=time
     for(let i of [-1,1])for(let j=0;j<2;j++)trail.push({x:p.x-vx/speed*22+Math.random()*24-12,y:p.y+4-vy/speed*15+Math.random()*11,dx:-vy/speed*i*(60+14*j),dy:vx/speed*i*(46+9*j),t:time})
    }
   }
   p=bound(pt(p.x+dt*vx,p.y+dt*vy))
   if(land){
    let r=coast(p,land)
    if(r>.944)p=pt(land.x+(p.x-land.x)*.944/r,land.y+(p.y-land.y)*.944/r)
   }else if(!target){
    for(let a of islands){
     let r=coast(p,a)
     if(r<1.06){
      p=pt(a.x+(p.x-a.x)*1.061/r,a.y+(p.y-a.y)*1.061/r)
      if(time>wake){say('已到岸边，按 E 停船登陆。',1.6);wake=time+3}
     }
    }
   }
   if(target&&D(p,target)<1.3){
    nav.shift()
    if(!nav.length){let a=auto;auto=null;vx=vy=0;if(a?.kind==='port')dock(a.a);else if(a)use(a)}
   }
   if(!land)for(let q of loot)if(!waiting(q)&&D(p,q)<70&&q!==auto)harvest(q)
   trail=trail.filter(t=>time-t.t<1)
   particles=particles.filter(q=>(q.t+=dt)<1)
  }
  const locate=e=>{let r=cv.getBoundingClientRect();return pt(cam.x+(e.clientX-r.left)*1200/r.width,cam.y+(e.clientY-r.top)*700/r.height)}
  function hit(q){return near(q,hitAreas.filter(h=>abs(q.x-h.x)<h.w/2&&abs(q.y-h.y)<h.h/2))?.link}
  cv.addEventListener('pointermove',e=>{hover=hit(locate(e));cv.style.cursor=hover?'pointer':'crosshair'})
  cv.addEventListener('pointerdown',e=>{
   if(panel||e.button!==0)return
   let q=bound(locate(e)),a=hit(q);pause()
   if(land){
    if(a)return walkTo(a)
    let d=coast(q,land)
    if(d>1&&D(q,berth(land))<215)return walkTo(ground(land)[11])
    nav=[d<.93?q:pt(land.x+(q.x-land.x)*.93/d,land.y+(q.y-land.y)*.93/d)]
   }else{
    if(a?.kind==='port')return cruise(a.a)
    for(let k of islands)if(coast(q,k)<1.07)return cruise(k)
    nav=route(a||q);auto=nav.length?a:null
   }
  })
  root.addEventListener('click',e=>{
   let b=e.target.closest('[data-atsea]')
   if(b)choose(b.dataset.atsea,+b.dataset.val)
   else if(e.target===el('modal'))close()
  })
  function handle(e){
   let k=e.key.toLowerCase()
   if(!['escape','e','m','b','w','a','s','d','shift','arrowleft','arrowup','arrowright','arrowdown',' '].includes(k)||e.metaKey||e.ctrlKey)return
   e.preventDefault();e.stopImmediatePropagation()
   if(e.type==='keyup')return keys.delete(k)
   if(e.repeat)return
   if(k==='escape')return panel?close():hide()
   if(k==='m'||k==='b'){let a=k==='m'?'map':'plan';return panel===a?close():menu(a,isle().i)}
   if(panel)return
   if(k==='e'||k===' ')return interact()
   keys.add(k)
  }
  function frame(t){
   if(stop)return
   let dt=clamp((t-prev)/1000,.001,.05);prev=t;time+=dt
   if(time>until)el('toast').classList.remove('show')
   if(!panel){move(dt);draw()}
   else if(panel==='build'&&built(arg)&&modalKey!==now()&&time>until){
    modalKey=now()
    let n=units(arg),tip=root.querySelector('.s6project p:last-child'),button=root.querySelector('[data-atsea=produce]')
    if(tip)tip.textContent='已积存 '+n+' 批　'+(n<8?'下批还需 '+left(arg)+' 秒':'仓库已满')
    if(n&&button){button.textContent='收取 '+n+' 批';button.classList.add('s6gold')}
   }
   frameId=requestAnimationFrame(frame)
  }
  addEventListener('keydown',handle,true);addEventListener('keyup',handle,true);addEventListener('blur',pause);addEventListener('pagehide',mark)
  cleanup=()=>{stop=true;cancelAnimationFrame(frameId);removeEventListener('keydown',handle,true);removeEventListener('keyup',handle,true);removeEventListener('blur',pause);removeEventListener('pagehide',mark);mark();if(clean)clean()}
  frameId=requestAnimationFrame(frame)
 }
 return {open}
})()
