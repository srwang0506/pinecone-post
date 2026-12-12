// 田间反馈单独计时，不让镜头位移影响效果。
let farmEvents6=[]
function fieldFX6(i,kind,crop,label){
 const key=V().land[i];if(key===undefined)return
 const {x,y}=bedCenter(key),t=performance.now(),p=proj(x,y)+19
 const wave=farmEvents6.some(a=>t-a.start<24&&t-a.start>=-530)
 const delay=wave?26*(key%10)+38*floor(key/10):0
 farmEvents6.push({i,x,y,p,t:t+delay,start:t,crop,kind,wave,label,world:S})
 if(!wave&&[1,2,5].includes(kind))notice6(kind===2?'water':kind===5?'pick':'seed',{x,y},crop)
 if(!wave){float(label,x,y+65);tone([0,12,7,16,15,19][kind],.23,.035)}
}

let study6=false,oldZoom6=.695,cons6=null,waterAt6=0
function nearCam6(){
 hide()
 if(scene!==3)enter(3,landing(3))
 if(!study6){oldZoom6=goal;goal=Math.min(1.49,Math.max(1,Math.min(width/932,height/658)/base));study6=true;held=-1;path=[];target=null;travelTo=-1}
 else {goal=oldZoom6;study6=false}
 overlay()
}
function farmBuild6(k){notice6('hammer',k===1?pt(ridge(G),G):objects4.find(o=>o.type===['home','bridge','well','mill','pump6'][k])||player,k);cons6={k,t:performance.now(),world:S};if(k===1&&study6)nearCam6();tone(-1,.27,.07)}
function buildClock6(k,d=1800){return cons6?.world===S&&cons6.k===k?clamp((T-cons6.t)/d,0,1):1}
function petalStar6(x,y,r,hue='#fff7a3'){
 polygon(c,[[x-r,y],[x-r*.18,y-r*.19],[x,y-r*1.38],[x+r*.18,y-r*.19],[x+r,y],[x+.18*r,y+.19*r],[x,y+r*1.38],[x-r*.18,y+.19*r]],hue)
}
function drops6(x,z,t,i){
 const u=(t-.015*i)*1.93
 if(u<0||u>1)return
 const d=(noise(i,3)-.5)*60,b=(noise(i,5)-.5)*32
 if(u<.69){
  let r=u/.69,px=x+39*(1-r)+d*r,py=z-70+70*r*r-(17-b)*r
  line(c,[[px+2.8,py-6*r-1],[px,py]],'#348dbf',4);line(c,[[px+2.8,py-6*r-2],[px-.7,py-1]],'#c2ffff',2.7)
 }else{
  let r=(u-.69)/.31
  c.save();c.globalAlpha=1-r
  c.strokeStyle='#baffff';c.lineWidth=2;c.beginPath();c.ellipse(x+d,z-16+b,4+10*r,1.8+r*5,0,0,tau);c.stroke()
  for(let j of [-1,1])blob(c,x+d+j*9*r,z-16+b-47*r*(1-r),1.9,2.4,'#eaffff')
  c.restore()
 }
}
function farmSparkle6(){
 farmEvents6=farmEvents6.filter(a=>a.world===S&&T-a.t<1470)
 for(let a of farmEvents6){
  let t=(T-a.t)/1080;if(t<0||t>1.25)continue
  let {x,p:z,crop,kind}=a
  if(abs(x-cam.x)>width/zoom*.52+153)continue
  if(kind===2){
   if(t<.79&&!a.wave){
    c.save();c.translate(x+64,z-54-23*sin(PI*t/.79));c.rotate(-.45*sin(PI*t/.79));c.globalAlpha=clamp(Math.min(t,.79-t)*10,0,1);picture(img('can'),0,25,77,68,true);c.restore()
   }
   for(let j=0;j<(a.wave?9:22);j++)drops6(x,z,t,j)
  }else if(kind===5){
   for(let j=0;j<(a.wave?1:3);j++){
    let f=(t-j*.092)*1.11;if(f<0||f>1)continue
    let b=f*f*f,px=x+((study6?F+102:player.x)-x)*b+(j-1)*49*sin(PI*f),py=z-34+((study6?proj(F,G-113):proj(player.x,player.y))-z-29)*b-136*sin(PI*f),r=46*(1-b)+21
    c.save();c.translate(px,py);c.rotate((j-1)*sin(PI*f)*.37);c.globalAlpha=clamp(Math.min(f,1-f)*10,0,1);picture(img(400+crop),0,r*.4,r,r*.93);c.restore()
    for(let k=0;k<4;k++)petalStar6(px+12*sin(j+k*11+t*5),py+13+k*8,4*(1-f),k%2?'#fff9dd':'#ffd131')
   }
  }else if(kind===1&&t<.43){
   for(let j=-1;j<2;j++){let f=t/.43;blob(c,x+j*14*f,z-43*(1-f)-52*f*(1-f)-6,4.9,3.4,'#ffe69a',t*11+j)}
  }else if(kind===4&&t<.65){let f=t/.65;picture(img('bug'),x+106*f,z-55-61*f+sin(f*12)*13,28*(1-f),30*(1-f))}
  if(t<.86&&kind!==2)for(let j=0;j<(a.wave?4:12);j++){
   let v=t/.86,dx=cos(j*2.4)*v*53,dy=sin(j*2.4)*v*21-135*v*(1-v),u=x+dx,h=z-9+dy
   if(kind===1)blob(c,u,h,4*(1-v),3*(1-v),j%2?'#8c4c26':'#d18e45')
   else petalStar6(u,h-27,(3+j%6)*sin(v*PI),['#ffdc64','#ffffe8','#e9ff94'][j%3])
  }
 }
}
function youngPlant6(o){
 let {x,z,num:i,phase}=o
 let p=S.farm[i],k=p.kind,b=clamp(1-(p.end-Date.now())/(crops[k][3]*333),0,1),size=phase===1?.63+b*.19:.85+b*.12
 if(phase===3){let r=51+b*22;picture(img(400+k),x,z+3,r,r*.91);return}
 let intro=phase===1?1-(1-clamp((b+.04)*11,0,1))**2:1
 c.save();c.translate(x,z-4);c.scale(size,size)
 let sway=sin(T*.002+i*1.7)*3
 for(let j of [-1,1,0]){
  let u=j*15,v=j===0?0:-4,h=(j===0?51:33)*intro
  line(c,[[u,v],[u+sway*.26,v-h*.43],[u+sway+j*5,v-h]],'#467531',3.6)
  for(let sy of [-1,1])for(let a=0;a<2;a++){
   let r=sy*(14-a*3.5)*(.46+.54*intro),l=v-h*(.37+.42*a),t=u+sway*a+j*3
   c.save();c.translate(t,l);c.rotate(.06*sy*sin(T*.003+j));c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(r*.19,-16,r*1.34,-14);c.quadraticCurveTo(r*1.2,3,0,2)
   c.fillStyle=['#82be3e','#a7d541','#74ae37','#9bcc39'][(k+a+j+2)%4];c.fill();c.strokeStyle='#497a28';c.lineWidth=1.5;c.stroke();line(c,[[1,0],[r*.93,-10]],'#d0ed6f',1.4);c.restore()
  }
  if(phase>=2){
   let ax=u+sway+j*5,ay=v-h
   for(let l=0;l<5;l++){let a=l*tau/5+.22;blob(c,ax+cos(a)*5,ay+sin(a)*4.6,4.6,3.7,['#fffde0','#ffd2c9','#ff8cab','#ffed8a'][k%4],a)}
   blob(c,ax,ay,3.5,3.5,'#de8021');blob(c,ax,ay-1,2.8,2.8,'#ffd058')
  }
 }
 c.restore()
}
function flightBees6(){
 let blooms=[]
 for(let j=0;j<L().plots;j++){
  let p=S.farm[j];if(!p||!p.phase)continue
  let {x,y}=bedCenter(V().land[j]),z=proj(x,y)
  if(petal6(p.kind)&&p.phase>=2)blooms.push({x,y:z-57})
  if(p.bloom||p.shield){let v=sin(T*.004+j*4)*.5+.5;petalStar6(x-20,z-22-12*v,v*6,p.bloom?'#fff5b5':'#beff7c')}
  if(fieldState(p)===5){let phase=(T*.0007+j*.371)%4;if(phase<.7)petalStar6(x+17-21*phase,z-31-15*phase,sin(phase/.7*PI)*8,'#ffffec')}
 }
 if(!blooms.length)return
 for(let j=0;j<Math.min(4,blooms.length+1);j++){
  let r=T*.00029+j*7.7,n=floor(r),u=(r-n),f=clamp((u-.37)/.63,0,1),e=f*f*(3-2*f),a=blooms[n%blooms.length],b=blooms[(n+1)%blooms.length],q=sin(f*PI)
  let x=a.x+(b.x-a.x)*e+19*cos(r*6)+22*q*sin(r*9),y=a.y+(b.y-a.y)*e-51*q+9*sin(r*8)
  blob(c,x,y+48+q*37,7,3,'#512e2034')
  c.save();c.translate(x,y);c.rotate(.21*sin(T*.006+j));if((b.x-a.x)*q-sin(r*6)<0)c.scale(-1,1)
  let flap=.14+.86*abs(cos(T*(j%2?.016:.039)+j))
  if(j%2){
   for(let s of [-1,1]){
    c.save();c.scale(1,s*flap);blob(c,3,9,10,12,'#633531',-.55);blob(c,3,9,8,10,'#ff9650',-.55);blob(c,-8,6,6,8,'#f5623b',.25);blob(c,6,14,3.5,2,'#fff096',-.6);blob(c,-7,7,2,3,'#ffd84c');c.restore()
   }
   blob(c,0,0,10,2.7,'#522604');line(c,[[11,-3],[7,1],[12,4]],'#482e2d',1)
  }else{
   for(let h=0;h<2;h++)blob(c,-2+h*5,-5-5*flap,3.6,7*flap,'#fffef3ce',-.77+h)
   blob(c,0,0,9,6,'#6b401c');blob(c,-1,-1,7,5,'#ffc22b')
   for(let xx of [-4,1])blob(c,xx,-.6,1.5,5,'#774318')
   blob(c,6,0,4,4,'#573620');blob(c,7,-1,1,1,'#fff')
  }
  c.restore()
 }
}

// 农田水渠，槽内的水从扬水轮往西流。不同等级用不同的槽壁和齿轮材质。
function ditchGround6(){
 let level=nflag('canal');if(!level)return
 let w=clamp(buildClock6(4)*1.3,0,1),x=F+195,z=proj(F,G+504),l=878*w
 let tones=[null,['#64341f','#c88643','#ffe1a3'],['#594139','#ba8966','#ffe8bf'],['#5e4538','#e3a83d','#fff9a2']][level]||[]
 for(let [d,col] of [[41,'#54371862'],[34,tones[0]],[30,tones[1]],[25,tones[2]],[22,'#62422f'],[19,'#248ea2'],[14,'#46d9db']])line(c,[[x,z-(d>35?-5:0)],[x-l,z-(d>35?-5:0)]],col,d)
 for(let j=0;j<l;j+=59){for(let u of [-13,13])stamp(c,x-j-3,z+u-3,2,7,7,tones[1],tones[0])}
 for(let j=0;j<57;j++){let r=(j*37+T*.085)%878;if(r>l-7)continue;blob(c,x-r,z+6*sin(j*29+T*.003),3+2*sin(j),1.2,'#eaffffd5')}
 for(let i=0;i<6;i++){
  let u=x-i*142-36;if(u<x-l)break
  line(c,[[u,z-16],[u+5,z-8]],'#613f2a',13);line(c,[[u,z-16],[u+5,z-8]],tones[1],9);blob(c,u,z-17,8,4,'#ffd480');blob(c,u,z-18,4,2,'#fff1cd')
 }
}
function pump6(o){
 const l=nflag('canal'),x=o.x,z=o.z-6,s=buildClock6(4),t=T*.00073
 c.save();c.translate(x,z)
 if(!l){picture(asset(20),0,2,70,70);c.restore();return}
 blob(c,0,6,63,13,'#59381860')
 for(let a of [-1,1]){line(c,[[a*47,0],[a*16,-56]],'#573420',15);line(c,[[a*47,0],[a*16,-56]],'#cb8549',10)}
 function rim(v,b,h){c.lineWidth=b;c.strokeStyle=h;c.beginPath();c.arc(0,0,v,0,tau);c.stroke()}
 c.translate(0,-46-80*(1-s)**2);c.rotate(t*(1+l*.2))
 for(let i=0;i<10;i++){
  c.rotate(tau/10)
  stamp(c,-4,-46,3,8,48,'#a76a32','#62361b');line(c,[[-2,-39],[-2,-8]],'#fcb85a',2)
  stamp(c,-8,-53,2,17,11,l===1?'#c87932':'#57918c','#67412d');line(c,[[-6,-51],[6,-51]],'#ffea9e',2)
 }
 rim(41,11,'#62341e');rim(41,7,l===3?'#faba3b':'#d4944e');rim(39,2,'#ffda7c')
 blob(c,0,0,13,13,'#753618');blob(c,0,-1,10,10,'#ebac44');blob(c,0,-2,6,6,'#495f66')
 for(let i=0;i<5;i++)blob(c,8*cos(i*1.256),8*sin(i*1.256),1,1,'#fff6bb')
 c.restore()
 for(let j=0;j<15;j++){let u=(t*2+.321*j)%1,r=3*(1-u),px=x-33-36*u,v=z-75*u*(1-u)+5*sin(j)
 blob(c,px,v,r,r*1.24,j%2?'#9cfdff':'white')}
}
function flow6(){
 if(T<waterAt6)return
 waterAt6=T+2900
 let level=nflag('canal');if(level<2||nflag('dry'))return
 let worked=0
 for(let j=0;j<L().plots;j++){
  let p=S.farm[j]
  if(level>=3&&fieldState(p)===4){till(j,4);worked++}
  if(fieldState(p)===2){till(j,2);worked++}
 }
 if(worked){save();if(scene===3)tone(14,.4,.025)}
}
function buildingDust6(o){
 let k=['home','bridge','well','mill','pump6'].indexOf(o.type)
 if(k<0)return
 let t=buildClock6(k);if(t===1)return
 for(let i=0;i<28;i++){
  let d=t*1.36-.36*noise(51,i)
  if(d<=0||d>=1)continue
  let x=o.x+(noise(12,i)-.5)*o.w*1.1,z=o.z-14-93*d+24*sin(i*14)
  if(d<.67){c.save();c.globalAlpha=(1-d*1.49)*.69;blob(c,x,z,15+13*d,11+9*d,i%2?'#ecc795':'#fff0d0');c.restore()}
  petalStar6(x,z-23-d*55,(6+i%6)*sin(PI*d))
 }
}
function trainBed6(g,ox,oy){
 let x=F-157,y=proj(x,G-697)
 if(abs(ox+320-x)>1020||abs(oy+320-y)>590)return
 for(let h of [53,47,41])line(g,[[x-530,y+2],[x+145,y+2]],h===53?'#7655359a':h===47?'#b98a55':'#8b6845',h)
 for(let j=-22;j<=6;j++){let u=x+24*j
  stamp(g,u-7,y-20,2,14,43,'#9d6135','#58371d');line(g,[[u-4,y-18],[u-4,y+18]],'#d89554',2)
  for(let s of [-1,1])blob(g,u,y+16*s,2.6,2,'#4f3c33')}
 for(let s of [-1,1])for(let [d,h] of [[7,'#574639'],[5,'#9b9696'],[2,'#fff2ca']])line(g,[[x-539,y+s*11],[x+152,y+s*11]],h,d)
 for(let u of [x+146,x-535]){stamp(g,u-5,y-39,3,10,59,'#8c4b2c','#4c3929');stamp(g,u-15,y-39,5,30,19,'#aa3920','#4e311f');stamp(g,u-10,y-31,2,20,5,'#ffda96')}
}
function railMist6(o){
 let y=o.z-o.w*.74
 for(let j=0;j<9;j++){
  let t=(T*.00059+j/9)%1,x=o.x-61+74*t+9*sin(t*7),r=4+t*20
  c.save();c.globalAlpha=(1-t)*.52;blob(c,x,y-82*t,r*1.3,r,'#fffae4');blob(c,x-r*.35,y-82*t-4,r*.9,r*.83,'#fff');c.restore()
 }
}


function works6(){
 const sum=(p,n)=>Array.from({length:n},(_,j)=>nflag(p+j)>0).filter(Boolean).length
 let district=sum('rvLevel',20),sea=sum('seaBuilt',9),air=sum('aeroBuilt',12),lvl=nflag('canal'),done=sea+air+district
 let cost=[[45,3,2,0,0],[95,5,4,1,1],[180,8,6,2,3]][lvl]
 let need=['开挖水渠','接通水车','安装除虫灯'][lvl]||'水渠已满级'
 let terms=[
  ['溪谷复兴',district,20,'本地工地','revive6','先修一座，收集各地特产。','bg13'],
  ['潮汐群岛',sea,9,'驾船出海','sail6','开码头，点灯塔，找珍种。','bg15'],
  ['云海三岛',air,12,'前往空港','port','登岛后按 B，解锁岛花。','airpaint6']
 ]
 let deck='<div class="ecojobs6">'+terms.map(([name,n,total,b,a,d,bg])=>'<button class="ecojob6" data-w6="'+a+'"><i class="'+bg+'"><b>'+n+' / '+total+'</b></i><strong>'+name+'<em>'+b+' ›</em></strong><span>'+d+'</span></button>').join('')+'</div>'
 let note=cost?['每级缩短 5% 生长时间。','在原野活动时，自动给缺水的田浇水。','自动除虫，再也不会卡在虫害阶段。'][lvl]:'原野自动浇水、除虫，生长时间缩短 15%。'
 let able=cost&&done>=cost[4]&&cost[0]<=S.gold&&V().mat.slice(0,3).every((n,k)=>n>=cost[k+1])
 let req=cost?['币','原木','石料','晶石','竣工项目'].map((n,j)=>{let v=[S.gold,...V().mat.slice(0,3),done][j];return !cost[j]?'':'<small class="'+(v<cost[j]?'low':'')+'">'+n+' '+v+'/'+cost[j]+'</small>'}).join(''):''
 let u='<div class="ecobox6">'+sprite(8,117,119)+'<div><strong>田间水渠　'+('★'.repeat(lvl)+'☆'.repeat(3-lvl))+'</strong><span>'+note+'</span><div>'+req+'</div></div><section>'+(cost?'<button class="btn '+(able?'green':'')+'" data-w6="dig">'+need+'</button>':'')+(lvl>=2?'<button class="btn slim" data-w6="toggle">'+(nflag('dry')?'恢复自动':'暂停自动')+'</button>':'')+'</section></div>'
 let roots='<div class="ecoTip6">'+sprite(132,51,50)+'<span><b>花田来客</b>　邻地有花，浇水时授粉可增产 1 份。每收 4 次授粉作物得 1 份蜂蜜。<br>相邻的香草能防虫。已收获授粉作物 '+nflag('pollen')+' 次。</span></div>'
 panel('庄园营造册　·　'+done+' / 41',deck+u+roots+row('<button class="btn green" data-w6="barter">收成换建材</button>','<button class="btn" data-w6="near">查看农田</button>',btn('建材商店','supplies()'),btn('家园工程','building()')),982)
 $('shade').firstChild.onclick=e=>{
  let a=e.target.closest('[data-w6]')?.dataset.w6;if(!a)return
  if(a==='near'){if(study6)return hide();return nearCam6()}
  if(a==='barter')return tradeBasket6()
  if(a==='sail6')return sail6.open()
  if(a==='revive6')return revive6.open(scene)
  if(a==='port')return port()
  if(a==='toggle'){flag('dry',nflag('dry')?0:1);save();return works6()}
  if(a!=='dig'||!cost||lvl!==nflag('canal'))return
  if(!able)return toast(done<cost[4]?'先在溪谷、海岛或空岛完成 '+cost[4]+' 处建设':'材料还不够，试试用收成换建材')
  S.gold-=cost[0];for(let j=0;j<3;j++)V().mat[j]-=cost[1+j]
  flag('canal',lvl+1);flag('dry',0);advanceTask(3);hide();if(!active||scene!==3)enter(3,landing(3))
  if(study6)nearCam6()
  gain(0,12,'水渠升到 '+(lvl+1)+' 级');farmBuild6(4)
 }
}
function tradeBasket6(){
 let pick=crops.map((_,k)=>k).filter(k=>qty(gid(k))>=2)
 let html='<div class="basketList6">'+pick.map(k=>{
  let j=gid(k),n=cropBundle6(k)
  return '<button data-box6="'+k+'">'+sprite(k+12,67,66)+'<div><strong>'+crops[k][0]+' × 2</strong><small>库存 '+qty(j)+'</small><em>'+n.map((v,i)=>v?mats[i]+' × '+v:'').filter(Boolean).join('　')+'</em></div></button>'
 }).join('')+'</div>'
 panel('工地餐篮　·　已交 '+nflag('basket6')+' 篮','<p>每篮装两份同种收成。每送满三篮，营造所另送 2 枚晶石。</p>'+(pick.length?html:'<p>仓库里还没有足够的收成。回农场采两份试试吧。</p>')+matLine()+row('<button class="btn" data-w6="works">回营造册</button>','<button class="btn green" data-w6="farm">去收菜</button>'),945)
 $('shade').firstChild.onclick=e=>{
  let a=e.target.closest('[data-box6]'),op=e.target.closest('[data-w6]')?.dataset.w6
  if(op==='works')return works6()
  if(op==='farm'){hide();if(!study6)nearCam6();return}
  if(!a)return
  let k=+a.dataset.box6,j=gid(k);if(qty(j)<2)return
  change(j,-2);let n=cropBundle6(k),x=nflag('basket6')+1
  flag('basket6',x);if(x%3===0)n[2]+=2;n.forEach((v,i)=>V().mat[i]+=v)
  gain(0,3,n.map((v,i)=>v?mats[i]+' +'+v:'').filter(Boolean).join('　'));tradeBasket6()
 }
}
function cropBundle6(k){
 let plus=+(k>=72),a=1+plus+floor(crops[k][5]/33),b=k%3
 return [b===0?a+1:1,b===1?a+1:1,b===2?plus+1:0,+!!(k>=132),+(k>=120&&k<132),+(k>=96&&k<108)]
}


// 近景保留田间工具，收起旅行面板，避免挡住田边。
function fieldBar6(){
 const options=['自动','播种','浇水','施肥','除虫','收获','开垦'],ct=L().plots,occupied=S.farm.filter(Boolean).length
 const title=tool===1?crops[choice][0]+' × '+S.seeds[choice]:tool===3?'肥料 × '+L().fert:tool===6?'田边 ＋ 开垦':tool?options[tool]+' · 拖动使用':'点作物照料 · 点空地播种'
 bar.innerHTML='<div class="gardenHead6"><button data-a="works6">'+sprite(8,60,60)+'<span>风车农场　'+ct+' / 60<small>水渠 '+nflag('canal')+' 级　空地 '+(ct-occupied)+' 块</small></span></button></div><div class="gardenTools6"><button data-a="bag">'+stamp5(19,42,43)+'仓库</button><button data-a="breeding6">'+sprite(135,44,43)+'育种</button><button data-a="nearCam6">返回原野 ×</button></div><div class="garden6"><div class="bedInfo6">'+title+'</div><div class="farmBar6">'+options.map((v,i)=>'<button data-a="tool" data-v="'+i+'" class="'+(i===tool?'select':'')+'">'+(i===1?sprite(12+choice,53,49):i===0?stamp5(0,49,48):icon(["","","can","soilbag","bug","basket","spade"][i],43))+v+'</button>').join('')+'<button data-a="multi6">整片播种</button><button data-a="batch6">一键照料</button></div></div>'
}
const brushed6=new Set()
function brush6(e,first){
 if(first)brushed6.clear()
 if(!active||!study6||!tool||e.buttons!==1||$('shade').firstChild)return false
 let h=hit(e.clientX,e.clientY)
 if(h?.type!=='bed')return false
 let i=h.ref.num
 if(!brushed6.has(i)){
  brushed6.add(i)
  let state=fieldState(S.farm[i])
  if(first||state===tool||tool===3&&state>1)field(i)
 }
 return true
}
canvas.addEventListener('pointerdown',e=>{if(brush6(e,true)){e.preventDefault();e.stopImmediatePropagation()}},true)
canvas.addEventListener('pointermove',e=>brush6(e,false))

