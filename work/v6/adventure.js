// 旅邮员考核、连续投递、四季风铃和居民委托。所有进度和地面坐标随存档保存。
const sideNames=[['云端邮局','蜂蜜餐厅'],['抛竿钓鱼','漂流瓶'],['换装','家具展厅'],[],['雪橇速降','雪人猜谜'],['水晶回声','萤火小径'],['翻牌游戏','气球驿站'],['分拣包裹','时光信'],['加工饲料','苹果树'],['今日高价','食材柜台'],['培育种子','领试种包'],['邻居花园','苹果树'],['今日高价','衣帽专柜'],['开采原木','风车磨坊'],['矿石寻脉','矿石寻脉'],['出海','珍珠商店'],['航线','连星'],['家具展厅','衣帽专柜'],['花谷捕蝶','蝴蝶图鉴'],['宝箱','扬帆回家']]
const sideName=(i,k)=>sideNames[i][k]
const sideActs=[[()=>go(7),()=>go(9)],[fishing,bottle],[closet,furniture],[],[skiIntro,riddle],[echoStart,fireflies],[pairs,()=>map()],[sortGame,letters],[milling,apple],[hotSale,bag],[()=>go(10),freePack],[()=>go(11),apple],[hotSale,closet],[()=>V().build[1]?woodGame():buildPage(1),milling],[dig,dig],[islandGate,pearlShop],[islandGate,stargaze],[furniture,closet],[butterflyGame,bugAlbum],[vault,()=>enter(3,landing(3))]]
const handNames=['清泉球','花籽包','星灯'],handKeys=['water','bud','star'],bellType=i=>((i*5+3)%3),bellItem=i=>handKeys[bellType(i)]
let held=-1,deliveryClock=0
function float(s,x=player.x,y=player.y){bubbles.push({x,y,s,t:T});bubbles=bubbles.slice(-3)}
function glow(o,color='#ffef6e'){for(let i=0;i<19;i++){let a=i*2.4,len=380+noise(i,2)*500
particles.push({t:T,len,x:o.x,z:proj(o.x,o.y),tx:o.x+cos(a)*98,tz:proj(o.x,o.y)+sin(a)*57,color})}}
function stops(){return nflag('qualified')?[[7,12,9,0],[2,10,11,18],[8,9,15,16],[4,5,14,7]][nflag('runs')%4]:[3,0,7]}
function sealed(){return centers.filter((o,i)=>nflag('bell'+i)).length}
function nextTask(){if(nflag('mail'))return '送到'+names[stops()[nflag('mail')-1]]+'红信箱'
 if(!nflag('bell3'))return '往农场风铃柱投清泉球'
 if(!nflag('qualified'))return '找站长报名送信'
 return '四季风铃　'+sealed()+' / 20'}
function quest(){
 let n=nflag('mail'),a=stops(),q=nflag('qualified')
 panel(q?'旅行邮差 · 第 '+(nflag('runs')+1)+' 趟':'橡果站长的考核',row(animal(113,'#edbb76',3,'#55bb91',2),'<div style="max-width:510px;text-align:left">'+(q?'下一趟跨区邮路已经排好。依次投递，最后一站结清报酬。':'第一趟要把三张旧明信片按顺序投入三个红信箱。通过考核会得到加速车票。')+'<p>'+a.map((i,j)=>(n>j+1?'✓ ':n==j+1?'☞ ':'')+names[i]).join(' → ')+'</p></div>')+row(n?bb('带我去信箱','mail'):bb('领取邮袋','register'),bb('看地图','map'),btn('小镇职业','jobs()'))+'<hr><h3>四季风铃　'+sealed()+' / 20</h3><p>每个地区都有一根嵌着图案的风铃柱。先选「投掷」，再点柱子。<br>按图案投对道具，再用耳朵或眼睛记住铃声的顺序。</p>'+row(bb('本区风铃','bell'),bb('投掷道具','throw'),bb('找当地居民','friend'))+row(btn('原野旅途','journey()'),btn('庄园订单','orders()'),bb('徒步手册','help')),818)}
function postLetter(i){notice6('post')
 let j=nflag('mail')-1,r=stops()
 if(j<0)return panel('红信箱 · '+names[i],'<p>今天的邮袋还没领。给站长搭把手，或是读读寄给你的信。</p>'+row(bb('报名送信','quest'),btn('七封信','letters()')))
 if(i!==r[j])return panel('邮戳不符','<p>先送去'+names[r[j]]+'，再来这里吧。</p>'+row(bb('去下一站','mail'),bb('看邮路','quest')))
 let end=j==r.length-1,first=!nflag('qualified')
 flag('mail',end?0:j+2)
 if(end){if(first)flag('qualified');else flag('runs',nflag('runs')+1)}
 gain(end?180:30,end?25:4,end?first?'考核通过！小车获得提速':'全部送到！':'盖章成功，下一站 '+names[r[j+1]])
 glow(player);if(!end)panel('明信片已送达　'+(j+1)+' / '+r.length,'<p>下一个邮戳来自'+names[r[j+1]]+'。</p>'+row(bb('自动寻路','mail'),btn('自己去','hide()')))
}
function oldResident6(i){
 let name=villagers6[i],a=residents[i][0],need=[1,2,0,8,3,12,4,5,0,1,6,12,2,5,3,4,6,1,8,9][i],done=nflag('fav'+i)==dayID()
 panel(name+'　·　友好 '+nflag('heart'+i),row(nbAvatar6(i,148,172),'<div style="max-width:448px;text-align:left">'+(i==3?'这条路一直通到钟楼。看到红信箱了吗？想帮我送信，就来领邮袋吧。':a?.[7]||'有空也来家里看看吧。')+'<p>'+(done?'今天的食材已经收到了，明天见！':'能帮我找两份'+goods[need][0]+'吗？我拿建材和你换。')+'</p></div>')+row(i==3?bb('接邮路','quest'):a?btn(a[8],a[9]):btn('回树屋','rooms()'),done?'':bb('交付 '+qty(need)+' / 2','gift',i),bb('打招呼','wave',i),btn('告别','hide()')),732)
 if(!done)$('shade').querySelector('[data-a=gift]').onclick=()=>{if(qty(need)<2)return toast('仓库里还缺'+goods[need][0]+'，去种一些吧');change(need,-2);flag('fav'+i,dayID());addHeart6(i,3);lootMaterial(i%6,3);hide();gain(35,5,mats[i%6]+' × 3　友好 +3')}
}
function throws(){panel('随身投掷袋',grid(handNames.map((n,i)=>'<button class="cell project" data-a="arm" data-v="'+i+'">'+icon(handKeys[i],68)+n+'<small>'+['浇地 · 唤醒水铃','野地开花 · 花铃','点亮夜空 · 星铃'][i]+'</small></button>').join(''))+'<p>选好后点击地面或风铃柱。有点远时会先走近。<br>点亮 5 根奖励 200 币，点亮 20 根再获 1,000 币。</p>'+row(bb('找风铃','bell'),bb('收起道具','stop')),758)}
let pingSeq=0
function chime(i){
 let seq=Array.from({length:3+floor(i%3)},(_,j)=>floor(noise(i*7+2,j+10)*4)),turn=0,my=++pingSeq,playing=true
 panel(names[i]+' · 风铃回音','<p id="listen">看清亮起的顺序，听完再跟着敲。</p>'+row(...['春','夏','秋','冬'].map((s,k)=>'<button class="bell4 tone'+k+'" id="ding'+k+'">'+s+'</button>'))+'<p id="notice4"></p>'+row(bb('再听一次','replay',i),btn('稍后再试','hide()')))
 let times=[]
 cleanup=()=>{times.forEach(clearTimeout);pingSeq++}
 function ping(k){let b=$('ding'+k);if(!b)return;b.classList.add('ring4');tone([0,4,7,12][k],.45);times.push(setTimeout(()=>b.classList.remove('ring4'),346))}
 seq.forEach((k,j)=>times.push(setTimeout(()=>{if(my==pingSeq)ping(k)},520+j*595)))
 times.push(setTimeout(()=>{playing=false;if($('listen'))$('listen').textContent='轮到你了　0 / '+seq.length},550+seq.length*595))
 for(let k=0;k<4;k++)$('ding'+k).onclick=()=>{
 if(playing)return
 ping(k);if(k!=seq[turn]){playing=true;$('notice4').textContent='这一声不太对，点「再听一次」重来。';return}
 turn++;$('listen').textContent='轮到你了　'+turn+' / '+seq.length
 if(turn==seq.length){hide();if(nflag('bell'+i))return;flag('bell'+i);let n=sealed();lootMaterial(4,1);gain(n==20?1070:n==5?270:70,15,'风铃点亮 '+n+' / 20　星砂 +1');glow(player)}}
}
function fireAt(o){
 let k=held;held=-1;overlay();notice6('throw',o)
 let a=proj(player.x,player.y)-69,tx=o.x,z=proj(o.x,o.y)-(o.type=='seal'?68:0)
 particles.push({x:player.x,z:a,tx,tz:z,len:425,t:T,icon:handKeys[k]});tone(7)
 let old=S
 setTimeout(()=>{if(!active||S!==old)return;glow(o,['#90ecff','#f7ae9b','#fff499'][k])
 if(o.type=='seal'){if(nflag('bell'+o.town))return toast('这里的风铃已经响过了');if(k!=bellType(o.town))return toast('仔细看看图案，试试'+handNames[bellType(o.town)])
 if(!$('shade').children.length)chime(o.town);else toast('再点一下风铃柱试试')}
 else if(k==0&&o.type=='bed'&&fieldState(S.farm[o.num])==2){till(o.num,2);gain(0,1,'给作物浇水了')}
 else if(k==1&&!water(o.x,o.y)){let i=nflag('garden')%24;flag('flower'+i,round(o.x)+round(o.y)*50000);flag('garden',nflag('garden')+1);save();float('这里开花了',o.x,o.y)}
 else if(k==2){V().weather=V().weather==3?0:3;save();overlay()}
 },419)
}
function use(o){
 if(!o)return
 if(held>=0)return fireAt(o)
 let i=o.town
 switch(o.type){
 case 'mate':return album5(o.num)
 case 'memory':return takePhoto5(o.num)
 case 'project':return yard5(o.num)
 case 'safari':return openZone6(2)
 case 'trek':return stop6(o.idx)
 case 'rail':return region6()
 case 'pump6':return works6()
 case 'revive':return revive6.use(o)
 case 'airfield':return port()
 case 'guide':case 'map':case 'taxi':return map()
 case 'bench':mode='sit';float('在这里歇一会儿吧');player=pt(o.x,o.y-15);return
 case 'me':return profile()
 case 'pal':return pet()
 case 'hall':return go(i)
 case 'npc':return resident(i)
 case 'seed':return seeds()
 case 'home':return V().build[0]?rooms():buildPage(0)
 case 'mill':return buildPage(3)
 case 'well':return buildPage(2)
 case 'bridge':return buildPage(1)
 case 'mail':return postLetter(i)
 case 'pet':return ranchAction(o.num)
 case 'bed':return field(o.num)
 case 'expand':return newField(o.k)
 case 'stall':return sideActs[i][o.side]()
 case 'cottage':return visit(i%3)
 case 'boat':return i==1?fishing():dig(1)
 case 'cart':return barter(i)
 case 'visitor':return resident(i)
 case 'bouquet':case 'apple':case 'node':{
 let id=o.type=='apple'?'a'+round(o.x)+'_'+round(o.y):'node'+o.node
 if(nflag(id)>Date.now())return toast('还要等 '+seconds(nflag(id))+' 秒')
 flag(id,Date.now()+72000)
 let k=o.kind??1,what=''
 if(k==0||k==5||k==3){let v=k==3?2:1;lootMaterial(v,2);what=mats[v]}
 else {let v=o.localCrop!=null?o.localCrop:o.type=='bouquet'?o.id-112:k==1||k==7?24:k==4?44:37;change(gid(v),2);what=crops[v][0]}
 glow(o);gain(0,2,what+' × 2');return}
 case 'star':if(i==scene)return takeStar();return
 case 'seal':return panel(names[i]+' · 风铃柱',row(icon(bellItem(i),94),nflag('bell'+i)?'这枚风铃已经点亮。':'木柱上刻着「'+handNames[bellType(i)]+'」的图案。')+row(nflag('bell'+i)?bb('找下一根','nextBell'):bb('选择投掷物','throw'),bb('邮路与风铃','quest')))
 case 'fountain':if(i==12)return hotSale();if(nflag('wish')==dayID())return toast('明天再来许愿吧');flag('wish',dayID());S.seeds[37]+=5;gain(15,1,'雏菊种子 × 5');glow(o);return
 }
}
function barter(i){
 let k=(i+todayIndex())%6,done=nflag('barter'+i)==dayID(),a=[24,37,1,0,12,8][k],m=(k+2)%6
 panel('岔路口的行商',row(item(gid(a),80),'× 2　 ➜ ',icon(matIcon[m],70),'× 4')+'<p>'+(done?'今天已经换过特产了，明早再见！':'用 2 份'+crops[a][0]+' 换我 4 份'+mats[m]+'。你带了 '+qty(gid(a))+' 份。')+'</p>'+row(btn('离开','hide()'),done?'':btn('交换','void 0','green')))
 let b=$('shade').querySelector('.green');if(b)b.onclick=()=>{if(qty(gid(a))<2)return toast('再去找找'+crops[a][0]+'吧');change(gid(a),-2);lootMaterial(m,4);flag('barter'+i,dayID());hide();gain(0,6,'换到了'+mats[m]+' × 4')}
}
