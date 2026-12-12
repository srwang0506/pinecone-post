// 晚星车站。三个地区保留各自的声望和可兑换印记。
const rank6=i=>nflag('v6rank'+i), buff6=i=>Math.min(3,nflag('v6level'+i)),purse6=i=>Math.max(0,rank6(i)-nflag('v6spent'+i))
function award6(i,n=1){if(n>0){flag('v6rank'+i,rank6(i)+floor(n));save()}}
const asset6Cache={}
function pic6(id){
 if(!asset6Cache[id])asset6Cache[id]=paintImg(id)
 return asset6Cache[id]}
for(let i=42;i<art.length;i++){
 document.documentElement.style.setProperty('--p'+i,'url('+art[i]+')');pic6(i)
}
function rect6(id,k){return grid6[id]?.[k]||[k%3*418, floor(k/3)*418,418,418]}
function ill6(id,k,w=50,h=w){
 let [x,y,a,b]=rect6(id,k),s=Math.min(w/a,h/b)
 return '<span aria-hidden="true" class="arttile6" style="display:inline-grid;place-items:center;pointer-events:none;vertical-align:middle;flex-shrink:0;width:'+w+'px;height:'+h+'px"><i style="display:block;width:'+s*a+'px;height:'+s*b+'px;background:var(--p'+id+') '+x*100/(1254-a)+'% '+y*100/(1254-b)+'% / '+125400/a+'% '+125400/b+'% no-repeat"></i></span>'
}
function chip6(g,id,k,x,y,w,h=w,flip=false){
 let a=pic6(id);if(!a.naturalWidth)return
 let [sx,sy,b,d]=rect6(id,k),scale=Math.min(w/b,h/d)
 g.save();g.translate(x,y);if(flip)g.scale(-1,1)
 g.drawImage(a,sx,sy,b,d,-scale*b/2,-scale*d/2,scale*b,scale*d);g.restore()
}
