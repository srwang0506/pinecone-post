// 默契拍手 · 两人面对面玩五拍。对手的动作在按键出现前就存入存档。
const clap6=(()=>{
 const namesC=['阳光','雨滴','树叶'],verbs=['晒干雨滴','冲走树叶','遮住阳光']
 const hints=['抬头晃了晃，像要接住一束光。','轻轻往下蹲，像在躲屋檐的水。','身子左右摇，像风吹过了树梢。']
 const lines=[
  ['这一拍，猜猜我在看什么？','就让钟声替我们数拍吧。','嘘，鞋底也会打节拍。'],
  ['你抢到这一分啦！再试试看。','这一招我可记住了。','哎呀，下次得藏好一点。'],
  ['嘿，好像猜对你的心思了。','这次我快了一步。','等一下，我要换个节奏。'],
  ['连动作都一样！','又想到一块儿去了。','我们打了个一模一样的拍子。']
 ]
 const icons=[
  '<path d="M40 5V14M40 66V75M5 40H14M66 40H75M15 15L22 22M58 58L65 65M15 65L22 58M58 22L65 15" stroke="#d9621c" stroke-width="7"/><circle cx="40" cy="40" r="21" fill="#ffba32" stroke="#d9611d" stroke-width="4"/><path d="M27 35Q31 25 41 26" stroke="#fff5c9" fill="none" stroke-width="5"/>',
  '<path d="M40 6C31 23 16 33 16 49A24 24 0 1 0 64 49C64 34 46 19 40 6Z" fill="#5bcbe8" stroke="#206596" stroke-width="4"/><path d="M35 29Q22 44 27 53" stroke="white" fill="none" stroke-width="6"/>',
  '<path d="M18 60C1 24 51 20 66 8Q78 76 18 60Z" stroke="#296c48" fill="#80c646" stroke-width="4"/><path d="M9 72Q38 44 56 31M34 47L35 33M34 47L49 48" fill="none" stroke="#296c48" stroke-width="4"/><path d="M17 41Q22 31 37 27" fill="none" stroke="#e1ffaf" stroke-width="4"/>'
 ]
 const mark=(k,w=57)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 80 80" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
 const button=(key,label,id=0)=>'<button data-clap="'+key+'" data-move="'+id+'">'+label+'</button>'
 function open(i=3){
  if(!Number.isInteger(i)||!residents[i])i=3
  const name=residents[i][0]?.[2]||({2:'小茸',3:'站长橡果',9:'桃桃'})[i]||'小茸'
  const get=k=>Math.max(0,floor(nflag('cl6_'+i+'_'+k))),put=(k,v=0)=>flag('cl6_'+i+'_'+k,Math.max(0,floor(v))),inc=k=>put(k,get(k)+1)
  const heart=()=>friendOf6(i),plays=()=>nflag('clapPlays'+i),beat=k=>(k+2)%3
  const style=i%3,traits=['擅长记住你的惯用招','喜欢留心你上次的下一拍','偏爱突然换招']
  airScreen(0,'<div class="cpDeck"></div><div class="cpHeader"></div><div class="cpWords"></div><div class="cpSide cpLeft">'+stamp5(0,232,244)+'<b>我</b></div><div class="cpSide cpRight">'+stamp5(neighbour5(i),239,244)+'<b></b></div><div class="cpArena"></div><div class="cpButtons"></div><div class="cpSheet"></div>','cpGame bg0')
  const root=document.querySelector('.cpGame'),el=n=>root.querySelector('.cp'+n),clean=cleanup
  root.style.removeProperty('background-image')
  el('Right').querySelector('b').textContent=name
  let mode='',timer=0,info=false,ended=false
  // 每位居民只使用自己见过的招式，以及连续两招的历史计数。
  function decide(){
   if(get('move'))return
   let last=get('last')-1,total=get('seen'),max=0,guess=-1
   let scores=namesC.map((_,k)=>{
    let common=get('pick'+k)/(total||1),after=last<0?0:get('pair'+last+k)/Math.max(1,get('pick'+last))
    return common*(style===0?1.4:.82)+after*(style===1?1.6:.95)+(get('run')>=2&&k===last?.46:0)
   })
   scores.forEach((s,k)=>{if(s>max){max=s;guess=k}})
   let reads=guess>=0&&Math.random()<Math.min(.88,(style===2?.42:.65)+heart()*.012)
   let move=reads?beat(guess):floor(Math.random()*3)
   if(!reads&&style===2&&move===get('prev')-1)move=(move+1)%3
   let cue=Math.random()<Math.min(.91,.68+.015*heart())?move:(move+1+floor(Math.random()*2))%3
   put('move',move+1);put('cue',cue);put('guess',reads?guess+1:0);save()
  }
  function dots(){
   return Array.from({length:5},(_,j)=>{
    let jv=j<get('r')?get('state'+j):0
    return '<i class="cpDot cpD'+jv+'">'+(jv?['','胜','负','平'][jv]:j+1)+'</i>'
   }).join('')
  }
  function header(){
   el('Header').innerHTML='<div>'+stamp5(28,54,53)+'<span><strong>默契拍手</strong><small>'+name+'　·　好感 '+heart()+'</small></span></div><div class="cpTrack">'+dots()+'</div><div>'+button('help','玩法')+button('leave','回去聊天')+'</div>'
  }
  function hint(){
   let h=get('guess')-1,t=get('r'),state=get('state'+(t-1))
   if(h>=0){
    if(get('run')>=2&&get('last')===h+1)return '连着 '+get('run')+' 次'+namesC[h]+'，你会继续吗？'
    if(t===0&&plays())return '还记得上次吗？你爱用'+namesC[h]+'。'
    if(style===1&&get('last')&&get('pair'+(get('last')-1)+h)>0)return '上次你出完'+namesC[get('last')-1]+'，接的是'+namesC[h]+'吧？'
    return '这回我猜你会拍'+namesC[h]+'。'
   }
   return lines[t?state:0][(i+t+plays())%3]
  }
  function start(){
   mode='pick';decide();header()
   let cue=get('cue')
   el('Right').className='cpSide cpRight cpCue'+cue
   el('Left').className='cpSide cpLeft'
   el('Words').innerHTML='<b>'+hint()+'</b><small>'+hints[cue]+'</small>'
   el('Arena').innerHTML='<div class="cpScore"><b>'+get('won')+'　比　'+get('lost')+'</b><span>第 '+(get('r')+1)+' 拍　/　5</span></div><div class="cpRules">'+mark(0,37)+' › '+mark(1,37)+' › '+mark(2,37)+' › '+mark(0,37)+'</div>'
   el('Buttons').innerHTML=namesC.map((s,k)=>button('play',mark(k,72)+'<span><b>'+s+'　<kbd>'+(k+1)+'</kbd></b><small>'+verbs[k]+'</small></span>',k)).join('')
  }
  function play(k){
   if(mode!=='pick'||info||k<0||k>2)return
   mode='flip'
   const other=get('move')-1,win=k===other?3:k===beat(other)?1:2,last=get('last')-1,r=get('r')
   if(last>=0)inc('pair'+last+k)
   put('run',last===k?get('run')+1:1);put('last',k+1);inc('pick'+k);inc('seen');put('prev',other+1)
   put('state'+r,win);inc('r');if(win<3)inc(win===1?'won':'lost')
   put('move');put('guess');save()
   el('Right').className='cpSide cpRight cpJump';el('Left').className='cpSide cpLeft cpJump'
   el('Buttons').innerHTML='<div class="cpCount"><span>一</span><span>二</span><span>拍！</span></div>'
   tone(5,.13);tone(9,.15,.06,.25);tone(14,.21,.06,.51)
   timer=setTimeout(()=>{
    if(ended)return
    let clue=other===get('cue')?'刚才的动作露馅啦。':'刚才只是个假动作！'
    mode='result';header()
    el('Arena').innerHTML='<div class="cpDuel"><div>'+mark(k,74)+'<b>'+namesC[k]+'</b></div><div>'+mark(other,74)+'<b>'+namesC[other]+'</b></div></div>'
    el('Words').innerHTML='<b>'+['','你赢下这一拍！',name+' 拿下一分！','心有灵犀，平手！'][win]+'</b><small>'+(win===3?'这一拍双方都不计分。':verbs[win===1?k:other]+'。')+clue+'</small>'
    el('Buttons').innerHTML='<div class="cpNext"><b>当前比分　'+get('won')+' 比 '+get('lost')+'</b>'+button('next',r===4?'查看结果':'下一拍　↗')+'</div>'
    if(win===1){tone(19,.25);celebrate(15)}
    if(r===4)finish()
   },660)
  }
  function celebrate(n){
   for(let j=0;j<n;j++){
    let q=document.createElement('i');q.className='cpPaper';q.style.cssText='left:'+(100+Math.random()*980)+'px;--delay:'+Math.random()*.5+'s;--clr:'+['#ffb61f','#f46e65','#7ed7c3','#fff3b9'][j%4]
    q.onanimationend=()=>q.remove();root.appendChild(q)
   }
  }
  function finish(){
   if(get('r')!==5)return
   let won=get('won'),lost=get('lost'),win=won>lost,heartUp=win?2:1,pay=win?15:won===lost?10:6
   addHeart6(i,heartUp);flag('clapPlays'+i,plays()+1);notice6('clap',player,0,i)
   if(win)inc('wins')
   put('r');put('won');put('lost');put('move')
   gain(pay,win?3:1);mode='done'
   if(win)celebrate(38)
   el('Header').querySelector('small').textContent=name+'　·　好感 '+heart()
   el('Words').innerHTML='<b>'+won+' 比 '+lost+'　'+(win?'这一场你赢啦！':won===lost?'不分高下！':name+' 赢啦！')+'</b><small>'+['下一次，我会多留意你的开场。','你刚才的小动作，我记住了。','再来一次，这回换我先猜。'][style]+'</small>'
   el('Buttons').innerHTML='<div class="cpNext"><span><b>好感 +'+heartUp+'　松果币 +'+pay+'</b><small>一起玩过 '+plays()+' 场，你赢了 '+get('wins')+' 场</small></span>'+button('again','再来一场')+'</div>'
  }
  function help(){
   info=!info
   el('Sheet').innerHTML=!info?'':'<section><h2>五拍定胜负</h2><div class="cpRow">'+mark(0)+' 阳光晒干雨滴　'+mark(1)+' 雨滴冲走树叶　'+mark(2)+' 树叶遮住阳光</div><p>每拍点一种图案，或按 1、2、3。相同算平手，不计分。五拍后分高者获胜，玩完都有好感和松果币奖励。</p><p><b>'+name+'　·　'+traits[style]+'</b><br>对方在你按键前就想好出哪一招。抬头多半是阳光，下蹲可能是雨滴，左右晃可能是树叶。也要当心假动作。</p><p>你们越熟，对方越爱猜你的下一招，动作也越容易读懂。</p>'+button('help','继续拍手')+'</section>'
  }
  function leave(){hide();if(typeof resident==='function')resident(i)}
  function handle(k,id){
   if(k==='help')return help()
   if(info)return
   if(k==='leave')return leave()
   if(k==='play')return play(id)
   if((k==='again'&&mode==='done')||(k==='next'&&mode==='result'))start()
  }
  function key(e){
   if(e.metaKey||e.ctrlKey||!['1','2','3','Escape','Enter',' '].includes(e.key))return
   e.stopImmediatePropagation();e.preventDefault();if(e.repeat)return
   if(e.key==='Escape')return info?help():leave()
   if(info)return
   if(e.key==='Enter'||e.key===' '){if(mode==='result'||mode==='done')start();return}
   play(Number(e.key)-1)
  }
  root.addEventListener('click',e=>{let a=e.target.closest('[data-clap]');if(a)handle(a.dataset.clap,+a.dataset.move);else if(e.target===el('Sheet'))help()})
  addEventListener('keydown',key,true)
  cleanup=()=>{ended=true;clearTimeout(timer);removeEventListener('keydown',key,true);if(clean)clean()}
  if(get('r')===5){header();finish()}else start()
 }
 return {open}
})()
