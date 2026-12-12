// 地区与大陆共用画幅。站点、地标、桥和投影道路全部取自正在游玩的存档。
function districtBook6(i=scene){cartographer6(Number.isInteger(i)&&i>=0&&i<centers.length?i:scene)}
function atlasBook6(){cartographer6(-1)}
function cartographer6(i){
 hide()
 const local=i>=0,id=local?i:scene,siteList=districts6.slice(id*8,id*8+8),main=centers[id],allCount=districts6.filter(o=>nflag('post6'+o.idx)).length,done=trekCount6(id)
 const viewWidth=1104,viewHeight=504,left=local?main.x-Xstep/2:0,top=local?main.y-Ystep/2:0,rx=viewWidth/(local?Xstep:W),ry=viewHeight/(local?Ystep:H),x=v=>(v-left)*rx,y=v=>(v-top)*ry,visible=(a,b,w=0)=>a>-w&&a<viewWidth+w&&b>-w&&b<viewHeight+w
 const stat=(name,num,max)=>'<span>'+name+' <b>'+num+'</b> / '+max+'</span>'
 const info=local?stat('本区邮戳',done,8)+stat('大陆邮戳',allCount,160):stat('到访',V().seen.filter(Boolean).length,20)+stat('风铃',sealed(),20)+stat('邮戳',allCount,160)
 const locked=j=>j===13&&!V().build[1]||j===19&&(!V().stars||!V().flights)
 const pins=local?siteList.map(o=>({x:x(o.x),y:y(o.y),art:o.id,name:o.site,index:o.idx,type:'track6',flag:nflag('post6'+o.idx),desc:(nflag('post6'+o.idx)?'已盖章，可直达':'乘车前往　·　'+round(D(o,player))+' 步')+'　·　土产 '+crops[(o.idx*7+3)%48][0]})):[]
 for(let j=0;j<centers.length;j++)if(!local||j===id){
  let o=centers[j],k=locked(j)
  pins.push({x:x(o.x),y:y(o.y),name:names[j],index:j,art:buildings[j],type:local&&!k?'fly':'route',hub:local||j===scene,locked:k,flag:local?0:nflag('bell'+j),desc:k?(j===13?'先修复农场东边的河桥':'先完成星图和造船'):local?'热气球直达地区中心':'环行邮路 '+trekCount6(j)+' / 8　·　'+(nflag('bell'+j)?'风铃已点亮':'还没找到风铃')})
 }
 const markers=pins.map((o,n)=>{
  let title=o.name+'　'+o.desc,py=clamp(o.y,local?72:51,viewHeight-30)
  if(local&&o.type==='track6'&&abs(o.x-viewWidth/2)<109&&abs(py-viewHeight/2)<101)py=viewHeight/2+(py>viewHeight/2?101:-101)
  o.labelY=py
  return '<button type="button" class="avPin'+(o.flag?' avDone':'')+(o.hub?' avMain':'')+(o.locked?' avLocked':'')+'" data-a="'+o.type+'" data-v="'+o.index+'" data-mark="'+n+'" style="left:'+o.x+'px;top:'+py+'px" aria-label="'+title+'"><i style="'+cssSprite(o.art)+'"></i><b>'+o.name+'</b>'+(o.flag?'<u>'+(local?'✓':'✦')+'</u>':o.locked?'<u>◇</u>':'')+'</button>'
 }).join('')
 let ux=x(player.x),uy=y(player.y),you=visible(ux,uy)?'<i class="avHere" role="img" aria-label="你在这里" style="left:'+ux+'px;top:'+uy+'px"></i>':''
 let title=local?names[id]+' · 环行邮路':'松果远行地图'
 $('shade').innerHTML='<section class="av6 '+(local?'avLocal':'avGlobe')+'" role="dialog" aria-label="'+title+'"><header>'+stamp5(26,55,52)+'<h2>'+title+'</h2><div class="avStat">'+info+'</div><nav><button data-switch="world" class="'+(local?'':'on')+'">大陆</button><button data-switch="local" class="'+(local?'on':'')+'">本区邮路</button></nav><button class="avClose" aria-label="合上地图" type="button">×</button></header><div class="avField"><canvas width="2208" height="1008" id="avCanvas"></canvas>'+markers+you+'<i class="avCompass">北</i></div><footer>'+stamp5(local?23:35,46,43)+'<div class="avLegend"><b></b><small></small></div><div class="avLinks">'+(local?'':bb('环行邮路','local6'))+bb('货运','cargo6')+bb('车站','station6')+bb('室内街区','indoors6',id)+'</div></footer></section>'
 const root=$('avCanvas').closest('.av6')
 root.querySelector('.avClose').onclick=hide
 root.querySelector('[data-switch=world]').onclick=atlasBook6
 root.querySelector('[data-switch=local]').onclick=()=>districtBook6(scene)
 let note=(o=null)=>{
  root.querySelector('.avLegend b').textContent=o?o.name:local?done===8?'本区已集齐八枚邮戳':'点选驿点乘车前往，已盖章的站点可直达':'当前在'+names[scene]+'　·　点选地区规划旅程'
  root.querySelector('.avLegend small').textContent=o?o.desc:local?'首次盖章得 35 币，集齐八枚再得 240 币和三种建材':'红点标出你的位置，星号表示已点亮风铃，菱形表示尚未开放。'
 }
 root.querySelectorAll('.avPin').forEach(el=>{
  const focus=()=>note(pins[+el.dataset.mark]),blur=()=>note()
  el.onfocus=el.onmouseenter=focus;el.onblur=el.onmouseleave=blur
 })
 note()
 const g=$('avCanvas').getContext('2d'),rand=rng(79641+i*71),tex=mat5(g,35,510),paper=mat5(g,36,720)
 g.scale(2,2);g.fillStyle=local?paint[id]:'#b0c985';g.fillRect(0,0,viewWidth,viewHeight)
 function glow(a,b,r,c,d=1){
  g.save();g.translate(a,b);g.scale(1,d)
  let fill=g.createRadialGradient(0,0,0,0,0,r);fill.addColorStop(0,c);fill.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=fill;g.fillRect(-r,-r,r*2,r*2);g.restore()
 }
 for(let [j,o] of centers.entries())if(!local||id===j)glow(x(o.x),y(o.y),local?627:241,paint[j],.73)
 for(let k=0;k<88;k++)glow(rand()*viewWidth,rand()*viewHeight,31+rand()*97,k%3?'#fff5ac78':'#5483774d',.72)
 for(let [pat,alpha] of [[tex,.38],[paper,.46]]){
  if(!pat)continue;g.save();g.globalAlpha=alpha;g.globalCompositeOperation='soft-light';g.fillStyle=pat;g.fillRect(0,0,viewWidth,viewHeight);g.restore()
 }
 g.fillStyle='#f5e2af51';g.fillRect(0,0,viewWidth,viewHeight)
 for(let k=0;k<1450;k++){
  let a=rand()*viewWidth,b=rand()*viewHeight
  blob(g,a,b,rand()*2+.3,.4+rand(),k%2?'#71833436':'#fffcceb2')
 }
 let locations=[]
 for(let s of roads){
  let major=s.w>90
  if(!local&&!major)continue
  if(local&&!major&&abs(s.pts[0][0]-main.x)>4000)continue
  let pts=[]
  for(let k=0;k<s.pts.length;k+=major?6:3){
   let [u,v]=s.pts[k],a=x(u)
   if(a< -54||a>viewWidth+54||local&&abs(v-main.y*compress)>3700)continue
   let b=y(unproj(u,v))
   if(visible(a,b,56))pts.push([a,b])
  }
  if(pts.length>1)locations.push([pts,major])
 }
 for(let j=0;j<3;j++)for(let [pts,major] of locations){
  if(j===2){if(major||!local)continue;g.setLineDash([5,7])}
  line(g,pts,['#98623b81',major?'#fff1ba':'#fff5ce','#b9804c'][j],(local?major?[13,9,1]:[9,6,1.65]:[8,5,1])[j]);g.setLineDash([])
 }
 const sea=()=>{let grad=g.createLinearGradient(0,0,0,viewHeight);grad.addColorStop(0,'#64baba');grad.addColorStop(.5,'#73c6be');grad.addColorStop(1,'#46a4bf');return grad}
 let ocean=sea(),border='#ffefae'
 let q=Array.from({length:180},(_,k)=>{let u=top+(k-1)*viewHeight/ry/177;return [x(ridge(u)),y(u)]})
 let rw=local?155*rx*2:12
 line(g,q,border,rw+6);line(g,q,ocean,rw);line(g,q,'#3c928e80',rw*.36)
 for(let [u,v,a,b] of [[13900,32355,1420,705],[32480,32334,1550,664]]){
  if(!visible(x(u),y(v),a*rx+20))continue
  blob(g,x(u),y(v),a*rx+2,b*ry+2,border);blob(g,x(u),y(v),a*rx,b*ry,ocean)
 }
 let coastLine=Array.from({length:170},(_,k)=>{let u=left+(k-1)*viewWidth/rx/167;return [x(u),y(coast(u))]})
 line(g,coastLine,border,8)
 polygon(g,[...coastLine,[viewWidth+10,y(H)+12],[-10,y(H)+12]],ocean)
 for(let [r,s,c] of [[4610,3950,border],[4569,3990,ocean]]){
  g.beginPath();g.ellipse(x(41280),y(31440),r*rx,r*ry,0,0,2*PI);g.ellipse(x(41280),y(31440),s*rx,s*ry,0,0,2*PI)
  g.fillStyle=c;g.fill('evenodd')
 }
 for(let k=0;k<900;k++){let u=left+rand()*viewWidth/rx,v=top+rand()*viewHeight/ry
  if(water(u,v))blob(g,x(u),y(v),1+rand()*6,.95,'#dffffebf')
 }
 for(let [k,v] of bridgeYs.entries()){
  if(k===2&&!V().build[1])continue
  let u=x(ridge(v)),b=y(v),r=local?28:11
  for(let t=-r;t<r;t+=4){line(g,[[u+t,b-5],[u+t,b+5]],'#6e422a',5);line(g,[[u+t,b-4],[u+t,b+4]],'#d89b5c',3)}
  for(let s of [-6,6])line(g,[[u-r,b+s],[u+r,b+s]],'#865428',2)
 }
 function spriteAt(n,u,v,d){
  let a=img(n);if(!a[0]?.naturalWidth)return
  let len=d*a[4]/a[3]
  blob(g,u+1,v+1,d*.41,d*.12,'#41553638');g.drawImage(...a,u-d/2,v-len,d,len)
 }
 let bushes=[]
 for(let k=0;k<(local?850:620);k++){
  let a=rand()*viewWidth,b=rand()*viewHeight,u=a/rx+left,v=b/ry+top,j=local?id:area(u,v)
  if(water(u,v)||roadDist(u,v)<(local?145:385)||pins.some(s=>abs(s.x-a)<(local?63:58)&&b>s.y-63&&b<s.y+39))continue
  if(local&&nearTrail6(u,v))continue
  let n=rand(),t=n<.08?28:n<.2?29:biomes[j][floor(rand()*3)],r=(local?14:8)+rand()*(local?18:13)
  if(noise(floor(a/63),floor(b/57))<.51)continue
  bushes.push([t,a,b,r]);if(n>.5)bushes.push([t,a+r*.55,b+5,r*.7])
 }
 bushes.sort((a,b)=>a[2]-b[2]);for(let a of bushes)spriteAt(...a)
 if(local){
  for(let o of pins)if(abs(o.labelY-o.y)>9){line(g,[[o.x,o.y],[o.x,o.labelY]],'#754327',2.5);blob(g,o.x,o.y,5,5,'#804829');blob(g,o.x,o.y,3,3,'#ffe8ac')}
  for(let o of objects4){
   if(o.town!==id||!['seal','airfield','rail','taxi','mail','stall','guide'].includes(o.type))continue
   if(o.bob||o.id==null||o.id<0)continue
   let u=x(o.x),v=y(o.y)
   if(visible(u,v)&&abs(u-viewWidth/2)>70)spriteAt(o.id,u,v,26)
  }
  siteList.forEach(o=>{let a=x(o.x),b=y(o.y);glow(a,b,65,'#ffe7a6db',.57);spriteAt(biomes[id][o.kind%3],a-48,b-13,31);spriteAt(27,a+41,b-9,22)})
 }
 let shadow=g.createRadialGradient(552,255,170,552,255,616);shadow.addColorStop(0,'#78501f00');shadow.addColorStop(.76,'#a1681b0a');shadow.addColorStop(1,'#84442047')
 g.fillStyle=shadow;g.fillRect(0,0,viewWidth,viewHeight)
}
