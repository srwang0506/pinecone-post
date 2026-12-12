// 20 个地区，按约 9 千米的地面坐标分区；保留老档相对镇中心的位置。
let districts6=[],postHash6=new Map(),landMemo6='',roadHash6=new Set()
function migrateMap6(){
 if(nflag('map6'))return
 function convert(x,y){let c=clamp(round((x-1200)/2280),0,4),r=clamp(round((y-1200)/2220),0,3);return pt(x+3600+6840*c,y+3600+6660*r)}
 let q=convert(nflag('x'),nflag('y'));if(nflag('x')){flag('x',q.x);flag('y',q.y)}
 for(let i=0;i<24;i++){let d=nflag('flower'+i);if(d){let a=convert(d%20000,floor(d/20000));flag('flower'+i,a.x+50000*a.y)}}
 flag('map6')
}
function ensureLand6(){
 let k=laying+'-'+blueprints.map((b,j)=>placeOf(j)+':'+rank5(j)).join(',')
 if(!objects4.length||landMemo6!==k){populate();landMemo6=k}
}
const valleys6=['钟声 铜雀 礼堂 书匠','水萤 白帆 暖沙 望湖','山雀 橡实 绒球 松针','麦浪 甜莓 风铃 白桦','薄雪 银杉 冰糖 极光','荧光 月桂 灯笼 星蕨','棉糖 彩虹 烟花 风筝','云锦 雁羽 邮戳 天琴','牧笛 鲜奶 红顶 羊绒','可颂 麦香 香草 蜜糖','睡莲 蔷薇 苔藓 百合','丁香 绣球 桃花 绿篱','丝绒 藏书 织梦 灯市','桦木 年轮 斧柄 木屑','琥珀 青岩 水晶 砂金','海星 潮汐 月螺 红帆','星弦 流光 天穹 银月','窑火 铜丝 银器 彩釉','蝶舞 花露 虹彩 萤石','日暮 金砂 风暴 暖礁'].map(s=>s.split(' '))
const spotKinds=['驿站','花圃','采石场','风车','观测台','商会','林舍','灯塔'],spotArt=[2,5,13,3,11,7,9,14]
function nearTrail6(x,y){return roadHash6.has(floor(x/145)+400*floor(y/145))}
function placeTrails6(ribbon){
 districts6=[];roadHash6.clear();postHash6.clear()
 for(let [i,o] of centers.entries()){
 let prev,first
 for(let k=0;k<8;k++){
 let idx=i*8+k,ang=k*PI/4+(k===6&&abs(o.x-F)<1000?-.22:.17)+.09*sin(i*47),q=2480+noise(i+3,k)*1030,p
 for(let tries=0;tries<16;tries++){p=offset(i,round(q*cos(ang)),round(q*sin(ang)))
 if(!water(p.x,p.y)&&!water(p.x,p.y+395)&&abs(p.x-ridge(p.y))>548&&[0,1,2,3].every(j=>!water(p.x+420*cos(j*PI/2),p.y+400*sin(j*PI/2))))break
 q-=91;ang+=.025}
 let kind=(i*3+k)%8,r=rng(idx+553),site=valleys6[i][k%4]+spotKinds[kind]
 let m=add(p.x,p.y,spotArt[kind],338,82,{type:'trek',town:i,site,kind,title:site,idx,walled:true,lamp:true})
 districts6.push(m)
 for(let side of [-1,1]){
 let bx=p.x+side*341,by=p.y+89
 add(bx,by,side===1?[16,17,12,4,42,38,235,36][kind]:biomes[i][1],210,41)
 add(p.x+179*side,p.y+77,30,76,8,{lamp:true})
 for(let b=0;b<5;b++)add(p.x+side*(138+47*b),p.y+235,kind===2?40:112+(b+i+idx)%48,61,0,{type:'node',node:2000+idx*10+b+(side<0?0:5),kind:kind===2?3:6,title:'采集 · '+site,localCrop:(b+i+idx)%48})
 }
 for(let a=0;a<23;a++){let t=a*.29,d=455+r()*188,u=p.x+cos(t)*d,v=p.y+sin(t)*d;if(!water(u,v)&&abs(u-p.x)>165)add(u,v,biomes[i][a%3],136+r()*123,18)}
 for(let dx=-4;dx<=4;dx++)for(let dy=-4;dy<=4;dy++)roadHash6.add(floor(p.x/145)+dx+400*(floor(p.y/145)+dy))
 function trail(a,b){
 let n=ceil(D(a,b)/54),pts=[]
 for(let j=0;j<=n;j++){let t=j/n,u=a.x+(b.x-a.x)*t+72*sin(t*PI*2),v=a.y+(b.y-a.y)*t+143+57*sin(t*PI)
 pts.push([u,v]);roadHash6.add(floor(u/145)+400*floor(v/145))}
 ribbon(pts,81)}
 if(prev)trail(prev,p);else first=p
 if(k===7)trail(p,first)
 if(k%2===0)trail(pt(o.x+cos(ang)*845,o.y+sin(ang)*845),p)
 prev=p
 }}
 add(F-157,G-697,327,234,36,{town:3,type:'rail',title:'晚星车站'})
}
function trailFloor6(g,ox,oy){
 for(let s of districts6){if(abs(s.x-ox-320)>950||abs(s.z-oy-320)>900)continue
 for(let [w,col] of [[513,'#b18d5194'],[506,'#ffefb487'],[482,'#c8945680']])blob(g,s.x,s.z+68,w,w*.54,col)
 for(let j=-5;j<=5;j++){let u=s.x+j*71,v=s.z+130+sin(j*.42)*10;blob(g,u,v,29,14,'#9973509e');blob(g,u,v-3,27,13,'#fff1c3')}}
}
function wildlife6(call,x0,y0,x1,y1){
 for(let s of districts6){if(s.x<x0-870||s.x>x1+870||s.z<y0-620||s.z>y1+620)continue
 let a=T*.0003+s.idx,d=sin(a),k=(s.idx+s.town)%9
 call(s.x+301*d,s.y+354+cos(a)*85,318+k,k==0?125:92,{mirror:cos(a)>0,type:'safari',kind:k,title:'野外观察'})}
}
const trekCount6=i=>districts6.slice(i*8,i*8+8).filter(q=>nflag('post6'+q.idx)).length
function local6(i=scene){return districtBook6(i)}
function localCards6(i=scene){
 let sites=districts6.slice(i*8,i*8+8)
 panel(names[i]+'　·　环行邮路　'+trekCount6(i)+' / 8','<div class="localCards">'+sites.map(o=>'<button data-a="track6" data-v="'+o.idx+'"><i class="dest" style="'+cssSprite(o.id)+'"></i><b>'+o.site+'</b><small>'+(nflag('post6'+o.idx)?'已盖章 · 直达':'乘车前往　'+round(D(player,o))+' 步')+'</small></button>').join('')+'</div><p>初次到访，点击建筑盖章。集齐本区八枚邮戳获得 240 币和三种建材。沿途可采集、观察动物。</p>'+row(bb('地区中心','fly',i),bb('室内街区','indoors6',i),bb('晚星车站','station6'),bb('世界地图','map')),934)}
function track6(idx){
 let o=districts6[idx];if(!o||!allowScene(o.town))return
 if(nflag('post6'+idx)&&!cargoActive6()){enter(o.town,pt(o.x,o.y+128));stop6(idx);return}
 mounted=true;seek(pt(o.x,o.y+106),o,o.town)}
function stop6(idx){
 if(cargoActive6()&&destination6()===idx)return arrive6(idx)
 let o=districts6[idx],fresh=!nflag('post6'+idx)
 if(fresh){flag('post6'+idx);let done=trekCount6(o.town)===8
 if(done)for(let k=0;k<3;k++)V().mat[k]+=5
 gain(35+(done?240:0),5);glow(o)}
 let c=(idx*7+3)%48,used=nflag('harv6'+idx)>Date.now()
 panel(o.site+'　·　'+names[o.town],row('<i class="dest big" style="'+cssSprite(o.id)+'"></i>','<div><h3>'+(fresh?'新邮戳　+35 币':'已盖章')+'　'+trekCount6(o.town)+' / 8</h3><p>这里盛产'+crops[c][0]+'。'+(used?'下一批还有 '+seconds(nflag('harv6'+idx))+' 秒。':'主人为来客留了一份土产。')+'</p></div>')+row(used?'':bb('领取'+crops[c][0],'harv6',idx),bb('环行邮路','local6'),bb('进入街区','indoors6',o.town)),703)}
function harvest6(idx){if(nflag('harv6'+idx)>Date.now())return;flag('harv6'+idx,Date.now()+120000);let k=(idx*7+3)%48;change(gid(k),3);hide();gain(0,3,crops[k][0]+' × 3')}

function radarObjects6(){
 let nearby=[]
 for(let i=floor((player.x-2390)/500);i<=floor((player.x+2390)/500);i++)for(let j=floor((player.y-2390)/500);j<=floor((player.y+2390)/500);j++){let a=landByCell[i+j*100];if(a)nearby.push(...a)}
 return nearby
}
