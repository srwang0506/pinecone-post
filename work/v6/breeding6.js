// 晨露育种温室。所有亲本取自农场仓库，温室各自记录完成时间和培育方案。
const breeding6=(()=>{
 const get=k=>Math.max(0,floor(nflag('br6'+k))),set=(k,n=1)=>flag('br6'+k,Math.max(0,floor(n))),inc=(k,n=1)=>set(k,get(k)+n)
 const names='黄甜椒 樱桃萝卜 莲藕 芦笋 秋葵 紫薯 生菜 苦瓜 姜 竹笋 花生 青豆 牛油果 无花果 芒果 木瓜 荔枝 杨桃 蓝葡萄 椰子 柿子 榴莲 山竹 树莓'.split(' ')
 const shapes=['根茎','青蔓','荚穗','南风','庭木','花冠'],aromas=['清露','蜜糖','晴光','暮紫']
 const family=[
  [0,12,17,20,38,44],[3,4,6,13,14,15,16,18,21,22,23],[2,5,19,45,46],
  [26,29,32,33,35],[24,25,28,30,31,34],[1,7,8,9,10,11,27,36,37,39,40,41,42,43,47]
 ]
 const toneOf=[2,1,2,1,0,2,2,3,2,1,3,3,0,0,3,1,0,2,2,0,0,0,0,3,1,1,2,3,2,2,1,0,3,2,1,0,1,0,0,3,3,0,1,1,0,0,2,3]
 const palettes=[['#d5efe1','#236756'],['#ffe1d7','#913d42'],['#fff1c1','#95621f'],['#e9defa','#624f8b']]
 const grid=[[2,1,8,5],[6,4,0,7],[9,11,3,10],[12,15,14,19],[13,16,20,17],[18,23,21,22]]
 const marks=[
  '果肩藏着一小片日光，摘下来还映着金色。','红皮白心的圆萝卜，扎在土里像一排小灯笼。','莲叶上留着露珠，水下的白玉节已经长满了。','长枪似的嫩芽排着队，冒得比篱笆还快。','横切一片就能看见一颗五角星。','黄昏过后，薯皮下会出现紫色的云纹。',
  '薄薄一层叶尖，总留着清晨的凉意。','藤蔓缠着花架打旋，绿果在背阴处慢慢熟。','土下长着弯手指，草叶一动就透出暖香。','雨点敲过竹林，石边便多出尖尖的小帽子。','只开了一朵黄花，地下却结出双胞胎。','掰开青荚，六颗豆子排成了小火车。',
  '深绿外套里有一颗像陀螺的种子。','花藏在果子里，熟了才露出玫瑰色的小点。','果皮由青变金，闻起来像晒暖的蜂蜜。','果肉像灿烂的晚霞，种子像一勺黑珍珠。','剥开红壳，是一颗会透光的白露。','切下一片星星，放在杯口就能接住夕阳。',
  '一串小小的蓝月亮，沾着清晨的白霜。','风过长叶，果子里响起小小的海浪。','枝头的秋灯，等第一片落叶落下才点亮。','果壳带刺，香味先跑到了隔壁菜园。','紫色花盔里藏着五瓣雪白的月牙。','一点一点红色小灯，正好装满小松鼠的手心。'
 ]
 const shapeOf=k=>family.findIndex(a=>a.includes(k)),stock=k=>Math.max(0,qty(gid(k))||0),known=i=>get('found'+i),count=()=>names.filter((_,i)=>known(i)).length
 const label=k=>k>=48?names[k-48]:crops[k][0],pic=(k,w,h=w)=>sprite(k+12,w,h)
 const btn=(action,t,cls='',i=0,title='')=>'<button type="button" data-br="'+action+'" data-i="'+i+'" class="'+cls+'"'+(title?' title="'+title+'"':'')+'>'+t+'</button>'
 const modes=[['晨光','多收一袋新品种种子',18,21],['归巢蜂','另得一罐蜂蜜',26,21],['双生枝','另得两种亲本的种子各一袋',34,28]]
 const pots=[0,1,2],pot=n=>get('p'+n+'out')-1,due=n=>get('p'+n+'due'),secondsLeft=n=>Math.max(0,due(n)-floor(Date.now()/1000)),vacant=()=>pots.find(i=>pot(i)<0)
 const pairs=(a,b)=>[[a,b],[b,a],[a,a],[b,b]]
 const keyOf=(a,b,d)=>{let [s,c]=pairs(a,b)[d];return grid[shapeOf(s)][toneOf[c]]}
 const palette=k=>'style="--brT:'+palettes[k][0]+';--brC:'+palettes[k][1]+'"'
 const badge=(k,s)=>'<em '+palette(k)+'>'+s+'</em>'
 function candidates(fresh=false,target=-1){
  let best=null,rank=-1e7
  for(let a=0;a<48;a++)for(let b=a+1;b<48;b++){
   if(fresh&&(!stock(a)||!stock(b)))continue
   for(let d=0;d<4;d++){
    let i=keyOf(a,b,d)
    if(target>=0&&i!==target)continue
    let score=(stock(a)>0?80:0)+(stock(b)>0?80:0)+(known(i)?0:36)+(pots.some(n=>pot(n)===i)?0:22)+Math.min(stock(a),stock(b),4)-d*2-(a+b)*.02
    if(score>rank){rank=score;best=[a,b,d]}
   }
  }
  return best
 }
 function open(){
  let screen='bench',parents=candidates(true)||[0,1,0],side=0,group=floor(parents[0]/12),mode=0,bookPage=0,detail=-1,award=null,last='',toastTimer=0
  airScreen(10,'<div class="brBody"></div><div class="brNotify" role="status"></div>','brGreen bg10')
  let root=document.querySelector('.brGreen'),body=root.querySelector('.brBody'),notice=root.querySelector('.brNotify'),previous=cleanup
  root.style.removeProperty('background-image');const note=s=>{notice.textContent=s;notice.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.classList.remove('show'),2800)}
  const room=()=>pots.filter(n=>pot(n)>=0).length
  function header(){
   let ready=pots.filter(i=>pot(i)>=0&&!secondsLeft(i)).length
   return '<header><div class="brBrand">'+stamp5(21,60,56)+'<div><h1>晨露温室</h1><small>育种笔记　'+count()+' / 24</small></div></div><nav>'+
    ['育种台','育苗架　'+(ready?ready+' 可收':room()+' / 3'),'品种图鉴','园丁奖章'].map((n,i)=>{let a=['bench','shelf','book','prizes'][i];return btn(a,n,screen===a?'on':'')}).join('')+'</nav>'+btn('help','玩法','brBack')+btn('exit','离开温室','brBack')+'</header>'
  }
  function ancestry(a,b,d){
   let [x,y]=pairs(a,b)[d],i=keyOf(a,b,d)
   return '<span>'+shapes[shapeOf(x)]+'</span> ＋ '+badge(toneOf[y],aromas[toneOf[y]])+' <span>→</span> <strong>'+names[i]+'</strong>'
  }
  function parent(k,i){
   return btn('side','<small>'+['甲株','乙株'][i]+' · 库存 '+stock(k)+'</small>'+pic(k,81,78)+'<b>'+label(k)+'</b><span>'+shapes[shapeOf(k)]+'　'+aromas[toneOf[k]]+'</span>','brParent '+(side===i?'chosen':''),i)
  }
  function table(){
   const [a,b,d]=parents,i=keyOf(a,b,d),[s,c]=pairs(a,b)[d],have=stock(a)&&stock(b),empty=vacant()===undefined
   let visible=Array.from({length:48},(_,k)=>k)
   if(group===4)visible=visible.filter(k=>stock(k))
   else visible=visible.slice(group*12,group*12+12)
   let left='<section class="brPanel brSupply"><div class="brHeading"><h2>收获物篮</h2>'+btn('suggest','帮我选一对','brQuiet')+'</div>'+
    '<div class="brTabs">'+['经典','蔬菜','果园','花粮','有库存'].map((n,i)=>btn('group',n,i===group?'on':'',i)).join('')+'</div>'+
    '<div class="brTiles">'+visible.map(k=>btn('crop',pic(k,61,55)+'<span>'+label(k)+'</span><small>'+shapes[shapeOf(k)]+' · '+aromas[toneOf[k]]+'</small><b>×'+stock(k)+'</b>'+(k===a||k===b?'<i>'+(k===a?'甲':'乙')+'</i>':''),'brCrop '+(k===a||k===b?'marked ':'')+(stock(k)?'':'none'),k)).join('')+(visible.length?'':'<p>篮子空了。先去菜园收获两种作物。</p>')+'</div>'+
    '<footer><small>点选作物替换'+(side?'乙':'甲')+'株。库存为零时可预览。</small>'+btn('shopping','挑种子','brQuiet')+'</footer></section>'
   let right='<section class="brPanel brWorkbench"><div class="brHeading"><h2>选育手记</h2><small>'+(!known(i)?'尚未发现':'已收种 '+known(i)+' 次')+'</small></div>'+
    '<div class="brPedigree">'+parent(a,0)+'<b>＋</b>'+parent(b,1)+'<b>→</b><div class="brPreview">'+pic(i+48,108,92)+'<b>'+names[i]+'</b><small>'+shapes[shapeOf(s)]+' · '+aromas[toneOf[c]]+'</small></div></div>'+
    '<div class="brGene"><b>株形</b>'+[a,b].map((k,j)=>btn('form',(j?'乙':'甲')+' · '+shapes[shapeOf(k)],s===k?'on':'',j)).join('')+'<b>花色</b>'+[a,b].map((k,j)=>btn('color',(j?'乙':'甲')+' · '+aromas[toneOf[k]],c===k?'on':'',j)).join('')+'</div>'+
    '<div class="brMethod">'+modes.map(([n,t,secs,art],j)=>btn('mode',(j===1?item(15,26):j===2?pic(5,27,27):stamp5(art,29,27))+n,mode===j?'on':'',j)).join('')+'</div>'+
    '<small class="brExplanation">'+modes[mode][1]+'　·　'+(get('started')?modes[mode][2]+' 秒后成熟':'首批种子 3 秒后成熟')+'</small>'+
    '<footer><div><b>'+(!have?'还缺'+[a,b].filter(k=>!stock(k)).map(label).join('、'):empty?'育苗架已满':'消耗 '+label(a)+'、'+label(b)+' 各 1 份')+'</b><small>可收 '+(mode?2:3)+' 袋'+names[i]+'种子</small></div>'+btn(empty?'shelf':'start',empty?'去育苗架':'开始育种',have||empty?'brGold':'muted')+'</footer></section>'
   return '<main class="brTwo">'+left+right+'</main>'
  }
  function bench(n){
   let i=pot(n),k='p'+n,mode=get(k+'mode'),a=get(k+'a'),b=get(k+'b'),d=get(k+'d'),sec=secondsLeft(n)
   let top='<small>育苗箱　0'+(n+1)+'</small>'
   if(i<0)return '<section class="brSlot blank">'+top+'<div class="brPot">'+stamp5(21,99,114)+'</div><h2>空苗床</h2><p>可以在育种台选一对亲本。</p>'+btn('bench','选择亲本','brQuiet')+'</section>'
   return '<section class="brSlot">'+top+'<div class="brPot '+(sec?'growing':'ripe')+'">'+pic(i+48,143,130)+'</div><h2>'+names[i]+'</h2><p>'+label(a)+' ＋ '+label(b)+'　·　'+modes[mode][0]+'</p><div class="brOrigin">'+ancestry(a,b,d)+'</div>'+
    '<div class="brTrack"><i data-bar="'+n+'"></i></div><small data-time="'+n+'"></small>'+btn('harvest',sec?'等待成熟':'收取种子',sec?'muted':'brGold',n)+'</section>'
  }
  function shelf(){return '<main class="brPanel brShelf"><div class="brHeading"><h2>玻璃育苗架</h2><small>离开后也会继续生长　·　已收获 '+get('total')+' 批</small></div><div class="brBoxes">'+pots.map(bench).join('')+'</div></main>'}
  function bookView(){
   let tiles=names.slice(12*bookPage,12*bookPage+12).map((n,k)=>{
    let i=k+12*bookPage,found=known(i),form=grid.findIndex(r=>r.includes(i)),color=grid[form].indexOf(i)
    return btn('info',pic(48+i,64,64)+'<div><b>'+n+'</b><small>'+shapes[form]+'　'+aromas[color]+'</small><span>'+(found?'收种 '+found+' 次':'查看配方')+'</span></div>','brPage '+(found?'':'undone'),i)
   }).join('')
   return '<main class="brPanel brBook"><div class="brHeading"><h2>品种图鉴　'+count()+' / 24</h2><div class="brTabs">'+btn('page','菜蔬十二种',bookPage===0?'on':'',0)+btn('page','果实十二种',bookPage===1?'on':'',1)+'</div></div><div class="brPages">'+tiles+'</div><footer><small>选择任意品种，查看亲本建议与成功组合。每次收种都会存入最新配方。</small>'+btn('prizes','查看发现奖励','brQuiet')+'</footer></main>'
  }
  function info(i){
   let [a,b,d]=candidates(false,i),ok=known(i),lastA=get('a'+i),lastB=get('b'+i),k=i+48
   return '<main class="brPanel brInfo"><div class="brHeading"><h2>品种档案　'+String(i+1).padStart(2,'0')+' / 24</h2>'+btn('book','回到图鉴','brQuiet')+'</div><div class="brDetails"><div class="brSpecimen">'+pic(k,240,229)+'<h2>'+names[i]+'</h2><small>种子袋里还有 '+(S.seeds[k]||0)+' 袋</small></div><div class="brCopy"><h2>'+names[i]+'</h2><p>'+marks[i]+'</p><div>'+ancestry(a,b,d)+'</div>'+
    '<article>'+pic(a,54,55)+label(a)+' × '+stock(a)+'　＋　'+pic(b,54,55)+label(b)+' × '+stock(b)+'</article>'+
    '<small>'+(ok?'最近收种　'+label(lastA)+' ＋ '+label(lastB)+'　·　累计 '+ok+' 次':'此为建议组合，选入育种台时不会扣除材料。')+'</small><div class="brTools">'+btn('recipe','使用建议配方','brGold',i)+(ok?btn('repeat','沿用上次配方','brQuiet',i):'')+'</div></div></div></main>'
  }
  const prizes=[[1,'第一枚种子',2,1],[4,'一篮春色',4,2],[8,'花圃常客',7,3],[12,'半本图鉴',10,5],[18,'晨露园丁',15,7],[24,'温室收藏家',24,12]]
  function prizeView(){
   return '<main class="brPanel brAwards"><div class="brHeading"><h2>园丁奖章</h2><small>每发现一种新作物，图鉴就会多一页。</small></div><div>'+prizes.map(([need,title,fert,rainbow],i)=>'<article>'+stamp5([23,21,28,29,35,33][i],80,76)+'<div><h3>'+title+'</h3><small>发现 '+Math.min(count(),need)+' / '+need+' 种</small><p>肥料 × '+fert+'　虹光花种 × '+rainbow+'</p></div>'+btn('prize',get('reward'+i)?'已领取':count()>=need?'领取':'未达成',!get('reward'+i)&&count()>=need?'brGold':'muted',i)+'</article>').join('')+'</div></main>'
  }
  function result(){
   let {i,fresh,mode}=award
   return '<main class="brPanel brResult"><small>晨露温室　·　收种记录</small><h2>'+(fresh?'发现新品种':'又一批种子成熟了')+'</h2><div class="brPot ripe">'+pic(48+i,162,147)+'</div><h2>'+names[i]+'</h2><p>'+marks[i]+'</p><b>种子 × '+(mode?2:3)+(mode===1?'　蜂蜜 × 1':mode===2?'　两种亲本种子各 × 1':'')+(fresh?'　肥料 × 1':'')+'</b><footer>'+btn('bench','继续选育','brQuiet')+btn('info','查看档案','brQuiet',i)+btn('sow','带去菜园','brGold',i)+'</footer></main>'
  }
  function help(){
   return '<main class="brPanel brHelp"><div class="brHeading"><h2>温室里的小秘密</h2>'+btn('bench','回育种台','brQuiet')+'</div><div class="brDetails">'+stamp5(15,222,249)+'<div><p><b>选两种亲本</b>　在收获物篮点选两种作物。开始时各用一份，可以先预览。</p><p><b>挑选性状</b>　晨露温室有六种株形和四种花色。分别从甲、乙株选取一种性状，改变搭配就可能得到另一种种子。</p><p><b>举个例子</b>　胡萝卜的根茎配上草莓的蜜糖，会结出樱桃萝卜。改用草莓的花冠，就会变成树莓。</p><p><b>把种子带回田里</b>　每个育苗箱独立生长。去育苗架收种，再去菜园选择种子。图鉴里的建议配方会优先使用现有库存。</p></div></div></main>'
  }
  function render(){
   body.innerHTML=header()+(screen==='bench'?table():screen==='shelf'?shelf():screen==='book'?bookView():screen==='info'?info(detail):screen==='prizes'?prizeView():screen==='result'?result():help())
   last=state();tick()
  }
  const state=()=>pots.map(n=>pot(n)<0?'-':secondsLeft(n)?'w':'r').join('')
  function tick(){
   if(last!==state()){if(last.includes('w'))tone(17);return render()}
   if(screen!=='shelf')return
   pots.forEach(n=>{if(pot(n)<0)return;let t=secondsLeft(n),k='p'+n,m=get(k+'mode')
    body.querySelector('[data-time="'+n+'"]').textContent=t?'还有 '+t+' 秒':'已成熟　·　可收 '+(m?2:3)+' 袋'
    body.querySelector('[data-bar="'+n+'"]').style.width=clamp(100-100*t/Math.max(1,get(k+'dur')),0,100)+'%'
   })
  }
  function setup(){
   let [a,b,d]=parents,n=vacant()
   if(n===undefined)return note('苗床都在使用，先去育苗架收种。')
   if(!stock(a)||!stock(b)||a===b)return note('请先去菜园收获'+[a,b].filter(k=>!stock(k)).map(label).join('和')+'，每种需要一份。')
   let i=keyOf(a,b,d),k='p'+n,duration=get('started')?modes[mode][2]:3
   change(gid(a),-1);change(gid(b),-1)
   const entry={out:i+1,dur:duration,due:floor(Date.now()/1000)+duration,a,b,d,mode}
   for(const key in entry)set(k+key,entry[key])
   inc('started');save();tone(12);screen='shelf';render()
  }
  function take(n){
   let k='p'+n,i=pot(n),m=get(k+'mode')
   if(i<0||i>=24)return
   if(secondsLeft(n))return note('再等 '+secondsLeft(n)+' 秒就能收种了。')
   let fresh=!known(i),a=get(k+'a'),b=get(k+'b')
   set(k+'out',0);set('a'+i,a);set('b'+i,b);set('d'+i,get(k+'d'));inc('found'+i);inc('total')
   S.seeds[48+i]=(S.seeds[48+i]||0)+(m?2:3)
   if(m===1)change(15,1)
   if(m===2){S.seeds[a]++;S.seeds[b]++}
   if(fresh)L().fert++
   gain(0,fresh?12:5);award={i,fresh,mode:m};bookPage=floor(i/12);tone(19);tone(24,.33,.04,.15);screen='result';render()
  }
  function action(t,i){
   notice.classList.remove('show')
   if(t==='exit')return hide()
   if(t==='shopping')return seeds()
   if(t==='sow'){hide();if(active)enter(3,landing(3));else if(scene!==3)go(3);shelfPage=floor((48+i)/12);return plant(-2,48+i)}
   if(t==='start')return setup()
   if(t==='harvest')return take(i)
   if(t==='prize'){
    let [need,,f,r]=prizes[i]
    if(get('reward'+i))return note('这枚奖章已经领过了。')
    if(count()<need)return note('再发现 '+(need-count())+' 种作物就能领了。')
    set('reward'+i);L().fert+=f;S.seeds[11]+=r;gain(0,5);note('肥料 +'+f+'，虹光花种 +'+r)
   }else if(t==='side')side=i
   else if(t==='group')group=i
   else if(t==='crop'){
    if(parents[1-side]===i){side=1-side;note('两株要选不同的作物。已切换到这株，可继续替换。')}
    else{parents[side]=i;side=1-side}
   }else if(t==='color'||t==='form'){
    let pair=[[0,1],[1,0],[0,0],[1,1]][parents[2]].slice();pair[t==='form'?0:1]=i
    parents[2]=[[0,1],[1,0],[0,0],[1,1]].findIndex(p=>p[0]===pair[0]&&p[1]===pair[1])
   }else if(t==='mode')mode=i
   else if(t==='suggest'){
    let best=candidates(true);if(!best)return note('篮子里还没有两种不同的作物，先去菜园收获吧。')
    parents=best;group=4;side=0
   }else if(t==='page')bookPage=i
   else if(t==='info'){detail=i;screen='info';bookPage=floor(i/12)}
   else if(t==='recipe'||t==='repeat'){
    parents=t==='repeat'?[get('a'+i),get('b'+i),get('d'+i)]:candidates(false,i)
    screen='bench';side=0;group=floor(parents[0]/12)
   }else screen=t
   render()
  }
  function keys6(e){
   if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
   let k=e.key.toLowerCase(),map={b:'bench',j:'book',h:'help',r:'shelf'}
   if(k==='escape'||Object.hasOwn(map,k)){e.preventDefault();e.stopImmediatePropagation();if(k==='escape'){if(screen==='bench')hide();else action(screen==='info'?'book':'bench',0)}else action(map[k],0)}
  }
  root.onclick=e=>{let b=e.target.closest('[data-br]');if(b)action(b.dataset.br,+b.dataset.i)}
  document.addEventListener('keydown',keys6,true)
  let timer=setInterval(tick,350)
  cleanup=()=>{clearInterval(timer);clearTimeout(toastTimer);document.removeEventListener('keydown',keys6,true);previous()}
  render()
 }
 return {open}
})();
