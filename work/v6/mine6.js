// 琥珀矿洞 · 暗河下的邮班
const mine6=(()=>{
 const read=k=>Math.max(0,Math.floor(nflag('m6'+k)||0)),put=(k,v=1)=>flag('m6'+k,Math.max(0,Math.floor(v))),add=(k,v=1)=>put(k,read(k)+v)
 const artM=(k,w,h=w)=>ill6(46,k,w,h),sites=['灯芯岩廊','镜水暗河','萤紫晶窟','热泉钟乳厅','霜蓝断层','深心邮台'],ore=['蜜蜡岩','潮纹晶','暮紫晶'],color=['#ffc34e','#60f1e9','#cc96ff']
 const archive=[['褪色的车票','票根上有一排牙印。小时候，爷爷每次开车都让我来剪票。'],['石英镜片','分拣员用这片镜子看倒写的地址。镜子里指向北方的箭头还亮着。'],['紫砂印泥','最深的三条邮路，共用一盒不怕水的印泥。盖在纸上会发光。'],['蒸汽汽笛','两长一短，报的是晚班车。热泉边那群岩雀，到现在还会学。'],['霜封信封','“等邮路通了，我们在地下车站吃一顿热汤面吧。”信封里还夹着两张餐券。'],['黄铜班牌','末班车从深心邮台发出。转过最后一个弯，爷爷的名字还刻在司机那一栏。']]
 const tools=[['长明灯','油量上限 +2',7],['镶钢矿车','承压上限 +2',3],['测脉仪','每级拓宽采矿准星',5]]
 const layouts=[[[373,311],[615,335],[940,374],[324,556],[783,540]],[[384,385],[575,276],[885,440],[475,571],[697,502]],[[305,356],[485,292],[967,386],[443,524],[790,565]]]
 const getTool=i=>Math.min(3,read('u'+i)),maxOil=()=>8+2*getTool(0)+2*(buff6(0)>=1),maxLoad=()=>6+2*getTool(1)+2*(buff6(0)>=2),grade=()=>read('floor')%6,lap=()=>Math.floor(read('floor')/6)
 const taken=i=>read('dug')&(1<<i),costs=()=>grade()===4?1:0,count=k=>k.toString(2).split('1').length-1
 const btn=(cmd,label,cls='',attrs='')=>`<button data-m6="${cmd}" class="mBtn ${cls}" ${attrs}>${label}</button>`,row=(...bits)=>`<div class="mRow">${bits.join('')}</div>`
 const cargo=()=>['stone','gem','sand'].map((k,i)=>[k,[1,2,4][i],read(k)]),bag=()=>cargo().filter(a=>a[2]).map(([,i,n])=>mats[i]+' × '+n).join('　')||'矿车空着'
 let root,field,layer,menu,person,foot,goal,target,tick,keys,px,py,face,flip,prev,ran,items,modal,near,active,hit,flash,rumble
 const need=()=>grade()>=3?3:2,found=()=>count(read('found')),needText=()=>`采集 ${need()} 色矿脉后转动门锁`,gated=()=>!!read('open')
 // 六条副线在同一条旧轨道上。回访前层不改变当前主矿的采掘记录。
 const tunnels=['守灯小站','静潮水脉','荧石音廊','蒸汽泵室','白霜营地','夜班邮房','星盘秘库']
 const brief=['沿旧轨点亮三盏矿灯','辨认游鱼，护送它们回深水','按谱敲击四次矿晶','调节两只阀门，再启动水泵','把补给逐件送到雪地营帐','在柜台取件，送给指定收件人','领取六处支线的纪念奖赏']
 const rewards=[1,3,4,2,0,5,4],backdrops=[14,43,5,42,4,7,16],sounds=['琥珀','青蓝','暮紫']
 const branch=()=>clamp(read('branch'),0,7)-1,trailMask=()=>read('trailMask')&127,cleared=b=>!!(trailMask()&1<<b),available=b=>b===6?(trailMask()&63)===63:b<=Math.min(5,read('floor'))
 const scoreB=b=>read('trial'+b),setB=(b,n)=>put('trial'+b,n),seedB=b=>(read('seed')+b*13+lap()*29)%6
 const metals=['风车轴','旧航标','水晶叉','压力表','管道图','夜班章']
 function melody(b){let s=seedB(b);return b===0?[s%3,(s+2)%3,(s+1)%3]:b===1?[s%3,(s+1)%3,(s+2)%3]:[s%3,(s+2)%3,s%3,(s+1)%3]}
 function clueB(b){
  if(cleared(b))return b===6?'星盘已经归位。随时可以搭车返回。':'修复完成　·　'+metals[b]+' 已入矿记'
  let n=scoreB(b),sequence=melody(b),fish=['银鳞鱼','灵鳍鱼','青须鲶'],post=['领航员','花匠','学者']
  if(b===0)return '灯号　'+sequence.map((i,k)=>k<n?'✓':String(i+1)).join('  →  ')
  if(b===1)return '寻找'+fish[sequence[n]]+'　已护送 '+n+' / 3'
  if(b===2)return sequence.map((i,k)=>k<n?'✓':sounds[i]).join('　')
  if(b===3)return '水压 '+n+'　·　调至 '+(7+seedB(3))+' 格'
  if(b===4)return n%4===3?'返回营帐交付':n%4===2?'带回木料':n%4===1?'带回矿灯':'带回口粮'
  if(b===5)return n%2?'寄给'+post[(Math.floor(n/2)+seedB(5))%3]:'取第 '+(1+Math.floor(n/2))+' 件邮包'
  return '六枚铜片已经凑齐，转动星盘。'
 }
 function ride(b){
  if(b>=0&&!available(b))return hint('先修复全部六条副线，再来寻找秘库。')
  if(branch()<0){put('returnX',px);put('returnY',py)}
  keys.clear();put('branch',b+1);put('x',b<0?read('returnX'):548);put('y',b<0?read('returnY'):544);place();root.querySelector('.mScenery').animate([{opacity:.15},{opacity:1}],{duration:490})
  tone(7,.4);tone(12,.5,.04,.18);hint(b<0?'返回'+sites[grade()]+'　主洞进度保留':tunnels[b]+'　·　'+(cleared(b)?'线路已修复':brief[b]))
 }
 function rail(){
  let b=branch()
  box('rail','琥珀矿洞　／　地下环线','旧轨道沿线',`<div class="mRail">${tunnels.slice(0,6).map((n,i)=>btn('ride'+i,artM([7,1,2,5,8,6][i],51,48)+'<span>'+n+'<small>'+(cleared(i)?'已修复 · '+metals[i]:available(i)?'第 '+(i+1)+' 层支线':'抵达 '+(i+1)+' 层开放')+'</small></span>',b===i?'teal':'',available(i)?'':'disabled')).join('')}</div><small>支线不消耗灯油，往返保留矿车和矿脉。修好六站可抵达星盘秘库。新一趟发车时重置。</small>`,btn('return','回到'+sites[grade()])+btn('ride6','星盘秘库 '+count(trailMask()&63)+'/6','teal',available(6)?'':'disabled'),true)
 }
 function branchScene(b){
  let base=root.querySelector('.mScenery'),background=backdrops[b],n=scoreB(b),sequence=melody(b)
  if(background<20&&!root.style.getPropertyValue('--cave'+background))root.style.setProperty('--cave'+background,'url('+art[background]+')')
  base.className='mScenery';base.style.backgroundImage=background>=20?'var(--p'+background+')':'var(--cave'+background+')'
  base.style.filter=['brightness(.8) saturate(.97)','brightness(.78) saturate(.84)','brightness(.92)','hue-rotate(-30deg) saturate(.84)','brightness(.93)','brightness(.79) saturate(.86)','none'][b]
  base.style.transform=b===3?'scaleX(-1) scale(1.2)':'scale(1.015)'
  items=[]
  function node(title,x,y,s,k,lit=false){
   let id=items.length
   let art=k<9?artM(k,s*1.26,s):k>=470?ill6(Math.floor(k/10),k%10,s*1.4,s):k>=100?sprite(k-100,s,s):stamp5(k,s*1.17,s)
   items.push({x,y,k,s,id,title,art,lit})
  }
  if(b===0){[[335,388],[584,280],[895,410]].forEach(([x,y],i)=>node('矿灯 '+(i+1),x,y,97,7,sequence.indexOf(i)<n));node('旧路标',271,552,85,18)}
  if(b===1){[[319,336],[595,309],[898,414]].forEach(([x,y],i)=>node(['银鳞鱼','灵鳍鱼','青须鲶'][i],x,y,104,[471,477,474][i],sequence.indexOf(i)<n));node('水纹图',280,568,78,18)}
  if(b===2){[[289,477],[588,361],[888,499]].forEach(([x,y],i)=>node(sounds[i],x,y,134,i));node('回放旋律',995,286,92,39)}
  if(b===3){node('进水 +3',246,417,117,5);node('放水 −2',858,474,117,5);node('启动水泵',578,315,137,8);node('复位',300,558,82,30)}
  if(b===4){node('口粮',894,380,110,136,n>0);node('矿灯',624,332,106,7,n>1);node('木料',746,549,101,20,n>2);node('营帐',271,448,180,34)}
  if(b===5){node('领航员',339,504,124,17);node('花匠',604,413,115,15);node('学者',868,514,130,16);node('取件柜台',218,336,84,28,!!(n%2))}
  if(b===6){node('星盘',595,379,176,5);node('书信匣',285,480,135,6);node('矿工阿砾',928,441,131,4)}
  node('支线图',116,552,93,3);node('回主洞',1063,543,104,27)
 }
 function solveB(b){
  if(cleared(b))return
  put('trailMask',trailMask()|1<<b);let q=b===6?6:2,i=rewards[b];lootMaterial(i,q);pay(b===6?180:35,10,b===6?3:1);ding()
  box('repair','地下环线　／　'+tunnels[b],b===6?'第七班车启程了':'找回了'+metals[b],`<div class="mOre">${artM(b===6?6:3,154,135)}<div><p>${['信号灯的暖光沿巷道一直亮到井口。','三尾游鱼顺水游进了暗河。','远处传来晚班车的汽笛应答。','水位退下，旧轨道露出来了。','守夜的巡线员终于生起了炉火。','所有包裹都送到了，窗外的灯一盏盏熄灭。','藏在星盘下的邮路图上，多出了一颗小小的星。'][b]}</p><small>${mats[i]} × ${q} 已存入庄园　·　矿区印记 +${b===6?3:1}</small></div></div><div class="mNote">已修复 ${count(trailMask()&63)} / 6 站　·　${b===6?180:35} 币</div>`,btn('rail','支线图')+btn('return','回主洞','teal'))
 }
 function visitB(i){
  let b=branch(),n=scoreB(b),seq=melody(b),done=false
  if(i===items.length-1)return ride(-1)
  if(i===items.length-2)return rail()
  if(b===6&&i===1)return book()
  if(b===6&&i===2)return guild()
  if(cleared(b))return hint(clueB(b))
  if(b<3){
   if(i===3){if(b===2)seq.forEach((v,k)=>tone([3,7,12][v],.46,.06,k*.45));return hint(clueB(b))}
   tone([3,7,12][i],.45)
   if(i!==seq[n]){if(b===2){n=0;hint('矿晶还在回响，从第一音再来。')}else return hint(clueB(b))}
   else{n++;done=n===seq.length}
  }
  if(b===3){
   if(i===0)n=Math.min(20,n+3);if(i===1)n=Math.max(0,n-2);if(i===3)n=0
   if(i===2){if(n!==7+seedB(b))return hint(clueB(b));done=true}
  }
  if(b===4){
   if(i!==n)return hint('巡线员的清单　'+clueB(b));n++;done=n===4
  }
  if(b===5){
   if(!(n%2)?i!==3:i!==(Math.floor(n/2)+seedB(b))%3)return hint(clueB(b));n++;done=n===6
  }
  setB(b,n);if(done||b===6)solveB(b);else{tone(14,.24);save();hint(clueB(b))}
  branchScene(b);paintNodes();heads()
 }
 function open(){
  airScreen(42,`<div class="mScenery"></div><div class="mTint"></div><div class="mField"><div class="mLayer"></div><div class="mGoal"></div><div class="mHero"></div></div><div class="mDust"></div><header class="mTop"></header><div class="mQuick"></div><footer class="mBottom"></footer><div class="mMsg" role="status"></div><div class="mModal"></div>`,'mineStage')
  root=$('shade').querySelector('.mineStage');field=root.querySelector('.mField');layer=root.querySelector('.mLayer');menu=root.querySelector('.mModal');person=root.querySelector('.mHero');foot=root.querySelector('.mBottom');goal=root.querySelector('.mGoal')
  if(!read('start')){put('start');put('oil',maxOil());put('seed',Math.floor(Math.random()*100000)+1)}
  keys=new Set();modal='';hit=null;prev=performance.now();near=null;target=null;face=0;flip=1;active=true;place();root.onclick=click
  const blur=()=>{keys.clear();target=null};window.addEventListener('keydown',down,true);window.addEventListener('keyup',up,true);window.addEventListener('blur',blur)
  cleanup=()=>{active=false;cancelAnimationFrame(tick);clearTimeout(flash);keys.clear();window.removeEventListener('keydown',down,true);window.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);storePos();hit=null;target=null;root.onclick=null;resetSky()}
  root.querySelector('.mDust').innerHTML=Array.from({length:55},(_,i)=>`<i style="left:${ran()*100}%;top:${ran()*100}%;width:${1+ran()*3}px;animation-duration:${3+ran()*6}s;animation-delay:-${ran()*13}s"></i>`).join('')
  tick=requestAnimationFrame(frame)
 }
 function storePos(){put('x',px);put('y',py);save()}
 function place(){
  ran=rng(read('seed')+read('floor')*17071+read('side')*777);let g=grade(),side=read('side');px=read('x')||553;py=read('y')||486;target=null;near=null;hit=null;modal='';menu.innerHTML='';face=0;flip=1
  root.dataset.tone=g;let b=branch();root.dataset.branch=b;root.querySelector('.mScenery').className='mScenery';root.querySelector('.mScenery').style.backgroundImage='';root.style.setProperty('--vein',color[g%3]);root.querySelector('.mScenery').style.filter=['none','hue-rotate(133deg) saturate(.85)','hue-rotate(249deg) saturate(.87)','hue-rotate(-25deg) saturate(1.18)','hue-rotate(169deg) brightness(1.11) saturate(.74)','hue-rotate(282deg) contrast(1.08)'][g]
  root.querySelector('.mScenery').style.transform=`scale(${1+(g%3)*.034})`;let kinds=[0,1,2,side===1?0:g%3,side===2?2:(g+1)%3]
  for(let i=4;i>0;i--){let k=Math.floor(ran()*(i+1));[kinds[i],kinds[k]]=[kinds[k],kinds[i]]}
  items=layouts[g%3].map(([x,y],i)=>({x:x+Math.round(ran()*44-22),y:y+Math.round(ran()*26-13),k:kinds[i],s:81+(y-280)*.095+(i===4?12:0),id:i,title:ore[kinds[i]]}))
  items.push({x:179,y:293,k:8,s:146,title:'升降井',id:5},{x:175,y:459,k:4,s:114,title:'矿工阿砾',id:6},{x:780,y:265,k:5,s:83,title:'回声锁',id:7},{x:1007,y:544,k:6,s:98,title:'旧邮箱',id:8})
  if(b>=0)branchScene(b)
  else items.push({x:1053,y:269,k:3,s:96,title:'支线 · '+tunnels[g],id:9})
  paintNodes();heads();storePos()
 }
 function paintNodes(){
  if(branch()>=0){
   layer.innerHTML=items.map(({x,y,k,s,title,id,art,lit})=>`<button aria-label="${title}" class="mPoint mNamed mExtra${lit?' mReady':''}" data-m6="walk${id}" style="left:${x}px;top:${y}px;z-index:${Math.round(y)};--stone:${color[k]||'#ffd469'};--s:${s}px"><i class="mShadow"></i><span class="mArt">${art}</span><i class="mGlimmer"></i><b>${title}</b></button>`).join('');near=null;return
  }
  layer.innerHTML=items.map(({x,y,k,s,title,id})=>{
   let gone=id<5&&taken(id)||id===8&&read('chest'),small=gone?' mSpent':'',marked=id===7&&found()>=need(),tag=id===7?(gated()?'前往下层':marked?'开锁':'回声锁'):id===6?'阿砾':id===5?'升降井':title
   if(gone)return `<i class="mSpent" style="left:${x}px;top:${y}px">${artM(k,54,33)}</i>`
   return `<button class="mPoint${marked?' mReady':''}${id>=5?' mNamed':''}" aria-label="${tag}" data-m6="walk${id}" style="left:${x}px;top:${y}px;z-index:${Math.round(y)};--stone:${color[k]||'#ffe0a1'};--s:${s}px"><i class="mShadow"></i><span class="mArt">${artM(k,s*1.15,s)}</span><i class="mGlimmer"></i><b>${tag}</b></button>`
  }).join('');near=null
 }
 function heads(){
  let g=grade(),load=read('load'),max=maxLoad(),oil=read('oil'),top=root.querySelector('.mTop'),focus=gated()?'沿门后的轨道进入下一层':found()>=need()?'上方的回声锁已响应':needText()
  top.innerHTML=`<div class="mTitle"><em>${String(branch()<0?g+1:branch()+1).padStart(2,'0')}</em><div><strong>${branch()>=0?tunnels[branch()]:sites[g]}</strong><small>琥珀矿洞　·　第 ${lap()+1} 趟</small></div></div><button class="mMeter" data-m6="tank">${artM(7,48)}<div><span>灯油　${oil} / ${maxOil()}</span><i><u style="width:${100*oil/maxOil()}%"></u></i></div></button><button class="mMeter" data-m6="cart">${artM(3,58,48)}<div><span>载压　${load} / ${max}</span><i><u style="width:${Math.min(100,100*load/max)}%;background:${load>=max-1?'#ff925c':'#95e3cc'}"></u></i></div></button><div class="mGrow"></div>${btn('rail','支线图','dark')}${btn('book','矿记 '+count(read('collection'))+'/6','dark')}${btn('map','地区图','dark')}${btn('back','离开','dark')}`
  root.querySelector('.mQuick').innerHTML=`<button data-m6="guide">${[0,1,2].map(i=>`<i style="--c:${color[i]};opacity:${read('found')>>i&1?1:.36}"></i>`).join('')} ${focus}　›</button>`
  foot.innerHTML=`<div class="mTask"><strong>${['灯芯矿班','石灰支巷','暮晶支巷'][read('side')]}　·　已采 ${found()} 色</strong><small>${['每采一色，锁芯便会亮起','暗河回流，采矿后载压多一格','采齐三色，旧邮箱另赠星砂','这层起，要集齐三种回声','霜气耗油，每次开采多用一格','收集三色，为深心邮台通车'][g]}</small></div><div class="mCenter"></div><div class="mActions">${btn('cart',artM(3,44,37)+' 运回仓库')}${btn('bench',artM(5,36,36)+' 改装')}${btn('tank',artM(7,32,36)+' 补给','teal')}</div>`;near=null
  if(branch()>=0){
   let b=branch()
   root.querySelector('.mQuick').innerHTML=`<button data-m6="rail">旧轨道　·　已修复 ${count(trailMask()&63)} / 6 站　›</button>`
   foot.innerHTML=`<div class="mTask"><strong>${clueB(b)}</strong><small>${brief[b]}</small></div><div class="mCenter"></div><div class="mActions">${btn('rail',artM(3,41,37)+' 换乘')}${btn('return','返回'+sites[g],'teal')}</div>`
  }
 }
 function click(e){let b=e.target.closest('[data-m6]');if(b&&!b.disabled){if(modal&&!menu.contains(b))return;return command(b.dataset.m6)}
  if(modal)return;if(!field.contains(e.target))return
  let r=field.getBoundingClientRect();walkTo(clamp((e.clientX-r.left)*1200/r.width,118,1060),clamp((e.clientY-r.top)*700/r.height,244,583))
 }
 function walkTo(x,y,id=-1){x=clamp(x,91,1085);y=clamp(y,237,591);target={x,y,id};goal.style.cssText=`left:${x}px;top:${y}px;display:block`}
 function approach(i){let a=items[i];if(!a)return;walkTo(a.x+(a.x>px?-1:1)*(a.s*.48+26),a.y+12,i)}
 function down(e){if(e.metaKey||e.altKey||e.ctrlKey)return;let k=e.key.toLowerCase();if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','escape',' ','e'].includes(k))return
  e.preventDefault();e.stopImmediatePropagation();if(k==='escape'){if(!e.repeat)modal?close():branch()>=0?ride(-1):region6(0);return}
  if(modal){if(hit&&k===' '&&!e.repeat)strike(performance.now());return}
  if(k==='e'||k===' '){if(!e.repeat)near>=0&&near!==null?interact(near):hint('走近发光的矿脉，或直接点它。');return}keys.add(k);target=null
 }
 function up(e){keys.delete(e.key.toLowerCase())}
 function frame(t){
  if(!active)return;let dt=Math.min(.06,(t-prev)/1000);prev=t
  if(hit){let u=needle(t);hit.el.style.left=u+'%'}
  if(!modal){let dx=+!!(keys.has('d')||keys.has('arrowright'))-!!(keys.has('a')||keys.has('arrowleft')),dy=+!!(keys.has('s')||keys.has('arrowdown'))-!!(keys.has('w')||keys.has('arrowup')),speed=dt*330,moving=false
   if(target){dx=target.x-px;dy=target.y-py;if(Math.hypot(dx,dy/.7)<=speed){px=target.x;py=target.y;let id=target.id;target=null;dx=dy=0;if(id>=0)interact(id)}}
   if(!active)return;let len=Math.hypot(dx,dy/.7);if(len){let x=px+speed*dx/len,y=py+speed*dy/len;px=clamp(x,91,1085);py=clamp(y,237,591);face=Math.abs(dx)>Math.abs(dy)?3:dy<0?6:0;flip=face===3&&dx>0?-1:1;moving=true}
   goal.style.display=target?'block':'none';let pic=branch()===1?11:face+(moving?[1,0,2,0][Math.floor(t/104)%4]:0)
   if(person.dataset.pic!=pic){person.innerHTML=pic===11?ill6(47,0,143,118):stamp5(pic,97,100);person.dataset.pic=pic}
   let z=.77+(py-237)/950;person.style.cssText=`left:${px}px;top:${py}px;z-index:${Math.round(py)};transform:translate(-50%,-100%) scale(${z*flip},${z})`;person.firstChild.style.top=(moving?-Math.abs(Math.sin(t/68))*6:Math.sin(t/430)*1.5)+'px'
   let best=-1,min=142;items.forEach(({x,y,id})=>{if(branch()<0&&(id<5&&taken(id)||id===8&&read('chest')))return;let d=Math.hypot(x-px,(y-py)/.8);if(d<min){min=d;best=id}})
   if(near!==best){near=best;root.querySelectorAll('.mPoint').forEach(el=>el.classList.toggle('mNear',el.dataset.m6==='walk'+best));foot.querySelector('.mCenter').innerHTML=best<0?'<span>点场景移动　·　点物件互动</span>':btn('use'+best,`<kbd>E</kbd> ${best===7&&gated()?'下一层':items[best].title}`,'teal')}
  }
  tick=requestAnimationFrame(frame)
 }
 function hint(text){let h=root.querySelector('.mMsg');h.textContent=text;clearTimeout(flash);flash=setTimeout(()=>h.textContent='',2700)}
 function box(id,sub,name,content,buttons='',wide=false){
  keys.clear();target=null;goal.style.display='none';hit=null;modal=id
  menu.innerHTML=`<article class="mPane${wide?' mWide':''}" role="dialog" aria-label="${name}"><button data-m6="close" aria-label="关闭" class="mX">×</button><div class="mSub">${sub}</div><h2>${name}</h2>${content}${buttons?`<div class="mButtons">${buttons}</div>`:''}</article>`
 }
 function close(){hit=null;modal='';menu.innerHTML='';heads();storePos()}
 function pay(gold,xp,marks=0){S.gold+=gold;L().xp+=xp;if(marks)award6(0,marks);save();hud()}
 function interact(i){if(branch()>=0)return visitB(i);if(i===9)return ride(grade());if(i===5)return tank();if(i===6)return guild();if(i===7)return lock();if(i===8)return chest();if(taken(i))return;prospect(i)}
 function prospect(i){let a=items[i],k=a.k,oil=read('oil'),fee=2+costs(),delta=(grade()===1)+(read('side')===2)
  box('ore','第 '+(grade()+1)+' 层　／　勘测',a.title,`<div class="mOre">${artM(k,163,156)}<div><p>${['适合运回庄园铺地、修桥，主要产出石料。','水光里藏着透明的晶石，适合改装矿车。','晶石的夹缝里闪着星砂，能用于远航。'][k]}</p><small>${read('found')&(1<<k)?'已采过这种颜色':'首次开采会点亮这枚锁芯'}　·　剩余 ${oil} 格油</small></div></div><div class="mWays">${[0,1].map(d=>{let cost=fee+d*2,l=1+delta+d*2,over=l+read('load')>maxLoad();return btn('dig'+i+d,`<b>${d?'精采 · 三次敲击':'浅采 · 立即装车'}</b><small>灯油 −${cost}　载压 +${l}</small><small>${over?'超载！将损失半车货物':d?'保底双份，命中再加产':'低耗，带走一份基础矿'}</small>`,d?'teal':'',cost>oil?'disabled':'')}).join('')}</div>`,btn('cart','查看矿车')+btn('tank',oil<fee?'回井免费补油':'补给站'))
 }
 function dig(i,deep){if(taken(i))return;let cost=2+costs()+2*deep;if(read('oil')<cost)return tank()
  if(!deep)return extract(i,0,0)
  box('strike','矿工手艺　／　精采',items[i].title,`<div class="mStrikeArt">${artM(items[i].k,170,148)}<div class="mMarks"></div></div><div class="mTrack"><i></i><b></b></div><p class="mFollow">在指针经过金色矿缝时敲击。共三次机会。</p>`,btn('finish','按当前成绩装车')+btn('swing','敲击　空格','teal'))
  hit={i,beats:0,perfect:0,t:performance.now(),el:menu.querySelector('.mTrack b'),done:0};aim()
 }
 function aim(){let h=hit;h.radius=12+getTool(2)*2;h.center=23+54*ran();h.t=performance.now();menu.querySelector('.mTrack i').style.cssText=`left:${h.center-h.radius}%;width:${h.radius*2}%`;menu.querySelector('.mMarks').innerHTML=Array.from({length:3},(_,i)=>`<i class="${i<h.beats?(h.done>>i&1?'mGood':'mMiss'):''}"></i>`).join('')}
 function needle(t){let q=(t-hit.t)/(1050-hit.beats*110);return (1-Math.abs(q%2-1))*100}
 function strike(t){if(!hit)return;let h=hit;if(t-h.t<95)return;let ok=Math.abs(needle(t)-h.center)<=h.radius;if(ok){h.done|=1<<h.beats;h.perfect++}tone(ok?11+h.beats*3:-9,.35);h.beats++;if(h.beats===3)return extract(h.i,1,h.perfect)
  menu.querySelector('.mFollow').textContent=(ok?'正中矿缝！':'擦过了，下一次慢一点。')+'　还有 '+(3-h.beats)+' 次';menu.querySelector('.mStrikeArt').animate([{transform:'rotate(-6deg)'},{transform:'rotate(4deg)'},{transform:'rotate(0deg)'}],{duration:270});aim()}
 function extract(i,deep,wins){let k=items[i].k,cost=2+costs()+2*deep;if(taken(i)||read('oil')<cost)return close();hit=null;put('dug',read('dug')|1<<i);put('found',read('found')|1<<k);add('oil',-cost);add('total');add('load',1+2*deep+(grade()===1)+(read('side')===2))
  let mult=1+deep,bonus=(sk('lv1')===3)+(buff6(0)>=3),gainM=k===0?[3*mult+wins+bonus,0,0]:k===1?[mult,2*mult+wins+bonus,0]:[0,mult+Math.floor(wins/2)+bonus,mult+(wins===3)]
  if(read('side')===1)gainM[0]+=2;if(read('side')===2)gainM[1]++
  let goods=[];cargo().forEach(([key,type],j)=>{add(key,gainM[j]);if(gainM[j])goods.push(mats[type]+' +'+gainM[j])});let tipped=read('load')>maxLoad()
  if(tipped){cargo().forEach(([key])=>put(key,Math.ceil(read(key)/2)));put('load',0);add('tips')}
  let extra=read('total')===1||wins===3;if(wins===3)add('perfect');pay(0,3+wins,extra?1:0);paintNodes();close();hint((tipped?'超载翻车，保住了 '+bag():goods.join('　')+'　已装车')+(extra?'　矿区印记 +1':''));tone(tipped?-10:14,.45)
  let a=items[i];for(let n=0;n<12;n++){let d=document.createElement('i');d.className='mShard';d.style.cssText=`left:${a.x}px;top:${a.y-16}px;background:${color[k]}`;field.appendChild(d);let dx=ran()*145-72;d.animate([{transform:'translate(0,0)'},{transform:`translate(${dx*.5}px,${-20-ran()*65}px) rotate(120deg)`},{transform:`translate(${dx}px,20px) rotate(240deg)`,opacity:0}],{duration:480+ran()*240}).onfinish=()=>d.remove()}
 }
 function ship(){let s=bag();if(!cargo().some(a=>a[2]))return false;cargo().forEach(([key,type,n])=>{if(n)lootMaterial(type,n);put(key,0)});put('load',0);add('trips');save();hud();return s}
 function cart(){let any=cargo().some(a=>a[2]);box('cart','货运支线　／　装卸站','矿车与庄园仓库',`<div class="mOre">${artM(3,155,128)}<div><p>${bag()}</p><small>载压 ${read('load')} / ${maxLoad()}。超过上限会损失约一半车货。运回后载压清零，留在原地。</small></div></div><div class="mNote">庄园现有　${[1,2,4].map(i=>mats[i]+' '+V().mat[i]).join('　')}</div>`,btn('close','先不卸货')+btn('send','免费运回庄园','teal',any?'':'disabled'))}
 function tank(){box('tank','升降井　／　矿班服务','灯油补给',`<div class="mOre">${artM(7,130,130)}<div><p>灯油 ${read('oil')} / ${maxOil()}</p><small>回井可免费加满灯油并卸货，矿脉与门锁进度保留。也可花 12 币在原地补满。</small></div></div><div class="mNote">矿车　${bag()}　·　余额 ${S.gold} 币</div>`,btn('rebuy','原地补油 · 12 币','',S.gold>=12&&read('oil')<maxOil()?'':'disabled')+btn('refuel','免费回井补给','teal'))}
 const price=i=>{let v=getTool(i);return [35+30*v,4+3*v,1+v]}
 function bench(){box('bench','阿砾的铁匠台　／　永久改装','矿班工具',`<div class="mNote">仓库　${S.gold} 币　·　石料 ${V().mat[1]}　·　晶石 ${V().mat[2]}</div>`+tools.map(([name,desc,k],i)=>{let [gold,s,g]=price(i),v=getTool(i);return `<div class="mLine">${artM(k,74,74)}<div><b>${name}　${'◆'.repeat(v)+'◇'.repeat(3-v)}</b><small>${desc}</small><small>${v===3?'已完成全部改装':`${gold} 币　石料 ${s}　晶石 ${g}`}</small></div>${btn('upgrade'+i,v<3?'改装':'满级','teal',v<3?'':'disabled')}</div>`}).join('')+`<small>矿区建设 ${buff6(0)} 级　·　依次增加灯油 2、载压上限 2、主矿产量 1</small>`,btn('cart','卸下车货')+btn('close','回矿洞','teal'))}
 function upgrade(i){if(getTool(i)>=3)return;let [gold,s,g]=price(i);if(S.gold<gold||V().mat[1]<s||V().mat[2]<g)return hint('仓库里的材料或松果币不足，先把车货运回来吧。');V().mat[1]-=s;V().mat[2]-=g;add('u'+i);if(i===0)add('oil',2);pay(-gold,7);heads();bench();hint(tools[i][0]+' 已改装');ding()}
 function guild(){let q=read('job'),i=q%3,type=[1,2,4][i],n=[6,4,2][i]+Math.min(4,Math.floor(q/3));box('guild','矿工阿砾　／　第 '+(q+1)+' 张货单',['修补井架','擦亮信号灯','给汽笛调音'][i],`<div class="mOre">${artM(4,144,157)}<div><p>${['“东西线的旧木轨又翘起来了，能帮我运点石料吗？”','“爷爷说，暗河上的灯亮起来，钟楼那边就能看到晚班车了。”','“给汽笛加点星砂，远处的小鸟就能听见我的问候了。”'][i]}</p><small>庄园仓库　${mats[type]} ${V().mat[type]} / ${n}</small></div></div><div class="mNote">货款 ${65+10*n} 币　·　经验 +12　·　矿区印记 +1</div>`,btn('guide','矿工手册')+btn('cart','运回车货')+btn('order','交付'+mats[type]+' × '+n,'teal'))}
 function order(){let i=read('job')%3,type=[1,2,4][i],n=[6,4,2][i]+Math.min(4,Math.floor(read('job')/3));if(V().mat[type]<n)return hint('仓库货物不足，先卸货或再采一点。');V().mat[type]-=n;add('job');pay(65+10*n,12,1);close();ding();hint('货单已签收　+'+(65+10*n)+' 币　矿区印记 +1')}
 function chest(){if(read('chest'))return;if(found()<3)return box('chest','封存的旧邮箱','还缺 '+(3-found())+' 色矿光',`<div class="mOre">${artM(6,146,142)}<div><p>采集本层三种颜色的矿石，邮箱里的旧物就会显影。</p><small>还缺　${ore.filter((n,i)=>!(read('found')&1<<i)).join('、')}</small></div></div>`,btn('close','继续勘探','teal'))
  let g=grade(),fresh=!(read('collection')&1<<g);put('chest');put('collection',read('collection')|1<<g);let all=read('collection')===63&&fresh;pay(all?320:45,12,1);if(g===2){lootMaterial(4,1);save()}paintNodes();heads();ding();box('chest',fresh?'新藏品　／　地下晚班车':'又一封旧信',archive[g][0],`<div class="mOre">${artM(6,153,150)}<div><p>“${archive[g][1]}”</p><small>${all?'集齐六件遗物，找到了阿砾爷爷的旧路线！':'已将这页往事夹入矿记。'}</small></div></div><div class="mNote">${all?320:45} 币　·　矿区印记 +1${g===2?'　·　星砂 +1':''}</div>`,btn('book','翻开矿记')+btn('close','收好','teal'))}
 function book(i=grade()){
  let owned=read('collection')&1<<i;box('book','矿工手记　／　地下晚班车','矿洞里的六件往事',`<div class="mAlbum">${archive.map(([name],j)=>`<button class="${i===j?'sel':''}" data-m6="entry${j}"><span>${artM(read('collection')&1<<j?[3,5,2,7,6,8][j]:6,66,66)}</span><small>${j+1} 层</small></button>`).join('')}</div><div class="mNote"><b>${sites[i]}　·　${owned?archive[i][0]:'未收到的信'}</b><p>${owned?archive[i][1]:'采齐这一层的三种矿脉，再查看右下角的旧邮箱。'}</p></div><small>支线 ${count(trailMask()&63)}/6　·　累计开采 ${read('total')} 次　·　完美精采 ${read('perfect')} 次　·　发车 ${read('trips')} 次　·　印记 ${rank6(0)} 枚</small>`,btn('guide','查看手册')+btn('close','收起','teal'),true)
 }
 function guide(){box('guide','阿砾的随身手册','在岩层里找回声',`<div class="mLine">${artM(0,84,78)}<div><b>先采${need()}色矿石</b><small>点发光的矿石走过去，浅采省油，精采瞄准矿缝。也可用方向键或 WASD 行走，E 互动。</small></div></div><div class="mLine">${artM(5,84,78)}<div><b>转动黄铜锁，接通下层</b><small>每只转盘的指针都要朝上。连动齿轮会带动右边一只。遇到困难请阿砾出手。</small></div></div><div class="mLine">${artM(6,84,78)}<div><b>每层都有一封旧信</b><small>集齐三种矿光即可开箱。第六层后重新发车，下一趟的矿脉和回声锁都会改变。</small></div></div><small>离开会保存进度。车货运回后可用于家园建设和改装。回井可免费补油。</small>`,btn('book','矿记')+btn('close','继续探索','teal'))}
 // 每个齿轮有四个停位。单向传动构成三角系统，从左到右总有解。
 function gears(){let n=grade()>=3?4:3,raw=read('lock')-1;if(raw<0){raw=1+Math.floor(ran()*(4**n-1));put('lock',raw+1);save()}return Array.from({length:n},(_,i)=>(raw>>(2*i))&3)}
 function turn(i){let a=gears();if(i<0||i>=a.length||gated()||found()<need())return;a[i]=(a[i]+1)%4;if(i<a.length-1&&grade()>=1)a[i+1]=(a[i+1]+(grade()===5?3:1))%4;put('lock',1+a.reduce((sum,v,k)=>sum+(v<<(2*k)),0));add('turns');tone(3+i*3,.25);save();if(!a.some(Boolean))return unlock();lock()}
 function lock(){if(gated())return paths();if(found()<need())return box('sealed','回声锁　／　等待矿光','尚缺 '+(need()-found())+' 色回声',`<div class="mOre">${artM(5,146)}<div><p>${needText()}。浅采与精采都能点亮锁芯。</p><small>可寻找　${ore.filter((n,i)=>!(read('found')&1<<i)).join('、')}</small></div></div>`,btn('close','继续找矿','teal'))
  let a=gears();box('lock','第 '+(grade()+1)+' 层　／　铜齿门','把所有指针转向上方',`<p>${grade()===0?'点圆盘，让指针顺时针转四分之一圈。':`每次顺时针转一格，右邻${grade()===5?'逆向':'同向'}转一格。试着从左往右。`}</p><div class="mLocks">${a.map((v,i)=>`<button data-m6="gear${i}" aria-label="转动第 ${i+1} 只齿轮" class="mCog ${v?'':'mLit'}"><i></i><span style="transform:rotate(${90*v}deg)">${artM(5,112)}<u></u></span></button>`).join('')}</div><small>${a.filter(v=>!v).length} / ${a.length} 只对准　·　本层已转 ${read('turns')} 次</small>`,btn('help','阿砾帮转一步')+btn('close','稍后再来','teal'),true)
 }
 function unlock(){put('open');let g=grade(),n=g===5?3:1;pay(g===5?145:25,14,n);ding();heads();paintNodes();paths(true)}
 function paths(fresh=false){let g=grade();box('paths',fresh?'黄铜门已打开　／　矿区印记 +'+(g===5?3:1):'黄铜门已打开　／　前方有两条岔路',g===5?'晚班车再度发车':'下一站 · '+sites[(g+1)%6],`<p>${g===5?'阿砾摇响车铃，满载的邮车驶向地表。下一趟会出现新矿脉。':'选择下一层的岔路。出发前自动卸货、补满灯油。'}</p><div class="mWays">${btn('route1',artM(0,96,76)+'<b>石灰支巷</b><small>每次开采多得 2 石料</small>')}${btn('route2',artM(2,96,76)+'<b>暮晶支巷</b><small>多得 1 晶石，载压也多 1</small>','teal')}</div><small>${read('chest')?'本层旧邮箱已开启。':'本层旧邮箱尚未开启。离开后可在下一趟回访。'}</small>`,btn('close','留下继续探索'))}
 function next(i){if(!gated())return;ship();put('side',i);add('floor');put('oil',maxOil());if(!grade()){put('trailMask',0);for(let k=0;k<7;k++)setB(k,0)}for(let k of ['dug','found','open','chest','x','y','lock','turns'])put(k,0);place();root.querySelector('.mScenery').animate([{opacity:0},{opacity:1}],{duration:650});hint('抵达'+sites[grade()]+'　·　'+['','石灰支巷','暮晶支巷'][i]);tone(-5,.65)}
 function command(cmd){let n=+cmd.slice(-1)
  if(cmd.startsWith('walk'))return approach(n);if(cmd.startsWith('use'))return interact(n);if(cmd.startsWith('dig'))return dig(+cmd[3],n);if(cmd.startsWith('gear'))return turn(n);if(cmd.startsWith('route'))return next(n);if(cmd.startsWith('upgrade'))return upgrade(n);if(cmd.startsWith('entry'))return book(n)
  if(cmd.startsWith('ride'))return ride(n);switch(cmd){case 'rail':return rail();case 'return':return ride(-1);case 'close':return close();case 'back':return hide();case 'map':return region6(0);case 'tank':return tank();case 'cart':return cart();case 'guide':return guide();case 'book':return book();case 'bench':return bench();case 'order':return order();case 'help':return turn(gears().findIndex(Boolean));case 'swing':return strike(performance.now());case 'finish':if(hit)return extract(hit.i,1,hit.perfect);break
   case 'send':{let v=ship();close();if(v)hint('运抵庄园　'+v);return}
   case 'refuel':ship();px=263;py=327;put('oil',maxOil());close();hint('升降井已补满灯油，车货已送回庄园。');return
   case 'rebuy':if(S.gold>=12&&read('oil')<maxOil()){put('oil',maxOil());pay(-12,0);close();hint('灯油已补满')}return
  }
 }
 return {open}
})()
