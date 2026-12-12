const tau=PI*2
function render(){
 c.setTransform(dpr,0,0,dpr,0,0);c.save()
 c.translate(width*.5,height*.53);c.scale(zoom,zoom);c.translate(-cam.x,-cam.y)
 let x0=cam.x-width/zoom*.5,y0=cam.y-height/zoom*.53,x1=x0+width/zoom,y1=y0+height/zoom
 for(let a=floor(x0/chunk);a<=floor(x1/chunk);a++)for(let b=floor(y0/chunk);b<=floor(y1/chunk);b++)c.drawImage(tile(a,b),a*chunk-4,b*chunk-4)
 let sprites=[],call=(x,y,id,w,more)=>sprites.push({x,y,id,w,z:proj(x,y),...more})
 hits=[];labels=[]
 let shadowList=[]
 for(let i=floor((x0-400)/500);i<=floor((x1+400)/500);i++)for(let j=floor((y0-180)/compress/500);j<=floor((y1+1040)/compress/500);j++){
 for(let o of landByCell[i+j*100]||[]){
 if(study6&&o.type!=='pump6'&&o.x>F-690-o.w*.5&&o.x<F+169+o.w*.5&&o.y>G-50&&o.y<G+549+o.w*.77)continue
 if(o.x+o.w*.58<x0||o.x-o.w*.58>x1||o.z<y0-24||o.z>y1+o.w*1.6)continue
 if(o.type==='revive')revive6.update(o)
 if(o.type=='trek'){o.done=nflag('post6'+o.idx);o.title=o.site+(o.done?' · 已盖章':'')}
 if(o.type=='star'&&S.took.includes(o.town))continue
 if(o.type=='home'){o.id=V().build[0]<2?234+V().build[0]:100+V().build[0];o.w=V().build[0]?302:250;o.title=structures[0][1][V().build[0]]}
 if((o.type=='node'||o.type=='bouquet')&&nflag('node'+o.node)>Date.now())continue
 if(o.type==='npc')continue
 sprites.push(o)
 }}
 neighbors6(call);wildlife6(call,x0,y0,x1,y1);renderPaths(call,x0,y0,x1,y1);water5(call,x0,y0,x1,y1)
 for(let j=0;j<24;j++){let d=nflag('flower'+j);if(d)call(d%50000,floor(d/50000),29,71)}
 for(let i=0;i<4;i++){let y=bridgeYs[i],x=ridge(y),z=proj(x,y)
 if(x+360<x0||x-360>x1||z<y0-150||z>y1+200)continue
 bridgeFloor(x,y,i==2?V().build[1]:2)
 call(x,y+98,-6,520,{level:i==2?V().build[1]:2,ix:i})}
 if(x0<F+200&&x1>F-810&&y1>proj(F,G)-170&&y0<proj(F,G)+415)farmGround(call)
 if(abs(cam.x-centers[8].x)<width/zoom*.5+490&&abs(cam.y-proj(4800,31440))<height/zoom*.52+520){
 L().pets.forEach((a,j)=>{let k=offset(8,(j%3-1)*148+sin(T*.001+j)*32,302+floor(j/3)*131+cos(T*.001+j)*14)
 call(k.x,k.y,-3,98,{type:'pet',title:breeds[a.k][0],kind:a.k,num:j})})}
 if(travelTo>=0){let a=landing(travelTo);call(a.x,a.y,'map',68,{bob:true,tag:'终点'})}
 if(path.length){
 let arr=[player,...path],ds=0,ii=0
 for(let j=1;j<arr.length;j++){
 let a=arr[j-1],b=arr[j],d=D(a,b)
 for(;ds<d;ds+=32){let u=a.x+(b.x-a.x)*ds/d,v=a.y+(b.y-a.y)*ds/d
 if(u<x0||u>x1)continue;blob(c,u,proj(u,v),5.8,3.7,'#805b38b3');blob(c,u,proj(u,v)-1.5,4.4,3,'#fffde3');ii++}
 ds-=d;if(ii>95)break}
 let e=path.at(-1);c.strokeStyle='#fffcec';c.lineWidth=4;c.beginPath();c.ellipse(e.x,proj(e.x,e.y),22+sin(T*.008)*4,13+sin(T*.008)*2,0,0,tau);c.stroke()
 }
 for(let j=0;j<96;j++){let y=cam.y+cos(j*8.955)*1130,x=ridge(unproj(F+805,y))+sin(482*j)*144
 if(x<x0||x>x1||bridgeYs.some(b=>abs(proj(ridge(b),b)-y)<103))continue
 let r=2+sin(j+T*.003)*2;blob(c,x,y,r*2,1,'#f1ffff');blob(c,x,y,1,r*1.8,'#ecffee')}
 for(let f of trail)blob(c,f.x,f.z,6+(T-f.t)*.019,3+(T-f.t)*.008,'#fffde847')
 if(!study6)wander5(call)
 if(!study6)call(player.x,player.y,-4,mounted?124:117,{type:'me',title:safe(S.name)})
 if(!study6&&nflag('palDue')<=Date.now())call(pal.x,pal.y,-5,62,{type:'pal',title:safe(S.pet)})
 sprites.sort((a,b)=>a.z-b.z)
 for(let o of sprites)under5(o)
 for(let o of sprites)if(o.type!=='memory')drawObject(o)
 if(abs(cam.x-F)<width/zoom*.5+840&&abs(cam.y-proj(F,G))<height/zoom*.6+580){flightBees6();farmSparkle6()}
 for(let o of sprites)if(o.type==='memory'){c.save();let h=c.createRadialGradient(o.x,o.z-31,1,o.x,o.z-31,58);h.addColorStop(0,'#fff6a9ed');h.addColorStop(1,'#fff94300');blob(c,o.x,o.z-31,58,58,h);drawObject(o);c.restore()}
 for(let p of particles){let t=(T-p.t)/p.len;if(t<0||t>1)continue;let x=p.x+(p.tx-p.x)*t,y=p.z+(p.tz-p.z)*t-157*4*t*(1-t);if(p.icon)picture(img(p.icon),x,y,45,45);else blob(c,x,y,6*(1-t),5*(1-t),p.color)}
 if(V().weather==3){c.fillStyle='#2925676b';c.fillRect(x0,y0,x1-x0,y1-y0)
 for(let o of sprites)if(o.lamp||o.type=='hall'||o.id==24||o.id==-4){let x=o.x,y=o.z-o.w*.49,u=o.w*1.8,gr=c.createRadialGradient(x,y,1,x,y,u);gr.addColorStop(0,'#ffd7756f');gr.addColorStop(1,'#eebb6100');c.fillStyle=gr;c.fillRect(x-u,y-u,u*2,u*2)}}
 else if(V().weather==2||V().weather==1){c.fillStyle=V().weather==2?'#ff80262c':'#4970ac38';c.fillRect(x0,y0,x1-x0,y1-y0)}
 c.restore()
 atmosphere5()
 weatherFX()
 if(laying>=0)return drawSites()
 hover=hit(mouse.x,mouse.y)
 if(!$('game').classList.contains('photo')&&!document.body.classList.contains('quiet4')){
 labels.forEach(l=>caption(...l))
 if(hover&&hover.title&&!hover.tag&&hover.type!='me')caption(hover.title,clamp(mouse.x,90,width-90),clamp(mouse.y-34,39,height-38),1)
 for(let b of bubbles){let sp=screen(b.x,b.y);caption(b.s,sp.x,sp.y-122-(T-b.t)*.047,1)}
 }
}
function caption(text,x,y,kind=0){
 if(y<0||y>height+30||x<0||x>width)return
 let f=round(clamp(base*.96,.88,1.12)*(kind==1?16:15))
 c.font='800 '+f+'px "PingFang SC",sans-serif';let w=c.measureText(text).width+21
 if(kind==2||kind==3){c.textAlign='center';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#482218';c.strokeText(text,x,y+4);c.fillStyle=kind===2?'#fffdd7':'#fff';c.fillText(text,x,y+4);return}
 stamp(c,x-w/2,y-14,14,w,27,kind==1?'#1b594af5':'#723819ed','#ffebad')
 c.textAlign='center';c.fillStyle='#fffadf';c.fillText(text,x,y+5)
}
function drawObject(o){
 let {x,y,w,z,id,type}=o,a,h=w,m=o.mirror,up=o.bob?14+sin(T*.004+x)*7:0
 if(id==-6)return bridgeRail(o)
 if(id==-4||id==-1||id==-5||id==-3){
 let pet=id==-5,n=id==-1?residents[o.town]?.[0]:null
 if(id==-1){a=asset(neighbour5(o.town));h=w*1.13;w=h*a[3]/a[4];m=o.mind?o.mind.look:o.x<player.x}
 if(id==-3)a=[vector('pet'+o.kind,()=>critter(o.kind,180)),0,0,180,180]
 if(id==-4){a=heroArt();h=126;w=h*a[3]/a[4];m=dir5==3?flip<0:flip<0&&!walking
 if(mounted){let cart=asset(27);picture(cart,x,z,147,117,m);w=h=87;up=64}
 if(walking){up+=abs(sin(stepTime))*5;c.save();c.translate(x,z);c.rotate(sin(stepTime)*.063);c.translate(-x,-z)}
 up+=jump;if(mode=='dance')up+=abs(sin(T*.007))*33}
 if(pet){a=asset(10);up=34+sin(T*.005)*9;m=flip>0;w=58+stage()*6;h=w*.86}
 if(id==-1){
 let q=o.mind,f=q?(worldTick6-q.from)*.001:0
 up=q?.walk.length?abs(sin(q.step))*7:q?.phase==='bounce'?abs(sin(f*6.15))*19:q?.phase==='dance'?abs(sin(f*7))*9:sin(T*.003+o.town)*1.8
 if(q?.phase==='dance')x+=12*sin(f*9)
 }
 if(id==-4)x+=m?5:-5
 }else if(id==-2){drawPost(o);h=101}
 else if(type==='bed'&&id===99){youngPlant6(o);h=60}
 else if(type==='pump6'){pump6(o);h=105}
 else if(id!=null){a=img(id);h=w*clamp(a[4]/a[3],.66,1.8);if(id>=100&&id<200||id>=400)h=w*.91}
 
 let bottom=z+6-up
 if(a){
 let px=player.x,py=proj(px,player.y)
 if(!study6&&id>=0&&(w>105||type==='bed')&&abs(x-px)<w*.58&&py<z-4&&py>z-h-40)c.globalAlpha=.46
 if(hover&&hover.ref==o&&o.type){c.shadowColor='#fffcdc';c.shadowBlur=13}
 picture(a,x,bottom,w,h,m)
 c.globalAlpha=1;c.shadowBlur=0
 if(id==-4&&walking)c.restore()
 }
 if(type==='npc')npcMood6(o,x,bottom,h)
 if(id==-1&&type=='npc'&&o.mind.speak<worldTick6&&!['look','wave','dance','pour','heart'].includes(o.mind.phase)&&(!nflag('story'+o.town)||outbox6()===o.town)||type=='star'||type=='seal'&&!nflag('bell'+o.town)||type=='node'){
 let y1=bottom-h-6+sin(T*.005+x)*4
 if(id==-1&&type=='npc'){blob(c,x,y1,13,14,'#a44c20');blob(c,x,y1-2,11.8,12,'#ffce34');c.font='900 19px sans-serif';c.textAlign='center';c.fillStyle='#713914';c.fillText('!',x,y1+5)}
 else {let b=sin(T*.003+x)*4+6;line(c,[[x-b,y1],[x+b,y1]],'#ffffb3',3);line(c,[[x,y1-b],[x,y1+b]],'#fffffd',3)}
 }
 if(!type)return
 if(type==='revive')revive6.draw(o)
 if(type==='rail')railMist6(o)
 if(type==='home'||type==='well'||type==='mill'||type==='pump6')buildingDust6(o)
 if(type==='trek'&&!o.done){picture(asset(23),x,bottom-h-7+sin(.005*T)*6,48,41)}
 if(type==='project'&&ripe5(o.num)&&laying<0){let y=bottom-h-22+4*sin(.004*T);blob(c,x,y,19,19,'#fff7c5');blob(c,x,y,17,17,'#28745a');line(c,[[x-9,y],[x-2,y+7],[x+10,y-7]],'#fff9d5',5)}
 let s=screen(x,y),sy=s.y+(6-up)*zoom
 if(type=='bed'){sy=s.y+5*zoom;h=64;if(o.mark)picture(img(o.mark),x+22+(o.mark==='bug'?3*sin(T*.009+o.num):0),z-29+3*sin(T*.005+o.num),22,26)}
 let tag=!study6&&(type==='trek'||type==='revive'||type==='rail'||type==='pump6'||type=='hall'||type=='npc'||type=='bridge'&&!V().build[1]||type=='airfield'&&!o.bob)&&zoom>.52&&D(o,player)>103
 if(type=='me'&&!walking&&mode=='sit')up=0
 if(tag)labels.push([o.title,s.x,s.y+11*zoom+(type=='npc'?8:0),id==-4?2:id==-1?3:0])
 if(held>=0&&o.type=='seal'){let a=screen(x,y);labels.push(['点这里投掷',a.x,a.y-111*zoom,1])}
 if(o.type=='mail'&&nflag('mail')&&stops()[nflag('mail')-1]==o.town){let a=screen(x,y);labels.push(['投递到这里',a.x,a.y-110*zoom+8*sin(T*.005),1])}
 if(o.type=='seal')o.title=nflag('bell'+o.town)?'已点亮 · 风铃柱':'风铃柱 · 检查'
 if(o.type=='bridge')o.title=V().build[1]?'加固河桥':'修复木桥'
 let box=type=='bed'?82:w
 hits.push({x:s.x,y:sy,w:box*zoom,h:h*zoom+12,ref:o,title:o.title,type,tag})
}
function drawPost(o){let {x,z}=o,lit=nflag('bell'+o.town)
 picture(asset(39),x,z+6,76,135)
 picture(img(lit?'star':bellItem(o.town)),x+14,z-34,29,29);if(lit)blob(c,x+12,z-51,24+sin(T*.003)*3,27,'#fff39c57')
}
function bridgeFloor(x,y,n){
 let z=proj(x,y),clr=n>1?'#e0bf90':'#d79b55'
 for(let j=-12;j<=12;j++){if(!n&&abs(j)<5)continue
 let t=y===G?buildClock6(1):1,b=clamp((t-.015*(j+12))/.39,0,1)
 if(b>0){c.save();c.globalAlpha=b;c.translate(0,-91*(1-b)**2+11*sin(PI*b)**3);bridgePanel(x,y,n,j);c.restore()}}
 if(y===G&&buildClock6(1)<.72)return
 for(let j=-4;j<=4;j++){if(!n&&abs(j)<2)continue;let u=x+61*j,v=proj(u,y)-66
 postTrim(u,v,n>1)
 if(j!=4&&(n||j<-2||j>0))line(c,[[u,v-26],[u+61,proj(u+61,y)-92]],n>1?'#fff6d0':'#f89a4e',9)}
}
function bridgeRail(o){let {x,y,level,ix}=o
 if(ix===2){buildingDust6({...o,z:proj(x,G)});if(buildClock6(1)<.72)return}
 for(let j=-4;j<=4;j++){if(!level&&abs(j)<2)continue;let u=x+61*j,v=proj(u,y-6)
 postTrim(u,v,level>1)
 if(j!=4&&(level||j<-2||j>0)){let p=[[u,v-20],[u+61,proj(u+61,y-6)-20]];line(c,p,'#7c4926',14);line(c,p,level>1?'#fff0bf':'#f99b4f',9)}
 if(level==3)picture(img(j%2?29:30),u,v-28,j%2?56:47,j%2?46:65)}
 if(ix==2){let s=screen(x,y);hits.push({x:s.x,y:s.y,w:440*zoom,h:172*zoom,ref:{x:x-218,y:y-80,type:'bridge'},type:'bridge',title:level?'河桥 · 加固':'修复木桥'})}
}
function bedCenter(id){return pt(F-245+(id%10-4.5)*79,G+194+(floor(id/10)-2.5)*91)}
function farmGround(call){
 if(sk('final')){let points=[];for(let k=0;k<=28;k++){let u=F-646+k*41,v=proj(u,G-164)-210+sin(k*PI/14)**2*62;points.push([u,v]);if(k%2)polygon(c,[[u-15,v],[u+15,v],[u+3,v+32]],['#bf4331','#fffad1','#4ca890','#f4ac35'][k%8>>1])}line(c,points,'#8d5d35',3)}
 let plots=V().land
 for(let i=0;i<19;i++){let x=F-651+i*54,v=proj(x,G+568);if(i==13||i==14)continue
 if(i!==12&&i!=18)for(let h of [12,30]){let p=[[x,v-h],[x+54,v-h]];line(c,p,'#763e21',13);line(c,p,'#df9754',9);line(c,p.map(([x,y])=>[x,y-3]),'#ffdb8d',3)}
 stamp(c,x-9,v-43,4,17,52,'#c56c35','#6d3318');stamp(c,x-8,v-44,4,15,8,'#ffe3a9');if(i%3===0)call(x,G+593,29,58)}
 for(let j=0;j<21;j++){let x=F-683+j*55,y=G-109+sin(j*.5)*16,z=proj(x,y)
 if(j%4!=1){blob(c,x,z,15+j%7,7,'#87592d59');blob(c,x,z-2,14+j%7,7,'#fbe4b5b3')}
 if(j%4===0&&V().style)call(x,y,j%2?29:112+([0,9,39,47][V().style]),53)}
 dirtBeds(plots);ditchGround6()
 plots.forEach((k,j)=>{
 let {x,y}=bedCenter(k),v=proj(x,y)
 let p=S.farm[j],s=fieldState(p),id=p?(s==5?400+p.kind:p.phase?99:'pack'):null
 if(!p){line(c,[[x-9,v],[x+9,v]],'#fff3bc',4);line(c,[[x,v-9],[x,v+9]],'#fff3bc',4)}
 call(x,y+34,id,p?s==5?82:p.phase?53:36:60,{num:j,phase:p?.phase,type:'bed',title:p?crops[p.kind][0]+(p.bloom?' · 已授粉':'')+(p.shield?' · 防虫':'')+(perennial6(p.kind)?' · 第'+((p.season||0)+1)+'季':'')+' · '+[0,0,'浇水',seconds(p.end)+' 秒','除虫','收获'][s]:'播种',mark:s==2?'water':s==4?'bug':p?.fert?'soilbag':''})
 })
 if(tool==6)for(let k of frontiers()){
 let {x,y}=bedCenter(k),v=proj(x,y),s=screen(x,y)
 stamp(c,x-37,v-29,8,74,56,'#ffef9d80','#fffdd6');c.font='900 27px sans-serif';c.fillStyle='#ffffe5';c.textAlign='center';c.fillText('+',x,v+6)
 hits.push({x:s.x,y:s.y+28*zoom,w:76*zoom,h:56*zoom,ref:{x,y,type:'expand',k},type:'expand',title:'开垦 · '+plotPrice()+' 币'})}
}
function weatherFX(){
 let rain=V().weather==1,snow=scene==4,night=V().weather==3,amount=rain?138:snow?90:25
 for(let j=0;j<amount;j++){
 let x=((noise(j,21)*width+sin(T*.0007+j)*46+width-cam.x*.17)%width+width)%width
 let y=((noise(j,122)*height+T*(rain?.76:snow?.059:.017)+height-cam.y*.32)%height+height)%height
 if(rain)line(c,[[x,y],[x-4,y+14]],'#d9f8ff95',1.4)
 else if(snow)blob(c,x,y,3,3,'#ffffffce')
 else if(night){blob(c,x,y,7,7,'#ffff8640');blob(c,x,y,2,2,'#ffffa2')}
 else {blob(c,x,y,3.8,2,j%3?'#fff6b3ab':'#ffd5adce',j+T*.002)}
 }
}
function renderPaths(call,x0,y0,x1,y1){
 for(let i=0;i<20;i++){
 let {x,y}=centers[i],z=proj(x,y)
 if(x<x0-983||x>x1+983||z<y0-841||z>y1+860)continue
 if(i==1||i==15){
 let ux=x+(i==1?12:-15),v=y+(i==1?146:179)
 for(let j=0;j<12;j++){let zz=proj(ux,v+j*32);stamp(c,ux-105,zz,4,212,24,j%2?'#e39c57':'#f4b361','#934f23')
 if(j%3==0)for(let s of [-1,1]){stamp(c,ux+98*s-12,zz-22,5,24,39,'#b26732','#723c29');blob(c,ux+98*s,zz-22,12,7,'#f9c283')}}
 for(let j=0;j<13;j++){let u=x+sin(j*8.97+T*.00042)*604,v=y+396+cos(j*5.8+T*.00074)*128;if(!water(u,v)||abs(u-ux)<122)continue;let z=proj(u,v);blob(c,u,z,16,6,'#0b8baf92');polygon(c,[[u+8,z],[u+23,z-10],[u+23,z+8]],'#1386a288')}
 call(x-227,y+409,37,160,{type:'boat',title:i==1?'湖心垂钓':'海湾拾贝',town:i,bob:true})
 }
 if(i==0||i==7||i==12||i==17||i==6){
 for(let k=0;k<3;k++){
 let a=T*.00032+i*.77+k*2.1,rx=x+cos(a)*401,ry=y+sin(a)*210+198
 if(water(rx,ry))continue
 call(rx,ry,-1,85,{type:'visitor',title:['阿雪','桃桃','岩豆'][k],town:[4,9,14][k],mirror:sin(a)<0})}}
 if(i==16||i==5||i==18){
 for(let j=0;j<30;j++){
 let u=x+sin(j*3.491+T*.0003)*701,v=z+cos(j*25.05+T*.00041)*315,s=sin(T*.012+j)
 if(i==18){blob(c,u,v,4+abs(s)*4,4,j%2?'#f6703f':'#ab58e9',.65);blob(c,u+7,v,4+abs(s)*3,4,'#fdeb56',-.65)}
 else{blob(c,u,v,9+s*3,9+s*3,'#ffe55a44');blob(c,u,v,3,3,'#fcff93')}
 }}
 if(i==13&&!V().build[1]){let q=x-905;for(let j=-3;j<=3;j++)call(q,y+j*86,28,109,{type:'bridge',title:'修好农场的桥后开放'})}
 }
}
