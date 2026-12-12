// 空港 · 经济、订单、居民、修缮与四季航线
const ports=[
 {name:'春岚茶山',mat:'云尖茶',symbol:15,person:'芽芽',badge:34,plant:112+44,build:'山间茶坊',action:'焙制春茶',color:'#437659',good:[0,1,2,3,5,8],perk:'每次收菜额外得一份产物',story:['茶山停航的那年，姐姐把第一罐春茶托给了我。等风再来的时候，你能替我把它带上船吗？','这阵子，茶香又飘过了山坡。姐姐其实在星屿修一架古老的望远镜。','你看，信封上还粘着一颗碎星。等你找到她，替我说一声，茶还是热的。']},
 {name:'琉光星屿',mat:'流光石',symbol:13,person:'星弦',badge:40,plant:40,build:'观星仪',action:'转动星盘',color:'#585395',good:[8,9,10,12,1,4],perk:'矿洞与木场每次获得的材料增加一份',story:['我已经三年没有收到茶山的信了。山间升起的那团雾，竟是这台星盘坏掉后漏出来的星光。','星盘照亮了云层下面的航路。枫港守塔的爷爷，一直在等那束光。','我给妹妹画了一张星图。信的背面写着，等秋风吹过，我就回茶山。']},
 {name:'枫灯海港',mat:'枫心木',symbol:14,person:'灯伯',badge:14,plant:26,build:'引航灯塔',action:'潮汐打捞',color:'#a15832',good:[5,3,6,7,2,9],perk:'庄园委托额外奖励 40 币',story:['我每天傍晚都来添灯油。没有星光，船就找不到岸。你来得刚刚好。','码头挂上了红枫灯，最后一袋旧信也找回来了。请把这封约定送给茶山。','这片云海第一次有了环线。谢谢你把大家带回了彼此身边。']}
]
const sk=k=>/^(lv|up)\d$/.test(k)?clamp(floor(nflag('sk'+k)),0,3):nflag('sk'+k),setSK=(k,v=1)=>flag('sk'+k,v),incSK=(k,v=1)=>setSK(k,sk(k)+v)
const unlocked=i=>i==0||sk('lv'+(i-1))>=1
const skyMonths=['春潮','盛夏','秋信','冬灯'],period=()=>floor(sk('trades')/4)%4
let skyView=null,skyTab=0,cloudJob=null
const airBtn=(name,code,style='',val=0)=>'<button class="airBtn '+style+'" data-air="'+code+'" data-no="'+val+'">'+name+'</button>'
const inventory=i=>sk('mat'+i)
const skyImg=(i,w=82)=>{let a=ports[i];if(i===0)return sprite(a.plant-100,w,w*.86);return '<i class="dest" style="'+cssSprite(a.plant)+';width:'+w+'px;height:'+w+'px"></i>'}
const currentCrew=i=>[15,13,14][i]
function sealSky(){flag('wear',nflag('wear')?0:1);save();if(active)overlay();else {actors();hud()}}
function resetSky(){skyView=null;cloudJob=null}
function airScreen(bg,body,kind=''){
 hide()
 if(active){target=null;path=[];travelTo=-1;arrows.clear();mode='';held=-1;tool=0;overlay()}
 let a=$('shade')
 a.innerHTML='<section class="airScreen '+kind+'" style="--sky:var(--p'+bg+');background-image:var(--sky)">'+body+'</section>'
 cleanup=resetSky
}
function strip(title,sub,back='port'){
 return '<div class="airCap"><div class="airTitle"><b>'+title+'</b><small>'+sub+'</small></div><div class="airRight"><span>'+stamp5(31,26,26)+S.gold+'</span><span>'+stamp5(23,24,23)+sk('rep')+' 声望</span>'+airBtn(back=='exit'?'返回原野':'返回空港',back,'plain')+'</div></div>'
}
function info5(){
 let i=ports.findIndex((p,j)=>!sk('lv'+j))
 if(!sk('dock'))return '先替领航员修好停靠台'
 if(i<0)return sk('final')?'环线复航 · 持续经营三个岛屿':'把最后的回信送回春岚茶山'
 return !sk('arr'+i)?'飞往'+ports[i].name+'，寻找'+ports[i].person:sk('work'+i)?'修复'+ports[i].build:'到'+ports[i].name+'完成当地手艺'
}
function port(tab=0){
 skyTab=tab
 let season=skyMonths[period()],next=ports.findIndex((p,j)=>!sk('lv'+j)),repaired=sk('dock')
 let head=strip('松果空港',season+'季　·　第 '+(1+floor(sk('trades')/16))+' 年','exit')
 let intro='<div class="skyIntro">'+stamp5(17,115,130)+'<div><small>领航员　栗子</small><h2>风又吹回来了。</h2><p>山那边，三座小岛还在等一袋搁了三年的信。<br>一起修好停靠台，开着松果号把信送到吧。</p></div><div class="firstDock"><b>修复停靠台</b><small>原木 2　石料 2　或支付 30 币</small>'+row(airBtn('使用建材','dock','green',0),airBtn('支付金币','dock','',1))+'</div></div>'
 let tabs='<div class="airTabs">'+['航线图','岛屿工坊','飞艇改装','航海手记','家园设施','结伴旅行'].map((s,j)=>airBtn(s,'port',j==tab?'chosen':'',j)).join('')+'</div>'
 let cards=ports.map((p,i)=>{
 let level=sk('lv'+i),lock=!unlocked(i),here=sk('arr'+i),n=dueGoods(i)
 return '<div class="lineCard '+(lock?'locked':'')+'"><div class="postcard" style="background-image:var(--p'+(38+i)+')"><b>0'+(i+1)+'　'+p.name+'</b></div><div class="cardBody"><small>'+(!repaired?'修理空港后出发':lock?'先修好'+ports[i-1].build:p.build+'　'+('★'.repeat(level)+'☆'.repeat(3-level))+'　·　'+p.mat+' × '+inventory(i))+'</small>'+
 (lock?'':!repaired?'':tab==1?row(airBtn('修缮详情','renovate','',i),airBtn(n?'领取 × '+n:'生产进度','collect','green',i)):row(airBtn(here?'驾驶飞艇':'首航','fly','green',i),here?airBtn('直接靠岸','land','',i):airBtn('航线说明','guide','',i)))+'</div></div>'
 }).join('')
 let log='<div class="dockLower">'+tabs+(tab==5?companions5():tab==4?yardBar():tab==2?workshop():tab==3?diary():'<div class="lineCards">'+cards+'</div>')+'</div>'
 let caption='<div class="skyCaption"><small>第 '+(sk('landings')+1)+' 次出航　 /　'+season+'季</small><h1>'+info5()+'</h1><div>'+airBtn('岛屿委托','trade','gold',next<0?0:next)+airBtn('航线说明','guide','plain',0)+'</div></div>'
 airScreen(37,head+(repaired?caption+log:intro)+(repaired?'':'<div class="welcomeSky"><small>松 果 邮 局　·　空 邮 篇</small><h1>云海来信</h1></div>'),'port5')
}
function skyDialog(i,title,desc,actions,ico=17,back='port'){
 let bg=i<0?37:38+i
 airScreen(bg,strip(i<0?'云海来信':ports[i].name,'松果号 · 第 '+(sk('landings')||1)+' 次停靠')+'<div class="airShade"></div><div class="dialog5"><div class="art5">'+stamp5(ico,160,188)+'</div><article><h2>'+title+'</h2>'+desc+'<div class="dactions">'+actions+(back?airBtn(back=='port'?'回空港':'回到岛上',back,'',i):'')+'</div></article></div>')
}
function guideSky(i){skyDialog(i,'航线说明','<p>选择「驾驶飞艇」，用 ↑ ↓ 或 W S 控制高度，也可以按住鼠标拖动。收集信封与金币，绕开深灰色雷云。飞抵后便可随时直接靠岸。</p><p>在岛上完成当地手艺，拿到特产，再去修缮地标。每岛一星就能开通下一站。完成四张岛屿委托会换季，旺季订单多得 50% 金币。</p>',airBtn('出发','fly','green',i))}
function payDock(i){
 if(sk('dock'))return
 if(i?S.gold<30:V().mat[0]<2||V().mat[1]<2)return toast(i?'还差一些金币，可先去收获作物':'需要原木、石料各两份，也可支付 30 币')
 if(!i){V().mat[0]-=2;V().mat[1]-=2}
 setSK('dock');incSK('rep',3);gain(i?-30:0,10,'停靠台修好了');port()
}
function dueGoods(i){
 let lvl=sk('lv'+i);if(!lvl||!sk('last'+i))return 0
 return Math.min(4+lvl*4,floor(Math.max(0,Date.now()-sk('last'+i))/((6-lvl)*60000)))
}
function collect(i){
 let n=dueGoods(i),p=ports[i]
 if(!n){if(!sk('lv'+i))return renovate(i)
 let sec=ceil((((6-sk('lv'+i))*60000)-Math.max(0,Date.now()-sk('last'+i)))/1000)
 return toast(p.build+'还要 '+Math.max(1,sec)+' 秒产出下一份，离线也会生产')}
 let cap=4+sk('lv'+i)*4;incSK('mat'+i,n);setSK('last'+i,n>=cap?Date.now():sk('last'+i)+n*(6-sk('lv'+i))*60000);gain(0,3,p.mat+' × '+n);port(1)
}
function cost5(i){
 let lv=sk('lv'+i),home=ports[i],q=level()
 return lv==0?[['mat'+i,2,home.mat],['gold',25,'松果币']]:lv==1?[['mat'+i,5,home.mat],['crop'+[1,8,3][i],3,['草莓','向日葵','番茄'][i]],['gold',85,'松果币']]:[['mat'+i,8,home.mat],['mat'+((i+1)%3),3,ports[(i+1)%3].mat],['mineral'+[0,2,1][i],4,['原木','晶石','石料'][i]],['gold',188,'松果币']]
}
function have5(k){return k=='gold'?S.gold:k.startsWith('crop')?qty(+k.slice(4)):k.startsWith('mineral')?V().mat[+k.slice(7)]:sk(k)}
function sub5(k,n){if(k=='gold')S.gold-=n;else if(k.startsWith('crop'))change(+k.slice(4),-n);else if(k.startsWith('mineral'))V().mat[+k.slice(7)]-=n;else incSK(k,-n)}
function bill5(cost){return '<div class="bill5">'+cost.map(([k,n,label])=>'<span class="'+(have5(k)<n?'short':'')+'">'+label+'　'+have5(k)+' / '+n+'</span>').join('')+'</div>'}
function pay5(cost){if(cost.some(([k,n])=>have5(k)<n)){toast('红色标注的是还缺的材料');return false}cost.forEach(([k,n])=>sub5(k,n));return true}
function renovate(i){
 let p=ports[i],n=sk('lv'+i),cost=cost5(i)
 if(!unlocked(i))return toast('还要先修复上一座岛的地标')
 if(!sk('arr'+i))return guideSky(i)
 skyDialog(i,p.build+'　'+('★'.repeat(n)+'☆'.repeat(3-n)),'<p>'+(n==3?'修缮完成。'+p.perk:'升级后每 '+(5-n)+' 分钟产出一份'+p.mat+'，最多积攒 '+(8+n*4)+' 份。'+(n==0?(i==2?'连通三座岛。':'还会开通'+ports[i+1].name+'。'):'')+'<br>三星效果　'+p.perk)+'</p>'+(n<3?bill5(cost):'')+(!sk('work'+i)?'<p>先在岛上体验一次「'+p.action+'」。</p>':''),(n<3?airBtn(n?'升级':'开始修缮','fix','green',i):'')+airBtn(p.action,'skill','',i)+airBtn('查看委托','trade','',i),p.symbol,'land')
}
function fix(i){
 let n=sk('lv'+i);if(n>=3||!unlocked(i)||!sk('arr'+i))return
 if(!sk('work'+i))return toast('先完成一次当地手艺')
 if(!pay5(cost5(i)))return
 incSK('mat'+i,dueGoods(i));setSK('lv'+i,n+1);setSK('last'+i,Date.now());incSK('rep',15)
 gain(0,32,'修缮完成');skyDialog(i,ports[i].build+'　'+('★'.repeat(n+1)), '<p>'+(!n&&i<2?'下一趟航班可以飞往'+ports[i+1].name+'！':!n?'现在把枫港的回信交给茶山的芽芽吧。':n==2?ports[i].perk:'产量提升，仓储也扩充了。')+'</p><p>声望 +15　·　可以在空港的「岛屿工坊」收取特产。</p>',airBtn('看看新地标','land','green',i),ports[i].symbol)
}
function order5(i){
 let a=ports[i],n=sk('num'+i),s=period(),crop=a.good[(n+s)%a.good.length],m=n%3,rich=(s==i||s==3),c=n%4==3?'mineral'+(i%3):'crop'+crop
 let cost=[['mat'+i,1+m,a.mat],[c,2+n%3,c.startsWith('mineral')?mats[i%3]:goods[crop][0]]]
 return {cost,price:(partyIndex()===2?35:0)+round((116+35*m+floor(n/4)*3)*(rich?1.5:1)),rich}
}
function trade(i){
 let p=ports[i],{cost,price,rich}=order5(i)
 let tabs=row(...ports.map((v,j)=>airBtn(v.name,'trade',j==i?'chosen':'',j)))
 skyDialog(i,p.person+'的第 '+(sk('num'+i)+1)+' 张委托',tabs+'<p>'+skyMonths[period()]+'季　'+(rich?'旺季加价 50%':'常规收购')+'　·　还差 '+(4-sk('trades')%4)+' 张换季</p>'+bill5(cost)+'<p>报酬　'+price+' 币、声望 8、友情 2</p>',(sk('arr'+i)?airBtn('确认交付','submit','green',i)+airBtn('去岛上','land','',i):'')+airBtn('回农场','farm'),p.symbol)
}
function submit(i){if(!sk('arr'+i))return;let {cost,price}=order5(i);if(!pay5(cost))return
 incSK('num'+i);incSK('trades');incSK('rep',8);incSK('friend'+i,2);gain(price,12,'委托已交付');trade(i)}
const machines=['浮空舵','收信网','防风帆']
function engineCost(i){let n=sk('up'+i);return [['gold',80+n*65,'松果币'],['mineral'+i,1+n,mats[i]],['mat'+i,1+2*n,ports[i].mat]]}
function workshop(){return '<div class="lineCards">'+machines.map((n,i)=>{let lv=sk('up'+i);return '<div class="hull5">'+stamp5([26,23,32][i],65,61)+'<div><b>'+n+'　'+('★'.repeat(lv)+'☆'.repeat(3-lv))+'</b><small>'+['每级操纵速度提高 15%','每级扩大信件吸附范围','每级增加一次碰撞保护'][i]+'</small></div>'+(lv<3?'<small>'+engineCost(i).map(([k,n,l])=>l+' × '+n).join('　')+'</small>'+airBtn('改装','upgrade','green',i):'<p>已完成全部改装</p>')+'</div>'}).join('')+'</div>'}
function upgrade(i){if(sk('up'+i)>=3||!pay5(engineCost(i)))return;incSK('up'+i);gain(0,18,machines[i]+'改装成功');port(2)}
function diary(){
 let a=[['首封云信',sk('landings'),1],['越过海峡',sk('lv2'),1],['往返信使',sk('trades'),8],['晴空领航',sk('perfect'),3],['归航灯火',sk('final'),1],['重建群岛',sk('lv0')+sk('lv1')+sk('lv2'),9]]
 return '<div class="passbook">'+a.map(([n,k,m],i)=>'<div><b>'+n+'</b><small>'+Math.min(k,m)+' / '+m+'</small>'+airBtn(sk('award'+i)?'已盖章':k>=m?'盖章领奖':'未完成','stamp',k>=m&&!sk('award'+i)?'green':'',i)+'</div>').join('')+'</div><p>成功飞行 '+sk('landings')+' 次　·　送达 '+sk('letters')+' 封信　·　单次最高收信 '+sk('max')+' 封　·　每枚邮戳可领 120 币</p>'
}
function award(i){let done=[sk('landings'),sk('lv2'),sk('trades')>=8,sk('perfect')>=3,sk('final'),sk('lv0')+sk('lv1')+sk('lv2')>=9]
 if(!done[i]||sk('award'+i))return;setSK('award'+i);gain(120,20,'盖章成功');port(3)}
function visit5(i){
 let a=ports[i],n=sk('lv'+i),r=sk('friend'+i),gift=sk('talk'+i)!==dayID(),fin=i===0&&sk('lv2')&&!sk('final')
 skyDialog(i,a.person+'　·　友情 '+r,'<p>'+ (fin?'灯伯的回信！上面说姐姐已经上了回家的船。一起到码头去迎她，好吗？':a.story[clamp(n+(r>=6?1:0),0,2)])+'</p><p>送一份'+['草莓奶冻','蜂蜜吐司','番茄鱼汤'][i]+'可增加 5 点友情，并带回 3 份特产。满 3 点可同行。</p>',(fin?airBtn('交还回信','ending','green',i):'')+airBtn(gift?'今日问候':'已问候','talk','',i)+airBtn('送料理 × '+L().cooked[[0,5,11][i]],'food','',i)+airBtn('去做饭','cafe')+airBtn('旅行手账','album5','',i),a.symbol,'land')
}
function talk5(i){if(sk('talk'+i)===dayID())return toast('今天已经打过招呼');setSK('talk'+i,dayID());incSK('friend'+i);incSK('mat'+i);gain(0,3,'收到'+ports[i].mat+' × 1');visit5(i)}
function food(i){let k=[0,5,11][i];if(!L().cooked[k])return toast('先到餐厅完成烹饪并出锅')
 L().cooked[k]--;incSK('friend'+i,5);incSK('mat'+i,3);gain(0,8,'友情 +5　特产 +3');visit5(i)}
function ending(){if(sk('final')||!sk('lv2'))return;setSK('final');incSK('rep',55);gain(520,48,'三岛环线复航')
 skyDialog(0,'最后一封信，寄给你','<p>那天，茶山的雾终于散了。芽芽把第一杯春茶倒在姐姐的搪瓷杯里。傍晚，码头上挂满了从枫港寄来的灯。</p><p>松果号有了环线时刻表。你收到 520 枚松果币、55 声望和农场的空邮庆典彩旗。此后可以继续经营各岛、跑季节订单、改装飞艇。</p>',airBtn('回家看看','farm','green'),9)}

