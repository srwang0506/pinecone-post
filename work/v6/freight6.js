// 车站货运。包裹清单、沿途决策与实际行驶总里程均随本机存档保存。
const cf6=k=>Math.floor(nflag('freight'+k)),putF6=(k,n)=>flag('freight'+k,Math.max(0,round(n))),cargoActive6=()=>cf6('length')>0
const destination6=()=>cf6('d'+cf6('leg')),shipments6=['果园早班','山谷接力','跨区夜邮'],cartParts6=['加固货架','轻质车轴','冷藏车厢']
function offers6(type){
 let i=scene,a=ord.indexOf(i),z=(cf6('won')*5+1+i*3+type*2)%8
 let j=[a+1,a+5,a-1,a-5].find(t=>t>=0&&t<20&&(abs(t%5-a%5)+abs(floor(t/5)-floor(a/5))===1)&&ord[t]!==19&&(ord[t]!==13||V().build[1]))
 let dest=i==19?3:ord[j],arr=[i*8+z]
 if(type===1)arr.push(i*8+(z+2)%8)
 if(type===2)arr.push(dest*8+(z+4)%8,dest*8+z)
 return arr
}
const fcbtn6=(label,k,i=0,green=false)=>'<button class="btn slim '+(green?'green':'')+'" data-fr6="'+k+'" data-v="'+i+'">'+label+'</button>'
const load6=()=>cf6('crop'),cash6=()=>[115,260,545][cf6('type')]+cf6('extra')+cf6('up0')*24+cf6('up2')*12*cf6('length')+cf6('tip')
function cargo6(){
 let busy=cargoActive6(),o=busy?districts6[destination6()]:null
 let intro='<div class="freightHead">'+ill6(49,2,111,80)+'<div>跑完 '+cf6('won')+' 单　·　总里程 '+(cf6('distance')/1000).toFixed(1)+' 千步　·　持有 '+S.gold+' 币<br><small>可免费领货。随车捎上自己的蔬果，到站另付收购款。</small></div>'+fcbtn6('改装货车','garage')+'</div>'
 let body=busy?'<div class="routeSteps">'+Array.from({length:cf6('length')},(_,i)=>{let b=districts6[cf6('d'+i)];return '<div class="'+(i===cf6('leg')?'now':'')+'"><i class="dest" style="'+cssSprite(b.id)+'"></i><span>'+(i<cf6('leg')?'已送到':names[b.town])+'<b>'+b.site+'</b></span></div>'}).join('')+'</div><p>下一站　'+o.site+'　·　距离 '+round(D(player,o))+' 步　·　预计报酬 '+cash6()+' 币</p><p>'+(cf6('extra')?'已装车　'+crops[load6()][0]+' × '+cf6('extraQty'):'选一种库存蔬果装车，可额外获得收购价的 1.5 倍。')+'</p>'+row(fcbtn6('退回包裹','cancel'),cf6('extra')?'':fcbtn6('加装蔬果','fruit'),fcbtn6('自动行车','go',0,true)):
 '<div class="lineCards">'+shipments6.map((n,i)=>{let a=offers6(i),d=districts6[a.at(-1)];return '<div class="hull5">'+ill6(49,[7,2,0][i],116,87)+'<b>'+n+'</b><small>'+names[d.town]+' · '+d.site+'</small><p>'+a.length+' 站　·　'+[115,260,545][i]+' 币起</p>'+fcbtn6('接单','pick',i,true)+'</div>'}).join('')+'</div>'
 panel('松果货运所　·　'+(busy?shipments6[cf6('type')]:'今日线路'),intro+body,945)
}
function loadFruit6(){
 if(!cargoActive6()||cf6('extra'))return
 let arr=crops.map((a,i)=>i).filter(i=>qty(gid(i))>0)
 panel('选一箱蔬果　·　每车最多 '+(2+cf6('up0'))+' 份','<div class="loadFruit6">'+(arr.map(i=>{let n=Math.min(2+cf6('up0'),qty(gid(i)));return fcbtn6(sprite(i+12,52,50)+crops[i][0]+' × '+n+'　+'+ceil(cropPrice(gid(i))*n*1.5)+' 币','add',i)}).join('')||'<p>仓库里还没收成，先去种一季蔬果吧。</p>')+'</div>'+row(fcbtn6('返回货运所','open')),941)}
function garage6(){
 panel('改装货车　·　'+S.gold+' 币','<div class="lineCards">'+cartParts6.map((p,i)=>{let n=cf6('up'+i);return '<div class="hull5">'+ill6(49,[2,0,1][i],111,96)+'<b>'+p+'　'+'★'.repeat(n)+'☆'.repeat(3-n)+'</b><small>'+['每级多载 1 份蔬果，基础运费多 24 币','每级增加 12% 乘车速度','每级每站多得 12 币'][i]+'</small>'+(n<3?fcbtn6((n+1)*90+' 币 + '+mats[i]+' × '+(n+1),'upgrade',i,true):'改装完毕')+'</div>'}).join('')+'</div><p>货架和冷藏车厢对接单中的货车同样有效。</p>'+row(fcbtn6('返回货运所','open')),956)}
function freightMove6(d){
 if(!cargoActive6()||!mounted)return
 putF6('distance',cf6('distance')+d);putF6('km',cf6('km')+d)
 if(cf6('km')>680&&!cf6('event')&&target?.type==='trek'&&target.idx===destination6()&&!$('shade').children.length){
 putF6('event',1);save()
 let q=cf6('won')%3,k=[0,1,2][q]
 panel('途中来客　·　'+['迷路的园丁','赶集的面包师','急件邮差'][q],row(stamp5([15,17,9][q],128,145),'<div style="max-width:450px">'+['我新栽的花苗倒了。能给我一根原木做支架吗？我拿新鲜的种子和你换。','烤炉上的石板裂了。分我一块石料，今晚的面包就能赶上夜市。','车灯暗了。带一枚晶石给下一站，我把急件的加急费分你一半。'][q]+'<p>背包中有 '+V().mat[k]+' 份'+mats[k]+'。</p></div>')+row(fcbtn6('顺路捎信 · 运费 +20','tip',0),fcbtn6('送'+mats[k]+' · +65 币和种子','tip',1,true)),714)
 }}
function arrive6(idx){
 if(!cargoActive6()||idx!==destination6())return
 let o=districts6[idx],first=!nflag('post6'+idx),final=cf6('leg')+1===cf6('length'),pay=cash6()
 if(first){flag('post6'+idx);let done=trekCount6(o.town)===8
 if(done)for(let k=0;k<3;k++)V().mat[k]+=5;S.gold+=35+(done?240:0)}
 if(final){putF6('won',cf6('won')+1);putF6('length',0);incSK('rep',3+cf6('type')*2);gain(pay,18)}
 else{putF6('leg',cf6('leg')+1);putF6('km',0);putF6('event',0);gain(0,6)}
 panel(final?'货物签收　·　'+o.site:'中转完成　·　'+o.site,ill6(49,final?7:2,145,119)+'<p>'+(first?'已盖新邮戳。':'')+(final?'货运收入 '+pay+' 币，空港声望 +'+(3+cf6('type')*2)+'。':'下一站　'+districts6[destination6()].site)+'</p>'+row(fcbtn6('去逛逛','close'),fcbtn6(final?'查看新线路':'前往下一站',final?'open':'go',0,true)),634)
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-fr6]');if(!b)return
 let a=b.dataset.fr6,i=+b.dataset.v
 if(a==='open')return cargo6()
 if(a==='close')return hide()
 if(a==='garage')return garage6()
 if(a==='upgrade'){let n=cf6('up'+i)+1;if(n>3||!pay5([['gold',n*90],['mineral'+i,n]]))return toast('金币或建材不足');putF6('up'+i,n);gain(0,4,'改装完成');return garage6()}
 if(a==='pick'&&!cargoActive6()){
 let arr=offers6(i);arr.forEach((v,j)=>putF6('d'+j,v))
 for(let k of ['km','leg','event','extra','extraQty','tip'])putF6(k,0)
 putF6('length',arr.length);putF6('type',i);save();overlay();return cargo6()}
 if(!cargoActive6())return
 if(a==='fruit')return loadFruit6()
 if(a==='add'&&!cf6('extra')){let n=Math.min(2+cf6('up0'),qty(gid(i)));if(!n)return;change(gid(i),-n);putF6('crop',i);putF6('extraQty',n);putF6('extra',ceil(cropPrice(gid(i))*n*1.5));save();return cargo6()}
 if(a==='cancel'){if(cf6('extra'))change(gid(load6()),cf6('extraQty'));putF6('length',0);save();overlay();return cargo6()}
 if(a==='tip'){let k=cf6('won')%3;if(i&&!V().mat[k])return toast('缺少'+mats[k]);if(i){V().mat[k]--;S.seeds[48+(cf6('won')+cf6('leg'))%24]+=2}
 putF6('tip',cf6('tip')+(i?65:20));save();hide();return}
 if(a==='go'){let o=districts6[destination6()];if(!o)return;hide();if((scene==19)!=(o.town==19))enter(o.town,landing(o.town))
 mounted=true;seek(pt(o.x,o.y+106),o,o.town)}
})

