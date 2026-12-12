function skill(i){
 if(!sk('arr'+i))return guideSky(i)
 const p=ports[i]
 airScreen(38+i,strip(p.action,p.name+'　·　完成 '+sk('work'+i)+' 次')+'<div class="airShade"></div><section class="skill5"><div class="skillHead">'+skyImg(i,69)+'<div><h2>'+p.action+'</h2><p id="challenge"></p></div></div><div id="miniplay"></div><div class="dactions">'+airBtn('重新开始','skill','',i)+airBtn('回到岛上','land','',i)+'</div></section>')
 let zone=$('miniplay')
 function win(n){
 incSK('work'+i);incSK('friend'+i);incSK('mat'+i,n);incSK('rep',4);gain(34,7)
 skyDialog(i,p.action+'完成','<p>带回了'+p.mat+' × '+n+'，另有 34 枚松果币、4 点声望和 1 点友情。<br>库存共 '+inventory(i)+' 份。'+(!sk('lv'+i)?'材料够了，快去修缮'+p.build+'吧。':'')+'</p>',airBtn('修缮'+p.build,'renovate','green',i)+airBtn('再玩一次','skill','',i),p.symbol,'land')
 }
 if(i===0){
 let recipe=shuffle([0,1,2,3,0,2]).slice(0,5),order=shuffle([0,1,2,3]),idx=0,miss=0
 let herbs=['嫩茶','雏菊','蓝莓','玫瑰'],fr=[112+44,149,125,121],herb=k=>sprite([56,49,19,21][k],61,58)
 $('challenge').textContent='照着茶谱从左到右依次选料。连续选对五次，多得两份茶。'
 function tea(){
 zone.innerHTML='<div class="tea5">'+recipe.map((k,j)=>'<div class="'+(j<idx?'done':j==idx?'now':'')+'">'+(j<idx?'✓ ':j==idx?'▸ ':'')+herbs[k]+'</div>').join('')+'</div><div class="tea5">'+order.map(k=>'<button data-herb="'+k+'">'+herb(k)+'<span>'+herbs[k]+'</span></button>').join('')+'</div><p>已配好 '+idx+' / 5 份　·　失误 '+miss+' 次</p>'
 zone.querySelectorAll('[data-herb]').forEach(b=>b.onclick=()=>{
 if(+b.dataset.herb===recipe[idx]){idx++;tone(2+idx*2);if(idx===5)return win(miss?3:5)}else{miss++;tone(-5);toast('下一个是'+herbs[recipe[idx]])}tea()
 })}tea()
 }else if(i===1){
 let correct=[0,0,0,0,0,0,0,0,0],mask=[0,1,4,7,8],turn=0,helpers=0
 function change5(k){for(let j of [k-3,k+3,k,k%3?k-1:-1,k%3==2?-1:k+1])if(j>=0&&j<9)correct[j]^=1}
 let seed=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,3+sk('work1')%3)
 seed.forEach(change5)
 function solve(){
 for(let v=1;v<512;v++){let a=correct.slice(),moves=[]
 for(let k=0;k<9;k++)if(v>>k&1){moves.push(k);change5(k)}
 let done=correct.every(x=>!x);correct=a;if(done)return moves}
 return []}
 $('challenge').textContent='点一格会翻转自身与上下左右的光点。让九颗星全部亮起。'
 function grid5(show=false){
 let next=show?solve()[0]:-1
 zone.innerHTML='<div class="stars5">'+correct.map((m,k)=>'<button data-star="'+k+'" class="'+(m?'off':'lit')+(k==next?' advise':'')+'">✦</button>').join('')+'</div><div class="dactions">已旋转 '+turn+' 次　<button class="airBtn" id="suggest">提示一步</button></div>'
 $('suggest').onclick=()=>{helpers++;grid5(true)}
 for(let b of zone.querySelectorAll('[data-star]'))b.onclick=()=>{turn++;change5(+b.dataset.star);tone(+b.dataset.star+3);if(correct.every(x=>!x))return win(helpers?3:6);grid5()}
 }grid5()
 }else{
 $('challenge').textContent='等钩子经过漂流木时点「下钩」或按空格。捞起三根就完成。'
 let caught=0,miss=0,center=48,x=5,ms=0,freeze=0
 zone.innerHTML='<div class="tide5"><div id="timber">'+icon('wood',66)+'</div><i id="hook5">⚓</i></div><div class="dactions"><span id="score5">枫心木 0 / 3</span><button class="airBtn green" id="catch5">下钩</button></div>'
 function pull5(){if(ms<freeze)return;freeze=ms+.34
 if(abs(x-center)<12){caught++;tone(9);if(caught>=3)return win(miss?3:6)
 center=18+Math.random()*64}else{miss++;tone(-7);toast(x<center?'再往右一点':'再往左一点')}
 $('score5').textContent='枫心木 '+caught+' / 3　失误 '+miss}
 $('catch5').onclick=pull5
 skyLoop((t,d)=>{ms+=d;if(ms>=freeze)x=50-45*cos(ms*(1.72+caught*.19));$('hook5').style.left=x+'%';$('timber').style.left=center+'%'},k=>{if(k=='Space')pull5()})
 }}
function dispatch(a,i){
 const funcs={album5,invite5,trip5,yard5,place5,abortY,doY,rankY,collectY,exit:()=>{hide();if(active)overlay()},port,guide:guideSky,fly:airFly,dock:payDock,land,visit:visit5,trade,fix,renovate,skill,submit,collect,upgrade,talk:talk5,food,ending,stamp:award,pause:()=>cloudJob?.(),farm:()=>enter(3,landing(3)),cafe:()=>go(9)}
 funcs[a]?.(i)
}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-air]');if(b)dispatch(b.dataset.air,+b.dataset.no)})
