const routeTitles6=['琥珀矿洞','晴帆湖','月灯森林']
function openZone6(i){[mine6,lake6,forest6][i].open()}
function stBtn6(txt,act,n=0,cls=''){return '<button data-st6="'+act+'" data-no="'+n+'" class="'+cls+'">'+txt+'</button>'}
function region6(){
 let count=[0,1,2].reduce((s,i)=>s+buff6(i),0)
 airScreen(45,'<canvas id="stationFX6" width="1200" height="700"></canvas><div class="stHead"><div><small>松 果 邮 局　／　山 海 环 线</small><h1>晚星车站</h1></div><div>'+stBtn6('货运所','loads')+stBtn6('建设工坊','build')+stBtn6('空港','air')+stBtn6('返回原野','exit')+'</div></div><div class="stWalk">'+stamp5(0,95,113)+'</div><button class="stVendor" data-st6="build" data-no="0">'+ill6(49,5,153,159)+'</button><div class="stHint">点击站前广场行走　·　选一条支线出发　·　车站建设 '+count+' / 9</div><div class="stRail">'+routeTitles6.map((n,i)=>stBtn6('<i style="background-image:var(--p'+(42+i)+')"></i><span><small>0'+(i+1)+'　'+['井下邮班','湖上渔汛','追踪摄影'][i]+'</small><b>'+n+'</b></span><em>›</em>','zone',i)).join('')+'</div>','station6')
 let root=$('shade').firstChild,ctx=$('stationFX6').getContext('2d'),hero=root.querySelector('.stWalk'),xx=582,yy=497,x=xx,y=yy,init=performance.now(),last=0
 root.onpointerdown=e=>{if(e.target.closest('button'))return;let r=root.getBoundingClientRect();xx=clamp((e.clientX-r.left)*1200/r.width,108,1040);yy=clamp((e.clientY-r.top)*700/r.height,392,540)}
 skyLoop((t,d)=>{
 let time=(t-init)/1000,a=(time+5.6)%20,l=a<6?232+(6-a)**2*35:a<12?232:232-(a-12)**2*31
 let v=pt(xx-x,yy-y),m=hypot(v.x,v.y),walking=m>2,speed=walking?Math.min(1,387*d/m):0;x+=v.x*speed;y+=v.y*speed
 let fr=walking?3+[0,1,0,2][floor(time*10)%4]:0;if(last!=fr){hero.innerHTML=stamp5(fr,95,113);last=fr}
 hero.style.cssText='left:'+x+'px;top:'+y+'px;transform:translate(-50%,-100%) scale('+(v.x>0&&walking?-1:1)*(y/500)+','+(y/500)+')'
 ctx.clearRect(0,0,1200,700)
 for(let j=0;j<13;j++){let a=(time*.47+j/13)%1;blob(ctx,l-55+89*a+10*sin(j),273-119*a,8+a*31,11+a*24,'rgba(255,242,220,'+(.44*(1-a))+')')}
 for(let j=0;j<4;j++){let u=l+j*183;blob(ctx,u,371,95,9,'#37142b75');chip6(ctx,49,j===0?0:j===3?2:1,u,371-[69,57,57,62][j],186,145)}
 for(let j=0;j<52;j++){let a=(time*.16+noise(j,3))%1;blob(ctx,1190*noise(j,1)+24*sin(a*tau),540*noise(j,2)-40*a,1.7,1.7,'rgba(255,243,149,'+sin(a*PI)+')')}
 for(let j=0;j<count;j++)chip6(ctx,49,6,304+j*74,76+18*sin(j*.45+time*.63),38,60)
 })
}
function railShop6(){
 let can=[0,1,2].every(i=>rank6(i)>0)
 panel('晚星车站　·　支线建设　'+S.gold+' 币','<div class="workshops6">'+routeTitles6.map((n,i)=>{
 let t=buff6(i),a=[['长明灯多储 2 格油','载压上限 +2','主矿物每次多 1 份'],['拉力降低 8%','拉力降低 16%','拉力降低 24%'],['对焦时间缩短 0.12 秒','对焦时间缩短 0.24 秒','对焦时间缩短 0.36 秒']][i]
 return '<div><div class="postcard" style="background-image:var(--p'+(42+i)+')"></div><h3>'+n+'　'+('★'.repeat(t)+'☆'.repeat(3-t))+'</h3><p>印记 '+purse6(i)+'　·　累计 '+rank6(i)+'</p><small>'+(a[t]||'支线已竣工')+'</small>'+row(t===3?'':stBtn6([1,3,6][t]+' 印记升级','level',i,'btn green'),stBtn6('去探索','zone',i,'btn'))+'</div>'
 }).join('')+'</div><p>采矿、钓鱼和拍摄可获得各地印记。每完成一级工程，广场上就会多亮一盏灯。</p>'+row(stBtn6('回站台','home',0,'btn'),can&&!nflag('united6')?stBtn6('领取三地通车礼','gift',0,'btn green'):'',stBtn6('返回原野','exit',0,'btn')),1040)}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-st6]');if(!b)return
 let i=+b.dataset.no||0,t=buff6(i)
 switch(b.dataset.st6){
 case 'home':return region6()
 case 'loads':return cargo6()
 case 'air':return port()
 case 'exit':hide();if(active)overlay();return
 case 'build':return railShop6()
 case 'zone':return openZone6(i)
 case 'level':if(t>=3)return;let cost=[1,3,6][t];if(purse6(i)<cost)return toast('还差 '+(cost-purse6(i))+' 枚当地印记')
 flag('v6spent'+i,nflag('v6spent'+i)+cost);flag('v6level'+i,t+1);gain(45,10,'新站灯已点亮');railShop6();return
 case 'gift':if(!nflag('united6')&&[0,1,2].every(i=>rank6(i))){flag('united6');incSK('rep',18);gain(300,32,'通车礼 · 另得 18 声望');railShop6()}return
 }})

