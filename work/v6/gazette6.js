// 松果小报 · 每期有三站现场采访、三处彩蛋与两种可选标题。
const gazette6=(()=>{
 const issues=[
 ['花车巡游','第一辆花车，开往春天','风车停下来的那一分钟','#28775b',18,8,
 '铃声响了三下，花车却停在了广场门口。车夫把缰绳搭回木桩，弯腰捡起一枚湿漉漉的种子。',
 '这枚种子上有谁的记号？从风车脚下出发，沿着花车走过的路，问问戴花帽的那位姑娘。',
 '向日葵的花盘有一圈小小的花。它们从外往里依次开，像剧场里一排排亮起来的灯。',
 '车上最后一朵花送到了钟楼。姑娘把种子塞进泥土，约好下一次开花的时候，再一起坐一趟。',
 [[3,'我给每辆车都系过铃铛。种子落在最前面那辆的车轮边。','圈出车夫提到的线索','铃铛','雨伞','风筝',39],[18,'我用一卷红丝线把花环扎紧，收工时少了一截。','花环上系着什么？','红丝线','麻绳','绿缎带',21],[0,'风车停了，孩子们接力推车。我站在钟楼下敲了三声钟。','记下钟声次数','三声','两声','七声',29]]],
 ['夏夜放映','湖底捞起的电影票','水幕上的第二个月亮','#146276',1,4,
 '湖水退到白石头下面，一张已经褪成浅蓝的电影票露出来了。票上写着座位号，背面却画了一面帆。',
 '有人说，旧船帆就是湖边最早的银幕。替我们找到当年的放映员，把没看完的那一场放完吧。',
 '瓜藤卷须会攀住身边的支架。给果实绑上软布吊床，瓜就能稳稳躺到丰收的那天。',
 '旧帆升起来了。倒映在水里的月亮变成两半，船长把最后一块西瓜留给了来得最晚的小客人。',
 [[1,'票是从蓝船上吹下去的，看看船舷上还留着的白漆。','记下当晚船身的主色','蓝色','黄色','紫色',26],[15,'银幕上那只小鱼是我剪的纸影。它只长了一条卷卷的尾巴。','纸影的主角是谁？','小鱼','海龟','小鹿',14],[6,'找到了！倒数第二排空了一个座位，票根在放映机底下。','把票根送到哪一排？','倒数第二排','第一排','最后一排',29]]],
 ['月灯之约','月亮下的蓝莓印章','一盏灯的回家路线','#56578c',5,7,
 '月灯森林有种古怪的信封。白天什么也看不清，夜里却有两串蓝脚印，从封口一路踩到邮编格。',
 '送信的小家伙是不是迷了路？找找从石桥一直亮到天台的那几盏灯，听听守夜人的说法。',
 '蓝莓表面那层淡淡的白霜，是果实自带的蜡质。等要入口时再洗，篮子里就能少几颗碰伤的果子。',
 '邮袋一打开，夜行的小鸟便扑棱棱飞起来。脚印原来是它踩过了蓝莓汁。值班表上多了一位新邮差。',
 [[5,'第一枚脚印留在石桥上，约莫一颗豆子那么大。','记录第一处脚印','石桥','木梯','站台',10],[16,'那晚天上有一颗星星忽明忽暗，在北边，小鸟跟着它飞。','标出引路星的方向','北方','东方','南方',26],[7,'我在邮袋底下发现一根羽毛，闻着有淡淡的果香。','把哪件证物装进信封？','羽毛','船票','花环',23]]],
 ['秋收集市','南瓜搬家，谁来推车','空篮子也能参加比赛','#a04c26',11,6,
 '最大的南瓜把称重台压出一声响。没等裁判报数，一辆系着黄丝带的小推车先得了全场掌声。',
 '推车里只有一只空篮子。跟着黄丝带去牧场和百货商店看看，到底什么样的南瓜装得下整条街？',
 '南瓜藤上会开两种花。带着圆滚滚小瓜的一类是雌花，花粉要从另一类花上来。',
 '篮子绕着集市转了一圈，每家都往里面放了一张菜谱。等回到餐厅，正好能做一桌秋收晚饭。',
 [[8,'奶牛昨天把黄丝带嚼走了一半，我给它打了个蝴蝶结。','找回推车上的标记','黄蝴蝶结','白纽扣','蓝铃铛',28],[12,'第一张菜谱是我写的，南瓜要和牛奶一起煮。','给头道菜补上配料','牛奶','薄荷','海盐',24],[9,'我数过，刚好十二张。要是一天做一道，能吃上好多天呢。','一共收到了几张食谱？','十二张','六张','九张',29]]],
 ['矿灯工坊','没有煤烟的紫色矿灯','花香从井底传来','#794e78',14,10,
 '岩豆打开旧工具箱，灯芯不见了，里面放着一小束干花。隔着厚厚的石墙，也能闻到清清淡淡的香味。',
 '裁缝说她只缝过布袋，花匠说她没去过矿井。请你查查这束花中间还经过了谁的手。',
 '薰衣草晒干后还能留住一阵子香气。把细小的花穗装进透气的棉布袋，夹在信纸里刚好。',
 '原来工具箱里的紫色小袋是一只枕头。晚班工人换班时枕着它，做了一场开满花的梦。',
 [[14,'钥匙在矿车旁，锁孔里挂着一根棉线。','把哪件东西收进证物袋？','棉线','鱼鳞','麦粒',20],[17,'我给那个布袋缝了六颗星，按口袋的宽度裁的。','核对布袋图案','六颗星','五朵花','两只鸟',28],[10,'我把晒好的花交给了来送饭的学徒，他每晚都下矿井。','最后送花的人是谁？','送饭的学徒','船长','放映员',21]]],
 ['初雪特刊','寄往明天的雪花','雪橇上的一封慢信','#32638e',4,47,
 '雪橇赛的终点线上多了一只绿色邮筒。它只收没有写年份的信，收件人一栏必须填自己的名字。',
 '提笔之前，邮差想请你问问街坊。等雪花化了，大家最想留住的是哪一件小事？',
 '冰晶花的花瓣像刻过的玻璃。庄园里有个老习惯，把第一朵夹进书里，当作来年的书签。',
 '邮差把所有给未来的信收进木匣。木匣底下垫着一层松针，最上面是写给下一位小记者的贺卡。',
 [[4,'终点的绿邮筒是我画的，底下一层漆原本是红色。','记录邮筒现在的颜色','绿色','红色','白色',23],[11,'把围巾晾在窗沿，松针味儿一整天都散不掉。','记住那天的气味','松针','奶糖','蜂蜜',11],[7,'不用填年份，等下一场初雪，邮筒自己就知道时间。','投信时空出哪一栏？','年份','姓名','收件人',29]]]
 ]
 const secrets=[
  [10,32,23,'报头的翅膀在抖动。','头版照片上有什么在飞？','这封信的火漆还没干。','小鸟在唱老歌。','飞艇丢下了一个邮袋。','你拆开了一封微型来信。',7,68],
  [26,10,29,'报头的船舵还能转吗？','湖边有位长翅膀的观众。','来翻翻蓝色笔记本。','船舵转了三圈。','小鸟衔来第二张票。','书页里夹着一小截胶片。',66,31],
  [13,22,28,'是谁在报头戴着星星帽？','石桥边有一滴发亮的水。','解开红缎带的结。','星星帽藏着一张星图。','露水沾到了手指上。','旧灯芯又亮了起来。',58,18],
  [15,38,19,'报头的草帽底下是谁？','谁把蔬果摊摆进街景了？','伸手摸摸背包的小口袋。','草帽上落下一粒种子。','你拿到半张南瓜饼配方。','背包里有另一半配方。',9,28],
  [12,30,20,'工具腰带上有什么？','头版图里有枚多出的齿轮。','两把小锤轻轻敲。','你捡到一段紫色灯绳。','齿轮咔哒咔哒转动了。','叮！原来是枚铜铃。',66,46],
  [11,23,32,'是谁在报头捧着一束花？','雪里飘落了一封小信。','飞艇要去哪里过冬？','花束里有一片六角雪花。','信上画着一座灯塔。','飞艇捎来了新年贺卡。',54,15]
 ]
 const get=k=>Math.max(0,floor(nflag('gaz'+k)||0)),put=(k,v=1)=>flag('gaz'+k,Math.max(0,floor(v)))
 const now=()=>issues[issue],story=()=>now()[10],nameOf=i=>i===3?'站长橡果':villagers6[i]
 const button=(k,s,c='')=>'<button class="'+c+'" data-gaz="'+k+'">'+s+'</button>',pic=(n,w,h=w)=>stamp5(n,w,h),fruit=(n,w)=>sprite(12+n,w,w)
 let issue,page,root,drawer,spread,timeout,notice,field,raf
 const state=k=>get(issue+'_'+k),set=(k,v=1)=>put(issue+'_'+k,v),roundG=()=>state('round'),crop=()=>now()[5],countG=n=>n.toString(2).split('1').length-1
 const orderG=()=>story().map((a,j)=>story()[(j+roundG())%3]),stageG=()=>Math.min(3,state('stage')),goalG=()=>orderG()[stageG()]
 const modeG=()=>state('printed')?'已出版':stageG()===3?'待刊印':'采访 '+stageG()+'/3'
 const bounty=()=>85+(state('proof')?25:0)+(state('donate')?goods[gid(crop())][2]+36:0)
 function open(){show(Math.min(5,get('issue')),get('page')%3)}
 function show(i,j){
  detach();issue=i;page=j
  airScreen(45,'<div class="gzDesk"></div><div class="gzSpread"></div><div class="gzTabs"></div><div class="gzSheet"></div><div class="gzMessage" role="status"></div>'+button('close','×','gzX'),'gzPress')
  root=$('shade').querySelector('.gzPress');drawer=root.querySelector('.gzSheet');spread=root.querySelector('.gzSpread');notice=root.querySelector('.gzMessage')
  root.onclick=clickG;window.addEventListener('keydown',keyG,true)
  cleanup=()=>{window.removeEventListener('keydown',keyG,true);clearTimeout(timeout);root.onclick=null;resetSky()}
  renderG()
 }
 function keyG(e){if(e.metaKey||e.ctrlKey||e.altKey||!['ArrowLeft','ArrowRight','Escape'].includes(e.key))return
  e.stopImmediatePropagation();e.preventDefault();if(e.repeat)return
  if(e.key==='Escape'){if(drawer.innerHTML)drawer.innerHTML='';else hide();return}
  if(!drawer.innerHTML)turn(e.key==='ArrowLeft'?-1:1)
 }
 function turn(d){let k=(issue*3+page+d+18)%18;issue=floor(k/3);page=k%3;renderG(d);tone(d>0?12:8,.14)}
 function renderG(d=0){
  drawer.innerHTML='';put('issue',issue);put('page',page);save()
  root.style.setProperty('--gzInk',now()[3]);root.style.setProperty('--gzPosX',secrets[issue][9]+'%');root.style.setProperty('--gzPosY',secrets[issue][10]+'%');root.querySelector('.gzTabs').innerHTML=issues.map((a,i)=>button('issue'+i,'<small>第 '+(i+1)+' 期</small>'+a[0],i===issue?'chosen':'')).join('')
  spread.innerHTML='<div class="gzLeft gzPage">'+pageLeft()+'</div><div class="gzRight gzPage">'+pageRight()+'</div><div class="gzSpine"></div>'+button('prev','‹','gzTurn gzPrev')+button('next','›','gzTurn gzNext')
  if(d){let sheet=spread.querySelector(d>0?'.gzRight':'.gzLeft');sheet.animate([{transform:'perspective(950px) rotateY('+(d>0?-76:76)+'deg)',filter:'brightness(.76)'},{transform:'perspective(950px) rotateY(0deg)',filter:'brightness(1)'}],{duration:365,easing:'ease-out'})}
 }
 function stampLink(k,s,c){return button('secret'+k,s,'gzHide '+c+(state('hidden')&1<<k?' gzFound':''))}
 function folio(left){return '<div class="gzFolio">'+(left?button('shelf','往期合订本'):'总第 '+String(1+issue+6*roundG()).padStart(3,'0')+' 期')+'<span>'+['头版','手记','印务室'].map((n,j)=>button('page'+j,n,page===j?'on':'')).join('')+'</span><b>— '+(page*2+(left?1:2))+' —</b></div>'}
 function head(t){return '<div class="gzHeading"><b>'+t+'</b><span>'+now()[0]+'　/　'+modeG()+'</span></div>'}
 function pageLeft(){
  let a=now(),j=state('headline')===2?2:1,n=crop()
  if(!page)return '<div class="gzMasthead">'+stampLink(0,pic(secrets[issue][0],98,78),'gzBird')+'<div><b>松果小报</b><i>松 果 邮 局　·　节 庆 刊</i></div><em>第 '+(issue+1)+' 期<br>'+a[0]+'</em></div><div class="gzPhoto bg'+a[4]+'">'+stampLink(1,pic(secrets[issue][1],65,51),'gzAir')+'<span>'+names[a[4]]+'　现场来图</span></div><h1>'+a[j]+'</h1><p>'+a[6]+'</p>'+folio(true)
  if(page===1)return head('田间观察')+'<div class="gzCropArt">'+fruit(n,156)+'<div><small>本期主角</small><h1>'+crops[n][0]+'</h1><b>庄园仓库　× '+qty(gid(n))+'</b></div></div><p>'+a[8]+'</p><div class="gzBox"><b>给报社送一份样品</b><p>自愿从仓库取出一份'+crops[n][0]+'，本期加付 '+(goods[gid(n)][2]+36)+' 币。缺少样品也可发稿。</p>'+button('donate',state('donate')?'已签收':state('printed')?'本期截稿':'送一份样品','gzButton')+button('farm','去农场','gzText')+'</div>'+folio(true)
  let title=state('headline')===2?a[2]:a[1]
  return head('印前校样')+'<div class="gzProof bg'+a[4]+'"><div>'+pic(9,102,125)+'</div></div><h1>'+title+'</h1><p>'+(stageG()===3?a[9]:'还有 '+(3-stageG())+' 站采访。故事结尾会在采访结束后补齐。')+'</p><div class="gzByline">采访　'+safe(S.name)+'　　绘图　柚子</div>'+(state('printed')?'<em class="gzPublished">已刊印</em>':'')+folio(true)
 }
 function pageRight(){
  let a=now(),r=stageG(),g=goalG(),j=state('headline'),published=state('printed')
  if(!page)return head('编辑部来信')+'<div class="gzLetter">'+pic(neighbour5(a[10][0][0]),101,112)+'<p>'+a[7]+'</p></div><div class="gzRoute"><div class="gzRow"><b>特派小记者</b><small>完成三站后领稿酬</small></div><div class="gzStops">'+orderG().map(([id],k)=>button('stage'+k,'<div class="bg'+id+'">'+(k<r?'<i>✓</i>':'')+'</div>'+names[id],k===r?'here':'')).join('')+'</div>'+button('go',g?'直达'+names[g[0]]+'，找'+nameOf(g[0]):published?'阅读已刊报道':'采访完成，去排版','gzButton')+'</div><div class="gzPuzzle">'+stampLink(2,pic(secrets[issue][2],71,53),'gzLetterSeal')+'<div><b>报里寻宝　'+countG(state('hidden'))+' / 3</b><small>'+(secrets[issue].slice(3,6).find((s,k)=>!(state('hidden')&1<<k))||'找齐啦！纪念花种已送达。')+'</small></div></div>'+folio(false)
  if(page===1)return head('小记者的采访簿')+'<div class="gzNotes">'+orderG().map(([id,line],k)=>button('stage'+k,pic(neighbour5(id),71,80)+'<span><b>'+nameOf(id)+' · '+names[id]+'</b><small>'+(k<r?line:k===r?'下一站，点击前去采访。':'待上一站介绍。')+'</small></span>',k===r?'here':'')).join('')+'</div>'+button('go',g?'继续采访':'去印务室','gzButton')+folio(false)
  return head('印务室')+'<h3>'+(published?'本期标题':'选一句当头条')+'</h3><div class="gzHeadline">'+[1,2].map(k=>button('title'+k,(k===j?'✓　':'○　')+a[k],j===k?'here':'')).join('')+'</div><div class="gzBill"><span>采访进度　'+r+'/3</span><span>现场答对　'+countG(state('first'))+'/3</span><span>样品　'+(state('donate')?'已收':'未交')+'</span></div><p class="gzPay">'+pic(31,38)+' '+(published?'已收到':'预计稿酬')+'　'+bounty()+' 币　·　经验 +12</p><small>三站首次作答全对另加 25 币，已计入预计稿酬。</small><div class="gzPressAction">'+button(published?'repeat':r<3?'go':'print',published?'筹备下一版':r<3?'返回现场采访':'开印并领稿酬','gzButton')+'</div><small>'+(published?'再版会轮换采访顺序，已找到的彩蛋保留。':'选好标题、完成三站采访即可出版。')+'</small>'+folio(false)
 }
 function sayG(s){clearTimeout(timeout);notice.textContent=s;timeout=setTimeout(()=>notice.textContent='',2700)}
 function sheet(title,body){drawer.innerHTML='<article>'+button('dismiss','×','gzX')+'<h2>'+title+'</h2>'+body+'</article>'}
 const doneG=()=>issues.filter((a,i)=>get(i+'_copies')).length
 function shelf(){
  sheet('松果小报　·　合订本','<div class="gzShelf">'+issues.map((a,i)=>button('issue'+i,'<div class="bg'+a[4]+'">'+fruit(a[5],61)+'</div><b>'+a[0]+'</b><small>已出版 '+get(i+'_copies')+' 版　·　彩蛋 '+countG(get(i+'_hidden'))+'/3</small>')).join('')+'</div><p>已刊 '+doneG()+' / 6 期　·　集齐全套可领特约记者礼物。</p>'+button('finish',get('finish')?'已领取纪念礼物':'领取全套纪念礼物','gzButton'))
 }
 function secret(k){
  let mask=state('hidden');if(mask&1<<k)return sayG('这个小秘密你已经找到了。')
  set('hidden',mask|1<<k);let full=state('hidden')===7;S.gold+=8;if(full)S.seeds[36+issue]+=3;save();hud();ding();renderG();sayG(secrets[issue][6+k]+'　+8 币'+(full?'　'+crops[36+issue][0]+'种子 +3':''))
 }
 function publish(){
  if(stageG()<3||state('printed'))return
  if(!state('headline'))return sayG('请先选一个头版标题。')
  set('printed');set('copies',state('copies')+1);put('copies',get('copies')+1);S.gold+=bounty();L().xp+=12;save();hud();ding();renderG()
  sheet('新报出炉','<div class="gzRow">'+pic(9,123,148)+'<p>《'+now()[state('headline')]+'》刚刚刊印。<br>署名记者　'+safe(S.name)+'<br>稿酬 +'+bounty()+' 币　经验 +12</p></div>'+button('nextIssue','读下一期','gzButton')+button('dismiss','欣赏校样','gzText'))
 }
 function clickG(e){
  let b=e.target.closest('[data-gaz]');if(!b||drawer.innerHTML&&!drawer.contains(b))return
  let k=b.dataset.gaz,n=+k.slice(-1)
  if(k==='close')return hide()
  if(k==='dismiss'){drawer.innerHTML='';return}
  if(k==='next'||k==='prev')return turn(k==='next'?1:-1)
  if(k==='shelf')return shelf()
  if(k==='finish'){
   if(get('finish'))return sayG('这一份纪念礼物已经领过了。')
   if(doneG()!==6)return sayG('再出版 '+(6-doneG())+' 期就能领取。')
   put('finish');S.gold+=180;S.seeds[11]+=3;save();hud();ding()
   return sheet('给特约记者的一封信','<div class="gzRow">'+pic(10,115,124)+'<p>小报的最后一页留给你，'+safe(S.name)+'。每一站都有人等着看你带回来的故事。<br>纪念稿酬 +180 币　虹光花种子 × 3</p></div>'+button('dismiss','收好礼物','gzButton'))
  }
  if(k.startsWith('issue')||k==='nextIssue'){issue=k==='nextIssue'?(issue+1)%6:n;page=0;return renderG(1)}
  if(k.startsWith('page')){let d=n-page;page=n;return renderG(d)}
  if(k.startsWith('secret'))return secret(n)
  if(k.startsWith('stage')){
   if(n>stageG())return sayG('按采访顺序逐站出发。')
   if(n<stageG()){let g=orderG()[n];return sheet(nameOf(g[0])+'的口述','<div class="gzRow">'+pic(neighbour5(g[0]),106,118)+'<p>'+g[1]+'</p></div>'+button('dismiss','记下了','gzButton'))}
   return visitG()
  }
  if(k==='go'){if(stageG()<3)return visitG();page=2;return renderG(1)}
  if(k==='farm')return travelG(3,false)
  if(k==='donate'){
   if(state('donate')||state('printed'))return
   let id=gid(crop());if(qty(id)<1)return sayG('仓库暂时没有样品，可以直接完成采访发稿。')
   change(id,-1);set('donate');save();hud();renderG();sayG('样品已交给编辑部。');return
  }
  if(k.startsWith('title')){if(state('printed'))return sayG('本版已经印好。下一版可以另选标题。');set('headline',n);return renderG()}
  if(k==='print')return publish()
  if(k==='repeat'&&state('printed')){
   set('round',roundG()+1);for(let key of ['donate','headline','first','printed','proof','stage','attempt'])set(key,0)
   page=0;renderG(-1);sayG('新版采访单已送到，出发吧。')
  }
 }
 function visitG(){let g=goalG();if(g)travelG(g[0],true)}
 function travelG(id,mission){
  if(typeof cargoActive6==='function'&&cargoActive6())return sayG('货运途中不能搭乘采访专车。请先完成货运。')
  if(!allowScene(id))return
  detach();enter(id,landing(id));if(!mission){toast('采收后重开小报，回到田间观察页。');return}
  let goal=objects4.find(o=>o.type==='npc'&&o.town===id)
  if(!goal){show(issue,page);return sayG('居民暂未到场，请稍后再来。')}
  field=document.createElement('aside');field.className='gzVisit'
  field.innerHTML='<div>'+pic(29,39)+'<b>松果小报　·　采访 '+(stageG()+1)+'/3</b>'+button('return','收起采访')+'</div>'+button('ask','采访 '+nameOf(id)+'　↓','gzTalk')
  document.body.appendChild(field)
  let bubble=field.querySelector('.gzTalk'),targetStage=stageG(),anchor=goal.homeX||goal.x
  function frameG(){
   if(!field)return
   if(!active||scene!==id||$('shade').childElementCount||stageG()!==targetStage){detach();return}
   let point=screen(goal.x,goal.y)
   bubble.style.left=clamp(point.x,94,innerWidth-94)+'px';bubble.style.top=clamp(point.y-zoom*110,87,innerHeight-135)+'px'
   raf=requestAnimationFrame(frameG)
  }
  field.onclick=e=>{
   let k=e.target.closest('[data-gaz]')?.dataset.gaz
   if(k==='return')return show(issue,page)
   if(k!=='ask'||!active||scene!==id||stageG()!==targetStage)return
   if(D(player,goal)>510){enter(id,landing(id));return}
   detach();interview(id)
  }
  frameG()
 }
 function detach(){cancelAnimationFrame(raf);if(field){field.onclick=null;field.remove();field=null}}
 function interview(id){
  if(!active||scene!==id||goalG()?.[0]!==id)return
  let g=goalG(),step=stageG(),offset=(issue*2+roundG()+step)%3,correct=false
  hide();$('shade').innerHTML='<section class="gzInterview"><div class="gzChat"></div></section>'
  let chat=$('shade').querySelector('.gzChat');chat.style.setProperty('--gzInk',now()[3])
  function drawG(){
   chat.innerHTML='<div class="gzGuest">'+pic(neighbour5(id),137,143)+'<b>'+nameOf(id)+'</b></div><div><small>'+names[id]+'　/　采访 '+(step+1)+' · '+now()[0]+'</small><p>'+g[1]+'</p><b>'+(correct?'采访记录已保存，下一页见！':g[2])+'</b><div class="gzAnswers">'+(correct?button('paper','回到小报','gzButton')+button('next',stageG()===3?'去排版':'直达下一站','gzButton'):list(3,i=>button('answer'+((i+offset)%3),g[3+(i+offset)%3],'gzButton')))+'</div></div>'+button('paper','×','gzX')
  }
  chat.onclick=e=>{
   let b=e.target.closest('[data-gaz]')?.dataset.gaz;if(!b)return
   if(b==='paper')return show(issue,1)
   if(b==='next'){if(stageG()===3)return show(issue,2);return visitG()}
   if(correct||!b.startsWith('answer')||scene!==id||goalG()?.[0]!==id)return
   if(b!=='answer0'){set('attempt');save();e.target.disabled=true;chat.querySelector('div:nth-child(2)>b').textContent='再读一遍口述，重新选一个。';tone(-7);return}
   if(!state('attempt'))set('first',state('first')|1<<step)
   if(state('first')===7)set('proof')
   set('attempt',0);set('stage',step+1);put('page',1);correct=true;flag('heart'+id,nflag('heart'+id)+1);save();ding();drawG()
  }
  cleanup=()=>{chat.onclick=null};drawG()
 }
 return {open}
})()
