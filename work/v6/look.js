// 云海来信 · 原野绘制
let dir5=0
for(let n=31;n<42;n++)document.documentElement.style.setProperty('--p'+n,'url('+art[n]+')')
for(let n=15;n<=16;n++)bitmaps[n].addEventListener('load',()=>tiles.clear())
function asset(i){let [k,x,y,w,h]=rects[i];return [k>=42?pic6(k):bitmaps[k-20],x,y,w,h]}
function stamp5(i,w=48,h=w,more=''){
 let [k,x,y,a,b]=rects[i],scale=Math.min(w/a,h/b)
 return '<i class="paint5 '+more+'" style="width:'+w+'px;height:'+h+'px"><i style="width:'+a*scale+'px;height:'+b*scale+'px;background:var(--p'+k+') '+x/(1254-a)*100+'% '+y/(1254-b)*100+'% / '+125400/a+'% '+125400/b+'% no-repeat"></i></i>'
}
function neighbour5(i){return faceArt6(i)}
function heroArt(){if(nflag('wear'))return [vector('hat'+S.hat+'s'+S.shirts,()=>me(248)),0,0,248,248]
 let phase=walking&&!mounted?dir5+[1,0,2,0][floor(stepTime*2.3)%4]:mode=='dance'?floor(T/210)%3:0
 return asset(phase)
}
function mat5(g,k,sz){let im=bitmaps[k-20];if(!im?.naturalWidth)return null;let pat=g.createPattern(im,'repeat');pat.setTransform(new DOMMatrix().scale(sz/im.width));return pat}
function meadow(g,ox,oy,y){
 let pat=mat5(g,35,935)
 if(pat){g.save();let i=area(ox+320,y);g.globalAlpha=.64;g.fillStyle=pat;g.fillRect(ox-4,oy-4,648,648);g.restore()}
}
function dirt(g,ps,w){
 let tex=mat5(g,36,750)
 line(g,ps,'#a4ab5166',w+23);line(g,ps,'#ddbe7175',w+14)
 let l=ps.map(([x,y])=>[x+4*sin(y*.026),y+5*cos(x*.032)])
 line(g,l,'#e5be79',w-2);line(g,l,tex||'#f3ce8c',w-6)
 for(let j=1;j<ps.length;j++){
 let [x,y]=ps[j],[x2,y2]=ps[j-1],d=hypot(x-x2,y-y2)
 if(!d)continue
 for(let p of [-1,1]){
 let r=rng((x*93+y*71+p)*991)
 for(let q=0;q<13;q++){
 let a=r(),b=(.5*w-9+r()*16)*p,u=x+(x2-x)*a+(y-y2)/d*b,v=y+(y2-y)*a+(x2-x)/d*b
 if(q<9)blob(g,u,v,1+r()*6,1+r()*3,q%3?'#fff1c161':'#a45d224f')
 else {let k=r()*3;line(g,[[u-4,v-k],[u,v+3],[u+2,v-4-k]],'#7181395a',1.7)}
 }}}
}
function riverDetail(g,x,y){
 let rnd=rng(y*71+x*8)
 for(let i=0;i<65;i++){let u=x+640*rnd(),v=y+640*rnd();blob(g,u,v,rnd()*58,3+rnd()*19,i%2?'#22769719':'#edf7be22',rnd()-.5)}
}
function paintShade(g,x,y){
 let pat=mat5(g,36,1008)
 if(pat){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.22;g.fillStyle=pat;g.fillRect(x-4,y-4,648,648);g.restore()}
 for(let i=0;i<20;i++){
 let a=centers[i],u=a.x,v=proj(a.x,a.y)
 if(![4,16,14,5,15,18].includes(i)||abs(u-x-320)>7350||abs(v-y-320)>5850)continue
 g.save();g.translate(u,v);g.scale(1,.71);let gr=g.createRadialGradient(0,0,0,0,0,6430),cl=({4:'#d7eeff',5:'#477a95',16:'#485284',14:'#819098',15:'#ffd187',18:'#ffbec8'})[i]
 gr.addColorStop(0,cl+'33');gr.addColorStop(.6,cl+(i==4?'e6':i==15?'a0':'64'));gr.addColorStop(1,cl+'00');g.fillStyle=gr;g.fillRect(-6450,-6450,12900,12900);g.restore()}
}
function atmosphere5(){
 let night=V().weather==3,even=V().weather==2
 c.save()
 let g=c.createRadialGradient(.46*width,.45*height,height*.19,.45*width,.44*height,width*.72)
 g.addColorStop(0,'#f4ffe000');g.addColorStop(.69,night?'#152b5426':'#2e524911');g.addColorStop(1,'#1d392e69')
 c.fillStyle=g;c.fillRect(0,0,width,height)
 if(!night&&V().weather!==1){
 c.globalCompositeOperation='screen'
 let x=(.22+.15*sin(T*.00015))*width,y=0
 let gr=c.createRadialGradient(x,y,1,x,y,height*.85)
 gr.addColorStop(0,even?'#ffaf5066':'#ffe9983b');gr.addColorStop(1,'#fff5a800')
 c.fillStyle=gr;c.fillRect(0,0,width,height)
 for(let i=0;i<7;i++){let t=i*78+sin(T*.0004+i)*17+x-280;polygon(c,[[t,0],[t+64,0],[t+490,height],[t+360,height]],i%3?'#fffacc07':'#fffacc0b')}
 }
 c.restore()
}
function under5(o){
 let {x,z,w}=o,a=o.type==='me'||o.type==='npc'||o.type==='visitor'
 if(o.type==='bed'||o.type==='star'||o.id===-6)return
 c.save();c.translate(x+w*.04,z-3);c.scale(1,a?.265:.36)
 let d=w*(a?.48:.59),g=c.createRadialGradient(0,0,0,0,0,d);g.addColorStop(0,'#37241087');g.addColorStop(.65,'#3d321639');g.addColorStop(1,'#2f2a0c00')
 c.fillStyle=g;c.fillRect(-d,-d,d*2,d*2);c.restore()
 if(w>138){c.save();c.translate(x+w*.18,z-w*.13);c.rotate(.23);c.scale(1,.53)
 let d=w*.58,g=c.createRadialGradient(0,0,0,0,0,d);g.addColorStop(0,'#372d2459');g.addColorStop(1,'#46513100');c.fillStyle=g;c.fillRect(-d,-d,d*2,d*2);c.restore()}
}
function water5(call,x0,y0,x1,y1){
 let ya=unproj(F+805,y0-195),yb=unproj(F+805,y1+270)
 for(let k=Math.max(0,floor(ya/52));k<yb/52;k++){
 let y=k*52;if(bridgeYs.some(b=>abs(b-y)<138))continue
 for(let s of [-1,1]){
 let u=ridge(y)+(143+noise(k,11*s)*39)*s,v=proj(u,y)
 if(u<x0-120||u>x1+120)continue
 if(noise(k,s)>.55)call(u,y,28,20+noise(k,s)*47)
 else{for(let j=0;j<8;j++){let xx=u+noise(k,j)*40-20,vv=v+noise(j,k)*22-11
 line(c,[[xx,vv],[xx-2+sin(j)*6,vv-6-noise(j,k)*19]],j%2?'#5e9856':'#9eb74b',2.4)}
 let x=u-48*s,z=v+sin(T*.001+k)*3
 for(let j=0;j<3;j++){let b=x+sin(k+j)*14,d=z+cos(k+j)*8;blob(c,b,d+3,12,6,'#24677baa');blob(c,b,d,12,7,j==0?'#adc855':'#75b564');blob(c,b,d-2,7,3,'#dcf59366')}
 if(k%2==0)picture(img(150),x,z,25,24)}
 }}
}
function clearShed(){dir5=0}

