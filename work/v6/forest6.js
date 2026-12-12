// 月灯森林。每个档案保留拍摄地点、构图、光线与当时的植被，重绘时无需保存位图。
const forest6=(()=>{
 const get=k=>Math.floor(nflag('f6'+k)), put=(k,n)=>flag('f6'+k,Math.max(0,round(n))), inc=(k,n=1)=>put(k,get(k)+n)
 const names6=['花斑鹿','赤狐','野兔','雪鸮','花栗鼠','小熊猫','猪獾','翠鸟','白狼']
 const notes=[
 ['两瓣细长的蹄印，尖端朝向草坡。','嫩枝被齐齐咬掉了一截。','花斑鹿在草叶间低头。它还没看到你。','树影碎成一地光斑。等它站定，我才分清哪些光点长在它的背上。'],
 ['四枚趾印，排成一道细线。','树根边挂着细细的火红绒毛。','灌丛里露出一截白色尾尖。','它走过落叶时，后脚轻轻落进前脚的印子里，像个走钢丝的杂技演员。'],
 ['一前一后，两大两小的脚印。','三叶草的叶柄还挂着露珠。','有对长耳朵从草叶后探了出来。','我蹲下去看脚印。跑在前面的那双大脚印，原来是它的后脚留下的。'],
 ['一枚大翅膀的印痕。','树梢落下一片带斑点的白羽。','枝头的白团子转过了脸。','风停了，我听见叶子落地的声音，却没有听见它怎样落在枝头。'],
 ['树皮上有几道细小的爪痕。','树洞边堆着开了口的松果壳。','那团鼓鼓的小脸藏着什么？','它把一颗松子塞进脸颊里，又腾出两只小爪子去接下一颗。'],
 ['苔藓里按着五根小脚趾。','竹叶的尖端被咬成了小月牙。','一条有浅色圆环的尾巴垂下来了。','小熊猫先把尾巴一圈圈地盘好，接着把鼻尖也埋了进去。'],
 ['五道长爪印直通湿润的土坡。','泥里散着被翻出的草根。','灌木下露出一张黑白相间的脸。','泥土里翻出了蚯蚓，也翻出了去年掉落的种子。它松过的土里，已经冒了新芽。'],
 ['浅水里落下一片蓝羽毛。','鱼鳞在阳光下闪了闪。','水边停着一颗会动的蓝宝石。','它像支蓝箭钻进水里。再抬头时，枝头已经冒出了新的水珠。'],
 ['宽大的梅花脚印延伸到林中。','灌木上有几缕雪白粗毛。','林子里静了下来。白狼在听风。','拍完这张照片，我留在原地等了好久。直到最后一点白色也融进了雾里。']]
 const sites=[
 {name:'露草坡',plant:'蜜花草甸',goods:0,ids:[2,0,1],x:315,y:369,art:[27,29,20],paths:[[447,455],[365,410],[412,319],[511,282]]},
 {name:'老杉林',plant:'果木廊道',goods:1,ids:[4,5,3],x:823,y:270,art:[28,27,19],paths:[[706,334],[645,267],[733,230],[847,350]]},
 {name:'月牙潭',plant:'浅滩芦苇',goods:5,ids:[7,6,8],x:422,y:567,art:[28,29,25],paths:[[758,473],[691,541],[578,497],[467,497]]}]
 const times=['清晨','薄暮','月夜'], skies=['微风','晴朗','细雨','流萤'], moods=['觅食','倾听','歇脚'], stars=v=>'★'.repeat(v)+'☆'.repeat(3-v)
 const word=['林中来客','笃行巡护员','草木守望者','森林摄影师','月灯守护人']
 const level6=i=>Math.min(3,get('plot'+i)), score=i=>Math.min(3,get('photo'+i)), total=()=>names6.filter((_,i)=>score(i)).length, sum=n=>[0,1,2].reduce((a,i)=>a+n(i),0)
 const badges=()=>[['第一次相遇',total(),1,1],['三地巡护',sum(i=>+!!level6(i)),3,2],['雾中寻踪',get('rain'),3,2],['听风的人',get('perfect'),6,2],['整座林子都醒了',sum(level6),9,4],['九位老朋友',total(),9,5],['月灯影集',names6.filter((_,i)=>score(i)===3).length,9,8]]
 const rankName=()=>word[[1,4,10,18].filter(a=>rank6(2)>=a).length]
 const sv=(s,w=21)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${s}</svg>`
 const moon=sv('<path d="M20.8 13.2A9 9 0 0 1 10.8 3 9.1 9.1 0 1 0 20.8 13.2Z" fill="currentColor"/><path d="M17 2v6m-3-3h6"/>',26),camera=sv('<path d="M5 7h2l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 3-2Z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h1"/>'),leaf=sv('<path d="M5 18C-3 4 14 7 21 2 21 15 16 22 5 18ZM3 21l12-11"/>'),book=sv('<path d="M12 6c-2-2-6-2-10-2v14c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2Zm0 0v14"/>'),back=sv('<path d="m15 5-7 7 7 7"/>',18)
 function open(){
 let button=(a,t,cls='',i=0,title='')=>`<button type="button" data-f6="${a}" data-i="${i}" class="${cls}"${title?' title="'+title+'"':''}>${t}</button>`
 airScreen(44,`<canvas id="f6cv" aria-label="月灯森林，用方向键或点击地面走动，按 E 调查"></canvas><div class="f6top"><div class="f6title"><i>${moon}</i><div><strong>月灯森林</strong><small id="f6day"></small></div></div><div id="f6res"></div><div class="f6nav">${button('album',book+' 观察册','','0','J  查看观察册')}${button('plant',leaf+' 养护','','0','B  修复栖地')}${button('help','？','f6question')}${button('return',back+' 远行图')}${button('leave','返回原野')}</div></div><div class="f6outside">${button('roam',stamp5(18,41,37)+'森林漫游','f6trail',0,'M 进入森林漫游')}${button('woodMap','<canvas id="f6mini" width="340" height="206"></canvas><b>巡护图　M</b>','f6mini')}</div><div id="f6bar"></div><div id="f6notice" role="status"></div><div id="f6modal"></div>`, 'forestStage')
 const root=$('f6cv').parentElement, cv=$('f6cv'), g=cv.getContext('2d'), panel6=$('f6modal'), hud6=$('f6bar'), msg=$('f6notice'), raw=paintImg(44), keys=new Set(), boost=clamp(buff6(2),0,3), ratio=clamp(window.devicePixelRatio||1,1,1.5)
 cv.width=1200*ratio;cv.height=700*ratio
 let pos=pt(582,435), dest=null, move=false, face=0, right=false, clock=0, stride=0, step=0,activeTrail=-1, trail=[], beast=null, focus=false, aim=pt(600,350), still=0, status='', layer='', toastTo=0, view={x:600,y:352,z:1.18}, ret=null,hover6=null,results=[],timeOfDay=0,weather=0,turn=0,lastText='',raf=0,then=performance.now(),quit=false,pressed=false
 const screen6=p=>pt(600+(p.x-view.x)*view.z,350+(p.y-view.y)*view.z),world6=p=>pt(view.x+(p.x-600)/view.z,view.y+(p.y-350)/view.z)
 const toCanvas=e=>{let r=cv.getBoundingClientRect();return pt((e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*700/r.height)}
 const species=(i,t=timeOfDay)=>sites[i].ids[Math.min(level6(i),t,2)]
 const chart=i=>{let s=sites[i],id=species(i),rnd=rng(129+turn*1567+i*1024);return s.paths.map(([x,y],j)=>({x:x+(turn?(rnd()-.5)*(j<3?76:46):0),y:y+(turn?(rnd()-.5)*42:0),i,j,id,kind:'track'}))}
 const say=(t,d=2.8)=>{msg.textContent=t;toastTo=clock+d;msg.classList.add('show')}
 const place=()=>sites[activeTrail]
 function sync(){
  $('f6day').textContent=`第 ${floor(turn/3)+1} 日　${times[timeOfDay]} · ${skies[weather]}`
  $('f6res').innerHTML=`<span>${leaf} 腐叶 ${get('leaf')}</span><span>${camera} ${total()}/9</span><span>✧ ${rank6(2)} 印记</span>`
 }
 function reset(reload=false){
  activeTrail=-1;step=0;focus=false;dest=null;move=false;beast=null;pressed=false;hover6=null;still=0;trail=[];status='';keys.clear();turn=get('turn');timeOfDay=turn%3;weather=[0,1,3,2,0,1,1,2,3,0,1,2][turn%12];results=sites.map((_,i)=>chart(i));msg.classList.remove('show')
  if(reload&&get('tracking')>=1&&get('tracking')<=3){activeTrail=get('tracking')-1;trail=results[activeTrail];step=Math.min(3,get('trace'));if(step)pos=pt(clamp(trail[step-1].x-42,194,1005),clamp(trail[step-1].y+22,218,561));if(step===3)encounter()}
  sync();if(!grove.active)bar6()
 }
 function bar6(){
  const state=[focus,activeTrail,step,!!beast].join('/')
  if(status===state)return;status=state;root.classList.toggle('isCamera',focus)
  let lines=activeTrail<0?['三条新鲜的足迹','点击脚印追踪动物　·　点花丛或岩石修复栖地']:beast?[names6[beast.id]+' 出现了','点击动物，或按 F 举起相机　·　轻步靠近，别惊动它']:[place().name+'　·　足迹 '+step+' / 3',notes[trail[0].id][step-1]+'　继续寻找发亮的痕迹']
  let mid=focus?`<div class="f6focus"><b>${camera} ${names6[beast.id]}</b><div><span id="f6aim"></span><i><u id="f6meter"></u></i></div>${button('snap','拍照　空格','main')}${button('lower','收起相机')}</div>`:`<div class="f6hint"><i>${beast?camera:stamp5(26,42,42)}</i><div><b>${lines[0]}</b><small>${lines[1]}</small></div></div>`
  hud6.innerHTML=focus?mid:`${button(activeTrail<0?'wait':'cancel',activeTrail<0?moon+' 等到'+times[(timeOfDay+1)%3]:'放弃追踪','f6time')}${mid}${button('interact',beast?camera+' 观察　F':'调查　E','main')}`
 }
 function encounter(){let a=trail[3];beast={...a,t:0,flip:false,kind:'animal',speed:0,spook:0,rest:true};say(notes[a.id][2]);tone(19,.42);tone(24,.5,.04,.16)}
 function investigate(a){
  if(!a||focus||layer)return
  if(a.kind==='animal')return raise()
  if(a.kind==='patch')return plant(a.i)
  if(step!==a.j||activeTrail>=0&&activeTrail!==a.i)return
  activeTrail=a.i;trail=results[a.i];step++;put('tracking',a.i+1);put('trace',step);save();tone(9+step*3,.23,.04)
  if(step===3)encounter();bar6()
 }
 function nearby(){return (activeTrail<0?results.map(v=>v[0]):beast?[beast]:[trail[step]])}
 function routeTo(a){if(a.kind==='animal')return raise();let s=a.x>=pos.x?-1:1;dest={x:clamp(a.x+34*s,194,1005),y:clamp(a.y+19,218,561),a}}
 function raise(){if(!beast||focus||layer)return;focus=true;dest=null;move=false;still=0;keys.clear();aim=pt(600,350);ret={x:trail[3].x,y:trail[3].y-40,z:2.1};msg.classList.remove('show');bar6()}
 function lower(){focus=false;ret=null;still=0;keys.clear();bar6()}
 const slow=()=>keys.has('shift'), ranges=()=>({wide:86+boost*7,inner:41+boost*6,wait:.83-.12*boost})
 const roamHeight=id=>[94,73,57,73,54,75,68,54,90][id], eye=a=>pt(a.x,a.y-roamHeight(a.id)*.49)
 function exposed(){let p=screen6(eye(beast)),r=ranges(),d=D(aim,p);return {d,p,n:d>r.wide?0:still<r.wait*.55?1:still>=r.wait&&d<=r.inner&&beast.rest&&beast.spook<=0?3:2}}
 function snap(){if(!focus||layer||!beast)return;let {n}=exposed();if(!n)return say('镜头偏了，移到动物身上再拍。',1.55)
  let id=beast.id,i=activeTrail,fresh=!score(id),best=score(id),bounty=fresh?2:1,gold=12+n*6+level6(i)*4+(fresh?22:0),compost=1+Number(n===3)+Number(weather===2),rewards=1+(level6(i)===3?1:0)
  const image={id,n,x:round(beast.x),y:round(beast.y),shade:turn%12,flip:+beast.flip,s:beast.rest?2:beast.speed>30?0:1,day:1+floor(turn/3),dx:round(aim.x),dy:round(aim.y),plots:level6(0)+4*level6(1)+16*level6(2)}
  if(n>=best){for(const k of Object.keys(image))put('image'+id+k,image[k]);put('photo'+id,n)}
  inc('visit'+id);inc('leaf',compost);inc('shots');if(n===3)inc('perfect');if(weather===2)inc('rain');L().fert+=rewards;S.seeds[sites[i].goods]+=1;put('tracking',0);put('trace',0);inc('turn');award6(2,bounty);gain(gold,4+n);save();lower();reset();showPhoto(image,{fresh,best,gold,bounty,compost,rewards,i});tone(-2,.09,.05)
 }
 function advance(){inc('turn');put('tracking',0);put('trace',0);save();reset();say(times[timeOfDay]+'到来。新的足迹出现了。')}
 function modal(t,body,style='',subtitle='月灯森林　·　巡护站'){
  keys.clear();dest=null;move=false;pressed=false;msg.classList.remove('show');layer=style||'help'
  panel6.innerHTML=`<section role="dialog" aria-label="${t}" class="${style}"><header><div><small>${subtitle}</small><h2>${t}</h2></div>${button('close','×','f6close')}</header>${body}</section>`
 }
 function close6(){layer='';panel6.innerHTML='';sync();if(!grove.active)bar6();keys.clear();cv.focus({preventScroll:true})}
 function plant(i){let s=sites[i],v=level6(i),q=1+v,goods6=s.goods,have=qty(goods6),leaves=get('leaf'),cost=1+v*2,next=s.ids[Math.min(v+1,2)],desc=['铺上落叶，为小动物留一片隐蔽处。','补种本地灌木，让夜行的访客有处可歇。','把孤立的林地连起来。每次观测多带回一袋肥料。','栖地已连成一片。这里的动物会多留一会儿，便于拍摄。'][v]
  const rows=sites.map((a,j)=>button('select',`<b>${a.name}</b><small>${'◆'.repeat(level6(j))+'◇'.repeat(3-level6(j))}</small>`,j===i?'selected':'',j)).join('')
  const staff=times.map((t,j)=>{let a=s.ids[j],lock=v<j;return `<div>${ill6(48,a,95,84)}<b>${names6[a]}</b><small>${t}　${lock?'需养护 '+j+' 级':score(a)?stars(score(a)):'可追踪'}</small></div>`}).join('')
  modal(s.plant+'　·　'+v+' 级',`<div class="f6tabs">${rows}</div><div class="f6lineup">${staff}</div><p>${desc}${v<2?'　下一级将迎来'+names6[next]+'。':''}</p>${v<3?`<div class="f6budget"><div>${leaf} 腐叶 ${leaves} 份　·　${goods[goods6][0]} ${have} 份</div><div>可用农场作物节省腐叶</div></div><footer>${button('upgrade',`用 ${cost+2} 份腐叶`,leaves>=cost+2?'main':'mute',2*i)}${button('upgrade',`${cost} 腐叶 ＋ ${q} ${goods[goods6][0]}`,leaves>=cost&&have>=q?'main':'mute',2*i+1)}</footer>`:`<footer>${button('close','回林中看看','main')}</footer>`}<small class="f6ex">${activeTrail>=0?'本次追踪已开始，结束或放弃后可以养护。':'拍照后可收集腐叶。雨天、三星照片各多得 1 份。'}</small>`,'f6nursery','栖地养护　·　修复后，林中的植被也会变化')
 }
 function upgrade(v){let i=floor(v/2),withFood=v%2,k=level6(i),s=sites[i],cost=1+2*k+(withFood?0:2),q=k+1
  if(k>=3||activeTrail>=0)return say('先完成本次追踪，回营地后再养护。')
  if(get('leaf')<cost||withFood&&qty(s.goods)<q)return say('材料不足。拍照可以收集腐叶，作物要在农场收获。')
  if(withFood)change(s.goods,-q);inc('leaf',-cost);inc('plot'+i);award6(2,1);gain(0,9);save();close6();reset();say(s.name+' 已升至 '+(k+1)+' 级　·　获得森林印记 1 枚')
 }
 function album(){let cards=names6.map((n,id)=>{let a=sites.find(s=>s.ids.includes(id)),v=a.ids.indexOf(id),lock=level6(sites.indexOf(a))<v,q=score(id);return button('card',`${ill6(48,id,87,92)}<span><b>${q?n:'未记录'}</b><small>${a.name} · ${times[v]}</small><em>${q?stars(q):lock?'需养护 '+v+' 级':'寻找足迹'}</em></span>`,q?'':'unknown',id)}).join('')
  modal('林间观察册　'+total()+' / 9',`<div class="f6cards">${cards}</div><footer><span>累计拍摄 ${get('shots')} 次　·　保留每种动物最佳照片</span>${button('tasks','巡护委托','main')}</footer>`,'f6book',rankName()+'　·　'+rank6(2)+' 枚森林印记')
 }
 function tasks(){modal('巡护委托',`<div class="f6missions">${badges().map(([t,n,q,r],i)=>`<div><b>${t}</b><span>${Math.min(n,q)} / ${q}</span><small>虹光花种 × ${r}　·　${40*r} 币</small>${button('claim',get('won'+i)?'已领取':n>=q?'领取':'巡护中',!get('won'+i)&&n>=q?'main':'mute',i)}</div>`).join('')}</div><footer>${button('album',book+' 翻回观察册')}</footer>`,'f6task',rankName()+'　·　拍摄与养护成果')}
 function claim(i){let [,n,q,r]=badges()[i];if(n<q||get('won'+i))return;put('won'+i,1);S.seeds[11]+=r;gain(40*r,6);save();tasks();say('已收下 '+r+' 份虹光花种和 '+40*r+' 枚松果币。')}
 function card(id){let a=sites.find(s=>s.ids.includes(id)),v=a.ids.indexOf(id),s=sites.indexOf(a);if(!score(id))return modal(a.name+'　·　'+times[v],`<div class="f6unknown">${ill6(48,id,230,175)}</div><p>${notes[id][0]}　${v>level6(s)?'养护到 '+v+' 级，就能在'+times[v]+'遇见它。':'在'+times[v]+'去'+a.name+'找找看。'}</p><footer>${button('album','返回观察册')}${button('select','查看栖地','main',s)}</footer>`,'f6unseen','观察线索')
  let pic={id};for(let k of ['n','x','y','shade','flip','s','day','dx','dy','plots'])pic[k]=get('image'+id+k);showPhoto(pic)
 }
 function showPhoto(pic,gift){let {id,n,day,shade,s}=pic,a=sites.find(z=>z.ids.includes(id));modal(names6[id]+`　<span>${stars(n)}</span>`,`<div class="f6develop"><canvas id="f6print" width="850" height="600"></canvas><article><b>${a.name}　·　${moods[s]}</b><p>${notes[id][3]}</p><small>${gift?`${gift.fresh?'首次记录':gift.best>n?'已保留上次佳作':'照片已入册'}　·　印记 +${gift.bounty}<br>腐叶 +${gift.compost}　肥料 +${gift.rewards}<br>${goods[a.goods][0]}种子 +1　松果币 +${gift.gold}`:'在这片森林里，一共与它相遇了 '+get('visit'+id)+' 次。'}</small></article></div><footer>${button('export','保存明信片')}${button('album','查看观察册')}${button('close','继续巡护','main')}</footer>`,'f6picture',`野外记录　·　第 ${day} 日　${times[shade%3]}`)
  develop(pic,$('f6print'))
 }
 function help(){modal('先在林子里放轻脚步',`<p><b>寻踪</b>　三片栖地各有一条踪迹。点击脚印自动靠近，或用方向键、WASD 走动，E 调查。连续找到三处线索就能看见动物。按住 Shift 轻步走，别惊动它。</p><p><b>拍照</b>　点击动物或按 F 举起相机。用鼠标或方向键把对焦圈移到动物身上，等它歇脚、光圈变金，再点击或按空格。按 Esc 可以收起相机。</p><p><b>养护</b>　拍照收集腐叶，农场作物可以节约材料。养护栖地后，在薄暮和月夜会有新访客。点左下角可以等待下一个时段。</p><p><b>巡护站 ${boost} 级</b>　每级扩大取景范围，缩短对焦时间。观察册里有委托与奖励。</p><footer>${button('tasks','巡护委托')}${button('close','出发','main')}</footer>`)}
 // 林间巡路。三片野生动物栖地各有一条通往观察区的小径。
 const grove=(()=>{
  const ww=5400,hh=3300,bridges=[615,1670,2690]
  const creek=y=>1765+96*sin(.0037*y)+42*sin(.0093*y)
  const crossing=y=>bridges.some(v=>abs(y-v)<82)
  const water=(x,y)=>abs(x-creek(y))<95&&!crossing(y)
  const anchors=[
   ['露草坡',735,615,234,0],['老杉林',4390,615,235,1],['月牙潭',4250,2690,236,2],
   ['月灯树屋',2750,1670,42,3],['浆果苗圃',690,1670,238,4],['鹿角营地',2760,615,234,5],
   ['蘑菇工坊',740,2690,42,6],['萤火水车',2750,2690,242,7],['风铃驿站',4300,1670,239,8]
  ].map(([n,x,y,id,i])=>({kind:'camp',n,x,y,id,i,h:i===3?199:i===8?158:142}))
  const trails=[
   [1,1180,1090],[2,445,2260],[0,2130,495],[5,3560,935],[3,4800,1200],[4,3260,1360],[8,4870,2360],[6,2030,2430],[7,3550,2860]
  ].map(([id,x,y],i)=>({kind:'animal',i,id,n:names6[id],x,y,h:roamHeight(id)}))
  const zones=()=>[...anchors,...trails,...forage.filter(p=>fresh(p))]
  const fresh=a=>get('fruit'+a.i)!==1+floor(turn/3)||get('date'+a.i)!==dayID()
  const sampleNames=['野莓','松子','蜜花'],supply=k=>get('basket'+k),seen=id=>!!get('wild'+id)
  const count=()=>trails.filter(a=>seen(a.id)).length
  const sector=x=>x<1720?0:x<3460?1:2
  const ground=(x,y)=>pt(clamp(x,207,ww-207),clamp(y,216,hh-190))
  const rnd=rng(188819),forage=[],trees=[],flowers=[],lanes=[]
  let active=false,hero=pt(2565,1718),cam=pt(0,0),path=[],target=null,hot=null,close=null,tag='',grass=null,dustpath=null,woodsReady=false
  const top=g=>[...g].sort((a,b)=>D(a,hero)-D(b,hero))[0]
  function init(){
   if(woodsReady)return
   woodsReady=true
   for(let j=0;j<3;j++){
    let v=bridges[j],arr=[]
    for(let x=140;x<=ww-140;x+=32)arr.push([x,v+sin((x-1810)*.005)*84*Math.min(1,abs(x-creek(v))/485)+27])
    lanes.push(arr)
   }
   for(let x of [710,2720,4330]){
    let arr=[];for(let y=120;y<=hh-80;y+=30)arr.push([x+96*sin(.006*y)+39*sin(.012*y),y]);lanes.push(arr)
   }
   const road=(x,y)=>lanes.some(a=>a.some(([u,v])=>abs(u-x)<115&&abs(v-y)<82))
   for(let k=0;k<30;k++){
    let x=406+(k%6)*855+rnd()*180,y=419+floor(k/6)*594+rnd()*125
    if(abs(x-creek(y))<153)x+=320
    if([...anchors,...trails].some(p=>D({x,y},p)<215))x+=236
    if(x>ww-250)x-=368
    if(!water(x,y)&&!water(x+54,y))forage.push({kind:'food',x,y,n:sampleNames[k%3],i:k,id:k%3,h:65})
   }
   forage.push({kind:'food',x:2270,y:1753,n:'野莓',i:31,id:0,h:65})
   for(let i=0;i<1650;i++){
    let x=rnd()*ww,y=rnd()*(hh+150),d=abs(x-creek(y)),h=138+rnd()*158,k=sector(x),group=[[18,19,20,18],[18,26,24,21],[21,18,y>2100?25:21,24]][k]
    if(d<148||road(x,y)||zones().some(a=>abs(a.x-x)<183&&abs(a.y-y+64)<178)||abs(x-2565)<133&&abs(y-1800)<150)continue
    if(trees.some(a=>abs(a.x-x)<104&&abs(a.y-y)<95))continue
    trees.push({x,y,id:group[floor(rnd()*4)],h,flip:rnd()>.5})
   }
   for(let i=0;i<1280;i++){
    let x=rnd()*ww,y=rnd()*hh
    if(abs(x-creek(y))<107||road(x,y))continue
    flowers.push({x,y,id:[27,28,29,27,335][floor(rnd()*5)],h:27+rnd()*44,flip:rnd()>.5})
   }
   for(let y of bridges)for(let dx of [-189,189])flowers.push({x:creek(y)+dx,y:y-74,id:30,h:108,flip:dx<0})
  }
  function persist(){put('gx',hero.x);put('gy',hero.y);save()}
  function center(){cam=pt(clamp(hero.x-600,0,ww-1200),clamp(hero.y-377,0,hh-700))}
  function enter(){
   if(focus)lower()
   if(layer)close6()
   active=true;root.classList.add('f6roam');init();keys.clear();dest=null;move=false;pressed=false;path=[];target=null;close=null;hot=null;tag=''
   hero=get('gx')?ground(get('gx'),get('gy')):pt(2565,1718)
   center();updateBar();cv.style.cursor='crosshair';say('点动物做巡查，点发光的灌木采集。按 M 查看全林地图。')
  }
  function leave(){
   if(layer)close6()
   persist();active=false;keys.clear();root.classList.remove('f6roam');cv.style.cursor='default';msg.classList.remove('show');status='';bar6();sync()
  }
  function station(i){
   if(activeTrail>=0&&activeTrail!==i)return say('已有线索，回观察区完成或放弃这次追踪。')
   leave()
   if(activeTrail<0){let a=results[i][0];pos=pt(a.x-44,a.y+23);investigate(a)}
   say('已抵达'+sites[i].name+'。点击下一处金色足迹继续追踪。')
  }
  function gather(a){
   if(!fresh(a))return
   put('fruit'+a.i,1+floor(turn/3));put('date'+a.i,dayID());inc('basket'+a.id);inc('leaf');inc('gathered');save();sync();tone(16)
   say('收好'+a.n+' × 1，腐叶 +1。各收一份可在树屋制作野餐篮。')
  }
  function watch(a){
   let id=a.id,z=sites.findIndex(s=>s.ids.includes(id)),newly=!seen(id)
   if(newly){put('wild'+id,1);inc('leaf');if(count()%3===0)award6(2,1);save();sync();tone(18)}
   modal(a.n+'　·　野外巡查',`<div class="f6specimen">${ill6(48,id,192,160)}<div><h2>${sites[z].name}</h2><p>${notes[id][3]}</p><small>${newly?'首次目击，腐叶 +1'+(count()%3===0?'，森林印记 +1':''):'已在巡查日志登记'}　·　已目击 ${count()} / 9 种</small></div></div><p>摄影线索　${times[sites[z].ids.indexOf(id)]}在${sites[z].name}活动，${sites[z].ids.indexOf(id)?'需要养护 '+sites[z].ids.indexOf(id)+' 级。':'无需额外养护。'}当前可跟拍${names6[species(z)]}。</p><footer>${button('select','查看栖地','',z)}${button('toSite','追踪'+names6[species(z)],'main',z)}</footer>`,'f6study','林中观察　·　每遇见 3 种新动物获得一枚森林印记')
  }
  const recipe=i=>[null,null,null,null,[0,1,'用野莓换 3 袋草莓种子'],[1,1,'用松子换 2 份原木'],[2,1,'用蜜花换 2 袋肥料'],[0,2,'用两份野莓换 1 瓶蜂蜜'],[1,2,'用两份松子换 2 份腐叶']][i]
  function exchange(i){
   let [k,n]=recipe(i);if(supply(k)<n)return say('还缺'+(n-supply(k))+'份'+sampleNames[k]+'。在林间寻找发光的灌木。')
   inc('basket'+k,-n)
   if(i===4)S.seeds[1]+=3;else if(i===5)V().mat[0]+=2;else if(i===6)L().fert+=2;else if(i===7)change(15,1);else inc('leaf',2)
   gain(0,3);sync();camp(anchors[i]);say('交换成功，材料已收好。')
  }
  function camp(a){
   let i=a.i,r=recipe(i)
   put('at'+i,1);save()
   let text=i<3?'这条小径通往'+sites[i].name+'的观察草地。今天这里可以追踪'+names6[species(i)]+'。':i===3?'巡护员把收集的野莓、松子、蜜花放在树屋里。备齐三份食物，就能给护林队打包一只野餐篮。':'在林间采集，带到这里换取物资。每个清晨，灌木都会结出新的果实。'
   let actions=i<3?button('select','养护','',i)+button('toSite','进入观察区','main',i):i===3?button('picnic','各用一份制作野餐篮','main'):button('swap',r[2],'main',i)
   modal(a.n,`<div class="f6specimen">${i<3?ill6(48,species(i),151,145):stamp5([0,0,0,16,15,12,13,14,11][i],151,145)}<div><h2>${i<3?sites[i].plant:i===3?'林间野餐会':'巡护物资交换'}</h2><p>${text}</p><small>${i===3?'每篮可领 60 币和 1 枚森林印记。':i<3?'养护 '+level6(i)+' 级　·　'+times[timeOfDay]:'需要 '+sampleNames[r[0]]+' × '+r[1]}</small></div></div><div class="f6budget">${inventory()}</div><footer>${button('woodMap','全林地图')}${actions}</footer>`,'f6study','巡护站　·　已到访 '+anchors.filter((_,k)=>get('at'+k)).length+' / 9')
  }
  function inventory(){return sampleNames.map((s,i)=>s+' × '+supply(i)).join('　　')+'　　·　　巡查 '+count()+' / 9 种'}
  function picnic(){
   if([0,1,2].some(k=>!supply(k)))return say('野莓、松子和蜜花都需要一份。按地图里的「寻找食物」去采集。')
   for(let k=0;k<3;k++)inc('basket'+k,-1)
   inc('picnic');award6(2,1);gain(60,6);sync();camp(anchors[3]);say('护林队收到了野餐篮。获得 60 币和 1 枚森林印记。')
  }
  function interact(a){if(!a)return;if(a.kind==='food')gather(a);else if(a.kind==='camp')camp(a);else watch(a)}
  function steer(p,a){
   let e=ground(p.x,p.y)
   if(water(e.x,e.y))e.x=creek(e.y)+(e.x>creek(e.y)?150:-150)
   path=[];target=a||null
   if((hero.x-creek(hero.y))*(e.x-creek(e.y))<0){
    let y=bridges.reduce((c,v)=>abs(v-hero.y)+abs(v-e.y)<abs(c-hero.y)+abs(c-e.y)?v:c),d=hero.x<creek(hero.y)?1:-1
    path.push(pt(creek(y)-d*215,y),pt(creek(y)+d*215,y))
   }
   path.push(e);tag='';keys.clear()
  }
  function follow(a,quick=false){
   let p=ground(a.x+(hero.x<a.x?-59:59),a.y+(a.kind==='camp'?82:39));if(water(p.x,p.y))p.x=creek(p.y)+(a.x>creek(a.y)?156:-156)
   if(quick&&(D(p,hero)>480||(hero.x-creek(hero.y))*(p.x-creek(p.y))<0)){hero=ground(p.x+(p.x<creek(p.y)?-215:215),p.y+63);center();tone(14)}
   steer(p,a)
  }
  function map(){
   let pts=anchors.map(p=>button('campGo',p.n,'f6pin '+(p.i<3?'green':''),p.i)).join('')
   modal('月灯巡护图',`<div class="f6atlas"><canvas id="f6chart" width="882" height="410"></canvas>${pts}</div><footer><span>${inventory()}</span>${button('findFood','寻找食物')}${button('findBeast','巡查动物','main')}</footer>`,'f6large','点击站点搭乘林间快车　·　浅色圆点是动物，金色圆点是采集点')
   panel6.querySelectorAll('.f6pin').forEach((el,i)=>{el.style.left=100*anchors[i].x/ww+'%';el.style.top=100*anchors[i].y/hh+'%'})
   drawMap($('f6chart'),true)
  }
  function find(kind){
   let need=[0,1,2].filter(k=>!supply(k)),all=zones().filter(a=>a.kind===kind),newcomer=all.filter(a=>kind==='animal'?!seen(a.id):need.includes(a.id))
   if(!all.length)return say('今天的果子采完了，去观察区等待下一个清晨吧。')
   close6();follow(top(newcomer.length?newcomer:all),true)
  }
  function cmd(a,i){
   if(a==='roam'){active?leave():enter();return true}
   if(!active)return false
   if(a==='woodMap')map()
   else if(a==='toSite')station(i)
   else if(a==='campGo'){close6();follow(anchors[i],true)}
   else if(a==='picnic')picnic()
   else if(a==='swap')exchange(i)
   else if(a==='findFood')find('food')
   else if(a==='findBeast')find('animal')
   else if(a==='interact'){if(close&&D(close,hero)<154)interact(close);else follow(top(zones()))}
   else if(a==='wait'){if(activeTrail>=0)say('完成当前追踪后才能等候。');else{advance();tag='';updateBar()}}
   else if(a==='help')modal('踏进月灯密林','<p>点地面或用 WASD 行走，按住 Shift 奔跑。小溪只能走木桥，点击对岸会自动过桥。小地图能打开巡护图，也可以按 M。</p><p>点发亮的植物采摘，点动物登记巡查。每发现三种新动物，奖励一枚森林印记。把三样食物带回月灯树屋可制作野餐篮。</p><p>到露草坡、老杉林或月牙潭进入观察区，完成足迹追踪和摄影。漫游时会保留当前的追踪进度。</p><footer>'+button('woodMap','全林地图','main')+'</footer>')
   else return false
   return true
  }
  function updateBar(){
   let n=top(zones());close=D(n,hero)<155?n:null
   let title=target?'前往'+target.n:close?close.n:anchors.reduce((x,y)=>D(x,hero)<D(y,hero)?x:y).n+'附近'
   let id=title+inventory();if(tag===id)return;tag=id
   hud6.innerHTML=`${button('roam',back+' 观察区','f6time')}<div class="f6hint"><i>${stamp5(26,39)}</i><div><b>${title}　·　巡查 ${count()} / 9</b><small>按住 Shift 奔跑　·　M 巡护图　·　E 调查</small></div></div>${button('interact',close?close.kind==='animal'?'记录动物':close.kind==='food'?'采集':'拜访':'寻找附近目标','main')}`
  }
  function roam(dt){
   let check=(a,b)=>+(keys.has(a)||keys.has(b)),dx=check('d','arrowright')-check('a','arrowleft'),dy=check('s','arrowdown')-check('w','arrowup')
   if(dx||dy){path=[];target=null}
   if(path.length){dx=path[0].x-hero.x;dy=path[0].y-hero.y;if(abs(dx)+abs(dy)<.01){path.shift();if(!path.length){let a=target;target=null;move=false;persist();interact(a);if(!active)return}}}
   let len=hypot(dx,dy*1.18),speed=keys.has('shift')?655:path.length?482:345,u=len?Math.min(path.length?1:Infinity,speed*dt/len):0
   move=!!len
   if(move){
    let p=ground(hero.x+dx*u,hero.y+dy*u)
    if(water(p.x,p.y)){
     let side=hero.x<creek(hero.y)?-1:1;if(path.length)side=path[0].x<creek(path[0].y)?-1:1;p.x=creek(p.y)+side*102
    }
    hero=p;stride+=dt*12;face=abs(dy)>abs(dx)?dy<0?6:0:3;right=dx>0
    if(path.length&&D(hero,path[0])<6){path.shift();if(!path.length){let a=target;move=false;target=null;persist();interact(a)}}
   }
   let t=1-Math.exp(-dt*9);cam.x+=(clamp(hero.x-600,0,ww-1200)-cam.x)*t;cam.y+=(clamp(hero.y-373,0,hh-700)-cam.y)*t
   if(active)updateBar()
  }
  function drawMap(canvas,full=false){
   let m=canvas.getContext('2d'),w=canvas.width,h=canvas.height,a=w/ww,b=h/hh
   m.setTransform(1,0,0,1,0,0);m.fillStyle='#246350';m.fillRect(0,0,w,h)
   m.save();m.scale(a,b)
   for(let p of trees)blob(m,p.x,p.y,p.h*.5,p.h*.39,['#417553','#326848','#2f8174','#50915b'][p.id%4])
   for(let r of lanes)line(m,r,'#d6b878a8',65)
   line(m,Array.from({length:71},(_,i)=>[creek(48*i),48*i]),'#68c5df',145)
   for(let y of bridges)line(m,[[creek(y)-170,y],[creek(y)+170,y]],'#f6d797',88)
   m.restore()
   if(path.length)line(m,[hero,...path].map(p=>[p.x*a,p.y*b]),'#fff6bc',2)
   for(let p of zones()){if(full&&p.kind==='camp')continue;let r=p.kind==='camp'?6:full||p.kind==='animal'?4:2.5;blob(m,p.x*a,p.y*b,r+1,r+1,'#224739');blob(m,p.x*a,p.y*b,r,r,p.kind==='camp'?'#b8ffa0':p.kind==='animal'?seen(p.id)?'#9ce2b8':'#ffffe7':'#ffbf55')}
   blob(m,hero.x*a,hero.y*b,9,9,'#fff9d2');blob(m,hero.x*a,hero.y*b,6,6,'#d45137')
   if(!full){m.strokeStyle='#fffbea';m.lineWidth=1.4;m.strokeRect(cam.x*a,cam.y*b,1200*a,700*b)}
  }
  function render(){
   let {x,y}=cam;g.setTransform(ratio,0,0,ratio,0,0);g.save();g.translate(-x,-y)
   grass=grass||mat5(g,35,868);dustpath=dustpath||mat5(g,36,605)
   g.fillStyle=grass||'#82b568';g.fillRect(x,y,1200,700)
   const visible=(p,m=180)=>p.x>x-m&&p.x<x+1200+m&&p.y>y-115&&p.y<y+700+m
   for(let p of anchors){
    let grad=g.createRadialGradient(p.x,p.y,120,p.x,p.y,906);grad.addColorStop(0,['#ffe78f55','#35644c78','#2d8275a6','#ffe9885b','#c9a6714c','#8da35354','#a78fa575','#7d9da691','#5d90786e'][p.i]);grad.addColorStop(1,'#3c7a6a00')
    g.fillStyle=grad;g.fillRect(x,y,1200,700)
   }
   let strokes=lanes.map(path=>path.filter(p=>visible({x:p[0],y:p[1]}))).filter(path=>path.length)
   for(let [color,width] of [['#92813b37',119],['#af944644',106],[dustpath||'#d9b46f',95]])for(let path of strokes)line(g,path,color,width)
   for(let path of strokes)for(let [u,v] of path)for(let d of [-1,1]){
    let n=noise(u,v),r=n*19+45,h=abs(path[0][0]-path.at(-1)[0])>abs(path[0][1]-path.at(-1)[1])
    let a=u+(h?0:r*d),b=v+(h?r*d:0);blob(g,a,b,4+n*9,2+n*5,'#aeb55f88')
    if(n>.45)line(g,[[a-4,b-5],[a,b+1],[a+3,b-7]],'#739345c9',2.2)
   }
   if(x<2010&&x+1200>1510){
    let arr=[];for(let v=y-128;v<y+850;v+=12)arr.push([creek(v),v])
    line(g,arr,'#577545',216);line(g,arr,'#b6a16b',207);line(g,arr,'#9de3c1',192);line(g,arr,'#48b7b9',177);line(g,arr,'#2998a9',149)
    for(let k=0;k<160;k++){let v=(noise(k,32)*hh+clock*42)%hh;blob(g,creek(v)+noise(k,71)*138-69,v,1+noise(k,8)*7,2,'#fdffe78f')}
    for(let v of bridges)if(v>y-100&&v<y+800){
     let a=creek(v);for(let k=-9;k<=9;k++)stamp(g,a+19*k-9,v-83,3,19,166,k%2?'#e6b36b':'#dc9b55','#99643a')
     for(let j of [1,-1]){let yy=v+j*76;line(g,[[a-184,yy],[a+184,yy]],'#815033',9);for(let k=-3;k<=3;k++){let xx=a+59*k;line(g,[[xx,yy+13],[xx,yy-16]],'#805634',16);blob(g,xx,yy-15,9,5,'#eed893')}}
    }
   }
   const objs=[],tops=[]
   for(let o of [...trees,...flowers])if(visible(o,340)){
    blob(g,o.x+o.h*.075,o.y-4,o.h*.4,o.h*.105,'#0d372b4f')
    objs.push([o.y,()=>{let fade=o.y>hero.y+12&&o.y-hero.y<o.h+45&&abs(o.x-hero.x)<o.h*.54;g.globalAlpha=fade?.32:1;artAt(g,img(o.id),o.x,o.y,o.h,o.flip);g.globalAlpha=1}])
   }
   for(let a of zones())if(visible(a,345)){
    let {x:u,y:v,h}=a,selected=a===hot||a===close||a===target
    if(a.kind==='camp'){
     blob(g,u,v-2,h*.64,h*.18,'#153c2966')
     if(a.i===3){artAt(g,img(24),u-85,v-31,297);artAt(g,img(18),u+103,v-13,233)}
     objs.push([v,()=>{artAt(g,img(a.id),u,v,h);artAt(g,img(31),u-h*.68,v+11,75);artAt(g,img(30),u+h*.67,v+9,99)}])
    }else if(a.kind==='food'){
     light(g,u,v-18,67+6*sin(clock*3+a.i),'#ffed7db9');objs.push([v,()=>{artAt(g,img([27,28,29][a.id]),u,v,h);for(let j=0;j<5;j++)blob(g,u+27*sin(j*27+clock),v-50+14*sin(j*5+clock*2),2.6,2.6,'#ffffb9')}])
    }else{
     let t=clock*.68+a.i,u1=u+58*sin(t),v1=v+12*cos(t*1.5)
     objs.push([v1,()=>animal6(g,{id:a.id,x:u1,y:v1,flip:cos(t)>0})])
    }
    if(v-h-28>y+90&&v-h-28<y+630&&u>x+60&&u<x+1140&&(a.kind!=='food'||selected||D(a,hero)<314))tops.push(()=>label(u,v-h-28,a.n+(a.kind==='animal'&&!seen(a.id)?' · 初遇':''),selected))
   }
   if(path.length){g.setLineDash([4,13]);line(g,[hero,...path].map(p=>[p.x,p.y]),'#ffef9ed9',5);g.setLineDash([])}
   objs.push([hero.y,()=>{blob(g,hero.x,hero.y-2,30,8,'#1639298b');let f=move?[1,0,2,0][floor(stride)%4]:0;artAt(g,nflag('wear')?[vector('hat'+S.hat+'s'+S.shirts,()=>me(248)),0,0,248,248]:asset(face+f),hero.x,hero.y-2*abs(sin(stride)),92,face===3&&right)}])
   objs.sort((a,b)=>a[0]-b[0]);objs.forEach(o=>o[1]())
   let shade=g.createRadialGradient(hero.x,hero.y,72,hero.x,hero.y,746)
   shade.addColorStop(0,['#ffd5710d','#f7a25115','#1e48622c'][timeOfDay]);shade.addColorStop(1,['#09293992','#36284aaa','#071436d4'][timeOfDay]);g.fillStyle=shade;g.fillRect(x,y,1200,700)
   for(let [u,v,k,r] of dust){u+=x+29*sin(k+clock*.53);v+=y+19*cos(clock*.65+k);light(g,u,v,r*6,'#ffdc719f');blob(g,u,v,r*.62,r*.62,'#ffffdb')}
   tops.forEach(f=>f());g.restore()
   drawMap($('f6mini'))
  }
  function mouse(e,click){
   let p=toCanvas(e);p.x+=cam.x;p.y+=cam.y
   hot=zones().find(a=>abs(a.x-p.x)<(a.kind==='camp'?a.h*.66:a.kind==='food'?53:104)&&p.y>a.y-a.h-46&&p.y<a.y+34)
   cv.style.cursor=hot?'pointer':'crosshair'
   if(click){if(hot)follow(hot);else steer(p)}
  }
  function stop(){path=[];target=null;move=false}
  return {get active(){return active},cmd,stop,mouse,leave,persist,frame(dt){roam(dt);if(active)render()}}
 })()

 function command(a,i=0){
  if(grove.cmd(a,i))return
  switch(a){
   case 'leave':return hide()
   case 'return':return region6(2)
   case 'cancel':put('tracking',0);put('trace',0);save();reset();say('足迹还在，可以重新选择路线。');break
   case 'wait':if(activeTrail<0)advance();break
   case 'plant':return plant(Math.max(0,activeTrail))
   case 'select':return plant(i)
   case 'upgrade':return upgrade(i)
   case 'card':return card(i)
   case 'album':return album()
   case 'tasks':return tasks()
   case 'claim':return claim(i)
   case 'help':return help()
   case 'export':{let el=document.createElement('a');el.href=$('f6print').toDataURL('image/png');el.download='月灯森林 · '+$('f6modal').querySelector('h2').textContent.split('　')[0]+'.png';el.click();return}
   case 'interact':if(focus)return snap();return routeTo(nearby().sort((a,b)=>D(a,pos)-D(b,pos))[0])
   case 'snap':return snap()
   case 'close':return close6()
   case 'lower':return lower()
  }
 }
 root.onclick=e=>{let el=e.target.closest('[data-f6]');if(el){el.blur();command(el.dataset.f6,+el.dataset.i)}else if(e.target===panel6)close6()}
 function hit6(p){
  const a=nearby().find(v=>D(v.kind==='animal'?eye(v):v,p)<(v.kind==='animal'?65:46));if(a)return a
  return sites.map((s,i)=>({kind:'patch',i,x:s.x,y:s.y})).find(a=>D(pt(a.x,a.y-26),p)<51)
 }
 cv.onpointerdown=e=>{if(e.button||layer)return;if(grove.active)return grove.mouse(e,true);let a=toCanvas(e);if(focus){aim=a;pressed=true;cv.setPointerCapture(e.pointerId);return}let p=world6(a),h=hit6(p);if(h)return routeTo(h);dest={x:clamp(p.x,194,1005),y:clamp(p.y,218,561)}}
 cv.onpointermove=e=>{let a=toCanvas(e);if(layer)return;if(grove.active)return grove.mouse(e,false);if(focus){if(e.pointerType!=='touch'||pressed)aim=a;return}hover6=hit6(world6(a));cv.style.cursor=hover6?'pointer':'default'}
 cv.onpointerup=e=>{if(pressed&&focus){pressed=false;aim=toCanvas(e);snap()}}
 cv.onpointercancel=()=>pressed=false
 function key6(e){let k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey||e.altKey)return
  if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){if(layer)close6();else if(grove.active)grove.leave();else if(focus)lower();else hide()}return}
  if(e.target.tagName==='BUTTON'&&['enter',' '].includes(k))return
  if(layer){if(k==='enter'||k===' ')e.stopImmediatePropagation();return}
  if(['arrowleft','arrowright','arrowup','arrowdown','a','w','s','d','shift'].includes(k)){keys.add(k);dest=null;if(grove.active&&k!=='shift')grove.stop();e.preventDefault();e.stopImmediatePropagation();return}
  let action={m:grove.active?'woodMap':'roam',' ':'interact',enter:'interact',e:'interact',j:'album',b:'plant','?':'help',h:'help',t:'wait',f:focus?'lower':'interact'}[k]
  if(!action)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)command(action)
 }
 const up=e=>keys.delete(e.key.toLowerCase()),blur=()=>{keys.clear();pressed=false}
 document.addEventListener('keydown',key6,true);document.addEventListener('keyup',up,true);window.addEventListener('blur',blur)
 function move6(dt){
  let has=(a,b)=>+(keys.has(a)||keys.has(b)),x=has('d','arrowright')-has('a','arrowleft'),y=has('s','arrowdown')-has('w','arrowup'),dx=x,dy=y
  if(focus){aim.x=clamp(aim.x+dx*dt*290,35,1165);aim.y=clamp(aim.y+dy*dt*290,60,621)}
  else{
   if(dest){dx=dest.x-pos.x;dy=dest.y-pos.y}
   let d=hypot(dx,dy*1.35),speed=slow()?117:268,t=d?Math.min(dest?1:Infinity,speed*dt/d):0
   move=!!d;if(move){stride+=dt*(slow()?6:10);face=abs(dy)>abs(dx)?dy<0?6:0:3;right=dx>0;pos.x=clamp(pos.x+dx*t,194,1005);pos.y=clamp(pos.y+dy*t,218,561)}
   if(dest&&D(pos,dest)<5){let a=dest.a;dest=null;move=false;investigate(a)}
  }
  if(beast){let b=beast,loc=trail[3],k=b.id,swift=[2,4,7].includes(k),cycle=(swift?4.3:5.8)+.46*level6(activeTrail),tt=(b.t+=dt),u=(tt%cycle)/cycle
   if(!focus&&move&&!slow()&&D(pos,b)<108&&b.spook<=0){b.spook=3.2;say('它被脚步声惊到了。停下或按住 Shift 轻步。')}
   let alarm=b.spook>0;b.spook=Math.max(0,b.spook-dt);let span=swift?86:66,walkT=floor(tt/cycle)+Math.min(1,u/.58),old=b.x
   b.rest=!alarm&&u>=.58;b.x=loc.x+span*cos(walkT*PI)+(alarm?(loc.x<600?-1:1)*56*sin(PI*b.spook/3.2):0)
   b.speed=abs(old-b.x)/Math.max(.001,dt);if(abs(b.x-old)>.005)b.flip=b.x>old
   b.y=loc.y+sin(2*walkT*PI)*19-(b.rest?0:abs(sin(tt*(swift?9:6)))*(swift?7:3))
   if(focus){let r=ranges(),d=D(aim,screen6(eye(b)));still=d<r.wide?Math.min(r.wait+.05,still+dt):Math.max(0,still-dt*3);let n=exposed().n,txt=b.spook>0?'受惊了，耐心等候':n===3?'停住了，按下快门！':n===2&&d>r.inner?'再靠近中心一点':n===2?'等它歇脚，能拍到三星':n===1?'保持对焦…':'移到动物身上对焦';if(lastText!==txt||!$('f6aim').textContent){lastText=txt;$('f6aim').textContent=txt}let meter=$('f6meter');meter.style.width=Math.min(100,still/r.wait*100)+'%';meter.style.background=n===3?'#ffe289':'#91eac7'}
  }
  let z=focus?ret.z:1.18,acc=1-Math.exp(-6*dt),wx=focus?ret.x:clamp(pos.x,600/z,1200-600/z),wy=focus?ret.y:clamp(pos.y-64,350/z,700-350/z)
  if(!focus&&activeTrail>=0){let h=beast||trail[step];wx=clamp(.5*(pos.x+h.x),600/z,1200-600/z);wy=clamp(.5*(pos.y+h.y)-26,350/z,700-350/z)}
  view.z+=(z-view.z)*acc;view.x=clamp(view.x+(wx-view.x)*acc,600/view.z,1200-600/view.z);view.y=clamp(view.y+(wy-view.y)*acc,350/view.z,700-350/view.z)
 }
 function artAt(ctx,src,x,y,h,flip=false){if(!src[0]?.naturalWidth)return;let w=h*src[3]/src[4];ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);ctx.drawImage(...src,-w*.5,-h,w,h);ctx.restore()}
 function forest(ctx,j){if(raw.naturalWidth){let w=raw.naturalWidth,h=raw.naturalHeight,scale=Math.max(1200/w,700/h);ctx.drawImage(raw,(1200-w*scale)/2,(700-h*scale)/2,w*scale,h*scale)}ctx.fillStyle=['#fff3ba0a','#ec681817','#11255652'][j%3];ctx.fillRect(0,0,1200,700)}
 function patch(ctx,s,i,v){let size=[59,65,58][i];blob(ctx,s.x,s.y,43,9,'#14383164');for(let j=0;j<v;j++)artAt(ctx,img(s.art[j]),s.x+(j===0?-43:j===1?41:2),s.y-6-(j===2?18:0),j===2?135:47);artAt(ctx,img([27,28,29][i]),s.x,s.y,size)}
 function animal6(ctx,b){let h=roamHeight(b.id),w=h*1.6;blob(ctx,b.x,b.y-2,h*.38,h*.082,'#102c316e');chip6(ctx,48,b.id,b.x,b.y-h*.5,w,h,b.flip)}
 function develop(pic,canvas){let ctx=canvas.getContext('2d'),cx=clamp(pic.x+(pic.dx-600)*.052,135,1065),cy=clamp(pic.y-roamHeight(pic.id)*.5+(pic.dy-350)*.068,95,605),z=3.34
  ctx.fillStyle='#fcf6df';ctx.fillRect(0,0,850,600);ctx.save();ctx.beginPath();ctx.rect(17,17,816,498);ctx.clip();ctx.translate(425,266);ctx.scale(z,z);ctx.translate(-cx,-cy);forest(ctx,pic.shade);sites.forEach((s,i)=>patch(ctx,s,i,(pic.plots>>(i*2))&3));animal6(ctx,pic);ctx.restore();ctx.fillStyle='#2b5548';ctx.font='bold 32px "Songti SC",serif';ctx.fillText('月灯森林　·　'+names6[pic.id],32,569);ctx.textAlign='right';ctx.font='bold 23px "PingFang SC",sans-serif';ctx.fillText(`第 ${pic.day} 日　${times[pic.shade%3]}　${stars(pic.n)}`,816,566)
 }
 const sparkle=rng(822),dust=Array.from({length:66},()=>[sparkle()*1230,sparkle()*700,sparkle()*12,sparkle()*2+.75])
 function light(ctx,x,y,r,clr){let sh=ctx.createRadialGradient(x,y,0,x,y,r);sh.addColorStop(0,clr);sh.addColorStop(1,'#ffe87700');ctx.fillStyle=sh;ctx.fillRect(x-r,y-r,r*2,r*2)}
 function label(x,y,t,bold=false){g.save();g.font='700 15px "PingFang SC",sans-serif';g.textAlign='center';let w=g.measureText(t).width+28;stamp(g,x-w/2,y-16,14,w,30,bold?'#fff2c7':'#103a35dc',bold?'#815828':'#d7ce956f');g.fillStyle=bold?'#583715':'#fff6ca';g.fillText(t,x,y+5);g.restore()}
 function trace(a,active){let {x,y,id}=a;g.save();g.translate(x,y);g.rotate(-.32);g.scale(1,.74);let glow=active?1:0.35;g.globalAlpha=glow
  if(active){light(g,0,0,53+5*sin(clock*3),'#ffd456ce');let r=30+2.7*sin(clock*3);g.beginPath();g.arc(0,0,r,0,tau);g.strokeStyle='#fdf5a0';g.lineWidth=1.6;g.stroke();for(let h=0;h<6;h++){let k=clock*.8+tau*h/6;blob(g,r*cos(k),r*sin(k),1.7,1.7,'#ffffd3')}}
  g.fillStyle='#ffe797';g.strokeStyle='#714622';g.lineWidth=2.4;g.lineJoin='round';g.lineCap='round';let dot=(x,y,rx,ry,ang=0)=>{g.beginPath();g.ellipse(x,y,rx,ry,ang,0,tau);g.fill();g.stroke()}
  if(id===0){dot(-7,1,5.6,14,.2);dot(7,1,5.6,14,-.2)}else if(id===7||id===3){for(let d=-1;d<=1;d++){let l=[[0,12],[0,2],[d*14,-15+abs(d)*5]];line(g,l,'#714622',7);line(g,l,'#ffe797',3.8)}}else if(id===2){for(let k of [-1,1]){dot(k*9,-8,5,10,k*.12);dot(k*6,11,4,5)}}else{dot(0,9,11,8);for(let j of [-1.5,-.5,.5,1.5])dot(j*9,-12+abs(j)*4,3.8,5,j*.19)}
  g.restore();if(active&&activeTrail<0)label(x,y-48,sites[a.i].name,hover6?.kind==='track'&&hover6.i===a.i);if(active&&activeTrail>=0)label(x,y-48,'调查足迹 '+(step+1)+'/3',true)
 }
 function render6(){
  g.setTransform(ratio,0,0,ratio,0,0);g.save();g.translate(600,350);g.scale(view.z,view.z);g.translate(-view.x,-view.y);forest(g,timeOfDay)
  let objs=sites.map((s,i)=>[s.y,()=>patch(g,s,i,level6(i))]);if(!focus){objs.push([pos.y,()=>{let h=78+(pos.y-250)*.072,frame=move?[1,0,2,0][floor(stride)%4]:0;blob(g,pos.x,pos.y-3,27,8,'#15342b80');artAt(g,nflag('wear')?[vector('hat'+S.hat+'s'+S.shirts,()=>me(248)),0,0,248,248]:asset(face+frame),pos.x,pos.y-(move?2*abs(sin(stride*1.5)):0),h,face===3&&right)}]);if(dest){let p=dest;blob(g,p.x,p.y,10,5,'#ffffc6a8');blob(g,p.x,p.y,7,3,'#315f5377')}}
  if(beast)objs.push([beast.y,()=>animal6(g,beast)]);objs.sort((a,b)=>a[0]-b[0]);objs.forEach(z=>z[1]())
  if(!focus){if(activeTrail>=0){for(let j=0;j<step;j++)trace(trail[j],false)}if(!beast)nearby().forEach(a=>trace(a,true));else label(beast.x,beast.y-roamHeight(beast.id)-22,(beast.spook?'受惊的':'观察 ')+names6[beast.id],true);if(hover6?.kind==='patch')label(hover6.x,hover6.y-86,sites[hover6.i].plant+'　'+level6(hover6.i)+' 级',true)}
  g.save();if(weather===2){g.fillStyle='#3349761a';g.fillRect(0,0,1200,700);for(let [x,y,k,r] of dust){let u=(x+1400-clock*36%1300)%1300,v=(y+clock*(192+k*24))%700;line(g,[[u,v],[u-3,v+r*7]],'#e1f4ff68',1.2)}}else{g.globalCompositeOperation='screen';for(let [x,y,k,r] of dust){let u=x+34*sin(k+clock*.43),v=y+17*cos(clock*.65+k);g.globalAlpha=(.6+.4*sin(clock*2+k))*(weather===3?1:.72);light(g,u,v,r*5,'#ffce58c7');blob(g,u,v,r*.72,r*.72,'#fffedd')}}g.restore();g.restore()
  if(focus){let {n}=exposed(),{wide,wait}=ranges(),a=aim;g.fillStyle='#0a232d4f';g.beginPath();g.rect(0,0,1200,700);g.arc(600,338,279,0,tau,true);g.fill('evenodd');g.strokeStyle='#ffefbe9c';g.lineWidth=2;g.beginPath();g.arc(600,338,279,0,tau);g.stroke();g.strokeStyle=n===3?'#ffe370':n?'#c1ffdd':'#fff9e3';g.lineWidth=3.5;g.beginPath();for(let i=0;i<4;i++){g.moveTo(a.x+wide*cos(i*PI/2+.13),a.y+wide*sin(i*PI/2+.13));g.arc(a.x,a.y,wide,i*PI/2+.13,(i+1)*PI/2-.13)}g.stroke();blob(g,a.x,a.y,3,3,'#fff');label(a.x,clamp(a.y+wide+31,100,563),stars(n),n===3)}
 }
 function loop6(t){if(quit)return;let dt=clamp((t-then)*.001,0,.055);then=t;clock+=dt;if(clock>toastTo)msg.classList.remove('show');if(!layer){if(grove.active)grove.frame(dt);else{move6(dt);render6()}}if(!quit)raf=requestAnimationFrame(loop6)}
 const initial=cleanup;cleanup=()=>{if(grove.active)grove.persist();quit=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',key6,true);document.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);initial()};reset(true);raf=requestAnimationFrame(loop6)
 }
 return {open}
})()
