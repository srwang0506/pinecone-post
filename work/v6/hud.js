const bb=(n,a,v='')=>'<button class="btn slim" data-a="'+a+'" data-v="'+v+'">'+n+'</button>'
function renderRadar(){
 if(!$('radar'))return
 let mini=$('radar').getContext('2d');mini.clearRect(0,0,300,300);mini.save();mini.translate(150,150);mini.scale(.064,.064);mini.translate(-player.x,-player.y)
 mini.fillStyle='#89c956';mini.fillRect(0,0,W,H)
 for(let [i,{x,y}] of centers.entries()){if(D(centers[i],player)>3950)continue;blob(mini,x,y,5880,5290,paint[i]);blob(mini,x,y,412,317,'#fee290')}
 for(let j=0;j<4;j++)line(mini,Array.from({length:101},(_,k)=>[k*456,hRoad(k*456,j)]),'#ffe5ab',134)
 for(let j=0;j<5;j++)line(mini,Array.from({length:81},(_,k)=>[vRoad(k*444,j),k*444]),'#ffe5ab',138)
 line(mini,Array.from({length:94},(_,k)=>[ridge(k*400),k*400]),'#48cade',320)
 blob(mini,13900,32355,1420,705,'#48cade')
 for(let i=0;i<4;i++)if(i!=2||V().build[1]){let y=bridgeYs[i],x=ridge(y);line(mini,[[x-231,y],[x+231,y]],'#a85929',132)}
 for(let o of radarObjects6()){if(!o.type||abs(o.x-player.x)>2180||abs(o.y-player.y)>2180)continue
 if(o.type=='hall'||o.type=='home'||o.type=='mill'){mini.fillStyle='#fff8c9';mini.fillRect(o.x-99,o.y-79,198,166);polygon(mini,[[o.x-144,o.y-35],[o.x,o.y-160],[o.x+144,o.y-35]],'#ca4939')}
 if(o.type=='seal'&&!nflag('bell'+o.town))blob(mini,o.x,o.y,58,58,'#623684')
 if(o.type=='mail')blob(mini,o.x,o.y,50,50,'#d53524')}
 if(path.length)line(mini,[[player.x,player.y],...path.map(p=>[p.x,p.y])],'#fff',49)
 for(let o of radarObjects6()){if(abs(o.x-player.x)>2340||abs(o.y-player.y)>2340)continue
 if(o.id>=18&&o.id<=26){let a=img(o.id);if(a[0].naturalWidth)mini.drawImage(...a,o.x-115,o.y-170,217,230)}
 if(o.type=='hall'||o.type=='mill'||o.type=='seed'||o.type=='home'||o.type=='airfield'&&!o.bob){let a=img(o.id);if(a[0].naturalWidth)mini.drawImage(...a,o.x-170,o.y-204,340,340)}
 }
 mini.restore();blob(mini,150,150,14,14,'#fff');blob(mini,150,150,10,10,'#14789f')
 $('coordinate').textContent='X '+round(player.x)+'　Y '+round(player.y)+'　▲ '+Math.max(0,100+altitude(player.x,player.y))
}
function oldMap6(){
 hide();let mapArt='<canvas id="chart" width="1130" height="584"></canvas>'
 $('shade').innerHTML='<section class="atlas4"><div class="atlasTop"><strong>松果远行地图</strong>　 已到访 '+V().seen.filter(Boolean).length+' / 20　　风铃 '+sealed()+' / 20　　<small>选择目的地，可步行寻路或搭乘热气球</small></div>'+mapArt+centers.map(({x,y},i)=>'<button class="pin4 '+(scene==i?'here':'')+'" data-a="route" data-v="'+i+'" style="left:'+x/W*100+'%;top:'+(54+y/H*566)+'px"><i class="dest" style="'+cssSprite(buildings[i])+'"></i><b>'+((i==13&&!V().build[1]||i==19&&(!V().stars||!V().flights))?'◇ ':'')+names[i]+(nflag('bell'+i)?' ★':'')+'</b></button>').join('')+'<button class="close round" onclick="hide()">×</button></section>'
 $('shade').querySelector('section').insertAdjacentHTML('beforeend','<i class="where4" style="left:'+player.x/W*100+'%;top:'+(54+player.y/H*566)+'px"></i>');let g=$('chart').getContext('2d')
 g.save();g.fillStyle='#a6cb77';g.fillRect(0,0,1130,584);g.scale(1130/W,566/H)
 for(let i=0;i<20;i++){let {x,y}=centers[i];blob(g,x,y,6590,5780,paint[i])}
 for(let j=0;j<4;j++)line(g,Array.from({length:101},(_,k)=>[k*456,hRoad(k*456,j)]),'#ffe4a9',136)
 for(let j=0;j<5;j++)line(g,Array.from({length:81},(_,k)=>[vRoad(k*444,j),k*444]),'#ffe4a9',134)
 line(g,Array.from({length:94},(_,k)=>[ridge(k*400),k*400]),'#41c8e5',350)
 line(g,Array.from({length:110},(_,k)=>[k*440,coast(k*440)+1150]),'#47c3e0',2380)
 blob(g,13900,32355,1420,705,'#48cade');blob(g,41280,31440,4569,4555,'#41c8e5');blob(g,41280,31440,3990,3980,'#def086')
 for(let i=0;i<4;i++)if(i!=2||V().build[1]){let y=bridgeYs[i],x=ridge(y);line(g,[[x-231,y],[x+231,y]],'#a85929',145)}
 for(let o of objects4){if(o.id>=18&&o.x%137<23&&o.id<=26){let a=img(o.id);if(a[0].naturalWidth)g.drawImage(...a,o.x-111,o.y-185,195,258)}}
 g.restore();let x=player.x/W*1130,y=player.y/H*566;blob(g,x,y,12,12,'#fff3be');blob(g,x,y,9,9,'#dc4f38')
}
for(let j=0;j<5;j++)document.documentElement.style.setProperty('--sheet'+j,'url('+art[26+j]+')')
function cssSprite(i){let [x,y,w,h]=frames[i];return 'background-image:var(--sheet'+floor(i/9)+');background-size:'+125400/w+'% '+125400/h+'%;background-position:'+100*x/(1254-w)+'% '+100*y/(1254-h)+'%'}
function map(){return atlasBook6()}
function route(i){
 let array=['广场喷泉 · 休息许愿','湖畔钓鱼 · 潜水','布置树屋 · 买家具','开垦 · 盖房 · 修桥','乘雪橇 · 猜谜','水晶回声 · 捉萤火虫','游乐场 · 翻牌','分拣包裹 · 七封信','领养 · 收取产物','烹饪 · 招待客人','花粉配对 · 培育','拜访邻居 · 回礼','九大柜台 · 高价收购','采木 · 加工','挖矿 · 晶石','拾贝 · 扬帆','连星 · 航海','工艺定制 · 造船','捕蝶 · 采丝','岛主宝箱 · 图鉴']
 let locked=i==13&&!V().build[1]||i==19&&(!V().stars||!V().flights)
 panel(names[i],row('<span class="dest big" style="'+cssSprite(buildings[i])+'"></span>','<div>'+array[i]+'<p>距离 '+round(D(player,landing(i)))+'　·　'+(nflag('bell'+i)?'风铃已点亮':'风铃待发现')+'</p></div>')+row(bb('返回地图','map'),locked?btn(i==13?'修桥':'查航线',i==13?'buildPage(1)':'islandGate()','green'):row(i!=19&&scene!=19?bb('步行前往','walk',i):'',bb('热气球直达','fly',i),bb('室内街区','indoors6',i),[14,1,5].includes(i)?bb('深度探索','zone6',[14,1,5].indexOf(i)):'',btn(i==3?'经营农场':'进入场景','go('+i+')','green'))),732)}
function help(){panel('晚星车站 · 徒步手册','<div class="guide4">点地面行走，点建筑、居民或作物会自动靠近后互动。K 找街坊、约出游、逛夜市、游园会和伙伴旅行社，C 拉近农田，U 育种，L 看小报，Y 修水渠与地区建筑，O 出海，G 接货运单，T 进入晚星车站，N 打开本地环线，I 进入室内街区，P 进入空港，按 F 全屏。也可用 WASD 或方向键移动，按 E 与最近的对象互动。<p>滚轮或左下角 ± 调整镜头。按 M 选择地点，步行会自动绕路，热气球可直达。按 R 乘车，空格跳跃。按 Esc 取消行程或收起投掷物。</p><p>按 J 打开旅行手账，按 V 留影。飞行、岛屿修缮和交付委托能积攒声望。从「建造」进入「家园设施」放置花房等建筑。</p><p>点左上角信封找站长。领取邮袋，按顺序找红信箱。按 Q 选择投掷物，再点风铃柱。路上能采花、摘果、挖石、和居民换材料。</p><p>在农场里直接点作物。点「农具」开垦和浇水。要集中管理所有地块，点右下「经营菜园」。进屋后点「出门」回到室外。</p></div>'+row(bb('地图','map'),bb('邮路','quest'),btn('偏好与存档','settings()'),btn('更多玩法','guide()')),755)}
function toolbox(){panel('随身农具　'+L().plots+' / 60 格',grid(['自动','种子','浇水','施肥','除虫','收获','开垦'].map((n,i)=>'<button data-a="tool" data-v="'+i+'" class="cell storeEntry">'+icon(['bud','pack','can','soilbag','bug','basket','spade'][i],50)+n+'</button>').join('')+'<button class="cell storeEntry" onclick="hide();batch()">'+icon('water',50)+'一键照料</button><button class="cell storeEntry" onclick="plantAllPage()">'+icon('pack',50)+'整片播种</button>')+'<p>沿田边的 ＋ 开垦。按 Esc 恢复自动照料。</p>'+row(bb('田间近景','nearCam6'),bb('育种温室','breeding6'),airBtn('家园设施','yard5','green'),btn('作物图鉴','journal()'),btn('种子铺','seeds()'),btn('经营菜园','go(3)')),736)}
function act(a,i){
 let actions={diary6,market6:()=>market6.open(),fair6:()=>fair6.open(),companion6:()=>companion6.open(),multi6:()=>plantAllPage(),batch6:()=>batch(),nearCam6,works6,sail6:()=>sail6.open(),revive6:()=>revive6.open(scene),gazette6:()=>gazette6.open(),meadow6:()=>meadow6.open(),breeding6:()=>breeding6.open(),cargo6:()=>cargo6(),station6:()=>region6(),local6:()=>local6(),track6,harv6:harvest6,indoors6:j=>interiors6.open(Number.isInteger(j)&&j>=0&&j<20?j:scene),zone6:openZone6,album:()=>album5(),port,profile,help,journey,settings,map,route,quest,bag,mall,pet,build:building,tools:toolbox,daily:dailyPage,craft:crafts,full:fullScreen,throw:throws,photo:()=>{hide();document.body.classList.toggle('quiet4')},
 use:()=>{let o=closest();o?choose(o):toast('走近建筑、居民或农田再互动')},tool:()=>{hide();held=-1;chooseTool(i)},arm:()=>{hide();held=i;tool=0;overlay();toast('点目标投出'+handNames[i])},
 normal:()=>zoomBy(0),closer:()=>zoomBy(1),further:()=>zoomBy(-1),ride:()=>{hide();mounted=!mounted;if(mounted)notice6('ride');overlay();remember();tone(9)},stop:stopWalk,
 walk:()=>navigate(i),fly:()=>enter(i,landing(i)),inside:()=>go(scene),farm:()=>enter(3,landing(3)),
 mail:()=>findTarget(stops()[nflag('mail')-1],'mail'),bell:()=>findTarget(scene,'seal'),friend:()=>findTarget(scene,'npc'),nextBell:()=>findTarget(ord.find(k=>!nflag('bell'+k))??scene,'seal'),replay:()=>chime(i),
 wave:()=>{if(i===undefined)i=scene;greetNPC6(i);glow(player)},
 register:()=>{if(!nflag('mail'))flag('mail');save();overlay();quest()},emote:()=>panel('动作与表情',row(bb('跳舞','dance'),bb('跳跃','jump'),bb('挥手','wave',scene),btn('装扮','closet()'),bb('留影','photo'),bb('全屏','full'))+row(...['好久不见！','等一等我','出发吧！','好开心呀'].map((n,j)=>bb(n,'speak',j)))),jump:()=>{hide();jumpAt=T;notice6('jump')},dance:()=>{hide();mode='dance';notice6('dance');glow(player)},speak:()=>{hide();float(['好久不见！','等一等我','出发吧！','好开心呀'][i])}}
 actions[a]?.(i)
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-a]');if(active&&b)act(b.dataset.a,+b.dataset.v)})
function zoomBy(i){goal=clamp(i?goal*(i>0?1.18:.8475):.695,.33,2.05);if($('zoomValue'))$('zoomValue').textContent=round(goal*100)+'%'}
function badge(i,n,a,attr=''){return '<button aria-label="'+n+'" class="pin5 '+attr+'" data-a="'+a+'">'+stamp5(i,47,44)+'<b>'+n+'</b></button>'}
function overlay(){
 if(!active)return
 if(laying>=0)return yardTools()
 if(study6)return fieldBar6()
 let farm=scene==3,hsv=tool?['','播种','浇水','施肥','除虫','收获','开垦'][tool]:held>=0?handNames[held]:travelTo>=0?'去'+names[travelTo]:''
 let note=hsv?hsv+'　×':nextTask(),weather=['晴','雨','暮','夜'][V().weather]
 bar.innerHTML='<div class="user5"><button class="who5" data-a="profile"><i class="head5">'+(nflag('wear')?me(74):stamp5(0,78,88))+'</i><div class="nick5"><b>'+safe(S.name)+'</b><small>Lv. '+level()+'</small><i><u style="width:'+((level()==12?48:L().xp%48)/48*100)+'%"></u></i><em>'+stamp5(31,24,22)+S.gold+'</em></div></button>'+
 '<button class="task5" data-a="'+(hsv?'stop':'quest')+'">'+stamp5(23,27,24)+note+(hsv?'':' <span>›</span>')+'</button></div>'+
 '<div class="site5"><button data-a="map"><small>'+weather+'</small><b>'+names[scene]+'</b><em>⌄</em></button><small id="coordinate"></small></div>'+
 '<div class="util5"><button class="news6 neighbors6" data-a="diary6">'+nbAvatar6(9,36,35)+'街坊 K</button><button class="news6" data-a="gazette6">'+stamp5(23,38,30)+'小报</button>'+badge(28,'每日','daily')+badge(29,'旅途','journey')+badge(26,'手册','help')+badge(30,'设置','settings')+'</div>'+
 '<div class="eye5"><button data-a="photo" title="留影">◉</button><button data-a="full" title="全屏">⛶</button></div>'+
 '<div class="globe5"><button class="comp5" data-a="map" title="地图 M"><canvas width="300" height="300" id="radar"></canvas><b>北</b></button><div><button data-a="further" aria-label="缩小">−</button><button data-a="normal" id="zoomValue">'+round(goal*100)+'%</button><button data-a="closer" aria-label="放大">＋</button></div></div>'+
 '<div class="tray5">'+badge(18,'地图','map')+badge(19,'仓库','bag')+badge(20,farm?'建造':'工坊',farm?'build':'craft')+badge(21,farm?'农具':'农场',farm?'tools':'farm')+badge(22,'投掷','throw',held>=0?'on':'')+badge(23,'邮路','quest')+badge(24,'百货','mall')+badge(25,'伙伴','pet')+badge(27,mounted?'下车':'乘车','ride',mounted?'on':'')+'</div>'+
 '<div class="railKey6"><button data-a="station6">'+ill6(49,0,41,34)+'晚星车站<kbd>T</kbd></button><button data-a="local6">环行邮路 '+trekCount6(scene)+'/8<kbd>N</kbd></button><button data-a="indoors6" data-v="'+scene+'">室内街区<kbd>I</kbd></button><button class="freightB6" data-a="cargo6">'+(cargoActive6()?'货运 · '+(cf6('leg')+1)+' / '+cf6('length'):'车站货运')+'<kbd>G</kbd></button><button data-a="works6">庄园营造<kbd>Y</kbd></button>'+([14,1,5].includes(scene)?'<button data-a="zone6" data-v="'+[14,1,5].indexOf(scene)+'">深度探索</button>':'')+'</div><div class="east5"><button class="flight5" data-a="port">'+stamp5(40,98,76)+'<b>空港</b></button><button class="farming6 farmKey6" data-a="sail6">'+stamp5(26,39,38)+'出海登岛</button><button class="farming6" data-a="breeding6">'+sprite(71,41,40)+'育种温室</button><button class="farming6" data-a="meadow6">'+ill6(52,0,47,44)+'苜蓿农庄</button><button class="farming6" data-a="nearCam6">'+sprite(60,40,39)+(study6?'退出近景':'田间近景')+'</button></div>'+
 '<div class="context5"><button data-a="emote" title="动作与装扮">♬</button><button data-a="inside" title="进入场景">'+stamp5(33,34,32)+(farm?'经营菜园':'进入场景')+'</button><button data-a="use"><b>E</b>互动</button></div>'+
 '<button class="back4" data-a="photo">退出留影</button>'
 renderRadar()
}

