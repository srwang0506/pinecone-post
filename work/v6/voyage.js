// 飞艇侧向导航，移动目标、惯性与飞行路线
function skyLoop(render,down=()=>{},up=()=>{}){
 let running=true,frameId,then=performance.now()
 const on=t=>{if(!running)return;let delta=clamp((t-then)/1000,0,.055);then=t;render(t,delta);if(running)frameId=requestAnimationFrame(on)}
 let k=e=>{if(e.key=='Escape')return;if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','Space','KeyW','KeyS','KeyA','KeyD','KeyE'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();down(e.code)}}
 let b=e=>up(e.code)
 document.addEventListener('keydown',k,true);document.addEventListener('keyup',b,true)
 cleanup=()=>{running=false;cancelAnimationFrame(frameId);resetSky();document.removeEventListener('keydown',k,true);document.removeEventListener('keyup',b,true)}
 frameId=requestAnimationFrame(on)
}
function airFly(i){
 if(!unlocked(i)||!sk('dock'))return
 let p=ports[i],y=338,vy=0,dt=0,aim=y,dir=0,hits=0,letters=0,cashbox=0,guard=sk('up2')+(partyIndex()===1?1:0),inv=0,stopped=false,total=14+i*2,elapsed=0,speed=330+38*i,objects=[],rng5=rng(8143+i*51+sk('landings')*130),wave=0,msg=''
 airScreen(41,'<canvas width="1200" height="700" id="sailCanvas"></canvas><div class="airCap"><div class="airTitle"><b>松果号　→　'+p.name+'</b><small id="scoreFly"></small></div><div class="airRight">'+airBtn('暂停','pause','plain')+airBtn('返回空港','port','plain')+'</div></div><div class="flyBar"><div><i id="progress5"></i></div><b id="flyTip">按住拖动或用 ↑ ↓ 控制高度　·　收信封，避开雷云</b></div>','fly5')
 let cv=$('sailCanvas'),g=cv.getContext('2d')
 let bag=0
 for(let j=0;j<total-2;j++){let tm=j*.98+1.85,lane=round(330+154*sin(j*.88+i))
 if(tm>=total-.2)break
 objects.push({t:tm,y:lane,kind:0});bag++
 objects.push({t:tm+.37,y:lane-40+rng5()*76,kind:1})
 if(j%3||i>0)objects.push({t:tm+.15,y:lane>=336?133+rng5()*100:467+rng5()*95,kind:2})}
 function pointer(e){aim=clamp((e.clientY-cv.getBoundingClientRect().top)/scale,132,564);dir=0}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pointer(e)}
 cv.onpointermove=e=>{if(e.buttons||cv.hasPointerCapture(e.pointerId))pointer(e)}
 function pic(j,x,y,w,h){let a=asset(j);if(a[0].naturalWidth)g.drawImage(...a,x-w*.5,y-h*.5,w,h)}
 function cloud(x,z,w,storm){
 g.save();g.translate(x,z);g.scale(w/160,w/160)
 for(let [u,v,r] of [[-53,3,30],[-20,-22,48],[24,-21,37],[51,0,28],[0,6,50]]){
 let grd=g.createLinearGradient(0,v-r,0,v+r);grd.addColorStop(0,storm?'#b1afd4':'#fffffc');grd.addColorStop(1,storm?'#605b80':'#badbef')
 blob(g,u,v,r,r*.73,grd)}
 if(storm){polygon(g,[[-7,-25],[20,-25],[3,-1],[21,-1],[-13,41],[-6,10],[-22,10]],'#ffe678')}
 g.restore()}
 cloudJob=()=>{stopped=!stopped;document.querySelector('[data-air=pause]').textContent=stopped?'继续':'暂停'}
 skyLoop((t,d)=>{
 if(stopped)return
 elapsed+=d
 g.clearRect(0,0,1200,700)
 if(i==1||i==2){g.fillStyle=i==1?'#61469c55':'#f9915644';g.fillRect(0,0,1200,700)}
 for(let j=0;j<8;j++){g.globalAlpha=.68;cloud(1510-(j*237+elapsed*78)%1870, j%2==0?682-(j%3)*30:67+(j%3)*24,254+j*17,false)}
 g.globalAlpha=1
 if(dir)aim=clamp(aim+dir*d*546,126,582)
 let acc=1+.15*sk('up0')
 vy+=((aim-y)*75*acc-vy*14)*d;y=clamp(y+vy*d,110,610)
 inv-=d
 for(let o of objects){
 if(o.done)continue
 let x=229+(o.t-elapsed)*speed,z=o.y+sin(elapsed*3+o.t)*12
 if(x<-105||x>1360)continue
 if(o.kind==2)cloud(x,z,142,true)
 else{let v=o.kind?40:60
 blob(g,x,z,36,36,'#fffbc84d');pic(o.kind?31:23,x,z,v,v*.81)}
 let dx=x-229,dy=z-y
 if(abs(dx)<(o.kind==2?94:79+sk('up1')*11)&&abs(dy)<(o.kind==2?58:69+sk('up1')*17)){
 o.done=true
 if(o.kind==2){if(inv>0)continue;inv=.85;if(guard){guard--;msg='风帆抵挡了一次冲击'}else{hits++;msg='擦到雷云，完美飞行奖励取消'}tone(-8)}
 else if(o.kind==0){letters++;tone(7+letters%6);msg='接住信封 +1'}else {cashbox+=5;tone(14);msg='金币 +5'}
 wave=elapsed+.48
 }}
 for(let j=0;j<9;j++){let a=(elapsed*3+j*.2)%2;blob(g,157-66*a,y+22+sin(t*.005+j)*11,a*4+1,a*3+2,'#fffbdb88')}
 g.save();g.translate(229,y);g.rotate(clamp(vy*.00036,-.16,.16));if(inv>0)g.globalAlpha=.55+.38*cos(elapsed*40)
 pic(40,0,0,184,161);g.restore()
 if(wave>elapsed){g.font='bold 19px sans-serif';g.textAlign='center';g.fillStyle='#20403e';g.fillText(msg,231,y-92)}
 $('scoreFly').textContent='信封 '+letters+' / '+bag+'　　 金币 '+cashbox+'　　 防风 '+guard+'　　 剩余 '+Math.max(0,ceil(total-elapsed))+' 秒'
 $('progress5').style.width=clamp(elapsed/total*100,0,100)+'%'
 if(elapsed>=total){
 let rank=letters>=ceil(bag*.77)&&hits==0,first=!sk('arr'+i)
 if(!letters){skyDialog(i,'错过了所有信件','<p>向上或向下移动到信封的高度，收进一封就可以靠岸。重试不扣金币。</p>',airBtn('再飞一次','fly','green',i));return}
 let pay=letters*7+cashbox+(rank?88:0);incSK('landings');incSK('letters',letters);incSK('rep',letters);setSK('max',Math.max(sk('max'),letters));if(rank)incSK('perfect')
 setSK('arr'+i);gain(pay,10);skyDialog(i,(rank?'完美飞行　':'抵达　')+p.name,'<p>收信 '+letters+' / '+bag+'　·　雷云碰撞 '+hits+' 次　·　收入 '+pay+' 币</p><p>'+(first?'新航线已记录，今后可以直接靠岸。上岛后，找'+p.person+'，再去体验「'+p.action+'」。':'收信达到 77% 且没有碰撞，可获完美飞行奖励 88 币。')+'</p>',airBtn('靠岸探索','land','green',i),17)
 }
 },k=>{if(k=='Space'){cloudJob();return}if(['KeyW','ArrowUp'].includes(k))dir=-1;if(['KeyS','ArrowDown'].includes(k))dir=1},k=>{if(['KeyW','KeyS','ArrowUp','ArrowDown'].includes(k)){dir=0;aim=y}})
}
// 岛上有可行走的前景、独立采集物与可升级建筑
function land(i){
 if(!sk('arr'+i))return guideSky(i)
 return island6.open(i)
}
function village6(i){
 if(!sk('arr'+i))return guideSky(i)
 let p=ports[i],n=sk('lv'+i),pts=[[[333,300],[1026,315],[375,467],[927,458]],[[535,258],[943,293],[345,437],[891,472]],[[613,312],[259,305],[421,440],[919,408]]][i]
 let pin=(j,title,what,inner='')=>'<button class="place5 spot'+j+'" data-isle="'+what+'" style="left:'+pts[j][0]+'px;top:'+pts[j][1]+'px">'+inner+'<b>'+title+'</b></button>'
 let decor=n?list(2*n,j=>'<i class="fest5" style="left:'+(120+floor(j/2)*84+((j%2)* (948-floor(j/2)*168)))+'px;top:'+(297+sin(j)*25)+'px">'+(i===0?sprite(48,75,67):i===1?skyImg(1,75):stamp5(28,60,65))+'</i>'):''
 let harvests=list(3,j=>{let key='wild'+i+j;return '<button class="wild5" data-isle="gather" data-j="'+j+'" style="left:'+([225,630,972][j]+[0,25,-28][i])+'px;top:'+([505,382,529][j]+[0,6,-11][i])+'px">'+skyImg(i,j==1?58:69)+'<i>✦</i></button>'})
 airScreen(38+i,strip(p.name,p.mat+' × '+inventory(i)+'　·　'+p.build+' '+('★'.repeat(n)+'☆'.repeat(3-n)))+decor+pin(0,n?p.build+' · '+n+' 级':'修缮'+p.build,'renovate')+pin(1,p.action,'skill')+pin(2,p.person,'visit',stamp5(p.symbol,107,122))+pin(3,'岛屿委托','trade',stamp5(38,124,120))+harvests+'<div id="isleActor"></div><div class="isleTray">'+airBtn('探索全岛','land','gold',i)+airBtn('岛屿工坊','port','',1)+airBtn(p.action,'skill','green',i)+airBtn('居民','visit','',i)+airBtn('航线图','port')+'</div><div id="isleNote">点击亮点采集</div>','island5')
 let root=document.querySelector('.airScreen'),boy=$('isleActor'),down=new Set(),dest=null,boyX=564,boyY=546,phase=0,last=-1
 root.addEventListener('pointerdown',e=>{
 if(e.target.closest('.airCap,.isleTray'))return
 let b=e.target.closest('[data-isle]'),rect=root.getBoundingClientRect()
 let x=(e.clientX-rect.left)/scale,y=(e.clientY-rect.top)/scale
 dest={x:b?parseFloat(b.style.left)+(b.offsetLeft>580?-78:78):x,y:b?parseFloat(b.style.top)+21:y,action:b?.dataset.isle,b}
 dest.x=clamp(dest.x,174,1026);dest.y=clamp(dest.y,343,580)
 })
 skyLoop((t,d)=>{
 let x=Number(down.has('KeyD')||down.has('ArrowRight'))-Number(down.has('KeyA')||down.has('ArrowLeft')),y=Number(down.has('KeyS')||down.has('ArrowDown'))-Number(down.has('KeyW')||down.has('ArrowUp')),moving=!!(x||y)
 if(moving)dest=null
 if(dest){x=dest.x-boyX;y=dest.y-boyY;moving=true
 if(hypot(x,y)<6){
 let {action,b}=dest;dest=null;moving=false
 if(action==='gather'){
 let j=+b.dataset.j,k='wild'+i+j
 if(sk(k)<Date.now()){setSK(k,Date.now()+95000);let count=partyIndex()===0?2:1;incSK('mat'+i,count);gain(0,2,p.mat+' × '+count);b.hidden=true;$('isleNote').textContent='收到了'+p.mat+'　× '+count+'　·　现有 '+inventory(i)+' 份';root.querySelector('.airTitle small').textContent=p.mat+' × '+inventory(i)+'　·　'+p.build+' '+('★'.repeat(n)+'☆'.repeat(3-n))}
 }else if(action){return dispatch(action,i)}
 }}
 if(moving){
 let f=Math.min(350*d/hypot(x,y),dest?1:100)
 boyX=clamp(boyX+x*f,167,1040);boyY=clamp(boyY+y*f,343,581);phase+=d*9
 }
 let frame=moving?(abs(x)>abs(y)?3:y<0?6:0)+[0,1,0,2][floor(phase)%4]:0
 if(last!=frame){boy.innerHTML=stamp5(frame,116,124);last=frame}
 boy.style.cssText='left:'+boyX+'px;top:'+boyY+'px;transform:translate(-50%,-100%) scaleX('+(x>0&&moving?-1:1)+');z-index:'+floor(boyY)
 for(let b of root.querySelectorAll('.wild5'))b.hidden=sk('wild'+i+b.dataset.j)>Date.now()
 },k=>down.add(k),k=>down.delete(k))
}

