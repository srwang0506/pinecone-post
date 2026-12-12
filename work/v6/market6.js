// 河畔夜市。货物上架时从仓库转入摊位，撤下时原数退回。
const market6=(()=>{
 const num=k=>Math.max(0,floor(nflag('mk6'+k))),put=(k,v)=>flag('mk6'+k,Math.max(0,floor(v))),inc=(k,v=1)=>put(k,num(k)+v)
 const ids=crops.map((_,i)=>i),price=k=>cropPrice(gid(k)),count=k=>Math.max(0,qty(gid(k))||0),title=k=>crops[k][0],fruit=(k,w)=>sprite(k+12,w,w)
 const folk=[
  [11,'田田',[0,1,4,6],'新摘的，带点泥也没关系。',128,3],
  [5,'晚安',[3,8,10,11],'我想挑几株做床头的香囊。',155,1],
  [8,'奶糖',[1,4,6,9],'要给牧场的伙伴准备明早的点心。',138,3],
  [1,'船长豆沙',[2,5,7,11],'明早出航，带点新鲜的上船。',153,2],
  [4,'阿雪',[2,3,5,10],'我要把这份礼物带回雪山。',161,1],
  [13,'松伯',[0,4,6,9],'收工了！给徒弟们捎些宵夜。',132,4],
  [6,'柚子',[2,5,7,8],'想试着给摊上的果汁换个配方。',145,2],
  [0,'阿榛',[0,3,8,10],'还要过两座桥，得在熄灯前送到。',149,2]
 ]
 const portrait=(i,w)=>stamp5(neighbour5(folk[i][0]),w,w*1.08)
 const sales=()=>nflag('marketSales'),lv=()=>Math.min(3,num('lv')),size=()=>Math.min(5,3+lv()),cap=()=>[4,7,10,16][lv()]
 const rank=['初摆小摊','花灯小铺','锦鲤货栈','星河名铺'],costs=[95,320,660],need=[2,7,16]
 const row=i=>({i,k:num('kind'+i),n:num('qty'+i),ask:num('ask'+i)})
 const shelf=()=>Array.from({length:size()},(_,i)=>row(i)),stock=()=>shelf().filter(a=>a.n>0)
 const active=()=>num('guest')-1,hot=()=>Math.floor((dayID()+num('turn'))%12),tag=i=>categories[i],cat=k=>floor(k/12)
 const button=(a,s,c='',v=0)=>'<button type="button" class="'+c+'" data-mk="'+a+'" data-value="'+v+'">'+s+'</button>'
 function open(){
  airScreen(5,'<div class="mkSky"></div><div class="mkStreet"></div><div class="mkCrowd"></div><div class="mkBar"></div><div class="mkVisitor"></div><div class="mkStall"></div><div class="mkNav"></div><div class="mkModal"></div><div class="mkNotice" role="status"></div>','mkNight bg5')
  let root=document.querySelector('.mkNight'),el=x=>root.querySelector('.mk'+x),clean=cleanup,waitTimer,noticeTimer,mode='',slot=0,group=-1,chosen=-1,amount=1,ask=0,page=0,offer=0,exited=false
  root.style.removeProperty('background-image')
  let say=s=>{clearTimeout(noticeTimer);el('Notice').textContent=s;el('Notice').classList.add('on');noticeTimer=setTimeout(()=>el('Notice')?.classList.remove('on'),2700)}
  function art(k,x,y,h,more=''){
   let [,sx,sy,w,b]=img(k),d=h*w/b
   return '<i class="mkScenery '+more+'" style="left:'+x+'px;bottom:'+y+'px;width:'+d+'px;height:'+h+'px;'+cssSprite(k)+'"></i>'
  }
  function street(){
   let s='<svg class="mkWire" width="1200" height="190"><path d="M-10 43 Q280 205 605 81 Q916 205 1210 43" fill="none" stroke="#592c38" stroke-width="5"/></svg>'
   for(let j=0;j<25;j++){
    let t=j%12/12;if(j>=12)t=1-t
    let y=43*(1-t)**2+410*(1-t)*t+81*t*t
    s+='<i class="mkLantern" style="left:'+(j*50-7)+'px;top:'+(y-1)+'px;animation-delay:-'+(j*.37)+'s"></i>'
   }
   for(let j=0;j<48;j++)s+='<i class="mkFire" style="left:'+noise(41,j)*1200+'px;bottom:'+(258+341*noise(j,33))+'px;animation-delay:-'+(j*.47)+'s"></i>'
   el('Sky').innerHTML=s
   el('Street').innerHTML=art(34,9,273,236)+art(34,934,267,239,'flip')+art(30,229,255,164)+art(30,885,252,164)+art(27,-27,217,106)+art(29,1060,211,104)+art(30,-49,74,290)+art(30,1105,72,290)
   el('Crowd').innerHTML=Array.from({length:9},(_,i)=>'<div class="mkWalker '+(i%2?'mkBack':'')+'" style="bottom:'+(304+(i*73)%76)+'px;animation-duration:'+(21+i%4*3)+'s;animation-delay:-'+(i*6.7+1)+'s">'+portrait(i%8,78+i%4*10)+'</div>').join('')
  }
  function paint(){
   let open=num('open'),a=stock()
   el('Bar').innerHTML='<div>'+stamp5(30,52,50)+'<span><b>河畔夜市</b><small>'+rank[lv()]+'　·　'+sales()+' 位顾客</small></span></div><div>'+stamp5(31,28,28)+S.gold+'　营业额 '+num('income')+'</div>'+button('orders','采购单 '+(num('contract')?'◆':''),'mkDark')+button('upgrade','扩建摊位','mkDark')+button('help','玩法','mkDark')+button('exit','返回原野','mkDark')
   let stand=shelf().map(q=>button('edit',q.n?fruit(q.k,87)+'<em>× '+q.n+'</em><strong>'+title(q.k)+'</strong><span>'+q.ask+' 币 / 份</span>':'<i class="mkMore">＋</i><strong>空货位</strong><span>挑选收成</span>','mkSlot'+(q.n?' filled':'')+(active()>=0&&num('slot')===q.i?' target':''),q.i)).join('')
   el('Stall').innerHTML='<div class="mkAwning"></div><div class="mkShelves">'+stand+'</div>'
   el('Stall').dataset.lv=lv()
   let k=num('contract')-1
   el('Nav').innerHTML='<div><b>本轮热卖　'+tag(hot())+'</b><small>'+(k>=0?'订单　'+title(k)+' '+num('done')+' / '+num('goal')+' 份':'成交三次换一轮，热卖品愿付更多')+'</small></div>'+button('all','一键补货')+button('report','账本')+button('toggle',open?'暂停营业':'点灯开张',open?'':'mkGold')
  }
  function announce(){
   if(active()>=0)return meeting()
   let on=num('open'),empty=!stock().length
   el('Visitor').innerHTML='<div class="mkHost">'+stamp5(0,137,166)+'</div><div class="mkWelcome"><strong>'+(on?'花灯已亮，客人正在路上':empty?'今晚想卖点什么？':'陈列好了，等你点灯')+'</strong><p>'+(empty?'点空货位挑货定价，或一键摆出仓库余货。':on?'过路的居民会挑选自己喜欢的作物。':'售出后直接收款。没卖完的随时能撤回仓库。')+'</p></div>'
   queue()
  }
  function queue(){
   clearTimeout(waitTimer)
   if(exited||mode||!num('open')||active()>=0||!stock().length)return
   waitTimer=setTimeout(arrive,Math.max(850,2550-lv()*380))
  }
  function arrive(){
   if(mode||exited||!num('open')||active()>=0)return
   let choices=stock();if(!choices.length)return
   let id=num('visits'),g=(id*5+floor(id/8)*2)%folk.length,person=folk[g]
   inc('visits')
   let scores=choices.map(a=>{
    let preferred=person[2].includes(cat(a.k)),popular=hot()===cat(a.k),friend=Math.min(9,num('fan'+g)*2)
    let max=Math.max(1,round(price(a.k)*(person[4]+(preferred?16:0)+(popular?21:0)+friend+lv()*3+noise(a.k,id)*9)/100))
    return {a,max,weight:(preferred?.61:0)+(popular?.31:0)+noise(id,a.k)*.27+(num('contract')===a.k+1?.36:0)-a.ask/max}
   }).sort((x,y)=>y.weight-x.weight)
   let {a,max}=scores[0],n=Math.min(a.n,person[5],1+floor(noise(id,45)*person[5]))
   put('guest',g+1);put('slot',a.i);put('n',n);put('max',max);put('round',0)
   put('bid',Math.max(1,Math.min(a.ask,round(max*(.76+noise(id,59)*.14)))))
   save();tone(14,.13);paint();meeting(true)
  }
  function meeting(walk=false){
   let g=active(),q=row(num('slot')),bid=num('bid'),n=num('n'),r=num('round'),b=folk[g],wish=b[2].includes(cat(q.k))
   if(!q.n||q.n<n){clearGuest();return announce()}
   offer=q.ask
   let line=r===0?b[3]:r===1?'再高就要动用回家的车费啦。':'这是我最后一次出价啦。'
   el('Visitor').innerHTML='<div class="mkGuest '+(walk?'walk':'')+'">'+portrait(g,151)+'<strong>'+b[1]+'</strong></div><div class="mkChat"><div class="mkTerms"><b>'+title(q.k)+' × '+n+'</b><small>标价 '+q.ask+'　·　出价 '+bid+' 币 / 份　'+(wish?'偏爱此类':'')+'</small></div><p>'+line+'</p><div>'+button('pass','婉拒')+(r<2&&bid<q.ask?button('haggle','还价'):'')+button('deal','成交　+'+n*bid+' 币','mkGold')+'</div></div>'
  }
  function clearGuest(){put('guest',0);put('round',0)}
  function finish(ok){
   let g=active();if(g<0)return
   let q=row(num('slot')),n=num('n'),k=q.k,total=num('bid')*n,bonus=0
   if(ok){
    if(q.n<n||n<=0)return
    put('qty'+q.i,q.n-n);flag('marketSales',nflag('marketSales')+1);notice6('market');inc('fan'+g);inc('sold',n)
    if(sales()%3===0)inc('turn')
    if(num('contract')===k+1){
     inc('done',n)
     if(num('done')>=num('goal')){bonus=num('prize');inc('orders');put('contract',0);inc('batch')}
    }
    inc('income',total+bonus);V().sale+=total+bonus
    put('lastK',k+1);put('lastN',n);put('lastGuest',g);put('lastPay',total+bonus)
   }else inc('miss')
   clearGuest();if(!stock().length)put('open',0)
   mode='';el('Modal').innerHTML=''
   if(ok){gain(total+bonus,3+n+(bonus?8:0));spark()}
   else save()
   say(ok?folk[g][1]+' 带走了'+title(k)+' × '+n+'，收入 '+total+' 币'+(bonus?'，订单奖励 '+bonus+' 币':''):folk[g][1]+' 去逛别的摊位了。')
   paint();announce()
  }
  function spark(){
   for(let j=0;j<9;j++){
    let c=document.createElement('div');c.className='mkCoin'
    c.innerHTML=stamp5(31,33,30);c.style.cssText='left:'+(453+j*37)+'px;top:'+(396+j%3*17)+'px;animation-delay:'+j*.04+'s'
    c.onanimationend=()=>c.remove();root.appendChild(c)
   }
  }
  function talk(){
   let bid=num('bid'),q=row(num('slot')),g=active()
   popup('haggle','和'+folk[g][1]+'商量价钱','<div class="mkNeg">'+portrait(g,138)+'<div><b>'+title(q.k)+' × '+num('n')+'　·　原价 '+q.ask+' 币</b><p>对方愿付每份 '+bid+' 币，可再还价 '+(2-num('round'))+' 次。</p><p>报价比对方预算高出两成，对方就会离开。</p></div></div>'+stepper('counter',offer+' 币 / 份')+'<footer>'+button('take','接受原出价')+button('send','报出 '+num('n')*offer+' 币','mkGold')+'</footer>')
  }
  function negotiate(){
   let max=num('max'),bid=num('bid')
   if(offer>max*1.2)return finish(false)
   if(offer<=max){put('bid',offer);return finish(true)}
   inc('round');put('bid',Math.min(max,bid+Math.ceil((max-bid)*.65)))
   save();close();meeting()
  }
  function popup(m,t,body){
   mode=m;clearTimeout(waitTimer);el('Notice').classList.remove('on')
   el('Modal').innerHTML='<section role="dialog" aria-label="'+t+'" class="mkSheet mk'+m+'"><header><h2>'+t+'</h2>'+button('close','×','mkX')+'</header>'+body+'</section>'
  }
  function close(){mode='';el('Modal').innerHTML='';queue()}
  function stepper(k,val){
   return '<div class="mkStep">'+button(k,'−','',-1)+'<b>'+val+'</b>'+button(k,'＋','',1)+'</div>'
  }
  function ready(i){
   if(active()>=0&&num('slot')===i)return say('先和顾客谈完这笔生意，再调整这个货位。')
   slot=i;let q=row(i)
   chosen=q.n?q.k:ids.find(k=>count(k)>0)??-1;amount=q.n||1;ask=q.n?q.ask:chosen<0?0:round(price(chosen)*1.3);group=-1;page=0;edit()
  }
  function available(k){let q=row(slot);return count(k)+(q.k===k?q.n:0)}
  function edit(){
   let q=row(slot),keys=ids.filter(k=>group<0?available(k)>0:cat(k)===group)
   let pages=Math.max(1,Math.ceil(keys.length/12)),k=chosen
   let filter=[-1,...categories.map((_,j)=>j)].map(t=>button('group',t===-1?'有货':tag(t),group===t?'picked':'',t)).join('')
   let list=keys.slice(page*12,page*12+12).map(j=>button('pick',fruit(j,58)+'<span>'+title(j)+'<small>可用 '+available(j)+'</small></span>',(k===j?'picked ':'')+(!available(j)?'none':''),j)).join('')
   let detail=k>=0?'<div class="mkProduct">'+fruit(k,80)+'<div><b>'+title(k)+'</b><small>参考价 '+price(k)+' 币 / 份</small></div></div><label>上架数量　·　上限 '+Math.min(cap(),available(k))+'</label>'+stepper('num',amount+' 份')+'<label>单价　·　'+round(ask/price(k)*100)+'%</label>'+stepper('ask',ask+' 币')+'<div class="mkPcts">'+[100,125,150,180].map(n=>button('pct',n+'%','',n)).join('')+'</div>':'<p>先回农场收获作物，再来摆摊吧。</p>'
   popup('edit','货位 '+(slot+1)+'　·　挑选收成','<div class="mkFilters">'+filter+'</div><div class="mkBody"><div class="mkStock"><div class="mkPick">'+(list||'<p>暂无可用收成。</p>')+'</div>'+(pages>1?'<footer>'+button('page','上一页','',-1)+(page+1)+' / '+pages+button('page','下一页','',1)+'</footer>':'')+'</div><div class="mkSet">'+detail+'<footer>'+(q.n?button('remove','撤下'):'')+(k>=0?button('put',q.n?'调整陈列':'确认上架','mkGold'):'')+'</footer></div></div>')
  }
  function transfer(i,k,n,unit){
   let q=row(i)
   if(q.n)change(gid(q.k),q.n)
   if(n)change(gid(k),-n)
   put('kind'+i,k);put('qty'+i,n);put('ask'+i,unit)
  }
  function commit(remove=false){
   if(active()>=0&&num('slot')===slot)return
   if(!remove&&(chosen<0||amount>available(chosen)||amount>cap()||amount<=0))return say('仓库余量不足。')
   transfer(slot,remove?0:chosen,remove?0:amount,remove?0:ask)
   if(!stock().length)put('open',0)
   save();close();paint();announce();say(remove?'已退回仓库。':'陈列更新，货物已从仓库转入摊位。')
  }
  function fill(){
   let moved=0
   for(let q of shelf()){
    if(active()>=0&&num('slot')===q.i)continue
    let k=q.n?q.k:ids.filter(j=>count(j)&&!stock().some(a=>a.k===j)).sort((a,b)=>(Number(cat(b)===hot())-Number(cat(a)===hot()))||count(b)-count(a))[0]
    if(k==null)continue
    let n=Math.min(cap()-q.n,count(k))
    if(n){transfer(q.i,k,q.n+n,q.n?q.ask:round(price(k)*1.26));moved+=n}
   }
   if(!moved)return say('没有可补的货。先回农场收获，或点货位手动调整。')
   save();paint();announce();say('已补货 '+moved+' 份，空位按参考价的 126% 标价。')
  }
  function book(){
   let k=num('lastK')-1
   popup('book','摊主账本','<div class="mkStats"><b>成交 '+sales()+' 笔</b><b>售出 '+num('sold')+' 份</b><b>采购单 '+num('orders')+' 张</b><b>营业额 '+num('income')+'</b></div><p>'+(k>=0?'上笔　'+folk[num('lastGuest')][1]+' 买走 '+title(k)+' × '+num('lastN')+'，入账 '+num('lastPay')+' 币。':'点灯开张后，第一笔交易会记在这里。')+'</p><div class="mkPeople">'+folk.map((b,i)=>'<div>'+portrait(i,58)+'<div><b>'+b[1]+'　'+num('fan'+i)+' 次</b><small>'+b[2].map(tag).join('、')+'</small></div></div>').join('')+'</div><p>熟客每次回访预算提高 2%，上限 9%。已婉拒或流失 '+num('miss')+' 位顾客。</p>')
  }
  function upgrade(){
   let l=lv()
   popup('upgrade','扩建摊位　·　'+rank[l],'<div class="mkNeg">'+stamp5(29,155,159)+'<div><b>当前 '+size()+' 个货位，每位可摆 '+cap()+' 份。</b><p>'+(l===3?'已完成全部扩建！':rank[l+1]+'　·　'+Math.min(5,4+l)+' 个货位，每位可摆 '+[7,10,16][l]+' 份。<br>客人更快到来，预算再提高 3%。')+'</p><p>'+(l===3?'下一步可以挑战更多采购单。':'已服务 '+sales()+' / '+need[l]+' 位　·　持有 '+S.gold+' 币')+'</p></div></div><footer>'+button('close','回摊位')+(l<3?button('raise','支付 '+costs[l]+' 币扩建','mkGold'):'')+'</footer>')
  }
  function options(){
   let k=num('batch'),set=[...new Set([...stock().map(a=>a.k),...ids.filter(count),k%12,12+(k*17)%108,132+k%12,1,2])]
   return set.slice(0,3).map((j,i)=>({k:j,n:i+2,p:round(price(j)*(i+2)*.64)+14}))
  }
  function orders(){
   let k=num('contract')-1
   popup('orders','夜市采购单　·　已完成 '+num('orders')+' 张',k>=0?'<div class="mkNeg">'+fruit(k,139)+'<div><b>'+title(k)+'　'+num('done')+' / '+num('goal')+' 份</b><p>额外奖励 '+num('prize')+' 币。售出指定作物即可完成。</p><p>采购单不限时，放弃后进度清零。</p></div></div><footer>'+button('drop','放弃订单')+button('close','回去经营','mkGold')+'</footer>':'<p>选一张接单。之后卖出的作物自动计数，达标时额外发放奖励。</p><div class="mkStats">'+options().map((a,i)=>button('accept',fruit(a.k,97)+'<b>'+title(a.k)+' × '+a.n+'</b><small>接单　+'+a.p+' 币</small>','mkContract',i)).join('')+'</div>')
  }
  function help(){
   popup('help','灯下摆摊指南','<div class="mkNeg">'+stamp5(9,133,153)+'<div><b>选货、定价、点灯</b><p>点货位可从 12 组收成中挑选，或一键补货。货物上架时移出仓库，撤下时归还。离开夜市会保留货位和正在洽谈的生意。</p><b>接住回头客</b><p>顾客喜欢的类别、热卖品和熟客关系都会提高预算。标价过高可能吓跑顾客。还价时可以少赚一点成交，也可以冒险坚持原价。</p><b>生意做大</b><p>采购单可赚额外收入。完成 2、7、16 笔交易后可以依次扩建。</p></div></div>')
  }
  function action(a,i){
   if(a==='exit')return hide()
   if(a==='close')return close()
   if(a==='report')return book()
   if(a==='help')return help()
   if(a==='toggle'){
    if(active()>=0)return say('请先完成或婉拒当前交易。')
    if(!stock().length)return ready(0)
    put('open',1-num('open'));save();paint();return announce()
   }
   if(a==='edit')return ready(i)
   if(a==='group'){group=i;page=0;return edit()}
   if(a==='page'){page=clamp(page+i,0,Math.max(0,Math.ceil(ids.filter(k=>available(k)>0).length/12)-1));return edit()}
   if(a==='pick'){
    if(!available(i))return say('仓库里没有'+title(i)+'。')
    chosen=i;amount=Math.min(available(i),cap());ask=round(price(i)*1.3);return edit()
   }
   if(a==='num'){amount=clamp(amount+i,1,Math.min(cap(),available(chosen)));return edit()}
   if(a==='ask'||a==='pct'){
    let v=price(chosen);ask=clamp(a==='pct'?round(v*i/100):ask+i,1,v*3);return edit()
   }
   if(a==='remove'||a==='put')return commit(a==='remove')
   if(a==='all')return fill()
   if(a==='pass'||a==='deal'||a==='take')return finish(a!=='pass')
   if(a==='haggle'){let v=row(num('slot')).ask;offer=Math.ceil((v+num('bid'))*.5);return talk()}
   if(a==='counter'){offer=clamp(offer+i,num('bid'),row(num('slot')).ask);return talk()}
   if(a==='send')return negotiate()
   if(a==='orders')return orders()
   if(a==='accept'){
    let q=options()[i];put('contract',q.k+1);put('goal',q.n);put('prize',q.p);put('done',0);save();close();paint();return say('已接下 '+title(q.k)+' × '+q.n+' 的采购单。')
   }
   if(a==='drop'){put('contract',0);inc('batch');save();paint();return orders()}
   if(a==='upgrade')return upgrade()
   if(a==='raise'){
    let l=lv()
    if(l>=3||sales()<need[l]||S.gold<costs[l])return say('还需成交 '+Math.max(0,need[l]-sales())+' 笔，缺少 '+Math.max(0,costs[l]-S.gold)+' 币。')
    put('lv',l+1);gain(-costs[l],8);close();paint();spark();say('已扩建为'+rank[l+1]+'！')
   }
  }
  root.addEventListener('click',e=>{
   let b=e.target.closest('[data-mk]')
   if(b)return action(b.dataset.mk,+b.dataset.value)
   if(e.target===el('Modal'))close()
  })
  function key(e){
   if(e.key!=='Escape')return
   e.preventDefault();e.stopImmediatePropagation();mode?close():hide()
  }
  addEventListener('keydown',key,true)
  cleanup=()=>{exited=true;clearTimeout(waitTimer);clearTimeout(noticeTimer);removeEventListener('keydown',key,true);if(clean)clean()}
  street();paint();announce()
 }
 return {open}
})()
