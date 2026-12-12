// 同行手账。每位居民有独立的寻物路线与四封私人回信。
const photoTrips=[
 [[3,241,399,'一颗晒干的种子','小时候姐姐把它藏进我衣袋。我以为是糖，咬了一口，苦得把它种进了地里。'],
 [10,-175,296,'玻璃瓶里的春天','那颗种子在玻璃屋里睡了整整一冬。雪刚化，两个嫩芽就把土顶开了。'],
 [18,46,253,'翅膀沾着花粉','追着一只黄蝴蝶跑了两里路，我才知道花谷的风能一直吹到茶山。'],
 [9,163,381,'第二只空茶杯','菜单背后是姐姐的字。她说，茶泡好以后，记得在窗台放上第二只杯子。']],
 [[0,105,256,'慢了一拍的钟','钟楼每到整点，总有一只鸽子比别的晚飞一拍。我帮它把分针拨慢了一格。'],
 [5,-208,254,'树枝上的星座','我躺在林子里，在叶片的缝隙间描星图。画到一半，月亮悄悄把它擦亮了。'],
 [4,190,313,'一小片初雪','那年雪下得早，山顶的观测镜冻住了。妹妹寄来一条围巾，刚好够把镜筒裹住。'],
 [16,0,323,'星光落在杯底','从天台向下看，茶山的窗子亮了两次。那是我们小时候约好的暗号。']],
 [[15,-210,290,'一段褪色的缆绳','最初的灯塔只有一盏风灯。我用这段绳子把它挂在最高的桅杆，等最后一条渔船。'],
 [1,118,275,'湖里的第二轮月亮','那天夜里风停了，船顺着月亮的倒影回家。老伙计们说，湖底也住着守塔人。'],
 [17,-115,257,'铜灯芯','小工匠把淘汰的铜扣熔成一只小灯座。新灯点亮那晚，半个海湾都来吃了晚饭。'],
 [7,42,218,'没有寄件人的信','有人每年都给我捎来两罐新茶。今天我终于知道，寄信的人住在哪座山上了。']]]
const partyIndex=()=>clamp(floor(sk('companion')),0,3)-1
const photoNo=i=>Math.min(4,sk('moment'+i)),perks5=['在岛上采集时多得一份特产','每次飞行多一次防风保护','每张岛屿委托多得 35 币']
let fellow5=null
function nextPic(i){return photoTrips[i]?.[photoNo(i)]}
function photoTarget(i){
 let t=nextPic(i);if(!t)return null
 let [a,u,v]=t,p=offset(a,u,v)
 for(let d=0;d<=175;d+=24)for(let k=0;k<10;k++){
 let h=pt(p.x+d*cos(k*.628),p.y+d*sin(k*.628))
 if(pass(h.x,h.y))return h}
 return landing(a)
}
function wander5(call){
 let i=partyIndex();if(i<0||laying>=0){fellow5=null;return}
 if(!fellow5||D(fellow5,player)>492)fellow5=pt(player.x+110,player.y+38)
 let d=D(player,fellow5)
 if(d>115){fellow5.x+=(player.x-fellow5.x)*(1-113/d)*.25;fellow5.y+=(player.y-fellow5.y)*(1-113/d)*.25}
 call(fellow5.x,fellow5.y,200+ports[i].symbol,84,{type:'mate',num:i,title:ports[i].person+' · 旅行手账',mirror:player.x<fellow5.x})
 let t=nextPic(i);if(!t||scene!==t[0])return
 let p=photoTarget(i),s=screen(p.x,p.y)
 call(p.x,p.y,223,66,{type:'memory',title:'拾取 · '+t[3],num:i,bob:true})
 if(!document.body.classList.contains('quiet4')){
 let len=D(player,p),ang=Math.atan2(p.y-player.y,p.x-player.x)
 let flag='→↘↓↙←↖↑↗'[(8+round(ang*4/PI))%8]
 labels.push([len<115?'找到了 · 点信件':flag+'　'+round(len)+' 步',clamp(s.x,100,width-100),clamp(s.y-90*zoom,124,height-117),1])}
}
function invite5(i){
 if(!sk('arr'+i)||sk('friend'+i)<3)return
 let done=partyIndex()===i;setSK('companion',done?0:i+1);fellow5=null;save();hide();if(!active)enter(3,landing(3));else overlay()
 toast(done?'约好下次再见':ports[i].person+'加入了旅行队伍。按 J 查看手账')
}
function companions5(){
 return '<div class="lineCards">'+ports.map((a,i)=>{
 let known=sk('arr'+i),friend=sk('friend'+i),ok=known&&friend>=3,joined=partyIndex()===i
 return '<div class="hull5 partyCard">'+stamp5(a.symbol,84,90)+'<div><b>'+a.person+'　·　友情 '+friend+'</b><small>'+perks5[i]+'</small></div>'+row(ok?airBtn(joined?'暂时告别':'邀请同行','invite5',joined?'':'green',i):known?airBtn('去拜访','visit','',i):airBtn('去开航线','port'),airBtn('手账 '+photoNo(i)+'/4','album5','',i))+'</div>'
 }).join('')+'</div><p style="text-align:center;margin:9px 0 1px;font-size:15px">问候、完成手艺、送餐或交付委托提升友情。满 3 点可邀请一位居民同行，按 J 查看手账。</p>'
}
function album5(i=partyIndex()){
 if(i<0)i=0
 let a=ports[i],n=photoNo(i),joined=partyIndex()===i,known=sk('arr'+i),ok=known&&sk('friend'+i)>=3,t=nextPic(i)
 let notes=photoTrips[i].map(([area,u,v,title,reply],j)=>'<div class="postSnip '+(j<n?'':'unseen')+'"><div class="bg'+area+'"><b>'+(j<n?names[area]:'第 '+(j+1)+' 站')+'</b></div><b>'+(j<n?title:j==n?names[area]:'未发现')+'</b><p>'+(j<n?reply:j==n?'带上'+a.person+'到这里，在室外循着标记找回信封。':'收好上一封来信后，就能读到下一条线索。')+'</p></div>').join('')
 let actions=(joined&&t?airBtn('去'+names[t[0]],'trip5','green',i):'')+(ok?airBtn(joined?'暂时告别':'邀请同行','invite5',joined?'':'green',i):known?airBtn('拜访居民','visit','green',i):'')+airBtn('回空港','port','',5)
 panel(a.person+'的旅行手账　·　'+n+' / 4',row(...ports.map((b,j)=>airBtn(b.person+'　友情 '+sk('friend'+j),'album5',i===j?'chosen':'',j)))+'<div class="lineCards paperTrip">'+notes+'</div><p>'+(ok?(joined?'同行中　':'同行专长　')+perks5[i]:'友情满 3 点就能同行。问候、岛上手艺各加 1 点，交付委托加 2 点，送餐加 5 点。')+'　·　'+(n===4?'四封信已收齐，纪念奖励已收到':'收齐四封来信再得 200 币和 3 份特产')+'</p>'+row(actions),1090)
}
function trip5(i){
 let t=nextPic(i);if(i!==partyIndex()||!t)return
 enter(t[0],landing(t[0]));toast('循着距离提示，在室外点击发光的信封')
}
function takePhoto5(i){
 let t=nextPic(i);if(!t||partyIndex()!==i||scene!==t[0])return
 incSK('moment'+i);incSK('friend'+i);incSK('rep',3)
 let done=photoNo(i)>=4
 if(done)incSK('mat'+i,3)
 gain(40+(done?200:0),6,'收进手账 · '+t[3]);album5(i)
}
