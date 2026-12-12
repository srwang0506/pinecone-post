let jumpAt=-900,oldArea=-1,miniTime=0,uiTime=0
function pass(x,y){
 if(x<155||x>W-155||y<190||y>H-125)return false
 if(water(x,y)&&!onBridge(x,y))return false
 if(!V().build[1]&&abs(x-centers[13].x)<804&&abs(y-G)<867)return false
 return !blocks[round(x/32)+round(y/32)*1536]
}
function straight(a,b){let n=ceil(D(a,b)/13);for(let j=1;j<=n;j++)if(!pass(a.x+(b.x-a.x)*j/n,a.y+(b.y-a.y)*j/n))return false;return true}
function pathfind(end,from=player){
 let goal=pt(round(end.x/32)*32,round(end.y/32)*32),origin=pt(round(from.x/32)*32,round(from.y/32)*32)
 if(pass(end.x,end.y)&&straight(from,end))return [pt(end.x,end.y)]
 if(!pass(goal.x,goal.y)){let best=99999
 for(let j=-9;j<=9;j++)for(let k=-9;k<=9;k++){let p=pt((round(end.x/32)+j)*32,(round(end.y/32)+k)*32),score=D(p,end)+D(p,from)*.12
 if(score<best&&pass(p.x,p.y)){goal=p;best=score}}
 if(best==99999)return null}
 const key=a=>round(a.x/32)+round(a.y/32)*1536,coord=k=>pt(k%1536*32,floor(k/1536)*32)
 let a=key(origin),b=key(goal),parent=new Int32Array(1760000),cost=new Float32Array(1760000),done=new Uint8Array(1760000),heap=[]
 function push(v){let i=heap.length;while(i&&heap[(i-1)>>1][0]>v[0]){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}heap[i]=v}
 function pop(){let x=heap[0],last=heap.pop();if(heap.length){let i=0;for(;;){let k=i*2+1;if(k>=heap.length)break;if(k+1<heap.length&&heap[k][0]>heap[k+1][0])k++;if(heap[k][0]>=last[0])break;heap[i]=heap[k];i=k}heap[i]=last}return x[1]}
 push([0,a])
 while(heap.length){
 let k=pop();if(done[k])continue;done[k]=1
 if(k==b){let result=[];while(k!=a){result.push(coord(k));k=parent[k]}
 result.reverse();let p=from,out=[]
 for(let j=0;j<result.length;){let z=Math.min(result.length-1,j+10);while(z>j&&!straight(p,result[z]))z--;p=result[z];out.push(p);j=z+1}
 return out.length?out:[goal]}
 let u=coord(k)
 for(let d of [1,-1,1536,-1536,1535,1537,-1535,-1537]){
 let n=k+d;if(done[n])continue
 let v=coord(n),diag=abs(d)!=1536&&abs(d)!=1,price=cost[k]+(diag?45.26:32)
 if(cost[n]&&cost[n]<=price||!pass(v.x,v.y)||diag&&(!pass(u.x,v.y)||!pass(v.x,u.y)))continue
 cost[n]=price;parent[n]=k;push([price+1.18*D(v,goal),n])
 }}
 return null
}
function hit(x,y){
 if(held>=0||tool){let aim=hits.find(h=>(h.type=='seal'&&held>=0||h.type=='bed'||h.type=='expand')&&abs(x-h.x)<h.w*.54&&y<=h.y+10&&y>h.y-h.h-8);if(aim)return aim}
 for(let k=hits.length-1;k>=0;k--){let h=hits[k]
 if(abs(h.x-x)<h.w*.5&&y<=h.y+9+(h.tag?14:0)&&y>=h.y-h.h)return h}
 return null
}
function closest(){let o=null,d=256;for(let h of hits){if(['me','pal','bench'].includes(h.type))continue
 let dst=D(h.ref,player);if(dst<d){o=h.ref;d=dst}}
 return o}
function stopWalk(){path=[];target=null;travelTo=-1;tool=0;held=-1;mode='';jumpAt=-990;arrows.clear();overlay()}
function seek(p,o=null,id=-1){
 hide();mode='';path=[];target=null;travelTo=-1
 if((gap(p.x,p.y)<1)!=(gap(player.x,player.y)<1)){if(!allowScene(19))return
 enter(p===player?3:area(p.x,p.y),landing(area(p.x,p.y)))}
 if(o&&D(player,o)<(held>=0?465:['bed','expand'].includes(o.type)?328:147)){use(o);return}
 if(o?.town==13&&!V().build[1])return buildPage(1)
 if(!o&&abs(p.x-centers[13].x)<804&&abs(p.y-G)<867&&!V().build[1])return buildPage(1)
 let nav=pathfind(p)
 if(!nav){toast('这边隔着水，打开地图可乘热气球抵达');return}
 path=nav;target=o;travelTo=id;if(id>=0)overlay()
}
function choose(o){
 if(!o)return
 if(held>=0)return seek(pt(o.x+(o.x>player.x?-105:105),o.y),o)
 if(o.type==='me'&&tool)return; if(['me','pal'].includes(o.type))return use(o)
 if(o.type=='bridge'||o.type==='pump6'||study6&&['bed','expand'].includes(o.type))return use(o)
 if(o.town==13&&!allowScene(13))return; if(o.type=='hall'&&!allowScene(o.town))return
 let y=o.y+(o.walled?89:o.type=='bed'||o.type=='expand'?0:o.type=='stall'?67:37)
 let dx=['seal','mail','npc','visitor','stall','cart','home','mill','well','seed'].includes(o.type)?(o.x>player.x?-104:104):0;seek(pt(o.x+dx,y),o)
}
function findTarget(id,t){let obj=objects4.find(o=>o.town===id&&o.type==t)
 if(obj){if(!allowScene(id))return;hide();if((id==19)!=(scene==19))enter(id,landing(id));choose(obj);if(path.length){travelTo=id;overlay()}}}
function navigate(i){if(!allowScene(i))return;seek(landing(i),null,i)}
function region(){
 let i=area(player.x,player.y)
 if(i==13&&player.x<ridge(player.y))i=3
 if(i==19&&gap(player.x,player.y)>=1)i=player.y<31440?11:15
 if(i==13&&!V().build[1])i=player.x<centers[13].x?3:11
 if(i!=scene){scene=i;V().last=i;V().seen[i]=1;tool=0;step=0;overlay();remember()}
}
function walk(dt){
 let hx=+(arrows.has('d')||arrows.has('arrowright'))-+(arrows.has('a')||arrows.has('arrowleft')),hy=+(arrows.has('s')||arrows.has('arrowdown'))-+(arrows.has('w')||arrows.has('arrowup'))
 let prev={...player},speed=mounted?(nflag('qualified')?1650:1260)*(1+.12*cf6('up1'))*(arrows.has('shift')?1.65:1):arrows.has('shift')?790:407,move=speed*dt
 if(study6&&(hx||hy||path.length)){study6=false;goal=oldZoom6;overlay()}
 if(hx||hy){
 if(path.length||travelTo>=0){path=[];target=null;travelTo=-1;overlay()}
 mode='';let d=hypot(hx,hy)
 while(move>0){let dx=hx* Math.min(10,move)/d,dy=hy*Math.min(10,move)/d
 if(pass(player.x+dx,player.y))player.x+=dx
 if(pass(player.x,player.y+dy))player.y+=dy;move-=10}
 }else if(path.length){
 while(move>0&&path.length){
 let p=path[0],d=D(player,p)
 if(d<move+.1){move-=d;player.x=p.x;player.y=p.y;path.shift()}
 else {player.x+=(p.x-player.x)*move/d;player.y+=(p.y-player.y)*move/d;move=0}}
 if(!path.length){region();let o=target;target=null;travelTo=-1;overlay();remember();if(o)use(o)}
 }
 if(!active)return
 let d=D(player,prev);walking=d>.1
 if(walking){
 dir5=abs(player.y-prev.y)>abs(player.x-prev.x)?(player.y<prev.y?6:0):3
 if(abs(prev.x-player.x)>.2)flip=player.x>prev.x?-1:1
 freightMove6(d);stepTime+=d*.029;if(T-(trail.at(-1)?.t??0)>95)trail.push({x:player.x,z:proj(player.x,player.y),t:T});region()
 }
 jump=T-jumpAt>530?0:73*sin(PI*(T-jumpAt)/530)
 let smooth=1-Math.exp(-dt*7.6),x=player.x,y=player.y
 pal.x+=((x+flip*62)-pal.x)*smooth;pal.y+=(y+15-pal.y)*smooth
 cam.x+=((study6?F-245:x)-cam.x)*smooth;cam.y+=((study6?proj(F,G+222):proj(x,y)-camOffset())-cam.y)*smooth
 zoom+=(base*goal-zoom)*smooth
}
function frame(t,dt){
 T=t;if($('shade').children.length){arrows.clear();return}
 flow6();if(laying>=0){placeCam();walking=false}else walk(dt);if(!active)return
 bubbles=bubbles.filter(b=>T-b.t<1650);trail=trail.filter(f=>T-f.t<395);particles=particles.filter(a=>T-a.t<a.len)
 render();if(t-miniTime>173){renderRadar();miniTime=t}
 if(t-lastSync>2400){remember();lastSync=t}
 canvas.style.cursor=laying>=0?'pointer':held>=0?'crosshair':hover?'pointer':'default'
}
function xy(e){return pt(e.clientX,e.clientY)}
canvas.onpointermove=e=>{mouse=xy(e)}
canvas.onpointerleave=()=>{mouse=pt(-500,-500)}
canvas.onpointerdown=e=>{if(!active||e.button||$('shade').childElementCount)return
 if(laying>=0)return siteClick(e.clientX,e.clientY)
 mouse=xy(e);let h=hit(mouse.x,mouse.y),pos=groundAt(mouse.x,mouse.y)
 if(h)return choose(h.ref)
 if(study6)return
 if(held>=0)return seek(pos,{...pos,type:'ground'})
 seek(pos)}
canvas.addEventListener('wheel',e=>{if(!active||$('shade').childElementCount)return;e.preventDefault();if(laying>=0)return;goal=clamp(goal*Math.exp(-clamp(e.deltaY,-140,140)*.0017),.33,2.05);$('zoomValue').textContent=round(goal*100)+'%'},{passive:false})
document.addEventListener('keydown',e=>{
 if(!active||$('shade').childElementCount||e.target.tagName=='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return
 let k=e.key.toLowerCase()
 if(laying>=0){e.stopImmediatePropagation();e.preventDefault();if(k=='escape')abortY();else if(k=='enter'&&!e.repeat)doY();return}
 if(['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s','shift'].includes(k)){arrows.add(k);e.preventDefault();return}
 if(e.repeat)return
 if(k=='escape'){document.body.classList.remove('quiet4');if(study6)nearCam6();stopWalk();return}
 let name={k:'diary6',o:'sail6',c:'nearCam6',y:'works6',u:'breeding6',l:'gazette6',g:'cargo6',t:'station6',n:'local6',i:'indoors6',j:'album',p:'port',v:'photo',q:'throw',e:'use',r:'ride',' ':'jump','=':'closer','+':'closer','-':'further',b:'bag',h:'help',f:'full'}[k];if(name){e.preventDefault();act(name)}
},true)
document.addEventListener('keyup',e=>arrows.delete(e.key.toLowerCase()))
