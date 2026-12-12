const buildings=[0,36,9,3,10,42,15,2,4,6,5,16,1,12,13,14,11,7,17,38]
const biomes=[ [18,20,19],[25,18,23],[18,19,26],[18,19,20],[22,22,21],[24,24,21],[20,18,26],[20,21,18],[19,18,25],[20,18,19],[20,25,18],[19,20,26],[18,20,26],[26,21,18],[21,21,26],[23,23,25],[24,21,21],[26,18,20],[20,20,25],[23,20,23]]
const paint=['#9bd155','#82cd66','#a3d951','#abdb53','#e6f8ff','#68bba1','#b6db65','#96cf72','#bbd85b','#b2dc57','#9cd968','#addf67','#a3d859','#bfce54','#a1c997','#ffda84','#76b8a3','#9ad95d','#a8df77','#87dea3']
const west=(i)=>[7,8,17,16,39,40,43,44,12,34,17,33,34,28,40,37,41,34,29,41][i]
const east=(i)=>[6,37,33,108,21,41,35,32,19,34,29,19,7,3,40,36,40,16,20,37][i]
let landByCell={},blocked,blocks={},nexts=[],ribbon=[]
function hRoad(x,i){return bridgeYs[i]+(i==2?-170*exp2((x-F+390)/520,0):0)+115*sin((x-origin6)*PI/1140)*clamp(abs(x-F-805)/730,0,1)*clamp((abs(x-F)-600)/650,0,1)}
function vRoad(y,i){return origin6+Xstep*i+125*sin((y-origin6)*PI/1110)+(i==2?168*exp2(0,(y-G-80)/550):0)}
function roadDist(x,y){let i=clamp(round((x-origin6)/Xstep),0,4),j=clamp(round((y-origin6)/Ystep),0,3)
return Math.min(abs(x-vRoad(y,i)),abs(y-hRoad(x,j)))}
function populate(){
 objects4=[];landByCell={};blocks={};roads=[];let r=rng(782984)
 function ribbonPath(pts,w){roads.push({pts:pts.map(([x,y])=>[x,proj(x,y)]),w})}
 for(let j=0;j<4;j++)ribbonPath(Array.from({length:1810},(_,k)=>{let x=490+k*25;return [x,hRoad(x,j)]}),124)
 for(let j=0;j<5;j++)ribbonPath(Array.from({length:1410},(_,k)=>{let y=795+k*25;return [vRoad(y,j),y]}),164)
 for(let i=0;i<20;i++){
 let {x,y}=centers[i],b=buildings[i],shade=(i==5||i==16)
 let loc=(dx,dy,id,w,rad,more)=>add(x+dx,y+dy,id,w,rad,{town:i,...more})
 if(i!=3){
 let size=[494,348,390,0,415,344,425,412,378,383,444,345,485,374,411,397,433,390,357,420][i]
 loc((i==5||i==18?-104:i==15?114:0),-97,b,size,round(size*.31),{type:'hall',title:names[i],walled:true})
 loc(i==15?353:i==18?-450:-455,i==15?539:i==4?-172:i==1?108:-55,west(i),i==0?311:i==4?510:i==7?160:i==15?180:195,i==0?88:45,{type:'stall',side:0,title:sideName(i,0)})
 loc(i==1?380:i==15?503:i==5?404:438,i==1?390:i==19?208:i==15?-96:i==7?-220:i==18?-147:-42,east(i),i==0?323:i==12?310:i==7?109:207,i==0?90:55,{type:'stall',side:1,title:sideName(i,1)})
 if([0,2,6,7,9,11,12,17].includes(i)){loc(-302,83,30,85,16,{lamp:true});loc(308,82,30,85,16,{lamp:true,mirror:true})}
 else {loc(-326,54,i==4?22:i==5||i==14||i==16?40:i==15?23:27,118,18,{});loc(319,99,i==4?22:i==5||i==14||i==16?40:i==15?23:27,103,18,{})}
 loc(-490,231,31,80,19,{type:'guide',title:'路牌'})
 loc(i==15?-222:255,i==15?228:i==1?135:301,33,128,30,{type:'bench',title:'坐一会儿'})
 loc(i==15?-316:206,i==15?-162:77,32,72,15,{type:'mail',title:'投递信件'})
 if(i===0||i===12||i===7)loc(-210,340,i==12?34:8,192,59,{type:'fountain',title:i==12?'今日市集':'许愿池'})
 if(i==4)for(let k=-3;k<4;k++)loc(k*330,-692+r()*154,39,490+r()*190,82,{})
 if(i==16||i==5||i==14)for(let k=0;k<11;k++)loc((k%2?1:-1)*(615+r()*260),r()*1170-520,40,65+r()*100,34,{})
 }else{
 loc(-236,-174,236,247,66,{type:'mill',title:'风车磨坊'})
 loc(-558,-177,234,248,62,{type:'home',title:'我的家'})
 loc(76,-195,237,129,39,{type:'well',title:'水井'})
 loc(437,-115,238,232,65,{type:'seed',title:'种子铺'})
 loc(-401,-117,32,64,15,{type:'mail',title:'投递信件'})
 loc(368,203,31,89,21,{type:'guide',title:'路牌'})
 loc(372,-50,30,76,16,{lamp:true})
 loc(-670,35,19,180,25,{type:'apple',title:'苹果树'})
 loc(355,534,33,132,24,{type:'bench',title:'坐一会儿'})
 for(let j=0;j<7;j++)loc(-562+93*j,520,29,49+r()*29,0,{})
 for(let [u,v,z,w] of [[-440,-406,18,287],[-105,-387,19,209],[0,-490,21,194],[273,-386,20,240],[546,-347,18,209],[534,372,25,192],[-621,551,18,235],[-674,-334,25,179],[-604,-148,27,76],[-396,-197,29,72],[-87,-209,27,122],[0,-170,29,57],[356,-110,29,81],[513,157,27,99],[350,299,29,74],[523,503,29,95],[74,506,27,63]])loc(u,v,z,w,w>150?21:0,z==19?{type:'apple',title:'苹果树'}:{})
 }
 loc(i==3?286:-198,i==3?-14:88,-1,105,0,{type:'npc',title:i==3?'站长橡果':residents[i][0]?.[2]||'小茸',homeX:x+(i==3?286:-198)})
 loc(i==3?371:-559,i==3?-526:-313,'star',48,0,{type:'star',title:'金星',bob:true})
 loc(i==3?430:i==15?-492:510,i==3?403:i==15?356:i==1?147:292,-2,84,12,{type:'seal',title:'风铃柱'})
 loc(i==3?-722:-605,i==1?183:378,35,144,24,{type:'taxi',title:'热气球站'})
 for(let k=0;k<8;k++){
 let a=k*PI/4+.08*i,l=660+r()*176,u=round(l*cos(a)),v=round(l*sin(a))
 if(water(x+u,y+v)||roadDist(x+u,y+v)<119||i==3&&v<575&&v>-500)continue
 loc(u,v,[28,19,29,40,27,28,29,19][k],k==1||k==7?167:96,24,{type:'node',node:i*8+k,kind:k,title:['采石','摘果','采花','取晶','草药','采石','采花','摘果'][k]})
 }
 let rr=rng(100+i)
 for(let m=0;m<105;m++){
 let a=rr()*PI*2,u=cos(a)*(580+rr()*500),v=sin(a)*(444+rr()*604)
 if(i==3&&abs(u)<720&&abs(v)<634||abs(u)<510&&abs(v)<495||water(x+u,y+v)||roadDist(x+u,y+v)<135)continue
 loc(u,v,rr()<.42?29:27,50+rr()*65,0,{})
 }
 }
 for(let [i,y] of bridgeYs.entries()){
 let x=ridge(y)
 add(x-222,y+136,31,82,0,{type:i==2?'bridge':'map',title:i==2?'河桥':'路牌'})
 for(let d of [-1,1])add(x+224*d,y-101,30,84,17,{lamp:true})
 }
 placeTrails6(ribbonPath)
 for(let j=0;j<94200;j++){
 let x=r()*W,y=r()*H,id=area(x,y),center=centers[id],d=D(center,{x,y}),road=roadDist(x,y),deep=d>880
 if(water(x,y)||nearTrail6(x,y)||road<117||d<620||id==3&&abs(x-F)<845&&abs(y-G)<731||abs(y-center.y)<480&&abs(x-center.x)<720||abs(x-ridge(y))<218)continue
 let k=r(),p=biomes[id],ix=k<.48?p[floor(r()*3)]:k<.7?27:k<.85?28:29
 let w=ix<27?(deep?145:107)+r()*119:45+r()*73
 if(ix<27&&road<151)continue
 add(x,y,ix,w,ix<27?round(w*.115):ix==28?19:0,{type:ix==19?'apple':'',title:'苹果树',mirror:r()>.5})
 }
 for(let k=0;k<1590;k++){
 let y=r()*H,x=ridge(y)+(r()<.5?-1:1)*(179+r()*61)
 if(bridgeYs.some(b=>abs(b-y)<168))continue
 add(x,y,[27,28,29][k%3],30+r()*60,0)
 }
 for(let j=0;j<3;j++)for(let k=0;k<5;k++){
 let id=[4,0,9][j],a=offset(id,-900+455*k,-652)
 add(a.x,a.y,[10,16,16][j],189+r()*97,60,{type:'cottage',title:'拜访邻居',town:id})
 }
 for(let i=0;i<20;i++){
 let {x,y}=centers[i]
 for(let [xx,yy,j] of [[-340,85,29],[268,82,27],[-392,-68,27],[531,-66,29],[-86,-112,29],[181,-102,29],[-591,165,27],[396,258,29],[-296,332,27]]){
 if(i!=3&&!water(x+xx,y+yy))add(x+xx,y+yy,i==4?22:j,57+r()*43,0)}
 }
 dress();landscape5();add(F+217,G+515,-7,109,0,{type:'pump6',town:3,title:'田间水渠'});add(F+399,G-562,241,325,70,{type:'airfield',town:3,title:'山谷空港'});add(F+620,G-690,240,278,0,{type:'airfield',town:3,title:'松果号飞艇',bob:true});if(typeof revive6!=='undefined')revive6.place();for(let o of objects4){
 // 东岸桥头到木场留出连续的通道
 if(o.x>F+1090&&o.x<F+Xstep+20&&o.y>G-45&&o.y<G+232&&!['hall','npc','mail','stall','star'].includes(o.type)){
 o.y=o.y<G+40?G-76-noise(o.x,o.y)*71:G+247+noise(o.x,o.y)*63
 o.z=proj(o.x,o.y)
 }
 let k=(floor(o.x/500)+floor(o.y/500)*100);(landByCell[k]??=[]).push(o)
 if(!o.rad)continue
 let ry=o.walled?o.rad*.72:o.rad,cx=o.x,cy=o.y-ry*.75
 for(let i=floor((cx-o.rad)/32);i<=ceil((cx+o.rad)/32);i++)for(let j=floor((cy-ry)/32);j<=ceil((cy+ry)/32);j++)if(((i*32-cx)/o.rad)**2+((j*32-cy)/ry)**2<1)blocks[i+j*1536]=1
 }
}
// Terrain underlays are drawn once per visible block and discarded behind you.
const chunk=640
function tile(tx,ty){
 let key=tx+100*ty
 if(tiles.has(key)){let t=tiles.get(key);tiles.delete(key);tiles.set(key,t);return t}
 const pad=4,ox=chunk*tx,oy=chunk*ty,a=document.createElement('canvas');a.width=a.height=chunk+pad*2
 let g=a.getContext('2d'),r=rng((tx*1961+ty*713)>>>0)
 g.translate(-ox+pad,-oy+pad);g.fillStyle='#9bd553';g.fillRect(ox-pad,oy-pad,chunk+pad*2,chunk+pad*2)
 const ymid=unproj(ox+320,oy+320)
 for(let i=0;i<20;i++){
 let {x,y}=centers[i],z=proj(x,y)
 if(abs(x-ox-320)>7510||abs(z-oy-320)>5540)continue
 g.save();g.translate(x,z);g.scale(1,.72);let grd=g.createRadialGradient(0,0,2540,0,0,6490);grd.addColorStop(0,paint[i]);grd.addColorStop(.53,paint[i]+'e7');grd.addColorStop(1,paint[i]+'00');g.fillStyle=grd;g.fillRect(-6570,-6570,13140,13140);g.restore()
 }
 meadow(g,ox,oy,ymid);for(let i=floor(ox/80)-3;i<ox/80+12;i++)for(let j=floor(oy/65)-3;j<oy/65+14;j++){
 let v=noise(i,j),x=i*80+45*v,y=j*65+noise(j,i)*51
 blob(g,x,y,62+v*94,24+v*31,v<.44?'#166c4007':'#fcff8d09',.18-v*.31)
 }
 let near=area(ox+310,ymid)
 for(let j=0;j<250;j++){
 let x=ox+r()*646,y=oy+r()*646
 if(j%9==0){let u=r()*4;line(g,[[x-4-u,y-u],[x,y+4],[x+2,y-4-u]],'#45913b56',1.7);line(g,[[x+3,y+3],[x+7,y-1]],'#f3fe777a',2)}
 else blob(g,x,y,1+r()*4,1+r()*1.5,j%3?'#f6ff9e66':'#2a916642')
 }
 for(let j=0;j<37;j++){
 let x=ox+r()*634,y=oy+r()*635
 for(let k=0;k<(near==18?11:3);k++){let u=x+r()*22,v=y+r()*14,clr=['#fffeda','#fa9dad','#ffffd5','#ffdc27'][j%4]
 blob(g,u+2,v+3,6,3,'#3977386e');for(let t=0;t<5;t++)blob(g,u+cos(t*1.257)*3,v+sin(t*1.257)*2.8,2.6,2.6,clr);blob(g,u,v,2.4,2.4,'#f69b15')}
 }
 for(let {pts,w} of roads){
 if(pts[0][0]==pts.at(-1)[0]&&abs(pts[0][0]-ox-320)>760)continue
 if(pts.length>1690&&abs(pts[0][1]-oy-320)>940)continue
 if(pts.length<1400&&abs(pts[0][0]-ox-320)>5900)continue
 let seg=pts.filter(([x,y])=>abs(x-ox-320)<670&&abs(y-oy-320)<670);if(seg.length<2)continue
 dirt(g,seg,w)
 seg.forEach(([x,y],j)=>{let t=rng(x*12+y*9)
 for(let k=0;k<9;k++){let dx=t()*w*.84-w*.42,dy=t()*w*.84-w*.42;blob(g,x+dx,y+dy,2+t()*8,1+t()*4,k%3?'#dd98512c':'#fff9c786')}
 })
 }
 for(let i=0;i<20;i++){
 let {x,y}=centers[i],z=proj(x,y)
 if(abs(x-ox-320)>1290||abs(z-oy-320)>940||i==3)continue
 let town=[0,6,7,12,17].includes(i)
 if(!town){
 let r2=rng(871+i)
 if(i===14||i===5||i===16){for(let j=0;j<3;j++){let u=j*151+226;g.strokeStyle=i==14?'#68587d88':'#fffcd5ac';g.lineWidth=9;g.beginPath();g.ellipse(x,z,u,u*.5,0,0,7);g.stroke()}}
 if(i===4||i===18||i===5||i===16||i===8||i===10||i===13||i===2||i===11){
 let snow=i==4
 for(let j=0;j<125;j++){let a=r2()*tau,u=x+cos(a)*r2()*747,v=z+sin(a)*r2()*471
 blob(g,u,v,86+r2()*50,48,snow?'#f5fdffcd':i==16||i==5?'#438d898f':i==18?'#c2ee6888':'#9ac75350')}
 for(let j=-13;j<14;j++){let u=x+j*44,v=z+31*sin(j*.4)+29;blob(g,u,v,20,9,'#684a356e');blob(g,u,v-3,20,8,snow?'#b3d5e2':'#ffe6ba')}
 for(let j=0;j<178;j++){let px=x+Math.floor(r2()*1340-670),py=z+r2()*765-345
 blob(g,px,py,6,3,snow?'#b5e2ed':i==18?(j%2?'#ffccfb':'#ffffbc'):'#e6ed8a63')}
 }
 continue}
 if(i===7||i===17){for(let k=-6;k<=6;k++)for(let j=-6;j<=6;j++){let a=x+j*68+(k%2)*29,b=z+k*43;stamp(g,a-36,b-21,7,68,43,k%2?'#f9deb5':'#fff1ce','#d0a07c')}continue}
 g.save();g.translate(x,z);g.scale(1,.61)
 for(let [r,col] of [[516,'#8f743f96'],[509,'#fff6c8'],[503,town?'#d78c69':'#e6be74'],[488,town?'#ffeecc':'#ffdb92'],[476,town?'#d29772':'#f4c576']])blob(g,0,0,r,r,col)
 for(let k=0;k<11;k++){let n=k*5+6,rad=20+43*k
 for(let l=0;l<n;l++){let start=(l+.078+(k%2)*.5)*2*PI/n
 g.strokeStyle=(town?['#f7ddbd','#ffedcc','#f9e3c8','#ffe3b7']:['#ffe1a0','#ffdc90','#ffe6a9','#ffdf9f'])[(l*k+3)%4];g.lineWidth=39;g.lineCap='butt';g.beginPath();g.arc(0,0,rad,start,start+6.05/n);g.stroke()}}
 g.restore()
 }
 trainBed6(g,ox,oy);trailFloor6(g,ox,oy);const waterShapes=[]
 if(abs(ox+320-F-805)<874){let l=[],b=[]
 for(let y=Math.floor((ymid-1472)/16)*16;y<=ymid+1472;y+=16){let x=ridge(y);l.push([x-155,proj(x-155,y)]);b.push([x+155,proj(x+155,y)])}waterShapes.push(l.concat(b.reverse()))}
 function oval(x,y,w,h){return Array.from({length:191},(_,j)=>{let a=PI*2*j/190,u=x+w*cos(a);return [u,proj(u,y+h*sin(a))]})}
 if(ymid>24900){
 let coastPts=[];for(let x=-1600;x<W+2100;x+=28)coastPts.push([x,proj(x,coast(x))]);if(ymid>33200)waterShapes.push(coastPts.concat([[W+2300,31000],[-1600,31000]]))
 if(abs(ox-32480)<2680)waterShapes.push(oval(32480,32334,1550,664));if(abs(ox-13900)<2600)waterShapes.push(oval(13900,32355,1420,705));if(ox>35400)waterShapes.push(oval(41280,31440,4569,4555))
 }
 for(let poly of waterShapes){
 let p=new Path2D();for(let [u,v] of poly)p.lineTo(u,v);p.closePath()
 for(let [w,k] of [[50,'#6da54866'],[37,'#c4c863a8'],[24,'#bc8959'],[15,'#e9b978']]){g.lineWidth=w;g.strokeStyle=k;g.stroke(p)}
 g.save();g.clip(p);g.fillStyle='#208caf';g.fill(p)
 for(let a=0;a<=29;a++){
 let u=a/29
 g.lineWidth=314-301*u;g.strokeStyle='rgb('+round(31+193*u**3.3)+','+round(142+96*u)+','+round(177+34*u+11*sin(PI*u))+')';g.stroke(p)}
 g.lineWidth=7;g.strokeStyle='#fff7bf';g.stroke(p)
 riverDetail(g,ox,oy);for(let i=0;i<165;i++){let x=ox+r()*647,y=oy+r()*647
 line(g,[[x-8,y],[x,y+1],[x+7+r()*17,y-1]],i%3?'#e7fffa52':'#089abe52',1+r()*3)}g.restore()
 }
 if(ox>36100&&ymid>26100){
 let poly=oval(41280,31440,3990,3980);line(g,poly,'#83ede2',71);line(g,poly,'#fff8ca',43);line(g,poly,'#eebd6c',15);polygon(g,poly,'#bede66')
 g.save();let shore=new Path2D();for(let [x,z] of poly)shore.lineTo(x,z);g.clip(shore);meadow(g,ox,oy,ymid);g.restore()
 }
 paintShade(g,ox,oy);tiles.set(key,a);if(tiles.size>Math.max(55,(ceil(width/zoom/chunk)+3)*(ceil(height/zoom/chunk)+2)))tiles.delete(tiles.keys().next().value);return a
}
// 为不同产区放置独有的树列、海滨、矿区与花园
function dress(){
 let r=rng(951)
 for(let [i,p] of centers.entries()){
 let loc=(x,y,id,w,m={})=>!water(p.x+x,p.y+y)&&add(p.x+x,p.y+y,id,w,w>140?21:0,{town:i,...m})
 if(i==3)continue
 if([5,16,18,14,4,2,10,19,15,1].includes(i)){
 let t=({5:24,16:21,18:20,4:22,2:18,10:25,19:23,15:23,1:25,14:21})[i]
 for(let j=-3;j<=3;j++){if(!j)continue;loc(j*201+r()*61,-403-r()*198,t,r()*104+204)}
 loc(-636,40,t,202);loc(573,102,t,171)
 if([4,5,18,10].includes(i)){loc(-524,551,t,269);loc(479,579,t,221)}
 }
 if([18,10].includes(i)){
 for(let k=0;k<8;k++)for(let side of [-1,1]){
 let x=side*(279+k*48),y=321+sin(k*.56)*56
 loc(x,y,112+(i==18?36+(k%7):8+k%4),79,{type:'bouquet',title:'采花',node:500+10*i+k+(side>0?100:0),kind:2})
 loc(x,y-52,29,63)
 }}
 if([5,16,14].includes(i)){for(let j=0;j<15;j++){let a=2*PI*j/15;loc(430*cos(a),335*sin(a),40,50+r()*50)}}
 if([12,17,9,6,0].includes(i)){for(let s of [-1,1]){for(let j=0;j<5;j++)loc(s*(552+sin(j*.6)*119),112+j*62,j%2?27:29,97)
 loc(s*604,-181,20,213)
 if(i==12||i==9)loc(s*587,252,34,168,{type:'stall',side:s>0?1:0,title:sideName(i,s>0?1:0)})}}
 if(i==8||i==13||i==11||i==2)for(let k=0;k<4;k++)for(let s of [-1,1]){let x=(415+87*k)*s
 loc(x,-277,19,132+r()*36,{type:'apple',title:'果园苹果树'});loc(x,438,27,113)}
 if(i==15)for(let k=0;k<4;k++)loc(-751+k*136,-316+r()*125,23,145+r()*65)
 }
 for(let [j,y] of bridgeYs.entries())for(let k=0;k<4;k++){
 let a=centers[ord[j*5+k]],x=a.x+Xstep*.5,v=hRoad(x,j)
 if(water(x,v)||water(x,v-101)||abs(ridge(v)-x)<488)continue
 add(x,v-117,34,178,37,{type:'cart',town:ord[j*5+k],title:'行商 · 特产换购'})
 add(x-139,v-123,30,74,17,{lamp:true})
 add(x+119,v-117,33,115,27,{type:'bench',title:'歇脚'})
 }
}
