// 星夜游园会。场景与三座摊位共用一个时钟，切出窗口时暂停。
const fair6=(()=>{
 const get=k=>floor(nflag('fair6'+k)),set=(k,v)=>flag('fair6'+k,Math.max(0,floor(v))),add=(k,n=1)=>set(k,get(k)+n)
 const titles=['月兔鼓队','捞星河灯','点亮花窗'],hosts=[12,14,13],colors=['#ff9276','#85e7db','#ffd773','#c2aff9','#ffc2de'],emblems=['初响','八拍连击','满月鼓手','小小渔夫','逐光人','流星猎手','星火','十六转','巧手匠人']
 const prizes=[['肥料',3,4,()=>L().fert+=3],['动物饲料',3,4,()=>L().feed+=3],['星砂',3,8,()=>V().mat[4]+=3],['晶石',3,10,()=>V().mat[2]+=3],['虹光花种',3,14,()=>S.seeds[11]+=3],['松果币',200,18,()=>S.gold+=200]]
 const medals=()=>emblems.filter((_,j)=>get('stamp'+j)).length,stars=n=>'★'.repeat(n)+'☆'.repeat(3-n)
 function open(){
  let btn=(a,t,c='')=>'<button type="button" data-fair="'+a+'" class="'+c+'">'+t+'</button>'
  airScreen(6,`<canvas width="1800" height="1050" id="fairWorld"></canvas><header><div class="fnBrand">${stamp5(35,54,57)}<div><b>星夜游园会</b><small id="fnBalance"></small></div></div><nav>${btn('album','夜游图鉴')}${btn('shop','奖券铺','gold')}${btn('exit','回原野')}</nav></header><div id="fnStalls"></div><footer id="fnFoot"></footer><div id="fnPane"></div><div id="fnToast"></div>`,'fn6')
  const cv=$('fairWorld'),root=cv.parentElement,g=cv.getContext('2d'),pane=$('fnPane'),stalls=$('fnStalls'),foot=$('fnFoot'),note=$('fnToast'),bg=paintImg(6),keys=new Set(),rnd=rng(7084)
  let booths=[pt(180,404),pt(592,463),pt(1022,412)],hero=pt(397,524),motion=null,stride=0,side=false,face=0,walking=false,age=0,last=performance.now(),frameId,running=true,modal='',game=null,selected=0,expire=0,fire=[],launch=0,particles=[],pointer=null
  let sky=Array.from({length:95},()=>[rnd()*1200,rnd()*320,rnd()*6,1+rnd()*2])
  function sync(){
   $('fnBalance').textContent='奖券 '+get('tickets')+'　·　邮戳 '+medals()+' / 9'
   stalls.innerHTML=booths.map((o,j)=>'<button style="left:'+o.x+'px;top:'+(o.y+10)+'px" data-fair="stand'+j+'"><small>0'+(j+1)+'</small>'+titles[j]+'<i>'+stars(get('stars'+j))+'</i></button>').join('')
  }
  const say=(s,d=2.4)=>{note.textContent=s;note.classList.add('fnShow');expire=age+d}
  const sound=(n,v=.05)=>tone(n,.22,v)
  function caption(text,x,y,size=18,c='#fff5d6',weight=750){
   g.save();g.font=weight+' '+size+'px "PingFang SC",sans-serif';g.textAlign='center';g.fillStyle=c;g.fillText(text,x,y);g.restore()
  }
  function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'#ffb94300');blob(g,x,y,r,r,a)}
  function star(x,y,r,c,rot=0){
   let ps=[];for(let k=0;k<10;k++){let a=rot+k*PI/5-PI/2,d=k%2?r*.48:r;ps.push([x+d*cos(a),y+d*sin(a)])}polygon(g,ps,c)
  }
  function art(id,x,y,w,h=w,flip=false){let a=img(id);if(!a[0]?.naturalWidth)return;let s=Math.min(w/a[3],h/a[4]);g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(...a,-a[3]*s/2,-a[4]*s,a[3]*s,a[4]*s);g.restore()}
  function burst(x,y,color,big=false){for(let j=0;j<(big?42:15);j++){let a=j*2.4,r=(.5+rnd())*(big?106:53);particles.push({x,y,u:r*cos(a),v:r*sin(a),color:j%5?color:'#ffedb6',life:big?1.7:.65,start:age})}}
  function sparks(){
   particles=particles.filter(a=>age-a.start<a.life)
   for(let a of particles){
    let f=(age-a.start)/a.life,q=1-Math.pow(1-f,2.1),x=a.x+q*a.u,y=a.y+q*a.v+57*f*f
    g.save();g.globalAlpha=1-f*f
    line(g,[[x,y],[x-a.u*.12*(1-f),y-a.v*.12*(1-f)-5*f]],a.color,2.1);blob(g,x,y,1.8,1.8,'#ffffd7');g.restore()
   }
  }
  function wheel(t){
   let x=674,y=157,r=124
   g.save();g.translate(x,y)
   for(let i of [-1,1]){line(g,[[0,-7],[i*80,159]],'#69344f',22);line(g,[[0,-7],[i*80,159]],'#d7846a',13);line(g,[[0,-7],[i*80,159]],'#ffdfa4',3)}
   for(let k of [r,r-9,r*.66]){g.beginPath();g.arc(0,0,k,0,PI*2);g.lineWidth=k===r?7:3;g.strokeStyle=k===r?'#d78f59':'#ffcb86';g.stroke()}
   for(let k=0;k<12;k++){
    let a=t*.14+k*PI/6,u=r*cos(a),v=r*sin(a);line(g,[[0,0],[u,v]],'#ce775a',5);line(g,[[0,0],[u,v]],'#ffe49f',1.7)
    for(let n=0;n<5;n++){let b=a+n*PI/30;blob(g,r*cos(b),r*sin(b),2.7,2.7,sin(t*4+k+n)>0?'#fffbd0':'#f98e54')}
   }
   for(let k=0;k<12;k++){
    let a=t*.14+k*PI/6,u=r*cos(a),v=r*sin(a)
    g.save();g.translate(u,v);g.rotate(sin(a+t)*.053)
    let c=colors[k%5];glow(0,13,35,c+'93');line(g,[[0,-1],[0,9]],'#ffe6a2',4)
    stamp(g,-14,7,8,28,24,c,'#853d4d');stamp(g,-11,10,4,22,9,'#fff7c4');line(g,[[0,9],[0,20]],'#8e4d5c',2)
    blob(g,0,24,3,3,'#fff19d');g.restore()
   }
   glow(0,0,57,'#fff78dc9');blob(g,0,0,32,32,'#cb4f50');blob(g,0,0,28,28,'#923451');star(0,0,25,'#ffda74',t*.12);g.restore()
  }
  function scene6(){
   let t=age
   if(bg.naturalWidth)g.drawImage(bg,0,0,1200,700)
   let s=g.createLinearGradient(0,0,0,700);s.addColorStop(0,'#111f4b');s.addColorStop(.19,'#3f3762fd');s.addColorStop(.31,'#542e6899');s.addColorStop(.6,'#31245a55');s.addColorStop(1,'#171841ac');g.fillStyle=s;g.fillRect(0,0,1200,700)
   for(let [x,y,n,r] of sky){g.globalAlpha=.6+.38*sin(t*2+n);star(x,y,r,'#fff0b1')}g.globalAlpha=1
   if(!game&&age>launch){let x=270+rnd()*650,y=80+rnd()*85;fire.push({x,y,t:age});launch=age+1.5+rnd()*1.5}
   fire=fire.filter(a=>{let f=(age-a.t)/.71,x=a.x+32*(1-f),y=a.y+212*(1-f)**2
    if(f>1){burst(a.x,a.y,colors[floor(rnd()*5)],true);tone(3,.26,.014);return false}
    line(g,[[x+4,y+29],[x,y]],'#ffdf9599',2.5);glow(x,y,15,'#fff3adc9');return true})
   wheel(t)
   for(let n=0;n<3;n++){
    let x0=[-22,352,844][n],x1=[352,844,1220][n],base=[117,240,122][n],points=[]
    for(let j=0;j<=26;j++){
     let q=j/26,x=x0+(x1-x0)*q,y=base+67*sin(q*PI)+6*cos(t+j*.3)
     points.push([x,y])
    }
    line(g,points,'#63333f',3)
    points.forEach(([x,y],j)=>{if(j%2)return;let v=y+9,c=colors[(j+n)%5];line(g,[[x,y],[x,v]],'#deb57c',2);glow(x,v,25+6*sin(t*2+j),c+'cb');blob(g,x,v,5,7,c);blob(g,x-1,v-2,2,3,'#fffcd7')})
   }
   for(let k=0;k<3;k++){let {x,y}=booths[k];glow(x,y-48,127,'#ffe0816c');blob(g,x,y,46,13,'#42213278');art(200+hosts[k],x,y-3*abs(sin(t*1.8+k)),120,134,!!k)}
   for(let j=0;j<3;j++){let u=[47,781,1162][j],v=[585,427,541][j];art(30,u,v,83,123);glow(u,v-76,76,'#ffcf64a6')}
   if(motion)blob(g,motion.x,motion.y,17,8,'#fff6dcad')
   blob(g,hero.x,hero.y,33,10,'#49305576');art(200+(walking?face+[0,1,0,2][floor(stride)%4]:0),hero.x,hero.y-(walking?abs(sin(stride))*4:0),100,122,side)
   if(!game)sparks()
  }
  function close(){modal='';pane.innerHTML='';keys.clear();sync()}
  function show(kind,title,body,s='星夜游园会'){
   modal=kind;motion=null;keys.clear()
   pane.innerHTML='<section class="fn'+kind+'"><div class="fnHeading"><div><small>'+s+'</small><h2>'+title+'</h2></div>'+btn('close','×')+'</div>'+body+'</section>'
  }
  const rules=['鼓点从右向左靠近。红色到达圆心时按 F，蓝色按 J，也能点下方鼓面。越接近圆心分越高，连击达到八次可盖第二枚邮戳。','移动鼠标或方向键瞄准，按住鼠标或空格蓄力。光圈变金时松开，捞起圈内的河灯。金灯值三分，青灯一分，碰到暗紫色水泡会扣两分。','从左上角的电源出发，转动花窗上的铜管，接通全部十二盏灯和右下出口。点击顺时针转，右键反转，也可用方向键和空格。没有时间限制。']
  const goalTexts=['打中 8 次　·　连续命中 8 次　·　得分 80','得 5 分　·　得 10 分　·　得 16 分','接通花窗　·　16 次内完成　·　12 次内完成']
  function intro(k){selected=k;show('Intro',titles[k],`<div class="fnWelcome">${stamp5(hosts[k],143,162)}<article><p>${rules[k]}</p><small>三枚邮戳的条件</small><b>${goalTexts[k]}</b></article></div><div class="fnActions">${btn('hard','进阶挑战')}${btn('start','免费开玩　↵','gold')}</div>`,'第 '+(k+1)+' 摊　·　最高 '+get('best'+k)+' 分　·　已玩 '+get('rounds'+k)+' 次')}
  function guide(){
   show('Guide','夜游图鉴　'+medals()+' / 9',titles.map((n,k)=>'<div class="fnEntry">'+stamp5(hosts[k],95,104)+'<div><b>'+n+'　'+stars(get('stars'+k))+'</b><small>'+goalTexts[k]+'</small><div>'+emblems.slice(k*3,k*3+3).map((t,j)=>'<i class="'+(get('stamp'+(3*k+j))?'won':'')+'">'+t+'</i>').join('')+'</div></div>'+btn('stand'+k,'去摊位')+'</div>').join('')+'<div class="fnActions"><small>集齐九枚邮戳可领 520 币和 6 份星砂。</small>'+btn('gift',get('gift')?'已领取':'领取通关礼','gold')+'</div>','累计完成 '+get('plays')+' 场　·　累计获得奖券 '+get('total')+' 张')
  }
  function shop(){
   let illustrations=[icon('soilbag',69),item(5,68),ill6(46,2,76,69),ill6(46,1,76,69),item(11,68),stamp5(31,76,69)]
   show('Shop','星夜奖券铺',`<div class="fnPrizes">${prizes.map(([name,n,v],k)=>btn('buy'+k,illustrations[k]+'<b>'+name+' × '+n+'</b><small>'+v+' 张奖券</small>')).join('')}</div><div class="fnActions"><small>奖品会直接放进庄园仓库。</small>${btn('album','夜游图鉴')}</div>`,'持有奖券 '+get('tickets')+' 张')
  }
  function exchange(k){let [name,n,v,act]=prizes[k];if(get('tickets')<v)return say('还差 '+(v-get('tickets'))+' 张奖券。');add('tickets',-v);act();gain(0,1);sync();shop();say('换到了'+name+' × '+n)}
  function lobby(){
   game=null;particles=[];fire=[];keys.clear();root.classList.remove('fnPlaying');pointer=null;foot.innerHTML='<span>点摊位前往　·　按 1、2、3 选摊　·　E 互动</span>';close()
  }
  function finish(){
   if(!game||game.ended)return
   let {k,score,hard}=game;game.ended=true
   let requirements=k===0?[game.ok>=8,game.record>=8,score>=80]:k===1?[score>=5,score>=10,score>=16]:[true,game.moves<=16,game.moves<=12]
   let rating=requirements.filter(Boolean).length,v=Math.max(0,score),fresh=[],paid=v>0?Math.min(17,(hard?4:2)+rating*2+floor(v/25)):0
   if(game.inputs>0){
    flag('fairWins',nflag('fairWins')+1);notice6('fair');add('plays');add('rounds'+k);add('tickets',paid);add('total',paid);set('stars'+k,Math.max(get('stars'+k),rating));set('best'+k,Math.max(get('best'+k),v))
    requirements.forEach((pass,j)=>{let i=k*3+j;if(pass&&!get('stamp'+i)){set('stamp'+i,1);fresh.push(emblems[i])}})
    gain(0,paid?2+rating:0)
   }
   let detail=k===0?'命中 '+game.ok+' / '+game.notes.length+'　最长连击 '+game.record:k===1?'收集金灯 '+game.gold+' 盏　·　青灯 '+game.blue+' 盏':'共旋转 '+game.moves+' 次　·　十二盏灯全部点亮'
   lobby();burst(580,228,'#ffe7a7',true);show('Result',titles[k]+'　'+stars(rating),`<div class="fnWelcome">${stamp5(hosts[k],131,150)}<article><b>${v} 分　·　奖券 +${paid}</b><p>${detail}</p><small>${fresh.length?'新邮戳　'+fresh.join('、'):goalTexts[k]}</small></article></div><div class="fnActions">${btn('shop','去兑奖')}${btn('close','逛夜市')}${btn(hard?'hard':'start','再玩一局','gold')}</div>`,hard?'进阶挑战':'星夜游园会　·　游戏结束')
  }
  function start(hard=false){
   close();let k=selected
   root.classList.add('fnPlaying');keys.clear();particles=[];fire=[];motion=null;pointer=null
   game={k,hard,time:0,score:0,inputs:0,combo:0,ok:0,record:0,msg:'',until:0,notes:[],gold:0,blue:0,charge:-1,x:591,y:335,selected:0,moves:0,paused:false,duration:0,last:-1}
   if(k===0){
    const beat=hard?.395:.56,seed=rng(621+get('rounds0')*31)
    for(let j=0;j<(hard?36:24);j++){let hand=seed()<.52?0:1;game.notes.push({t:2+j*beat+(hard&&j%8===6?-.135:0),hand})}
    game.duration=game.notes.at(-1).t+.71
   }else if(k===1){
    game.duration=hard?25:30
    game.fish=Array.from({length:hard?20:16},(_,j)=>({id:j,x:120+Math.random()*960,y:208+Math.random()*300,side:j%2?-1:1,kind:j%5===0?2:j%3===0?1:0,speed:(hard?103:69)*(1+Math.random()*.6),sleep:0}))
   }else initPuzzle()
   foot.innerHTML=btn('leave','离开摊位')+['<div>'+btn('red','F　咚','red')+btn('blue','J　嗒','blue')+'</div>','<span>按住蓄力　·　金圈时松开捞灯　·　避开紫色水泡</span>','<div>'+btn('left','左转　Z')+btn('right','右转　空格','gold')+btn('hint','提示')+'</div>'][k]+btn('pause','暂停　P')
  }
  const shiftPipe=(n,d=1)=>d>0?(n*2&15)|(n>>3):(n>>1)|((n&1)<<3)
  const steps=[-4,1,4,-1],valid=(j,d)=>j+steps[d]>=0&&j+steps[d]<12&&(d!==1||j%4!==3)&&(d!==3||j%4!==0)
  function initPuzzle(){
   let a=game,l=Array(12).fill(0),seen=new Set([0]),r=rng(3107+get('rounds2')*133+17*Number(a.hard))
   while(seen.size<12){
    let ways=[];for(let j of seen)for(let d=0;d<4;d++)if(valid(j,d)&&!seen.has(j+steps[d]))ways.push([j,d])
    let [j,d]=ways[floor(r()*ways.length)],z=j+steps[d];l[j]|=1<<d;l[z]|=1<<((d+2)%4);seen.add(z)
   }
   if(a.hard)for(let n=0;n<4;n++){let j=floor(r()*12),d=floor(r()*4);if(valid(j,d)){l[j]|=1<<d;l[j+steps[d]]|=1<<((d+2)%4)}}
   l[0]|=8;l[11]|=2
   a.solved=l;a.pipes=l.map((n,j)=>{let d=j===0?1:floor(r()*4);while(d-->0)n=shiftPipe(n);return n})
   // 首轮和之后的随机布局都允许在十二次以内完成，反方向旋转也算一步。
   let budget=12
   a.pipes.forEach((v,j)=>{if(v===l[j])return
    if(shiftPipe(v)===l[j]||shiftPipe(v,-1)===l[j])budget--
    else if(budget>12-j){budget-=2}
    else{a.pipes[j]=shiftPipe(l[j]);budget--}
   })
   a.hint=-1;connect()
   if(a.live.size===12&&a.closed){a.pipes[11]=shiftPipe(a.pipes[11]);connect()}
  }
  function connect(){
   let a=game;a.live=new Set();a.closed=true
   if(!(a.pipes[0]&8))return
   a.live.add(0)
   for(let j of a.live){let n=a.pipes[j];for(let d=0;d<4;d++)if(n&(1<<d)){
    if(!valid(j,d)){if(!(j===0&&d===3||j===11&&d===1))a.closed=false;continue}
    let q=j+steps[d]
    if(a.pipes[q]&(1<<((d+2)%4)))a.live.add(q);else a.closed=false
   }}
   if(!(a.pipes[11]&2))a.closed=false
  }
  function twist(d){
   let a=game;if(!a||a.paused||a.done)return
   let j=a.selected;a.pipes[j]=shiftPipe(a.pipes[j],d);a.hint=-1;a.moves++;a.inputs++;connect();sound(3+a.live.size)
   if(a.live.size===12&&a.closed){a.score=Math.max(18,130-a.moves*3);a.done=age+.8;burst(600,339,'#ffdb76',true);return}
  }
  function hint(){
   let a=game,j=a.pipes.findIndex((v,n)=>v!==a.solved[n]);if(j<0||a.done)return
   a.moves+=2;a.selected=j;a.hint=j;let v=a.pipes[j],d=shiftPipe(v,-1)===a.solved[j]?-1:1
   say('高亮的灯芯'+(d===1?'向右转':'向左转')+'。提示计入两次旋转。')
  }
  function drum(hand){
   let a=game;if(!a||a.paused||a.done)return
   a.inputs++;let note=a.notes.filter(v=>!v.out).sort((x,y)=>abs(a.time-x.t)-abs(a.time-y.t))[0]
   let diff=note?abs(a.time-note.t):2,window=a.hard?.143:.195
   let c=hand?colors[1]:colors[0];tone(hand?1:-12,.18,.106);tone(hand?8:-5,.085,.064)
   if(note&&diff<=window&&note.hand===hand){
    note.out=true;a.combo++;a.ok++;a.record=Math.max(a.record,a.combo)
    let perfect=diff<window*.47;a.score+=perfect?5:3;a.msg=perfect?'正中节拍！ +5':'跟上了 +3';burst(273,350,c)
   }else{a.combo=0;a.score=Math.max(0,a.score-2);a.msg='听听下一拍'}
   a.last=hand;a.until=a.time+.34
  }
  function catchLight(){
   let a=game;if(!a||a.paused||a.charge<0)return
   let f=charge(a),r=22+f*58;a.inputs++;a.charge=-1
   let n=0,v=0
   for(let o of a.fish)if(a.time>=o.sleep&&hypot(o.x-a.x,o.y-a.y)<r){
    if(o.kind===2)v-=2;else{if(o.kind===1)a.gold++;else a.blue++;v+=o.kind===1?3:1}
    n++;burst(o.x,o.y,o.kind===2?colors[3]:o.kind?colors[2]:colors[1]);o.sleep=a.time+1.8;o.x=o.side>0?99:1101
   }
   a.score=Math.max(0,a.score+v);a.msg=n?(v>0?'+':'')+v+' 分':'再试一次';a.until=a.time+.63;sound(v>0?14:-5)
  }
  const charge=a=>a.charge<0?.24:Math.max(0,sin((a.time-a.charge)*(a.hard?3.6:2.6)))
  function tick(dt){
   let a=game;if(a.paused)return
   if(a.done){if(age>=a.done)finish();return}
   a.time+=dt
   if(!a.k){
    for(let n of a.notes)if(!n.out&&a.time-n.t>(a.hard?.143:.195)){n.out=true;a.combo=0;a.msg='错过一拍';a.until=a.time+.24}
    let beat=floor((a.time-2)/(a.hard?.395:.56))
    if(a.beat!==beat){a.beat=beat;tone(beat%4?5:12,.073,.025)}
   }else if(a.k===1){
    let u=(k,l)=>+(keys.has(k)||keys.has(l))
    a.x=clamp(a.x+(u('d','arrowright')-u('a','arrowleft'))*dt*410,102,1098);a.y=clamp(a.y+(u('s','arrowdown')-u('w','arrowup'))*dt*358,188,536)
    for(let o of a.fish){if(o.sleep>a.time)continue;o.x+=o.side*o.speed*dt;o.y=clamp(o.y+35*dt*sin(o.id+a.time*1.45),201,521);if(o.x<106||o.x>1094){o.x=clamp(o.x,106,1094);o.side*=-1}}
   }
   if(a.k<2&&a.time>=a.duration)finish()
  }
  const pipePoint=j=>pt(435+(j%4)*111,239+floor(j/4)*111)
  const hitPipe=p=>Array.from({length:12},(_,j)=>j).find(j=>{let a=pipePoint(j);return abs(p.x-a.x)<54&&abs(p.y-a.y)<54})
  function playDraw(){
   let a=game,t=a.time;g.fillStyle='#170f31b5';g.fillRect(0,0,1200,700)
   let s=g.createLinearGradient(0,81,0,563);s.addColorStop(0,'#36345b');s.addColorStop(1,a.k===1?'#145462':'#201a38')
   stamp(g,53,92,34,1094,503,s,'#d9aa69');g.strokeStyle='#f6d2987a';g.lineWidth=1;g.beginPath();g.roundRect(60,99,1080,489,28);g.stroke()
   caption(titles[a.k]+'　·　'+(a.hard?'进阶':'初阶'),228,143,24);caption(a.k===2?a.live.size+' / 12 盏':a.score+' 分',600,145,28,'#ffe093')
   caption(a.k===2?'已转 '+a.moves+' 次':Math.max(0,ceil(a.duration-t))+' 秒',1023,142,22)
   line(g,[[89,165],[1111,165]],'#a68da565',1.5)
   if(a.k===0){
    let speed=a.hard?404:332
    stamp(g,119,289,48,975,121,'#150f2a','#8e6680');line(g,[[168,351],[1059,351]],'#b786812e',3)
    for(let j=0;j<16;j++){let x=170+(j*66+18000-t*speed)%924;blob(g,x,351,3,3,'#c59eff4a')}
    let r=49+2*cos(t*11);glow(273,350,112,'#ffee796f');blob(g,273,350,r+3,r+3,'#ffdb9c');blob(g,273,350,r-2,r-2,'#503353')
    for(let n of a.notes){if(n.out)continue;let x=273+(n.t-t)*speed;if(x>1063)continue
     let c=n.hand?colors[1]:colors[0];glow(x,350,55,c+'7a');blob(g,x,351,34,34,'#fbdfbb');blob(g,x,350,31,31,c);caption(n.hand?'J':'F',x,361,28,'#342543',900)}
    if(a.until>t)caption(a.msg,273,252,22,'#ffdd8e');else if(t<1.6)caption('鼓点快到了，等它进圈',327,251,21)
    caption('连击  '+a.combo,861,247,23,'#fff3af');caption('红鼓 F　　　蓝鼓 J　　　音符到达金圈时敲下',600,483,22)
    g.save();g.translate(604,533);for(let j=0;j<a.notes.length;j++){let n=a.notes[j],x=(j-a.notes.length/2)*22;blob(g,x,0,6,6,n.out?'#8f849d':colors[n.hand])}g.restore()
   }else if(a.k===1){
    g.save();g.beginPath();g.roundRect(81,180,1038,370,27);g.clip()
    for(let j=0;j<110;j++){let u=77+(j*143.73+cos(j)*66+t*8)%1040,v=188+(j*47+sin(t+j)*5)%360;blob(g,u,v,5+j%29,1.4,'#9bffea36')}
    for(let o of a.fish){if(o.sleep>t)continue;let {x,y,kind}=o,c=kind===2?'#b689ff':kind?colors[2]:colors[1]
     glow(x,y,42,c+'af');blob(g,x,y+13,23,6,'#b2ebff57');blob(g,x,y+10,19,6,'#256577')
     if(kind===2){blob(g,x,y,17,17,'#60277a');blob(g,x-6,y-6,5,4,'#ddaaf6');caption('−',x,y+8,21)}
     else{for(let j=0;j<6;j++){let b=j*PI/3+t*.72;blob(g,x+11*cos(b),y+10*sin(b),10,5,c,b)}blob(g,x,y,9,9,'#fff4b8');glow(x,y-6,21,'#fffcacb0');star(x,y-5,7,kind?'#ff942e':'#4d977d')}
    }
    let f=charge(a),r=22+58*f
    g.lineWidth=4;g.strokeStyle=f>.84?'#ffdb61':'#fff6dd';g.beginPath();g.arc(a.x,a.y,r,0,PI*2);g.stroke();line(g,[[a.x+r*.71,a.y+r*.71],[a.x+r*.71+49,a.y+r*.71+49]],'#d8a169',10)
    if(a.until>t)caption(a.msg,a.x,Math.max(210,a.y-61),21,'#fff8ad')
    g.restore();caption('金灯 +3　　　青灯 +1　　　紫泡 −2',600,574,16)
   }else{
    for(let j=0;j<12;j++){
     let {x,y}=pipePoint(j),lit=a.live.has(j),n=a.pipes[j]
     stamp(g,x-53,y-53,12,106,106,lit?'#704737':'#312e52',j===a.selected?'#fff6b6':'#594968')
     for(let d=0;d<4;d++)if(n&(1<<d)){
      let p=[[x,y],[x+55*sin(d*PI/2),y-55*cos(d*PI/2)]];line(g,p,'#97644b',16);line(g,p,lit?'#ffe083':'#bf9984',9);line(g,p,lit?'#fff8cd':'#f4c995',2)}
     if(lit)glow(x,y,48,'#ffcf579e')
     for(let n=0;n<6;n++){let r=n*PI/3+t*.16;blob(g,x+14*cos(r),y+14*sin(r),13,6,lit?'#ffd17b':'#9e7b7e',r)}
     blob(g,x,y,11,11,lit?'#fffaab':'#4f4562');if(j===a.hint)star(x,y,16,'#82ffdc')
    }
    line(g,[[330,239],[378,239]],'#ffd984',9);star(315,239,23,'#ffe089',t*.2)
    line(g,[[824,461],[867,461]],a.done?'#fff581':'#99715c',10);glow(887,461,41,'#ffc85b70');star(887,461,22,a.done?'#ffdc64':'#b48d77')
    caption('电源',265,245);caption('出口',940,468);caption('让每条铜管都接好',217,385);caption('别留下断头',217,414)
    caption('点击右转　·　右键左转',993,292,16);caption('提示计入两次旋转',993,324,16)
   }
   sparks()
   if(a.paused){g.fillStyle='#14112cca';g.fillRect(0,0,1200,700);caption('已暂停　·　按 P 继续',600,355,29)}
  }
  function pause(){if(!game||game.done)return;game.paused=!game.paused;keys.clear();game.charge=-1;root.querySelector('[data-fair=pause]').textContent=game.paused?'继续　P':'暂停　P'}
  function route(k){close();motion={x:booths[k].x+37,y:booths[k].y+101,k}}
  function cmd(k){
   if(k==='leave')return lobby()
   if(k==='pause')return pause()
   if(game?.paused)return
   if(k==='red'||k==='blue')return drum(k==='red'?0:1)
   if(k==='left'||k==='right')return twist(k==='left'?-1:1)
   if(k==='hint')return hint()
   if(k==='exit')return hide()
   if(k==='close')return close()
   if(k==='start'||k==='hard')return start(k==='hard')
   if(k==='shop')return shop()
   if(k==='album')return guide()
   if(k==='gift'){
    if(get('gift'))return say('通关礼已经领过了。')
    if(medals()<9)return say('还差 '+(9-medals())+' 枚邮戳。')
    set('gift',1);V().mat[4]+=6;gain(520,22);guide();say('收到 520 币和 6 份星砂！');return
   }
   if(k.startsWith('buy'))return exchange(+k.slice(3))
   if(k.startsWith('stand'))return route(+k.slice(5))
  }
  root.onclick=e=>{let b=e.target.closest('[data-fair]');if(b){b.blur();cmd(b.dataset.fair)}else if(e.target===pane)close()}
  const point=e=>{let r=cv.getBoundingClientRect();return pt((e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*700/r.height)}
  function aim(e){if(game?.k!==1||game.paused)return;let p=point(e);game.x=clamp(p.x,102,1098);game.y=clamp(p.y,188,536)}
  cv.onpointermove=aim
  cv.onpointerdown=e=>{
   if(modal||game?.paused||game?.done)return
   let p=point(e)
   if(!game){
    let k=booths.findIndex(a=>abs(p.x-a.x)<83&&p.y>a.y-139&&p.y<a.y+36)
    motion=k<0?pt(clamp(p.x,84,1110),clamp(p.y,413,587)):null
    if(k>=0)route(k);return
   }
   if(game.k===0)drum(+(p.x>=600))
   if(game.k===1){aim(e);if(game.charge<0){game.charge=game.time;cv.setPointerCapture(e.pointerId);pointer=e.pointerId}}
   if(game.k===2){let j=hitPipe(p);if(j!=null){game.selected=j;twist(e.button===2?-1:1)}}
  }
  cv.onpointerup=e=>{if(pointer===e.pointerId&&game?.k===1){aim(e);catchLight();pointer=null}}
  cv.onpointercancel=()=>{pointer=null;if(game)game.charge=-1}
  cv.oncontextmenu=e=>e.preventDefault()
  function down(e){
   if(e.metaKey||e.altKey||e.ctrlKey)return
   let k=e.key.toLowerCase()
   if(!['f','j','e',' ','z','1','2','3','enter','p','escape','arrowup','arrowright','arrowleft','arrowdown','w','a','s','d'].includes(k))return
   if(e.target.tagName==='BUTTON'&&(k==='enter'||k===' '))return
   e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return
   if(k==='escape'){if(modal)close();else if(game)lobby();else hide();return}
   if(modal){if(k==='enter'&&['Intro','Result'].includes(modal))start();return}
   if(!game){
    if(['1','2','3'].includes(k))return route(+k-1)
    if(['e',' ','enter'].includes(k))return route(booths.reduce((j,a,k)=>D(a,hero)<D(booths[j],hero)?k:j,0))
    motion=null;keys.add(k);return
   }
   if(k==='p')return pause()
   if(game.paused||game.done)return
   if(game.k===0&&['f','j'].includes(k))drum(+(k==='j'))
   if(game.k===1){keys.add(k);if(k===' '&&game.charge<0)game.charge=game.time}
   if(game.k===2){
    let d=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(k)
    if(d>=0&&valid(game.selected,d))game.selected+=steps[d]
    if(['z',' ','enter'].includes(k))twist(k==='z'?-1:1)
   }
  }
  function up(e){let k=e.key.toLowerCase();keys.delete(k);if(k===' '&&game?.k===1)catchLight()}
  function blur(){if(game&&!game.paused)pause();keys.clear()}
  function walk(dt){
   let has=(k,l)=>+(keys.has(k)||keys.has(l)),dx=has('d','arrowright')-has('a','arrowleft'),dy=has('s','arrowdown')-has('w','arrowup')
   if(motion){dx=motion.x-hero.x;dy=motion.y-hero.y}
   let d=hypot(dx,dy),speed=motion?Math.min(382*dt,d):320*dt;walking=!!d
   if(motion&&d<4){let k=motion.k;motion=null;walking=false;if(k!=null)intro(k);return}
   if(walking){hero.x=clamp(hero.x+dx*speed/d,84,1110);hero.y=clamp(hero.y+dy*speed/d,413,587);face=abs(dx)>abs(dy)?3:dy<0?6:0;side=face===3&&dx>0;stride+=dt*12}
  }
  function animate(tm){
   if(!running)return
   let dt=clamp((tm-last)/1000,0,.08);last=tm;age+=dt
   if(age>expire)note.classList.remove('fnShow')
   if(game)tick(dt);else if(!modal)walk(dt)
   g.setTransform(1.5,0,0,1.5,0,0);scene6();if(game)playDraw()
   frameId=requestAnimationFrame(animate)
  }
  document.addEventListener('keydown',down,true);document.addEventListener('keyup',up,true);window.addEventListener('blur',blur)
  cleanup=()=>{running=false;cancelAnimationFrame(frameId);document.removeEventListener('keydown',down,true);document.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);resetSky()}
  lobby();frameId=requestAnimationFrame(animate)
 }
 return {open}
})()
