// 空邮声望换来的图纸。场上工坊与主地图共用坐标、遮挡、寻路和存档。
const blueprints=[
 ['花房',5,3,0,2,'肥料',-2,0],['红顶牧舍',4,8,46,2,'饲料',-1,0],
 ['溪畔木工坊',12,20,70,3,'原木',0,0],['织锦铺',7,34,90,4,'丝线',5,1],
 ['贝壳喷泉',8,50,110,4,'彩贝',3,1],['紫晶矿场',13,70,135,5,'晶石',2,1],
 ['星砂天文台',11,90,180,5,'星砂',4,2],['夕照摩天轮',15,115,240,6,'松果币',-3,2]]
const yards=[[-873,-205,'风车西坡'],[-895,174,'苹果林'],[-936,522,'花圃西侧'],[-719,792,'气球南站'],[-467,807,'南田小径'],[-215,827,'篱下花园'],[191,812,'南街东口'],[453,797,'柳树堤'],[696,508,'河湾'],[-691,-562,'后山小径'],[-392,-582,'风车北坡'],[-103,-665,'松林']].map(([x,y,name])=>({x:x+F,y:y+G,name}))
let laying=-1,chosen5=-1
const placeOf=i=>sk('lot'+i)-1,rank5=i=>Math.min(3,sk('tier'+i)),yspeed=i=>blueprints[i][4]*60000*(1-.2*(rank5(i)-1)),ycap=i=>4+rank5(i)*4,unit5=i=>i===7?55:1
function ripe5(i){
 return rank5(i)&&sk('since'+i)?Math.min(ycap(i),floor(Math.max(0,Date.now()-sk('since'+i))/yspeed(i))):0
}
function lotHolder(j){return blueprints.findIndex((a,i)=>placeOf(i)==j)}
function costYard(i){
 let lv=rank5(i),bp=blueprints[i],isle=bp[7]
 return lv===0?[['gold',bp[3],'松果币']]:[['gold',lv*64,'松果币'],['mat'+isle,lv*2,ports[isle].mat],['mineral'+(lv==1?1:0),lv*3,mats[lv==1?1:0]]]
}
function landscape5(){
 let spots=yards.filter((a,j)=>lotHolder(j)>=0||laying>=0)
 if(!spots.length)return
 if(laying>=0||lotHolder(0)>=0)objects4=objects4.filter(o=>o.type!=="bench"||abs(o.x-F+1001)>20||abs(o.y-G)>400)
 objects4=objects4.filter(o=>abs(o.x-F)>1270||abs(o.y-G)>1070||o.type&&o.type!=='apple'||!spots.some(p=>abs(o.x-p.x)<82+o.w*.43&&o.y>p.y-148&&o.y<p.y+o.w*.75))
 blueprints.forEach(([name,id],i)=>{
 let p=yards[placeOf(i)]
 if(!p)return
 add(p.x,p.y,id,189+rank5(i)*10,54,{type:'project',town:3,num:i,title:name,walled:true,lamp:true})
 add(p.x-86,p.y+11,29,57);add(p.x+88,p.y+14,27,59)
 if(rank5(i)>1)add(p.x+89,p.y+9,30,69,6,{lamp:true})
 if(rank5(i)===3)add(p.x-89,p.y+8,30,69,6,{lamp:true})
 })
}
function miniYard(i,w=84){return '<i class="dest" style="'+cssSprite(blueprints[i][1])+';width:'+w+'px;height:'+w+'px"></i>'}
function yardBar(){
 return '<div class="lotCatalog">'+blueprints.map(([name,id,rep,cost,mins,good],i)=>{
 let lv=rank5(i),n=ripe5(i),ready=sk('rep')>=rep
 return '<button class="'+(!ready?'lock5':'')+'" data-air="yard5" data-no="'+i+'">'+miniYard(i)+'<b>'+name+'</b><small>'+(lv?n?'可领 '+good+' × '+n*unit5(i):'★'.repeat(lv)+'☆'.repeat(3-lv):ready?cost?cost+' 币':'免费建造':rep+' 声望')+'</small></button>'
 }).join('')+'</div><div class="lotFoot"><span>飞行、修缮和委托可提升声望。建造保留声望，设施离线也生产。</span>'+airBtn('一键领取','collectY','green',-1)+'</div>'
}
function yard5(i=0){
 let [name,id,rep,cost,mins,good]=blueprints[i],lv=rank5(i),site=yards[placeOf(i)],n=ripe5(i),ready=sk('rep')>=rep
 let cost2=costYard(i),delivery=unit5(i),note=lv?site.name+'　'+'★'.repeat(lv)+'☆'.repeat(3-lv):ready?'图纸已解锁':'需要 '+rep+' 点声望'
 let info='每 '+(lv?+(yspeed(i)/60000).toFixed(1):mins)+' 分钟出产 '+good+' × '+delivery+'，可存 '+(lv?ycap(i):8)+' 批。'
 let acts=lv?airBtn('领取 '+good+' × '+n*delivery,'collectY','green',i)+airBtn('迁移','place5','',i)+(lv<3?airBtn('升级设施','rankY','gold',i):''):ready?airBtn(cost?'前往选址':'免费选址','place5','green',i):airBtn('前往空港','port','green')
 let desc=lv?'<p id="nextY"></p>'+(lv<3?'<p>升至 '+(lv+1)+' 星后，每 '+ +(mins*(1-.2*lv)).toFixed(1)+' 分钟生产一批，容量增加 4 批。</p>':'<p>设施已满级。迁移免费，产出进度保留。</p>'):'<p>'+(ready?'选好地块、确认建造后才会扣款。':'先在空港修复停靠台，驾驶飞艇送信积攒声望。')+'</p>'
 panel('家园设施　·　声望 '+sk('rep')+'　·　'+S.gold+' 币',yardBar()+'<article class="yardDetail">'+miniYard(i,139)+'<div><h3>'+name+'　<small>'+note+'</small></h3><p>'+info+'</p>'+desc+(ready&&lv<3&&(lv||cost)?bill5(cost2):'')+'<div class="dactions">'+acts+'</div></div></article>',1150)
 let card=$('shade').querySelectorAll('.lotCatalog button')[i];card.classList.add('picked5')
 if(lv){
 let update=()=>{if(!$('nextY'))return
 let v=ripe5(i),t=ceil(((v+1)*yspeed(i)-(Date.now()-sk('since'+i)))/1000)
 $('nextY').textContent='已积攒 '+v+' / '+ycap(i)+' 批　'+(v==ycap(i)?'仓库已满':'下一批还需 '+Math.max(1,t)+' 秒')
 $('shade').querySelector('[data-air="collectY"][data-no="'+i+'"]').textContent='领取 '+good+' × '+v*delivery
 if(v!=n)card.querySelector('small').textContent='可领 '+good+' × '+v*delivery
 };update();let id=setInterval(update,500);cleanup=()=>clearInterval(id)}
}
function allotY(i){
 let n=ripe5(i),bp=blueprints[i];if(!n)return 0
 let k=bp[6],a=n*unit5(i)
 if(k>=0)V().mat[k]+=a;else if(k===-3)S.gold+=a;else L()[k===-2?'fert':'feed']+=a
 setSK('since'+i,n===ycap(i)?Date.now():round(sk('since'+i)+yspeed(i)*n));return n
}
function collectY(i){
 let inAir=!!$('shade').querySelector('.airScreen'),cur=+$('shade').querySelector('.picked5')?.dataset.no||0
 let n=i<0?blueprints.reduce((s,_,j)=>s+allotY(j),0):allotY(i)
 if(!n)return toast('还没有可领取的产物')
 gain(0,n,i<0?'已入库 '+n+' 批产物':blueprints[i][5]+' × '+n*unit5(i));inAir?port(4):yard5(cur)
}
function rankY(i){
 let lv=rank5(i);if(!lv||lv>=3||!pay5(costYard(i)))return
 allotY(i);let x=(Date.now()-sk('since'+i))/yspeed(i)
 setSK('tier'+i,lv+1);setSK('since'+i,round(Date.now()-x*yspeed(i)))
 populate();gain(0,10,'设施升级，已有产物一并入库');yard5(i)
}
function place5(i){
 let bp=blueprints[i];if(sk('rep')<bp[2])return
 if(!rank5(i)&&S.gold<bp[3])return toast('还缺 '+(bp[3]-S.gold)+' 枚松果币')
 enter(3,landing(3));laying=i;chosen5=-1;populate();placeCam();overlay()
}
function yardTools(){
 let bp=blueprints[laying]
 bar.innerHTML='<div class="site5 layoutTitle"><button data-air="abortY">‹　'+(rank5(laying)?'迁移':'建造')+' · '+bp[0]+'　</button></div><div class="yardTools"><strong>'+(chosen5<0?'点 ＋ 预览，确认后放置':yards[chosen5].name)+'</strong>'+airBtn('取消','abortY')+(chosen5>=0?airBtn(rank5(laying)?'免费迁移':bp[3]?bp[3]+' 币建造':'确认建造','doY','green'):'')+'</div>'
}
function placeCam(){
 zoom=Math.min(width/2130,(height-118)/1370)
 cam=pt(F-92,proj(F,G)+height*.038/zoom)
}
function drawSites(){
 c.save();c.fillStyle='#0e392a45';c.fillRect(0,0,width,height)
 yards.forEach((p,j)=>{
 let other=lotHolder(j);let {x,y}=screen(p.x,p.y),r=clamp(27*zoom+5,14,28),chosen=chosen5==j
 if(other>=0){caption(other===laying?'原址':blueprints[other][0],x,y,1);return}
 let hover=D(mouse,pt(x,y))<r*1.6
 if(chosen||hover){
 let w=199*zoom,h=img(blueprints[laying][1]);c.save();c.shadowColor='#fff4ac';c.shadowBlur=16
 picture(h,x,y,w,w*h[4]/h[3]);c.restore()
 }
 let color=chosen?'#ffac3d':hover?'#278d62':'#175342'
 blob(c,x,y,r+5+sin(T*.004+j)*2,r+5+sin(T*.004+j)*2,'#fff6b849');blob(c,x,y,r+2,r+2,'#ffefb7');blob(c,x,y,r,r,color)
 if(chosen)line(c,[[x-.48*r,y],[x-.1*r,y+.32*r],[x+.49*r,y-.39*r]],'#fffbea',4)
 else{line(c,[[x-r*.44,y],[x+r*.44,y]],'#fffbea',3);line(c,[[x,y-r*.44],[x,y+r*.44]],'#fffbea',3)}
 })
 c.restore()
}
function siteClick(x,y){
 placeCam()
 let i=yards.findIndex(p=>D(screen(p.x,p.y),pt(x,y))<=clamp(27*zoom+5,14,28)*1.65)
 if(i<0)return
 if(lotHolder(i)>=0)return toast('这里已有建筑，请点 ＋ 选择一处空地')
 chosen5=i;yardTools()
}
function abortY(){
 if(laying<0)return;let i=laying;laying=chosen5=-1;enter(3,landing(3));yard5(i)
}
function doY(){
 let i=laying,j=chosen5;if(j<0||i<0||lotHolder(j)>=0)return
 let bp=blueprints[i],p=yards[j],moving=rank5(i)
 if(!moving){if(!pay5(costYard(i)))return;setSK('tier'+i);setSK('since'+i,Date.now())}
 setSK('lot'+i,j+1);laying=chosen5=-1
 enter(3,pt(p.x+29,p.y+96));gain(0,moving?0:8,bp[0]+'已落成 · '+p.name);float('点击设施管理生产')
}
