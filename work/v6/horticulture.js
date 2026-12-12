// 一块连片耕地，只在土壤湿度、施肥或地形改变时重画。
let soilKey='',soilImg=null,soilLeft=F-696,soilTop=floor(proj(F,G))-137
function dirtBeds(plots){
 let k=plots.map((p,j)=>p+'_'+(fieldState(S.farm[j])===3?1:0)+(S.farm[j]?.fert?2:0)).join('/')
 if(k!==soilKey||!soilImg){
 soilKey=k
 let a=soilImg=document.createElement('canvas');a.width=1816;a.height=1032
 let g=a.getContext('2d');g.scale(2,2);g.translate(-soilLeft,-soilTop)
 function b(i){let {x,y}=bedCenter(i);return [x,proj(x,y)]}
 function trim(i){
 let r=rng(2345+i*231),[x,z]=b(i)
 for(let s of [-1,1])for(let axis of [0,1]){
 if(plots.includes(i+s*(axis?10:1))&&(axis||i%10!==(s>0?9:0)))continue
 for(let j=-5;j<=5;j++){
 let u=x+(axis?j*8:s*(42+r()*4)),v=z+(axis?s*(34+r()*5):j*6)
 blob(g,u,v+4,9+r()*6,5+r()*3,'#4d542961',r()*.45)
 blob(g,u,v+2,7+r()*5,5,'#9c5a2b');blob(g,u,v,6+r()*5,4,r()<.5?'#d99554':'#b57743')
 if(r()<.28){blob(g,u+3,v+5,4+r()*4,2,'#57351870');blob(g,u+3,v+3,5,3,'#ffe3a8')}
 if(r()<.6)for(let t=-1;t<2;t++){
 let px=u+(!axis?s*5:0),py=v+(axis?s*6:0)+6
 polygon(g,[[px-1,py],[px+t*(3+r()*7),py-5-r()*8],[px+3,py]],['#99bb2a','#658529','#cada50'][t+1])
 }
 }}}
 for(let i of plots){let [x,v]=b(i);blob(g,x,v+9,56,38,'#673c2552');trim(i)}
 for(let i of plots){let [x,v]=b(i)
 stamp(g,x-44,v-34,10,88,75,'#723922')
 stamp(g,x-43,v-36,9,86,73,'#a55d30')
 stamp(g,x-42,v-35,7,84,68,'#fac472')}
 plots.forEach((i,j)=>{
 let [x,z]=b(i),r=rng(23948+i*452),wet=fieldState(S.farm[j])===3
 let grad=g.createLinearGradient(x,z-31,x,z+31),tones=wet?['#713d26','#945033','#ae653d','#82432b','#6d3823']:['#a45530','#d58649','#df9856','#c57440','#95502a']
 tones.forEach((t,k)=>grad.addColorStop([0,.18,.36,.78,1][k],t));stamp(g,x-40,z-32,6,80,64,grad)
 for(let q=-1;q<=1;q++){
 let v=z+q*18
 let points=Array.from({length:10},(_,a)=>[x-37+a*8,v+1.6*sin(a*.67+q)+r()*1.6])
 for(let [col,w,dy] of [['#6c361f28',10,5],['#532d2336',4,6],['#ffd27d5a',6,0],['#ffe49840',2,-1]]){
 line(g,points.map(([x,z])=>[x,z+dy]),col,w)}
 }
 for(let q=0;q<145;q++){
 let u=x+r()*74-37,v=z+r()*56-28
 blob(g,u,v+r(),r()*2+.45,r()*1.3+.3,r()>.39?'#652d152d':'#ffedb249',r()-.5)
 if(q%17===0)blob(g,u,v-1.1,1.8,.88,'#ffe7b472')
 }
 if(S.farm[j]?.fert)for(let t=0;t<7;t++)blob(g,x+r()*58-29,z+r()*41-19,2.4,1.9,'#ffe5abbb')
 if(S.farm[j])blob(g,x,z+14,26,9,'#57291b53')
 })
 }
 c.drawImage(soilImg,soilLeft,soilTop,908,516)
}
function bridgePanel(x,y,n,j){
 let u=x+21*j,v=proj(u,y),r=rng(27362+j*93),rock=n>1
 let w=20.6,h=rock?141:138+r()*6,rad=rock?4:3
 let grad=c.createLinearGradient(u-10,v,u+10,v)
 let colors=rock?['#b59272','#ffe9be','#f7d9ac','#cf9870']:['#844321','#fed184',r()<.5?'#d38d4c':'#dc9c50','#ae5b2c']
 colors.forEach((t,i)=>grad.addColorStop([0,.18,.61,1][i],t))
 stamp(c,u-11,v-69,rad,22,h+10,'#89502e','#563520')
 stamp(c,u-10.3,v-71,rad,w,h,grad,'#8b573e')
 for(let q=0;q<19;q++){
 let a=u+r()*16-8,b=v+r()*96-56
 line(c,[[a,b],[a+r()*2,b+8],[a,b+12+r()*13]],q%2?'#71321b28':'#ffe2ad59',.6+r()*1.2)}
 if(rock){for(let a of [-1,1])line(c,[[u-9,v+21*a+(j%2)*12],[u+9,v+21*a+(j%2)*12]],'#a7754e94',2)}
 else{blob(c,u+3,v+4,3,8,'#97532a65');blob(c,u+2,v+6,2,5,'#8b3e1c66')}
 for(let s of [-1,1]){blob(c,u,v+53*s,3,2.7,'#5b3822');blob(c,u-1,v+53*s-1,1.5,1,'#ffecbb')}
}
function postTrim(u,v,stone){
 let grad=c.createLinearGradient(u-10,v,u+10,v)
 grad.addColorStop(0,stone?'#d9a16f':'#a4582b');grad.addColorStop(.33,stone?'#fff0c4':'#ffcc75');grad.addColorStop(1,stone?'#be8b5b':'#9a522d')
 stamp(c,u-9,v-33,4,18,46,grad,'#67371f')
 for(let q of [-30,-26,-3,0]){line(c,[[u-9,v+q],[u,v+q+2],[u+9,v+q]],'#884325',4);line(c,[[u-9,v+q-1],[u,v+q+1],[u+9,v+q-1]],'#ffe097',2)}
 blob(c,u,v-33,11,6,'#8a4e21');blob(c,u,v-35,10,5,stone?'#fff9d9':'#ffe2a1');blob(c,u,v-35,6,3,'#c68a51');blob(c,u,v-35,4,2,'#ffce79')
}
