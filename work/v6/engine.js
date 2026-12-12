// 山海长路。以地面坐标寻路，正交投影到海拔曲面上。画面与窗口同尺寸。
const canvas=$('wild'),c=canvas.getContext('2d',{alpha:false}),bar=$('roadHUD')
const W=46080,H=36480,F=23040,G=22560,Xstep=9120,Ystep=8880,origin6=4800,compress=.67,ord=[4,14,16,7,6,5,2,0,12,17,18,10,3,13,11,8,1,9,15,19]
let centers=[],zones=[],active=false,T=0,width=1200,height=700,dpr=1,zoom=1,goal=1,base=1,cam={x:F,y:G},player={x:F,y:G},pal={x:F-55,y:G},mouse={x:-100,y:-100},target=null,path=[],busy=false,walking=false,flip=1,stepTime=0,mounted=false,arrows=new Set(),labels=[],hits=[],bubbles=[],trail=[],objects4=[],tiles=new Map(),roads=[],streams=[],keymap=null,lastSync=0,hover=null,post=0,mode='',hint='',lastFarm='',flashes=[],particles=[],jump=0,travelTo=-1,actionNear=null,stageMap=false
const pflag=()=>S.flags, nflag=k=>Number(S.flags['r4_'+k])||0, flag=(k,v=1)=>S.flags['r4_'+k]=v,dayID=()=>Number(day().replaceAll('-',''))
const {sin,cos,abs,ceil,floor,sqrt,round,hypot,PI}=Math
const rng=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const noise=(a,b)=>{let h=Math.imul(a|0,147163913)^Math.imul(b|0,313303013);h=Math.imul(h^h>>>15,2246822519);return ((h^h>>>16)>>>0)/4294967296}
const D=(a,b)=>hypot(a.x-b.x,a.y-b.y),pt=(x,y)=>({x,y}),offset=(id,x,y)=>pt(centers[id].x+x,centers[id].y+y)
ord.forEach((id,j)=>centers[id]=pt(origin6+j%5*Xstep,origin6+floor(j/5)*Ystep))
const area=(x,y)=>ord[clamp(round((x-origin6)/Xstep),0,4)+5*clamp(round((y-origin6)/Ystep),0,3)]
function altitude(x,y){let m=clamp((G-400-y)/18000,0,1),a=clamp((abs(F-x)+abs(y-G)-750)/620,0,1)
return round(315*m*m+92*exp2((x-4800)/3110,(y-4800)/3020)+a*(31*sin(y*.0036+x*.0016)+44*cos(x*.0021-y*.0014)+21*cos(y*.0048)) )}
const exp2=(u,v)=>Math.exp(-u*u-v*v)
const proj=(x,y)=>y*compress-altitude(x,y)
function unproj(x,z){let y=z/compress;for(let i=0;i<6;i++)y=(z+altitude(x,y))/compress;return y}
const screen=(x,y)=>pt(width/2+(x-cam.x)*zoom,height*.53+(proj(x,y)-cam.y)*zoom),groundAt=(x,y)=>{let u=cam.x+(x-width/2)/zoom;return pt(u,unproj(u,cam.y+(y-height*.53)/zoom))}
const ridge=y=>F+805+137*sin((y-G)*.0028)+59*sin((y-G)*.0064)
const lake=(x,y)=>((x-13900)/1420)**2+((y-32355)/705)**2
const coast=x=>35650+112*cos(x*.003)+73*sin(x*.006)-840*exp2((x-37400)/2170,0)
const gap=(x,y)=>((x-41280)/3990)**2+((y-31440)/3980)**2
function water(x,y){
 if(((x-32480)/1550)**2+((y-32334)/664)**2<1)return true
 if(abs(x-13932)<104&&y>=31560&&y<31974||abs(x-32145)<104&&y>=31579&&y<31997)return false
 if(gap(x,y)<1.31)return gap(x,y)>1
 return abs(x-ridge(y))<155||lake(x,y)<1||y>coast(x)
}
const bridgeYs=[4800,13680,22560,31440]
const onBridge=(x,y)=>bridgeYs.some((a,i)=>(i!=2||V().build[1])&&abs(a-y)<104&&abs(x-ridge(a))<395)
function paintImg(i){let a=new Image();a.src=art[i];return a}
let bitmaps=Array.from({length:22},(_,i)=>paintImg(i+20)),cache=new Map()
function vector(id,markup){if(!cache.has(id)){let a=new Image();a.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(markup().replace('>', '>'+document.querySelector('body>svg defs').outerHTML).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));cache.set(id,a)}return cache.get(id)}
function img(id){if(id>=400){let j=id-400+12,b=floor(j/12),[xx,yy]=atlas[b],r=floor(j%12/4),u=j%4;return [b>=5?pic6(cropSheet6(b)):bitmaps[b],xx[u],yy[r],xx[u+1]-xx[u],yy[r+1]-yy[r]]}if(id>=300){let k=id-300,n=46+floor(k/9);return [pic6(n),...rect6(n,k%9)]}if(id>=200)return asset(id-200);if(id==='water')return asset(22);if(typeof id==='string')return [vector(id,()=>icon(id,128)),0,0,128,128]
 if(id>=100){let j=id-100,[xx,yy]=atlas[floor(j/12)],r=floor((j%12)/4),u=j%4;return [j>=60?pic6(cropSheet6(floor(j/12))):bitmaps[floor(j/12)],xx[u],yy[r],xx[u+1]-xx[u],yy[r+1]-yy[r]]}
 let [x,y,w,h]=frames[id];return [bitmaps[floor(id/9)+6],x,y,w,h]}
function picture(a,x,y,w,h,mirror=false){
 if(!a[0]?.naturalWidth)return
 if(mirror){c.save();c.translate(x,y);c.scale(-1,1);c.drawImage(...a,-w*.5,-h,w,h);c.restore()}else c.drawImage(...a,x-w*.5,y-h,w,h)
}
function blob(g,x,y,rx,ry,color,r=0){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,r,0,7);g.fill()}
function line(g,ps,clr,w){g.strokeStyle=clr;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();for(let [x,y] of ps)g.lineTo(x,y);g.stroke()}
function polygon(g,ps,clr){g.fillStyle=clr;g.beginPath();for(let [x,y] of ps)g.lineTo(x,y);g.closePath();g.fill()}
function stamp(g,x,y,z,w,h,col,outline=''){g.beginPath();g.roundRect(x,y,w,h,z);g.fillStyle=col;g.fill();if(outline){g.lineWidth=2;g.strokeStyle=outline;g.stroke()}}
function add(x,y,id,w,rad=0,opts={}){let a={x,y,id,w,rad,z:proj(x,y),...opts};objects4.push(a);return a}
function size(){width=innerWidth;height=innerHeight;dpr=Math.min(2,devicePixelRatio||1,2400/width);if(dpr<1)dpr=1
 canvas.width=round(width*dpr);canvas.height=round(height*dpr);base=clamp(Math.min(width/1370,height/785),.55,1.65);bar.style.setProperty('--unit',clamp(Math.min(width/1360,height/780),.64,1.18));zoom=goal*base}
function skin(){return V().build.join(':')}
function camOffset(){return [0,6,12,15,16].includes(scene)?126:scene==3?54:86}
function remember(){flag('x',round(player.x));flag('y',round(player.y));flag('z',round(100*(study6?oldZoom6:goal)));flag('ride',+mounted);flag('station',scene+1);save()}
function start(){hide();migrateMap6();if(nflag('mail')>stops().length)flag('mail',0);let a=pt(nflag('x'),nflag('y'));if(!V().build[1]&&area(a.x,a.y)===13&&a.x>ridge(a.y)||a.x<145||a.x>W-140||a.y<150||a.y>H-110||water(a.x,a.y)&&!onBridge(a.x,a.y)||gap(a.x,a.y)<1&&(!V().flights||!V().stars))a=pt(F+128,G+91)
 goal=clamp(nflag('z')/100||.695,.33,2.05);mounted=!!nflag('ride');enter(area(a.x,a.y),a)}
function enter(i,where){
 hide();if(!where&&!allowScene(i))return
 if(!where&&nflag('station')===i+1&&area(nflag('x'),nflag('y'))===i&&nflag('x')>150&&nflag('x')<W-140&&nflag('y')>150&&nflag('y')<H-110)where=pt(nflag('x'),nflag('y'))
 document.body.classList.add('out4');active=true;held=-1;farmEvents6=[];if(study6){study6=false;goal=oldZoom6}document.body.classList.remove('quiet4');editing=false;selected=-1;tool=0;mode='';lastFarm='';travelTo=-1;step=0;dx=X;dy=Y;arrows.clear();busy=false;target=null;path=[];bubbles=[];flashes=[];trail=[];hover=null;mouse.x=-100;mouse.y=-100;scene=i;V().last=i;V().seen[i]=1
 $('world').style.backgroundImage='none';$('people').innerHTML=$('objects').innerHTML=$('hud').innerHTML='';$('game').className='';$('toast').textContent=''
 size();fellow5=null;player=where||landing(i);pal=pt(player.x-65,player.y+6);cam=pt(player.x,proj(player.x,player.y)-camOffset());ensureLand6();villageReset6();overlay();remember()
}
function landing(i){return i===3?pt(F+128,G+91):offset(i,0,i===1?101:[0,6,12].includes(i)?312:218)}
function leave(i){remember();active=false;document.body.classList.remove('quiet4');document.body.classList.remove('out4');bar.innerHTML='';arrows.clear();path=[];target=null}
window.addEventListener('resize',()=>{if(active){size();overlay()}})
window.addEventListener('pagehide',()=>{if(active)remember()})
window.addEventListener('blur',()=>{arrows.clear();if(active)remember()})
