// 三岛外野。海岸、河道、路网、碰撞、测绘和导航共享同一套地面坐标。
const island6=(()=>{
 const themes=[
 {base:'#97c759',field:'#d6ed87',sea:'#5daaca',deep:'#337e92',accent:'#2b5944',grove:[18,25,20,18,19],house:[5,237,9,236,3,12,16,17,6,10],title:'春茶要趁早',stations:['茶山集市','井台取水','南坡育苗','风车晒青','古树采香','水碾封茶','草顶客栈','落樱藤架','山下食堂','日出木屋'],detail:['挑一桶甘泉，送往南坡。','新苗喝饱了水，带着最先冒出的嫩芽去风车。','风把嫩叶吹得卷起了边。该去古树下采花了。','一束花香拢进茶篓。交给水碾旁的师傅吧。','茶砖封好了！以后山路上的茶园会多产一份。'],secret:['半张茶谱','老树的年轮','失落的茶筒'],clues:['风车以北，崖边的茶花丛','古树东北的林间空地','井台西南的海岬']},
 {base:'#4c5fa0',field:'#9374c1',sea:'#50609e',deep:'#192c60',accent:'#38325e',grove:[24,21,24,22,40],house:[11,40,13,42,41,11,4,239,3,8],title:'点亮五角星',stations:['星屿集市','引星水晶','北斗矿场','月桂蘑屋','镜面星门','日晷台','落雪营地','山顶风车','树巢书库','星屑喷泉'],detail:['冰凉的石头亮起第一束光。去矿场找它的另一半。','两枚镜片严丝合缝，去蘑屋请星匠装框。','星镜装好了。再去星门对准夜空的缺口。','五个角只差最后一个。把光送回日晷台。','失散的星星连成一线。岛上的晶簇多产一份流光石。'],secret:['月相残页','陨星碎屑','星砂罗盘'],clues:['蘑屋西北的紫杉林','东岸星门朝北的断崖','环岛西南角的雪地']},
 {base:'#d79853',field:'#ffdc88',sea:'#4cabb2',deep:'#1d7189',accent:'#6f372a',grove:[26,26,19,23,26],house:[36,12,37,4,36,14,234,9,2,34],title:'最后一盏灯',stations:['枫港集市','水车锯木','西湾船坞','北崖添油','东岸装灯','海角灯塔','红叶驿馆','风向磨坊','海风邮所','渔获集散'],detail:['锯好了浮标用的木片，送去西湾拼好。','木筏已经栓好。还得去北崖取一罐灯油。','装满灯油的铜壶压弯了扁担，朝东岸出发吧。','沿着灯火的方向走，灯塔只差这一盏了。','灯塔发出了回港信号。潮水将送来更多枫心木。'],secret:['航线草稿','铜壳船钟','旧日海图'],clues:['北崖往西，临水的林子','东岸向北的枫叶林','西南角岬湾的椰树下']}]
 const size=25,nx=240,ny=200,w=nx*size,h=ny*size,cell=(x,y)=>floor(x/size)+nx*floor(y/size),point=j=>pt((j%nx+.5)*size,(floor(j/nx)+.5)*size)
 const open=(i=0)=>{
  if(!sk('arr'+i))return guideSky(i)
  const b=themes[i],p=ports[i],get=k=>sk('range'+i+k),set=(k,v=1)=>setSK('range'+i+k,v),rng1=rng(4241+i*6543),pick1=l=>l[floor(rng1()*l.length)],stage=()=>Math.min(get('q'),5)
  const z=(x,y)=>y*.78+48*sin(y*.003+x*.001+i)*cos(x*.003)+35*sin(x*.004+y*.001)-[128,200,46][i]*exp2((x-1600-i*750)/1000,(y-1240)/1000)
  const unz=(x,v)=>{let y=v/.78;for(let k=0;k<7;k++)y+=(v-z(x,y))/.78;return y}
  const river=y=>[2950+342*sin(.0024*y+.4)+126*sin(.005*y),3140+522*cos(y*.0018+1.6),2860+462*sin(.002*y+1.5)-.08*(y-2100)][i],widthAt=y=>[104+32*sin(y*.005),152+48*cos(.004*y),93+169*(y/h)**2][i]
  let cross=[[1160,2470,3880],[1370,2700,3700],[910,2260,3650]][i]
  let outline=new Path2D()
  for(let n=0;n<361;n++){let t=n*PI/180,r=1+.028*sin(9*t+i*6)+.017*sin(19*t-i)+.012*cos(27*t+i),v=x=>Math.sign(x)*abs(x)**.54*r,x=3000+2680*v(cos(t)),y=2500+2220*v(sin(t));outline.lineTo(x,z(x,y))}outline.closePath()
  let sites=[[1950,2570],[1270,3280],[895,2000],[2030,980],[4130,1060],[4880,2720],[1890,4090],[4210,3860],[4010,2210],[5060,1600]].map(([x,y],j)=>({j,x:x+(j?sin(i*j)*156:0),y:y+(j?sin(i*3+j)*107:0),kind:'site',name:b.stations[j]}))
  const secrets=[[1320,710],[4820,850],[965,3940]].map(([x,y],j)=>({j,x,y,kind:'secret',name:b.secret[j]}))
  let sprites=[],collect=[],hot=[...sites,...secrets],streets=[],waters=new Path2D(),bridges=[]
  // 四个独立工址，沿用庄园的仓储、货币及本岛的采集/修缮记录。
  const worksPlan=[
   [['茶香花房',5,-1,'育苗的花床连着雾化水管。收集茶籽壳，沤成给菜园的肥料。'],['蜜蕊风坊',16,-2,'山风吹动叶片，把粮食和野花磨成农庄的饲料。'],['溪岸漂木场',12,0,'水轮卷起轻木，送往庄园搭建房屋和桥梁。'],['春茶织坊',7,5,'山里的染坊用茶汁给生丝上色，留下一点嫩叶的清香。']],
   [['星屑工坊',42,4,'收拢落在蘑菇伞上的银光，等露水干了，筛出星砂。'],['折光晶窑',13,2,'棱镜追着光束转动，窑里的晶石慢慢长成六角形。'],['月影石坊',37,1,'月轮把采出的青石磨得平整，石料能用来修桥。'],['天穹育种塔',11,-1,'星弦用镜片把夜光投进苗床。枯叶在这里变成了肥料。']],
   [['港湾集货栈',34,3,'海边的渔船靠岸，卸下一筐筐彩贝，留给工匠挑选。'],['枫糖风房',9,-2,'叶片推动谷仓里的打谷锤，压制带着枫糖香的饲料。'],['潮汐木场',12,0,'潮水轻轻推着轮轴转动，刨好一批又一批的木料。'],['海风染织所',38,5,'港口的彩带随潮风晾干，纺出的丝线用来缝制新衣。']]
  ][i]
  const flowerNames=['山茶花','风信子','栀子花','绣球花','铃兰','金盏花','睡莲','蝴蝶兰','天堂鸟','紫藤','彼岸花','月见草']
  const works=[[1500,2795],[1650,1620],[round(river(3160)-widthAt(3160)-306),3260],[4590,1780]].map(([x,y],j)=>{
   let [name,art,item,story]=worksPlan[j],index=i*4+j
   return {j,index,x,y,name,art,item,story,kind:'works',flower:flowerNames[index],seed:120+index,crop:[0,5,2,1][j],
    yieldName:item>=0?mats[item]:item===-1?'肥料':'饲料',color:['#b75543','#6658a5','#c87932'][i]}
  })
  const readW=(a,s)=>get('works'+a.j+s),setW=(a,s,n)=>set('works'+a.j+s,n)
  const levelW=a=>Math.min(3,readW(a,'level')),capacityW=a=>2+levelW(a)*2
  const timerW=a=>readW(a,'until'),secsW=a=>seconds(timerW(a))
  const durationW=a=>[8,15,22][levelW(a)]||1,periodW=a=>[0,87,61,39][levelW(a)]*1000
  const stockW=a=>Math.min(capacityW(a),readW(a,'stock')+(levelW(a)>0&&!timerW(a)?Math.max(0,floor((Date.now()-readW(a,'since'))/periodW(a))):0))
  const seedOf=a=>crops[a.seed]&&S.seeds.length>a.seed?a.seed:8+a.j
  const production=a=>stockW(a)>0?'可取 '+stockW(a)+' 批':seconds(readW(a,'since')+periodW(a))+' 秒后出货'
  const phaseW=a=>timerW(a)?(levelW(a)?'加固中':'施工中')+' '+secsW(a)+' 秒':levelW(a)?'★'.repeat(levelW(a))+'　'+production(a):'可开工'
  const costW=a=>{let n=levelW(a)
   return [[14,1,1,0],[28,2,1,1],[34,2,2,1],[44,2,2,2]].map((r,j)=>[Math.max(10,r[0]+n*48-2*stage()),r[1]+n,r[2]+n,r[3]+n])[a.j]}
  const resourceW=a=>[S.gold,V().mat[0],V().mat[1],inventory(i)]
  const countW=()=>works.filter(levelW).length
  let selectedW=null,workTick=-1,celebrateW=[]
  function settleWorks(){
   let changes=[]
   for(let a of works){
    let since=timerW(a)
    if(!since||since>Date.now())continue
    let lvl=levelW(a)+1
    setW(a,'level',lvl);setW(a,'until',0);setW(a,'since',since)
    setW(a,'stock',Math.min(capacityW(a),readW(a,'stock')+1))
    flag('aeroBuilt'+a.index,1)
    incSK('rep',lvl===1?6:3);if(lvl===1)incSK('friend'+i)
    let seed=seedOf(a);S.seeds[seed]=(S.seeds[seed]||0)+2
    changes.push(a.name+' '+lvl+' 级　'+crops[seed][0]+'种子 +2')
    celebrateW.push({a,end:clock+2.3})
   }
   if(!changes.length)return
   gain(0,changes.length*9);refresh();tone(17,.3);tone(21,.3,.04,.13);tone(24,.45,.04,.26)
   if(mode==='i6Yard'&&selectedW)inspectW(selectedW)
   else if(mode==='i6Ledger')ledgerW()
   say(changes.length>1?changes.length+' 座工坊完工，花种已送回农场。':changes[0]+'　·　首批产物已备好',4.2)
  }
  function beginW(){
   let a=selectedW;if(!a||timerW(a)||levelW(a)>=3)return
   let [coin,wood,rock,local]=costW(a),cost=[coin,wood,rock,local],have=resourceW(a)
   let miss=cost.findIndex((n,k)=>n>have[k]);if(miss>=0)return say('还差 '+(cost[miss]-have[miss])+' '+['松果币','原木','石料',p.mat][miss])
   V().mat[0]-=wood;V().mat[1]-=rock;incSK('mat'+i,-local)
   setW(a,'stock',stockW(a));setW(a,'until',Date.now()+durationW(a)*1000)
   gain(-coin,2);close();tone(7,.11);say(a.name+(levelW(a)?' 开始加固':' 破土开工')+'　·　'+durationW(a)+' 秒后完成')
  }
  function takeW(){
   let a=selectedW;if(!a||timerW(a)||!levelW(a)||!stockW(a))return
   let k=stockW(a),num=k*(levelW(a)+(stage()===5?1:0)),batches=readW(a,'batches'),extra=floor((batches+k)/3)-floor(batches/3)
   let elapsed=Math.max(0,Date.now()-readW(a,'since'))
   setW(a,'since',Date.now()-(k>=capacityW(a)?0:elapsed%periodW(a)));setW(a,'stock',0);setW(a,'batches',batches+k)
   if(a.item>=0)V().mat[a.item]+=num;else L()[a.item===-1?'fert':'feed']+=num
   let seed=seedOf(a);if(extra)S.seeds[seed]=(S.seeds[seed]||0)+extra
   let tip=sk('lv'+i)?k:0;if(tip)incSK('mat'+i,tip)
   gain(0,k*2);close();say(a.yieldName+' +'+num+(extra?'　'+crops[seed][0]+'种子 +'+extra:'')+(tip?'　'+p.mat+' +'+tip:'')+'　已入库',3.6)
  }
  function assistW(){
   let a=selectedW;if(!a)return
   let id=gid(a.crop)
   if(!qty(id))return say('需要一份'+crops[a.crop][0]+'，可以从农场带来。')
   if(timerW(a)){
    change(id,-1);setW(a,'until',Date.now()-1);settleWorks()
   }else if(levelW(a)>0&&stockW(a)<capacityW(a)){
    change(id,-1);setW(a,'stock',readW(a,'stock')+1);save();inspectW(a);tone(10);say('送到一份'+crops[a.crop][0]+'，工坊多产了一批。')
   }
  }
  const workArt=a=>'<i style="'+cssSprite(a.art)+'"></i>'
  function ledgerW(){
   selectedW=null
   modal('i6Ledger',p.name+' · 岛屿开发',`<div class="i6Balance"><b>已建成 ${countW()} / 4</b><span>松果币 ${S.gold}</span><span>原木 ${V().mat[0]}</span><span>石料 ${V().mat[1]}</span><span>${p.mat} ${inventory(i)}</span></div><div class="i6Plots">${works.map(a=>button('plot'+a.j,`${workArt(a)}<b>${a.name}</b><small id="i6status${a.j}">${phaseW(a)}</small><em>${a.yieldName} · ${crops[seedOf(a)][0]}种子</em><span>步行前往　›</span>`)).join('')}</div><div class="i6Help"><span><b>本岛委托　${stage()} / 5</b>　每完成一步少付 2 币。五步全完成，每批产物再加一份。<br><b>${p.build}　${sk('lv'+i)} 级</b>　修好后，每批产物额外获得一份${p.mat}。</span>${button('i6Material','购买建材')}${button('map','全岛地图','lit')}</div>`)
  }
  function shopW(){
   modal('i6Store','渡口建材行',`<div class="i6Balance"><b>松果币 ${S.gold}</b><span>原木 ${V().mat[0]}</span><span>石料 ${V().mat[1]}</span></div><p>这里与庄园仓库相通。也可以在木场、矿洞采集建材，到岛上寻找发光的${p.mat}。</p><div class="i6BuildBtns">${button('i6Timber','5 原木 · 30 币')}${button('i6Stone','5 石料 · 35 币')}${button('lookW','采集'+p.mat)}${button('backW','返回','lit')}</div>`)
  }
  function buyW(k){
   let price=k?35:30;if(S.gold<price)return say('还差 '+(price-S.gold)+' 币。完成岛上委托可以赚取松果币。')
   V().mat[k]+=5;gain(-price);shopW();say(mats[k]+' +5　已入库')
  }
  function inspectW(a){
   selectedW=a
   let n=levelW(a),cost=costW(a),have=resourceW(a),building=!!timerW(a),yieldN=n+(stage()===5?1:0),seed=seedOf(a),need=cost.some((v,k)=>v>have[k])
   let resources=cost.map((v,k)=>v?'<span class="'+(v>have[k]?'missing':'')+'">'+['松果币','原木','石料',p.mat][k]+' '+have[k]+' / '+v+'</span>':'').join('')
   let desc=building?'木匠正在'+(n?'加固墙体':'搭建屋架')+'。完工后获得两袋'+crops[seed][0]+'种子，另有一批现货。':n?'每 '+periodW(a)/1000+' 秒产出 '+yieldN+' 份'+a.yieldName+'，最多储存 '+capacityW(a)+' 批。每收取三批另得一袋'+crops[seed][0]+'种子。':'建成后可离线生产'+a.yieldName+'，首批直接入库待领，另赠两袋'+crops[seed][0]+'种子。'
   modal('i6Yard',a.name+'　·　'+(n?'★'.repeat(n)+'☆'.repeat(3-n):'规划地'),`<div class="i6Dev"><div class="i6Sketch">${workArt(a)}<span id="i6Progress">${phaseW(a)}</span><div><i id="i6Meter"></i></div></div><article><small>${p.name}　·　第 ${a.j+1} 号工地</small><p>${a.story}</p><p>${desc}</p><small>累计收取 ${readW(a,'batches')} 批　·　${building?'加固和施工期间暂停生产':'原料和产出与庄园共用'}</small></article></div>${!building&&n<3?`<div class="i6Balance"><b>${n?'加固到 '+(n+1)+' 级':'开工用料'}</b>${resources}</div><small class="i6Benefit">${n?'加固后每批增产一份，容量增加两批。':'完成野外委托能降低造价，工坊也能在离岛后继续建造。'}</small>`:''}<div class="i6BuildBtns">${button('works','开发总览')}${!building&&n<3?button('i6Material',need?'补齐材料':'建材行'):''}${building||n&&stockW(a)<capacityW(a)?button('assistW',crops[a.crop][0]+' × 1　'+(building?'立即完工':'加产一批')):''}${!building&&n<3?button('beginW',(n?'开始加固':'开工建造')+' · '+durationW(a)+' 秒','lit'):''}${n&&!building?button('takeW','收取产物','lit'):''}</div>`)
   syncWorkUI()
  }
  function syncWorkUI(){
   if(mode==='i6Ledger'){for(let a of works)$('i6status'+a.j).textContent=phaseW(a)}
   if(mode==='i6Yard'&&selectedW){
    let a=selectedW,n=levelW(a),s=timerW(a)
    $('i6Progress').textContent=phaseW(a)
    let meter=s?1-(s-Date.now())/(durationW(a)*1000):!n?0:stockW(a)>=capacityW(a)?1:(Date.now()-readW(a,'since'))%periodW(a)/periodW(a)
    $('i6Meter').style.width=clamp(meter,0,1)*100+'%'
    const take=pane.querySelector('[data-i6=takeW]');if(take){take.disabled=stockW(a)===0;take.textContent=stockW(a)?'收取 '+stockW(a)+' 批':'生产中'}
    let aid=pane.querySelector('[data-i6=assistW]');if(aid&&!s)aid.disabled=stockW(a)>=capacityW(a)
   }
   let n=works.filter(a=>levelW(a)&&!timerW(a)&&stockW(a)).length,sign=root.querySelector('header [data-i6=works]')
   if(sign)sign.textContent=n?'开发 · '+n+' 处可收':'岛屿开发　B'
  }
  // 工地坐标以入口为原点。旋转轴、彩带和水花在同一画幅与人物按深度排序。
  function drawWork(a,x,v,hy){
   let n=levelW(a),building=!!timerW(a),q=building?clamp(1-(timerW(a)-Date.now())/(durationW(a)*1000),0,1):0
   let t=clock,n1=n+q,u=225+n1*14,rate=t*(.76+n*.17),gleam=celebrateW.find(f=>f.a===a),stock=stockW(a)
   const art=(id,x,y,w,h=w,f=false)=>{
    let img1=img(id);if(!img1[0]?.naturalWidth)return
    let s=Math.min(w/img1[3],h/img1[4]),a=img1[3]*s,b=img1[4]*s
    ctx.save();ctx.translate(x,y);if(f)ctx.scale(-1,1);ctx.drawImage(...img1,-a*.5,-b,a,b);ctx.restore()
   }
   const beam=(x,y,u,v,d=10)=>{let pts=[[x,y],[u,v]];line(ctx,pts,'#744126',d+3);line(ctx,pts,'#c37d41',d);line(ctx,[[x-1,y-1],[u-1,v-1]],'#f4c073',d*.36)}
   const glow=(a,b,r,c)=>{let l=ctx.createRadialGradient(a,b,0,a,b,r);l.addColorStop(0,c);l.addColorStop(1,'#ffd88b00');blob(ctx,a,b,r,r,l)}
   function ribbon(dx,dy,scale,col){
    ctx.save();ctx.translate(dx,dy);ctx.scale(scale,scale)
    beam(0,0,0,-133,5);blob(ctx,0,-135,5,5,'#fced9b')
    let top=[],low=[]
    for(let j=0;j<=15;j++){let k=j/15,x=j*3.5,y=-129+sin(k*5-rate*4)*6*k+3*k*k;top.push([x,y]);low.push([x,y+24-k*9])}
    polygon(ctx,[...top,...low.reverse()],col);line(ctx,top,'#ffe89f',1.8);line(ctx,low,'#ffdf98',1.6)
    polygon(ctx,[[9,-125],[15,-117],[9,-111],[4,-117]],'#ffefbd');ctx.restore()
   }
   function flares(x,y){
    for(let d=0;d<12;d++){
     let t=(clock*.39+d/12)%1,u=x+sin(d*2+t)*68*t,v=y-t*96,r=2+sin(t*PI)*2
     ctx.save();ctx.globalAlpha*=sin(t*PI);line(ctx,[[u-r,v],[u+r,v]],'#fff0a0',2);line(ctx,[[u,v-r],[u,v+r]],'#fffcdd',2);ctx.restore()
    }
   }
   function rotor(j){
    ctx.save();ctx.translate(131,-52)
    if(j===2&&a.art===12){ctx.translate(u*.342-144,52-u*.315);ctx.scale(u/239,u/239)}
    if(j===1){
     beam(-19,48,0,-97,9);beam(16,48,0,-97,9);beam(-14,26,14,26,5)
     ctx.translate(0,-87);ctx.rotate(rate*1.4)
     for(let i=0;i<4;i++){
      ctx.rotate(PI/2);beam(0,0,0,-74,4)
      polygon(ctx,[[2,-19],[20,-28],[15,-72],[1,-72]],'#ffedb4')
      for(let k=0;k<6;k++)line(ctx,[[2,-23-k*9],[17-k*.3,-29-k*8]],'#a25f325f',1.6)
      line(ctx,[[2,-19],[20,-28],[15,-72],[1,-72]],'#96522f',2)
     }
     blob(ctx,0,0,11,11,'#7c451e');blob(ctx,0,0,7,7,'#ffc351');blob(ctx,-2,-2,3,3,'#fff5bf')
    }else if(j===2){
     if(a.art!==12)for(let k=0;k<5;k++)blob(ctx,18+k*12,57+cos(t+k)*4,51,12,k%2?'#aee6cb':'#60b7ae')
     else{blob(ctx,0,0,48,61,'#734128');blob(ctx,0,0,44,57,'#553a2c')}
     ctx.save();ctx.scale(.83,1);ctx.rotate(rate)
     for(let k=0;k<12;k++){ctx.rotate(PI/6);beam(0,0,0,-61,4);beam(-8,-61,8,-61,9)}
     for(let c of [48,24,10]){ctx.beginPath();ctx.arc(0,0,c,0,PI*2);ctx.lineWidth=8;ctx.strokeStyle='#834729';ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#edb971';ctx.stroke()}
     blob(ctx,0,0,7,7,'#4b5246');ctx.restore()
     for(let s=0;s<16;s++){let k=(rate*1.8+s/16)%1;blob(ctx,-17-43*k+sin(s)*14,45+14*k-16*sin(k*PI),2.7,4.3,'#e1fefaac')}
    }else if(j===3){
     beam(0,46,0,-95,6)
     for(let k=0;k<4;k++){
      let s=rate+k*PI/2,x=cos(s)*40,y=-94+sin(s)*11
      line(ctx,[[0,-116],[x,y]],'#985526',2);glow(x,y,28,'#ffd571a8');blob(ctx,x,y,8,12,k%2?'#e97a3d':'#eeb942');blob(ctx,x-3,y-3,3,6,'#fff1be');line(ctx,[[x,y+12],[x,y+23]],'#fdd15f',2)
     }
     flares(0,-96)
    }else{
     for(let k=0;k<4;k++){
      let u=17*(k%2),v=-floor(k/2)*39
      stamp(ctx,u-29,v,4,53,34,'#ae6333','#713d26');beam(u-26,v+4,u+20,v+30,4);beam(u-26,v+30,u+20,v+4,4)
     }
     glow(0,-40,48,'#ffffbda2');flares(0,-18)
    }
    ctx.restore()
   }
   ctx.save();ctx.translate(x,v)
   let under=hy<v&&hy>v-275&&abs(hero.x-x)<152
   if(under)ctx.globalAlpha=.56
   blob(ctx,0,0,191,62,'#4f2f263f');blob(ctx,0,-5,172,55,'#c89052');blob(ctx,0,-13,172,55,'#e8be78')
   for(let s=0;s<25;s++){let u=sin(s*214)*145,b=cos(687*s)*22;blob(ctx,u,b-15,1+noise(s,2)*7,3,s%3?'#874c3329':'#fff1c085')}
   if(n||q>.17){
    ctx.save();if(!n){ctx.beginPath();ctx.rect(-170,-u*q,340,u*q+10);ctx.clip()}
    if(gleam){let l=2.3-gleam.end+t;ctx.translate(0,-5*abs(sin(l*9))*Math.exp(-2*l))}
    art(a.art,-12,1,u);ctx.restore()
   }
   if(!n&&!building){
    for(let sign of [-1,1]){beam(105*sign,-44,105*sign,20,5);beam(126*sign,-63,126*sign,-22,5)}
    ctx.setLineDash([8,7]);line(ctx,[[-126,-58],[-105,13],[105,13],[126,-58],[-126,-58]],'#fff6db',3);ctx.setLineDash([])
    art(31,-4,16,101,132);art(28,-84,26,74);art(27,91,28,78)
    ribbon(50,5,.75,a.color)
    let y=-141+5*sin(t*3)
    glow(0,y,38,'#ffe57ade');blob(ctx,0,y,17,17,'#fff0ae');blob(ctx,0,y,14,14,b.accent)
    line(ctx,[[-7,y],[7,y]],'#fff3bb',3);line(ctx,[[0,y-7],[0,y+7]],'#fff3bb',3)
   }else if(building){
    let lift=-97-115*q
    for(let j of [-128,128]){beam(j,8,j,lift);beam(j-9,8,j-9,lift+6,4)}
    for(let j=0;j<3;j++){let y=j*lift/3,v=(j+1)*lift/3
     beam(-129,y,129,y,5);beam(-128,y,-52,v,5);beam(128,y,52,v,5)
    }
    beam(-152,lift,152,lift);ribbon(-127,lift,.5,a.color)
    let s=48+cos(t*1.4)*54,ty=lift+26+abs(cos(t*2))*46
    line(ctx,[[s,lift],[s,ty]],'#714623',2);beam(s-26,ty,s+26,ty)
    for(let j=0;j<3;j++)beam(-105+j*6,19-j*8,-20+j*6,19-j*8,8)
    art(28,106,18,65)
    for(let j=0;j<18;j++){let a=(t*1.1+j/18)%1;ctx.save();ctx.globalAlpha*=.51*(1-a);blob(ctx,cos(j*21)*117+a*25,9-a*38,6+a*13,6+a*9,'#ffe3ad');ctx.restore()}
    stamp(ctx,-63,14,6,126,12,'#71543c','#fff1bf');stamp(ctx,-60,17,3,Math.max(2,q*120),6,'#f9d475')
   }else{
    if(a.j===2){
     let mouth=river(a.y-119)-widthAt(a.y-119)-x+8
     let line6=[[67,7],[126,14],[mouth*.74,20],[mouth,17]]
     line(ctx,line6,'#73522f',23);line(ctx,line6,'#d0a263',19);line(ctx,line6,'#5da5ab',13)
     for(let k=0;k<6;k++){let f=(t*.46+k/6)%1;blob(ctx,72+(mouth-72)*f,11+sin(f*2.24)*8,6,1.6,'#d4ffedb8')}
    }
    ribbon(-128,10,.86,a.color);rotor(a.j)
    art(29,-100,24,78);art(27,83,21,58)
    if(n>=2){for(let s of [-1,1]){beam(s*159,13,s*159,-68,6);glow(s*159,-72,41,'#ffe97ae9');blob(ctx,s*159,-72,8,11,'#fff0a4');art(28,s*152,29,58)}}
    if(n>=3){let chain=[];for(let j=0;j<=20;j++)chain.push([-159+j*15.9,-226+sin(j*PI/20)*27]);for(let s of [-159,159])beam(s,-71,s,-226,5);line(ctx,chain,'#603a23',2);for(let j=1;j<20;j+=2){let [a,b]=chain[j];glow(a,b,15+3*sin(t*2+j),'#ffe37ad0');blob(ctx,a,b,4,6,'#ffe6a3')}}
    if(stock){let u=-125,v=-152+7*sin(t*3);glow(u,v,39,'#ffeb7de7');art(228,u,v+24,48)}
    if(i===1)flares(-27,-147)
   }
   if(gleam){let dt=t+2.3-gleam.end
    for(let k=0;k<35;k++){let u=(.3+noise(k,7)*.85)*dt,v=-84-(128+noise(k,2)*221)*u+217*u*u;if(v>25)continue;let x=(noise(6,k)-.5)*440*u;blob(ctx,x,v,3,6,['#fffa9b','#ffb57e','#b5f3dc'][k%3],t*5+k)}
   }
   ctx.restore()
  }

  function place(x,y,id,size,more={}){let o={x,y,id,size,z:z(x,y),...more};sprites.push(o);return o}
  for(let side of [1,-1])for(let j=0;j<=260;j++){let y=side===1?j*20-100:5100-j*20,x=river(y)+side*widthAt(y);waters.lineTo(x,z(x,y))}
  waters.closePath()
  function road(from,to,d=80){let len=ceil(D(from,to)/30),lane=[];for(let j=0;j<=len;j++){let a=j/len,r=d*sin(a*2*PI),x=from.x+(to.x-from.x)*a+r,y=from.y+(to.y-from.y)*a+r*.7;lane.push([x,z(x,y)])}streets.push(lane)}
  for(let [f,t] of [[0,1],[0,2],[2,3],[1,6],[4,9],[9,5],[5,7],[7,8],[8,4],[8,5]])road(sites[f],sites[t])
  cross.forEach((y,k)=>{let x=river(y),l=widthAt(y)+132,a=pt(x-l,y),c=pt(x+l,y);road(sites[[3,0,6][k]],a);road(c,sites[[4,8,7][k]]);bridges.push({x,y,l})})
  const tile=document.createElement('canvas'),g=tile.getContext('2d'),sc=.74;tile.width=w*sc;tile.height=4200*sc;g.scale(sc,sc);g.translate(0,174)
  const walk=new Uint8Array(nx*ny),rock=new Uint8Array(nx*ny),mat=mat5(g,35,810),soil=mat5(g,36,720)
  for(let j=0;j<walk.length;j++){let {x,y}=point(j),v=z(x,y)
   if(!g.isPointInPath(outline,x*sc,(v+174)*sc))continue
   if(abs(x-river(y))<widthAt(y)+14&&!bridges.some(a=>abs(y-a.y)<86&&abs(x-a.x)<a.l))continue
   walk[j]=1
  }
  const onLand=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&walk[cell(x,y)]===1
  function block(x,y,rx,ry){for(let a=floor((x-rx)/size);a<=ceil((x+rx)/size);a++)for(let k=floor((y-ry)/size);k<=ceil((y+ry)/size);k++){let j=a+k*nx,v=point(j);if(((v.x-x)/rx)**2+((v.y-y)/ry)**2<1)rock[j]=1}}
  let gradient=g.createLinearGradient(0,0,0,4030);gradient.addColorStop(0,b.deep);gradient.addColorStop(.6,b.sea);gradient.addColorStop(1,b.deep);g.fillStyle=gradient;g.fillRect(0,-174,w,4200)
  for(let j=0;j<7200;j++)blob(g,rng1()*w,rng1()*4200-174,rng1()*28+2,rng1()*5+1,j%3?'#d1ffff2c':'#07537129')
  function rim(p,c,d){g.strokeStyle=c;g.lineWidth=d;g.lineJoin='round';g.stroke(p)}
  for(let [d,c] of [[220,'#dcffe327'],[130,'#cef9ed55'],[96,'#ffffffa0'],[78,'#875348'],[54,'#b57649'],[31,'#edc989']])rim(outline,c,d)
  g.save();g.clip(outline);g.fillStyle=b.base;g.fillRect(0,-174,w,4200)
  if(mat){g.save();g.fillStyle=mat;g.globalAlpha=i===0?.62:.5;g.globalCompositeOperation=i?'soft-light':'source-over';g.fillRect(0,-174,w,4200);g.restore()}
  for(let k=0;k<135;k++){let x=rng1()*w,y=rng1()*3950,r=230+rng1()*480,v=g.createRadialGradient(x,y,0,x,y,r),col=k%2?b.field:b.deep;v.addColorStop(0,col+'57');v.addColorStop(1,col+'00');g.fillStyle=v;g.fillRect(x-r,y-r,2*r,2*r)}
  for(let k=0;k<18000;k++){let x=rng1()*w,y=rng1()*4080;blob(g,x,y,1+4*rng1(),1+2*rng1(),k%3?'#fdffbd66':'#12454347');if(k%7===0)line(g,[[x-4,y-3],[x,y+3],[x+2,y-6]],i===1?'#ddf6ff5a':'#474e265c',2)}
  for(let lane of streets){line(g,lane,'#704c394b',109);line(g,lane,'#ffdfa384',98);line(g,lane,soil||'#e9c887',88);if(i)line(g,lane,i===1?'#8569bbab':'#e08f4e3d',90)}
  for(let lane of streets)for(let [x,y] of lane)for(let j=0;j<6;j++)blob(g,x+rng1()*88-44,y+rng1()*88-44,2+rng1()*6,1+rng1()*3,j%2?'#fffae689':'#94513638')
  rim(waters,'#7859308b',45);rim(waters,'#e7d99a',31);rim(waters,'#fffecc',14);g.fillStyle=i===1?'#4889b9':'#4eb7b2';g.fill(waters);rim(waters,'#9af1ea9c',12)
  for(let y=0;y<h;y+=13){let x=river(y)+(rng1()*2-1)*(widthAt(y)-10);blob(g,x,z(x,y),4+rng1()*28,2+rng1()*5,'#defaff6d')}
  for(let a of bridges){let {x,y,l}=a
   for(let j=-l;j<=l;j+=25){let u=x+j,v=z(u,y);line(g,[[u,v-83],[u,v+85]],'#5e3626',27);line(g,[[u,v-80],[u,v+78]],j%2>1?'#c78246':'#e7aa62',21);line(g,[[u-6,v-78],[u-6,v+72]],'#ffe489',3);if(floor((j+l)/25)%4===0)for(let t of [-71,71]){line(g,[[u,v+t],[u,v+t-38]],'#65472d',14);blob(g,u,v+t-38,9,5,'#f5c875')}}
   for(let t of [-95,45]){let rail=Array.from({length:36},(_,j)=>{let u=x-l+2*l*j/35;return [u,z(u,y)+t]});line(g,rail,'#653e28',10);line(g,rail,'#f7c178',4)}
  }
  for(let v of sites){
   let {x,y,j}=v,sz=j===0?318:255
   blob(g,x,z(x,y)-54,208,120,i===1?'#e5c3e55c':'#fce6a477')
   v.sprite=place(x,y-85,b.house[j],sz,{ref:v});block(x,y-152,sz*.38,98)
   for(let sign of [-1,1]){place(x+sign*174,y-53,i===1?40:30,78);place(x+sign*132,y-36,29,82)}
   if(!j){place(x-172,y+47,200+p.symbol,106,{ref:{kind:'npc',x:x-172,y:y+47,name:p.person}});place(x+172,y+37,31,95,{ref:{kind:'board',x:x+172,y:y+37,name:'岛上委托'}})}
  }
  for(let v of secrets)v.sprite=place(v.x,v.y,232,72,{ref:v})
  const clear=(x,y,d)=>onLand(x,y)&&abs(x-river(y))>widthAt(y)+88&&!hot.some(a=>D(a,{x,y})<d)&&!streets.some(lane=>lane.some(([u,v])=>abs(x-u)<109&&abs(z(x,y)-v)<110))
  for(let j=0;j<27;j++)for(let n=0;n<300;n++){
   let x=420+rng1()*5150,y=490+rng1()*4030;if(!j){x=2195;y=2750}else if(!clear(x,y,302))continue
   let a={x,y,j,kind:'gather',name:p.mat};collect.push(a);hot.push(a);a.sprite=place(x,y,p.plant,82,{ref:a});break
  }
  for(let n=0;n<3150;n++){
   let x=rng1()*w,y=rng1()*h,big=n<940;if(!clear(x,y,big?323:174))continue
   let id=big?pick1(b.grove):pick1(i===1?[27,40,29,28]:[27,29,28,29]),sz=big?140+rng1()*130:35+rng1()*60
   place(x,y,id,sz,{flip:rng1()<.48});if(big)block(x,y-16,sz*.145,sz*.13)
  }
  for(let s of sites){
   let side=s.x<3050?-1:1
   for(let row=0;row<3;row++)for(let n=0;n<7;n++){
    let x=s.x+side*(315+n*50),y=s.y+206+row*76+33*sin(n*.66);if(!onLand(x,y)||abs(x-river(y))<widthAt(y)+130)continue
    if(i===0&&!works.some(a=>abs(a.x-x)<272&&y>a.y-385&&y<a.y+130)){blob(g,x,z(x,y)-9,40,19,'#a77446c9');place(x,y,156,66)}
    if(i===1&&n%3===0)place(x,y,40,42+noise(row,n)*45)
    if(i===2&&row===0)place(x,y,n%3===0?30:29,n%3===0?92:52)
   }
  }
  // 清出地基和出入口。保留原采集点编号，使扩建前的冷却记录仍然有效。
  const withinWork=(x,y)=>works.some(a=>abs(a.x-x)<272&&y>a.y-385&&y<a.y+130)
  sprites=sprites.filter(o=>o.ref||!withinWork(o.x,o.y))
  for(let node of collect){
   if(!withinWork(node.x,node.y))continue
   for(let n=0;n<96;n++){
    let x=node.x+cos(n*2.398)*(360+5*n),y=node.y+sin(n*2.398)*(360+5*n)
    if(!withinWork(x,y)&&clear(x,y,179)&&!rock[cell(x,y)]){
     node.x=node.sprite.x=x;node.y=node.sprite.y=y;node.sprite.z=z(x,y);break
    }
   }
  }
  for(let a of works){
   let {x,y}=a,v=z(x,y-145)
   for(let k=0;k<walk.length;k++){let u=point(k);if(abs(u.x-x)<223&&u.y>y-351&&u.y<y+78)rock[k]=0}
   block(x,y-181,140,72)
   hot.push(a);place(x,y-145,a.art,397,{ref:a})
   let entrance=streets.flat().reduce((p,n)=>hypot(x-p[0],v+127-p[1])<hypot(x-n[0],v+127-n[1])?p:n)
   let lane=Array.from({length:12},(_,j)=>{let l=j/11;return [x+(entrance[0]-x)*l+21*sin(l*PI),v+11+(entrance[1]-v-11)*l]})
   line(g,lane,'#83563756',70);line(g,lane,'#e8c68b',63);line(g,lane,soil||'#efd492',58)
   blob(g,x,v,199,71,'#7d5d3527')
   for(let n=0;n<10;n++)place(x+cos(n*.338)*208,y-178-sin(n*.338)*135,n%4===0?28:(i===1?40:29),42+noise(x,n)*49)
  }
  g.restore()
  sprites.sort((a,b)=>a.z-b.z)
  // 只统计从集市能连续走到的方格，扣去水面、树干与建筑。
  for(let j=0;j<walk.length;j++)if(rock[j])walk[j]=0
  function flood(start,goal=-1){
   let q=new Int32Array(walk.length),prev=new Int32Array(walk.length),cnt=1;prev.fill(-1);prev[start]=start;q[0]=start
   for(let j=0;j<cnt;j++){let a=q[j];if(a===goal)break
    for(let k of [1,-1,nx,-nx,nx+1,nx-1,1-nx,-nx-1]){let v=a+k;if(!walk[v]||prev[v]!==-1)continue
     if(abs(k)>1&&abs(k)!==nx){let d=k>0?nx:-nx;if(!walk[a+d]||!walk[v-d])continue}
     prev[v]=a;q[cnt++]=v
    }
   }return {prev,cnt}
  }
  let start=cell(sites[0].x,sites[0].y+117),all=flood(start)
  for(let j=0;j<walk.length;j++)if(all.prev[j]===-1)walk[j]=0
  const accessible=all.cnt*size*size
  function around(a){let j=cell(a.x,a.y);if(onLand(a.x,a.y))return j
   let d=Infinity,r=start;for(let n=0;n<walk.length;n++){if(!walk[n])continue;let b=point(n),e=(b.x-a.x)**2+(b.y-a.y)**2;if(e<d){d=e;r=n}}return r}
  const button=(code,title,cls='')=>'<button class="'+cls+'" data-i6="'+code+'">'+title+'</button>'
  airScreen(38+i,`<canvas id="i6world" width="1200" height="700"></canvas><header><div class="i6sign">${stamp5(40,64,54)}<div><b>${p.name}</b><small id="i6loc"></small></div></div><div class="i6menu">${button('map','全岛地图　M')}${button('works','岛屿开发　B')} ${button('market','村口集市','lit')} ${button('port','返回空港')}</div></header><button data-i6="map" class="i6mini"><canvas width="186" height="142" id="i6radar"></canvas><small>展开地图</small></button><footer><button data-i6="task" class="i6step">${stamp5(23,50,48)}<div><b id="i6q"></b><small id="i6route"></small></div></button><div class="i6menu">${button('go','跟随委托')}${button('use','互动　E','lit')}</div></footer><div id="i6msg"></div><div id="i6pane"></div>`,'ranges6')
  let cv=$('i6world'),ctx=cv.getContext('2d'),root=cv.parentElement,pane=$('i6pane'),radar=$('i6radar'),msg=$('i6msg'),key=new Set()
  root.style.setProperty('--range',b.accent);root.dataset.walkable=accessible;root.dataset.nodes=collect.length
  const saved=pt(get('x'),get('y'))
  let hero=onLand(saved.x,saved.y)?saved:point(start),trail=[],target=null,aim=null,moving=false,stride=0,mirror=false,dir=0,frameId,ran=true,then=performance.now(),clock=0,notice=0,nextSave=0,dirty=false,over=null,marks=[],mode='',choice=null
  let cam=pt(hero.x,z(hero.x,hero.y)-106)
  const home=()=>{set('x',round(hero.x));set('y',round(hero.y));save();dirty=false}
  const taken=a=>a.kind==='chest'&&!pending()||a.kind==='gather'&&get('time'+a.j)>Date.now()||a.kind==='secret'&&get('found'+a.j)
  const known=j=>get('known'+j),found=()=>secrets.filter(a=>taken(a)).length,seenN=()=>sites.filter(s=>known(s.j)).length
  const pages=()=>[0,1,2].reduce((n,j)=>n+secrets.filter(v=>sk('range'+j+'found'+v.j)).length,0)
  const chest={kind:'chest',x:4540,y:3250,name:'九封信的归处'}
  const pending=()=>pages()===9&&!sk('readLetters6')
  if(!i&&pages()>=6){place(chest.x,chest.y,223,96,{ref:chest});hot.push(chest)}
  const available=()=>hot.filter(a=>!taken(a)&&!(a.kind==='secret'&&D(hero,a)>490))
  function say(text,len=3){notice=clock+len;msg.textContent=text;msg.classList.add('active')}
  function next(){return stage()<5?sites[stage()+1]:sites.find(v=>!known(v.j))||secrets.find(v=>!taken(v))||(pending()?chest:sites[0])}
  function refresh(){
   $('i6q').textContent=stage()<5?b.title+'　'+stage()+' / 5':seenN()<10?'寻访十处地标　'+seenN()+' / 10':found()<3?'寻宝手记　'+found()+' / 3':pending()?'九封信的归处　·　春岚茶山':'全岛踏勘完成'
   $('i6route').textContent=target?'正在前往 '+target.name+'　·　点击取消':trail.length?'沿着虚线前进　·　点击取消':next().kind==='secret'?b.clues[next().j]:next()===chest?'去茶山东岸找金色信封　›':'下一站　'+next().name+'　›'
   $('i6loc').textContent=p.mat+' × '+inventory(i)+'　·　秘藏 '+found()+' / 3'+(pages()?'　信笺 '+pages()+'/9':'')
   root.querySelector('[data-i6=go]').textContent=trail.length?'停止寻路':stage()<5?'跟随委托':seenN()<10?'寻访地标':found()<3?'查看线索':pending()?'拼合信笺':'逛集市'
  }
  const close=()=>{pane.innerHTML='';mode='';choice=null;refresh()}
  function stop(){trail=[];aim=target=null;moving=false;refresh()}
  const modal=(type,title,html)=>{key.clear();stop();mode=type;msg.classList.remove('active');pane.innerHTML='<section class="'+type+'"><div class="i6hd"><h2>'+title+'</h2>'+button('close','×')+'</div>'+html+'</section>'}
  function mapPaint(can,mini=false){
   let g=can.getContext('2d'),sx=can.width/w,sy=can.height/4200
   g.save();g.drawImage(tile,0,0,can.width,can.height)
   let m=a=>pt(a.x*sx,(z(a.x,a.y)+174)*sy)
   for(let v of collect){if(taken(v))continue;let a=m(v);blob(g,a.x,a.y,mini?1.6:3,mini?1.6:3,'#fff6ad')}
   if(trail.length){let d=[hero,...trail].map(a=>[m(a).x,m(a).y]);line(g,d,'#684c26',4);line(g,d,'#fff6c8',2)}
   for(let v of sites){let a=m(v),j=v.j,glow=stage()<5&&j===stage()+1,color=glow?'#a34220':known(j)?'#225249':'#4e4140'
    if(!mini){let src=img(b.house[j]),len=49;if(src[0]?.naturalWidth)g.drawImage(...src,a.x-len/2,a.y-len-5,len,len)
     g.textAlign='center';g.font='bold 15px "PingFang SC",sans-serif'
     stamp(g,a.x-48,a.y-7,10,96,26,color,glow?'#ffdb58':'#ffebc3');g.fillStyle='#fff7de';g.fillText((known(j)?'✓ ':'')+v.name,a.x,a.y+12)
    }else{blob(g,a.x,a.y,glow?5:3,glow?5:3,'#fffbe8');blob(g,a.x,a.y,glow?4:2,glow?4:2,glow?'#ed5318':color)}
   }
   for(let a of works){let u=m(a),col=timerW(a)?'#d9722d':levelW(a)?b.accent:'#904428',size=mini?3.5:11.5
    g.save();g.translate(u.x,u.y);g.rotate(PI/4);stamp(g,-size,-size,2,size*2,size*2,col,'#ffedb0');g.rotate(-PI/4)
    if(!mini){g.font='800 15px sans-serif';g.textAlign='center';g.fillStyle='#fff8d3';g.fillText(a.j+1,0,5)}
    g.restore()
   }
   secrets.forEach(v=>{if(taken(v)){let a=m(v);blob(g,a.x,a.y,mini?2:5,mini?2:5,'#fecc34')}})
   let a=m(hero);blob(g,a.x,a.y,mini?5:8,mini?5:8,'#fff6dd');blob(g,a.x,a.y,mini?3:6,mini?3:6,'#df4d36')
   g.restore()
  }
  function showMap(){
   modal('i6map',p.name+'　·　岛屿行记',`<div class="i6spread"><canvas id="i6atlas" width="744" height="521"></canvas><article><h3>${b.title}　${stage()} / 5</h3><p>${stage()===5?b.detail[4]:'前往'+next().name+'。'+(stage()?b.detail[stage()-1]:['沿着西南边的茶垄，去井台打一桶甘泉。','到西南坡找一枚冷光石，引亮岛上的五颗星。','帮灯伯沿河寻找木料，修复夜航浮标。'][i])}</p>${button('go','前往'+(next().kind==='secret'?'寻宝区域':next().name),'lit')}<h3>秘藏线索　${found()} / 3</h3>${secrets.map(v=>'<p>'+ (taken(v)?'✓ '+v.name:'◇ '+b.clues[v.j])+'</p>').join('')}<h3>沿途地标　${seenN()} / 10</h3><small>菱形是工地，浅黄点是特产。点击地图寻路，按 B 查看开发。</small>${pages()?'<small class="i6letter">'+(pending()?'九张碎片拼出茶山东岸的旧信封。':sk('readLetters6')?'九封信都已寄达。':'每处秘藏都藏着信笺碎片。三岛共收集 '+pages()+' / 9。')+'</small>':''}</article></div>`)
   let atlas=$('i6atlas');mapPaint(atlas)
   atlas.onclick=e=>{let r=atlas.getBoundingClientRect(),x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*4200/r.height-174
    let a=works.find(a=>abs(a.x-x)<167&&abs(y-z(a.x,a.y))<162)||sites.find(s=>abs(x-s.x)<370&&z(s.x,s.y)-y<460&&z(s.x,s.y)-y>-210)||collect.find(s=>!taken(s)&&abs(x-s.x)<85&&abs(y-z(s.x,s.y))<85)
    close();route(a||pt(x,unz(x,y)))
   }
  }
  function route(a){
   if(mode)close();key.clear()
   let v=cell(hero.x,hero.y),u=around(a),{prev}=flood(v,u);if(prev[u]===-1)return say('前方是断崖，换个落脚点吧。')
   trail=[];for(let j=u;j!==v;j=prev[j])trail.push(point(j))
   trail.push(point(v));trail.reverse();aim=point(u);target=a.kind?a:null;refresh()
  }
  const info=['茶水顺着竹管一路流进新茶园。','夜里，星光把远处的雪染成蓝色。','灯亮起来，水面便有了第二条路。']
  function visit(a){
   let j=a.j,k=stage(),first=!known(j),action=j===k+1&&k<5,done=j>0&&j<=k,art=img(b.house[j])
   if(first){set('known'+j);let full=seenN()===10;incSK('rep',full?6:1);gain(full?120:8,full?12:2);refresh()}
   if(j===0)return village6(i)
   let extra=first?(seenN()===10?'踏遍十处地标，松果币 +120，声望 +6':'首次抵达，松果币 +8，声望 +1'):''
   let extras=[['温泉边的客栈总为赶早市的人留一碗热粥。','樱花落满石阶，脚下每一步都有春天的味道。','店里用今年的茶叶给面条染了色。','窗台上的绣球，正朝日出的方向盛开。'],['雪落在这里，像星星掉进了柴火堆。','风车转过整整一圈，头顶的星光也挪了一点。','借书卡上，最后一次归还的书叫《山上来的信》。','许过愿的人，会在水里看见未来的自己。'],['墙上挂着来往旅人手绘的航海图。','叶片逆着海风转，把潮湿的木料吹干。','潮水把瓶中信送上岸时，邮差才结束一天的工作。','银鱼闪着光，一条条游进交易行的水池。']][i]
   let directions=done?b.detail[j-1]:j>5?extras[j-6]:'这一步需要先去'+sites[k+1].name+'。'
   let options=[['舀清泉','浇灌茶苗','翻动竹筛','摘一捧花','封装春茶'],['激活水晶','磨制镜片','嵌入星镜','对准星门','连接星轨'],['锯出木片','系好浮标','装满灯油','安放铜灯','升起航灯']][i]
   let task=action?[['在井台装水，靠近茶园的地方能找到下一处幼苗。','用井水浇灌南坡的茶苗。','把嫩芽翻个面，吹干叶尖上的水珠。','采一捧花，让茶叶染上香气。','将茶香封入茶砖，交给茶坊。'],['晶石需要找回正确的方向。','透过星镜寻找第二颗星。','将第三枚星片转到北方。','校正星门的光束。','最后一束光将照亮整座岛。'],['用水力锯开漂木，为浮标备料。','把浮标牢牢系在船锚上。','小心取出灯芯，沿壶嘴添满灯油。','灯罩挂好后，远处的灯塔也亮了。','让灯伯知道，回港的路准备好了。']][i][k]:directions
   let controls=action?button('finish',options[k],'lit'):button('go',k<5?'去'+next().name:'继续探索','lit')
   if(action&&i===1)controls='<div class="i6wheel"><span id="i6dial">↑</span>'+button('left','左转')+button('right','右转')+button('finish','锁定北方','lit')+'</div>'
   modal('i6talk',a.name,`<div class="i6event"><canvas id="i6icon" width="165" height="165"></canvas><article><small>${extra||p.name+'　·　'+b.title}</small><p>${task}</p>${controls}</article></div>`)
   choice={j,direction:[2,5,7,3,6][k]||1};rotate(0)
   if(art[0]?.naturalWidth)$('i6icon').getContext('2d').drawImage(...art,4,4,157,157)
  }
  function rotate(d){if(!choice||!$('i6dial'))return;choice.direction=(choice.direction+d+8)%8;$('i6dial').style.transform='rotate('+choice.direction*45+'deg)'}
  function finish(){
   if(!choice||stage()===5||choice.j!==stage()+1)return
   if(i===1&&choice.direction!==0)return say('指针还未朝上，再转一下。')
   let k=stage();set('q',k+1);incSK('mat'+i,k===4?4:1);incSK('rep',k===4?8:2);if(k===4)incSK('friend'+i,2)
   gain(k===4?155:24,k===4?20:4);close();say(b.detail[k]+(k===4?'　+155 币，友情 +2':'　'+p.mat+' +1'),4)
  }
  function interact(a){
   if(!a||taken(a))return
   if(a.kind==='chest'){
    if(!pending()||i!==0)return
    setSK('readLetters6');incSK('rep',30)
    for(let j=0;j<3;j++){incSK('friend'+j,3);incSK('mat'+j,5)}
    gain(680,45);tone(16,.7)
    return modal('i6talk','九封信的归处',`<div class="i6event">${stamp5(23,137,144)}<article><small>松果号首航那年　·　写给下一个邮差</small><p>茶山的孩子画了水车，星屿的孩子画了月亮。最后一页，是枫港的孩子画的一条小船。九张碎纸拼在一起，船刚好回到了家。</p><small>680 松果币　·　声望 +30<br>三岛居民各增加 3 点友情，每种特产各 5 份</small><p>${button('close','收好旧信','lit')}</p></article></div>`)
   }
   if(a.kind==='works')return inspectW(a)
   if(a.kind==='npc')return visit5(i)
   if(a.kind==='board')return trade(i)
   if(a.kind==='site')return visit(a)
   if(a.kind==='gather'){
    set('time'+a.j,Date.now()+180000);let q=1+Number(partyIndex()===0)+Number(stage()===5);incSK('mat'+i,q);gain(0,2);say('收集了 '+p.mat+' × '+q+'　·　三分钟后重新长出')
   }else if(a.kind==='secret'){
    set('found'+a.j);let j=[1,4,3][i],full=found()===3;V().mat[j]+=3;incSK('rep',full?9:3);gain(full?160:45,12)
    say('找到了'+a.name+'！　'+mats[j]+' +3　松果币 +'+(full?160:45),4)
   }refresh()
  }
  const nearby=()=>[...available(),...sprites.filter(o=>o.ref&&['npc','board'].includes(o.ref.kind)).map(o=>o.ref)].sort((a,b)=>D(a,hero)-D(b,hero))[0]
  function follow(){
   if(trail.length)return stop()
   let a=next()
   if(a===chest){if(i)return open(0);return route(chest)}
   if(a.kind==='secret'){route(pt(a.x+178,a.y+116));say('在附近找找发光的旧信箱。')}
   else if(!a.j)village6(i)
   else route(a)
  }
  root.onclick=e=>{let el=e.target.closest('[data-i6]');if(!el){if(e.target===pane)close();return}el.blur()
   switch(el.dataset.i6){
    case 'works':return ledgerW()
    case 'beginW':return beginW()
    case 'takeW':return takeW()
    case 'assistW':return assistW()
    case 'i6Material':return shopW()
    case 'i6Timber':return buyW(0)
    case 'i6Stone':return buyW(1)
    case 'backW':return selectedW?inspectW(selectedW):ledgerW()
    case 'lookW':{let a=collect.filter(v=>!taken(v)).sort((a,b)=>D(a,hero)-D(b,hero))[0];if(!a)return say('岛上特产都采完了，稍后再来吧。');return route(a)}
    case 'plot0':case 'plot1':case 'plot2':case 'plot3':return route(works[+el.dataset.i6.at(-1)])
    case 'port':return port()
    case 'market':return village6(i)
    case 'use':return route(nearby())
    case 'map':return showMap()
    case 'task':return trail.length?stop():showMap()
    case 'go':if(mode)close();return follow()
    case 'close':return close()
    case 'left':return rotate(-1)
    case 'right':return rotate(1)
    case 'finish':return finish()
   }}
  function keydown(e){if(e.metaKey||e.altKey||e.ctrlKey)return;let k=e.key.toLowerCase()
   if(!['w','a','s','d','arrowleft','arrowright','arrowdown','arrowup','shift','escape','m','e',' ','enter','q','b'].includes(k))return
   if(e.target.tagName==='BUTTON'&&[' ','enter'].includes(k))return
   e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return
   if(k==='escape'){if(mode)close();else if(trail.length)stop();else port();return}
   if(k==='m')return mode?close():showMap()
   if(k==='b')return mode==='i6Ledger'?close():ledgerW()
   if(mode==='i6Ledger'||mode==='i6Store'||mode==='i6Yard')return
   if(mode){if(k==='arrowleft'||k==='arrowright')rotate(k==='arrowleft'?-1:1);else if([' ','e','enter'].includes(k)){if($('i6dial')||pane.querySelector('[data-i6=finish]'))finish();else{close();follow()}}return}
   if(k==='q')return follow()
   if([' ','e','enter'].includes(k))return route(nearby())
   if(k!=='shift')stop();key.add(k)
  }
  let toLocal=e=>{let r=cv.getBoundingClientRect();return pt((e.clientX-r.left)*1200/r.width+cam.x-600,(e.clientY-r.top)*700/r.height+cam.y-350)}
  const hit=a=>marks.find(m=>a.x>m.x&&a.x<m.x+m.w&&a.y>m.y&&a.y<m.y+m.h)?.ref
  cv.onpointermove=e=>{over=hit(toLocal(e));cv.style.cursor=over?'pointer':'default'}
  cv.onpointerdown=e=>{if(e.button||mode)return;let a=toLocal(e);route(hit(a)||pt(a.x,unz(a.x,a.y)))}
  function walkStep(dt){
   let dx=+(key.has('d')||key.has('arrowright'))-+(key.has('a')||key.has('arrowleft')),dy=+(key.has('s')||key.has('arrowdown'))-+(key.has('w')||key.has('arrowup')),speed=(trail.length?548:362)*(key.has('shift')?1.5:1),d=dt*speed
   moving=false
   if(trail.length){
    while(d>0&&trail.length){
     let a=trail[0],l=D(hero,a);dx=a.x-hero.x;dy=a.y-hero.y;moving=true
     if(l<d){hero=trail.shift();d-=l}else{hero.x+=dx*d/l;hero.y+=dy*d/l;d=0}
    }
    if(!trail.length){let a=target;stop();if(a)interact(a)}
   }else if(dx||dy){
    let l=hypot(dx,dy);while(d>0){let inc=Math.min(d,9)/l;d-=9
     if(onLand(hero.x+dx*inc,hero.y)){hero.x+=dx*inc;moving=true}if(onLand(hero.x,hero.y+dy*inc)){hero.y+=dy*inc;moving=true}
    }
   }
   if(moving){dirty=true;stride+=dt*13;dir=abs(dx)>abs(dy)?3:dy<0?6:0;mirror=dir===3&&dx>0}
   let f=1-Math.exp(-dt*9);cam.x=clamp(cam.x+(hero.x-cam.x)*f,600,w-600);cam.y=clamp(cam.y+(z(hero.x,hero.y)-106-cam.y)*f,176,3676)
   if(dirty&&clock>nextSave){home();nextSave=clock+3}
  }
  function label(o,x,y,text,active){
   ctx.font='bold 16px "PingFang SC",sans-serif';ctx.textAlign='center';let l=ctx.measureText(text).width+29
   stamp(ctx,x-l/2,y-17,15,l,32,active?'#ffedb8':b.accent,active?'#975d34':'#ffe3a0');ctx.fillStyle=active?'#6e341b':'#fff6df';ctx.fillText(text,x,y+5)
   marks.unshift({x:x-l/2,y:y-17,w:l,h:32,ref:o})
  }
  let lastRadar=-1
  function draw(){
   let x0=cam.x-600,y0=cam.y-350,hy=z(hero.x,hero.y),t=clock
   ctx.save();ctx.translate(-x0,-y0)
   ctx.drawImage(tile,x0*sc,(y0+174)*sc,1200*sc,700*sc,x0,y0,1200,700)
   for(let n=0;n<180;n++){let y=cam.y+370*sin(n*456),u=unz(cam.x,y),x=river(u)+cos(n*17)*widthAt(u)*.91
    if(abs(x-cam.x)<650&&!cross.some(j=>abs(j-u)<135)){let r=2+2*sin(n+t*3);blob(ctx,x,z(x,u),r*1.7,1.5,'#eafff0cb');blob(ctx,x,z(x,u),1,r,'#eafff0cb')}}
   if(trail.length){let arr=trail.map(a=>[a.x,z(a.x,a.y)]);ctx.save();ctx.setLineDash([4,18]);ctx.lineDashOffset=-clock*42;line(ctx,arr,'#614526a0',9);line(ctx,arr,'#fff6ca',5);ctx.restore()
    if(aim){let y=z(aim.x,aim.y);blob(ctx,aim.x,y,27,15,'#ffffccaa');blob(ctx,aim.x,y,18,10,b.accent)}
   }
   let objs=sprites.filter(o=>o.z>=y0-20&&o.z<y0+700+o.size*1.5&&abs(o.x-cam.x)<600+o.size*.56&&(!o.ref||!taken(o.ref)))
   objs.push({x:hero.x,y:hero.y,z:hy,size:107,id:200+(moving?dir+[1,0,2,0][floor(stride)%4]:0),hero:true,flip:moving&&mirror})
   if(partyIndex()>=0)objs.push({x:hero.x-77,y:hero.y,z:hy+16,size:75,id:200+currentCrew(partyIndex()),flip:mirror})
   objs.sort((a,b)=>a.z-b.z)
   let tags=[];marks=[]
   for(let o of objs){
    let {x,z:v,size:d,id,ref:a}=o
    if(a?.kind==='works'){
     drawWork(a,x,v,hy)
     marks.unshift({x:x-172,y:v-(levelW(a)||timerW(a)?228:113),w:344,h:levelW(a)||timerW(a)?261:155,ref:a})
     let tag=timerW(a)?phaseW(a):levelW(a)?stockW(a)?'收取 '+stockW(a)+' 批':'★'.repeat(levelW(a)):'开工'
     tags.push([a,x+(abs(hero.x-x)<95&&abs(hy-v)<209?158:0),v+40,a.name+'　·　'+tag,over===a||!!stockW(a)||!!timerW(a)]);continue
    }
    if(a&&a.kind==='secret'&&D(hero,a)>510)continue
    let art=o.hero&&nflag('wear')?heroArt():img(id);if(!art[0]?.naturalWidth)continue
    let h=d*clamp(art[4]/art[3],.71,1.46),up=a?.kind==='gather'?12+7*sin(t*2+x):o.hero&&moving?5*abs(sin(stride)):0
    if(id===26||id===24||d>141){blob(ctx,x+16,v-d*.1,d*.55,d*.18,'#2c282522',-.12);blob(ctx,x,v,d*.41,d*.09,'#15262832')}
    blob(ctx,x,v-2,d*.32,d*.078,'#1c332c4f')
    if(!o.hero&&d>114&&v>hy-4&&v-h<hy+38&&abs(hero.x-x)<d*.59)ctx.globalAlpha=.42
    if(o.flip){ctx.save();ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(...art,-d/2,v-h-up,d,h);ctx.restore()}else ctx.drawImage(...art,x-d/2,v-h-up,d,h)
    ctx.globalAlpha=1
    if(a){
     marks.unshift({x:x-d/2,y:v-h-up,w:d,h:h+up+18,ref:a})
     if(a.kind==='site'||a.kind==='chest'||a.kind==='npc'||a.kind==='board'||over===a||D(hero,a)<143||a.kind==='secret')tags.push([a,x,v+(a.kind==='gather'?21:13),a.name,over===a||a===next()])
     if(a.kind==='secret'||a.kind==='gather'||a===next()){let r=10+4*cos(t*4+x),u=x+d*.28,w=v-h+2-up
      for(let q of [0,1]){line(ctx,[[u-r,w],[u+r,w]],q?'#fffccc':'#e5963f',q?3:5);line(ctx,[[u,w-r],[u,w+r]],q?'#fffccc':'#e5963f',q?3:5)}}
    }
    if(id===30||id===40&&i===1){let gr=ctx.createRadialGradient(x,v-h*.64,0,x,v-h*.64,d*.84);gr.addColorStop(0,id===30?'#ffdd748b':'#b4ffff72');gr.addColorStop(1,'#fff2b400');blob(ctx,x,v-h*.64,d*.84,d*.84,gr)}
   }
   let halo=ctx.createRadialGradient(cam.x,cam.y,155,cam.x,cam.y,712);halo.addColorStop(0,'#fff1a300');halo.addColorStop(.62,['#ffffb012','#8962e20a','#ff9d1914'][i]);halo.addColorStop(1,'#18203e56');ctx.fillStyle=halo;ctx.fillRect(x0,y0,1200,700)
   for(let j=0;j<45;j++){let x=x0+(j*187+sin(j)*180+20000+t*18-cam.x*.23)%1230,y=y0+(j*91+20000+t*(i===1?3:23)+sin(t*2+j)*17-cam.y*.24)%720
    blob(ctx,x,y,i===1?2:5,i===1?2:2.5,['#ffd4ddc9','#fff7bedb','#f88928d1'][i],t+j)}
   for(let a of tags)label(...a)
   ctx.restore()
   if(clock>lastRadar){lastRadar=clock+.15;mapPaint(radar,true)}
  }
  let up=e=>key.delete(e.key.toLowerCase()),blur=()=>{key.clear();if(dirty)home()}
  function animate(t){
   if(!ran)return
   const dt=Math.min(.05,(t-then)/1000);then=t;clock+=dt
   if(clock>=workTick){
    workTick=clock+.28;settleWorks();syncWorkUI();celebrateW=celebrateW.filter(f=>f.end>clock)
   }
   if(notice<clock)msg.classList.remove('active')
   if(!mode){walkStep(dt);if(!ran)return;draw()}
   frameId=requestAnimationFrame(animate)
  }
  document.addEventListener('keydown',keydown,true);document.addEventListener('keyup',up,true);window.addEventListener('blur',blur)
  cleanup=()=>{ran=false;cancelAnimationFrame(frameId);home();resetSky();document.removeEventListener('keydown',keydown,true);document.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);tile.width=tile.height=1}
  set('known0');settleWorks();refresh();frameId=requestAnimationFrame(animate)
 }
 return {open}
})()
