'use strict';
// Beyond the old five-chart campaign. IDs use row * 100 + column on these charts only.
CARDS.push(
 ['破潮桨',64,0,[4,1,1],[6,3,2]],
 ['海岬号角',65,3,[0,3,2,1,0,1],[0,6,3,2,0,1]],
 ['云帆',66,0,[4,0,2,0,0,1],[6,2,4,0,0,1]],
 ['铆甲阵',67,2,[0,3,6],[0,6,9,0,2]],
 ['日冕剑',68,1,[1,7,1],[2,11,2]],
 ['月镜步',69,3,[3,0,3,1,0,1],[5,0,6,2,0,1]]
);
Object.assign(PLACES,{
 mission:['航路任务',14,'compass','到达后选择任务行动。'],
 keep:['守望塔',12,'castle','完成前置任务后击退守卫。']
});
const eastward=g=>(g.ch||0)>=5;
const newSeas=[
 {
 name:'潮门列岛',port:'雾笛港',cover:70,icon:'drop',tag:'潮门',cards:[26,27],
 width:14,rows:5,last:[17,12,10],spawn:201,focus:202,goals:[207],need:1,gate:'巨鲸海峡',boss:212,
 places:[['海门灯塔','礁背巨卫',48,8,38]],foe:['吞舟海妖',74,9,35],
 hint:'在南、北两座汐台测潮，攻下海门灯塔。再到东侧开一座闸门即可挑战海妖，开启双闸能消除浪盾。',
 tips:'潮汐每两回合切换。退潮时浅湾只消耗 1 移动，涨潮时需 3 移动。海妖的浪盾每次抵挡 3 攻击。你可以绕路开第二道闸，也可以保留时间强攻。',
 ending:'两岸的水位终于落下。搁浅的信使指向云层，那里漂浮着一座没有船帆的港口。',
 sites:{201:'home',202:'vault',102:'mine',304:'well',205:'town',105:'vault',4:'foe',204:'foe',402:'foe',305:'mine',208:'well',210:'town',10:'vault',410:'mine',111:'well',310:'foe',211:'foe'},
 holes:[7,107,307,407,6,408,401,12],waters:[104,203,206,209,311,108,306],
 tasks:{
  103:['北汐台','drop',19,'北岸测潮',3,1],303:['南汐台','drop',14,'南岸测潮',3,1],
  109:['白浪闸','guard',13,'开启北闸',2,3],309:['赤礁闸','sword',12,'开启南闸',1,3]
 }},
 {
 name:'云帆商路',port:'绢帆港',cover:71,icon:'ship',tag:'护航',cards:[28,29],
 width:16,rows:6,last:[19,14,12],spawn:301,focus:302,goals:[308],need:1,gate:'浮空王庭',boss:214,
 places:[['铁锁关塔','锁链雷鸟',54,8,50]],foe:['夺帆领主',86,9,39],
 hint:'取帆布与龙骨，在船坞组装云舟。攻下铁锁关塔后护送商船，经一处驿站验印，交船到浮空港，再挑战领主。',
 tips:'造好云舟后每回合多 1 移动。接船后每回合最多用 3 点移动赶路，验印另付 1 移动。回合结束若不在港镇或已验印的驿站，要用 2 剩余护甲挡风，否则船体损失 1。船体归零即失败。北驿送 2 星火，南驿恢复 5 生命，只能选一站。',
 ending:'最后一艘商船平安抵港。船底压着两片镜子，一片映着太阳，另一片映着月光。',
 sites:{301:'home',302:'vault',202:'mine',102:'well',204:'town',304:'mine',305:'well',405:'town',105:'foe',205:'vault',307:'town',309:'town',210:'well',311:'mine',211:'vault',212:'foe',413:'well',412:'foe',113:'town',512:'vault',106:'foe',407:'foe',303:'foe'},
 holes:[8,108,208,408,508,207,404,501,502,509,111,112,410,213,7,9,14,513],
 tasks:{
  103:['织帆坊','wind',41,'装载帆布',6,2],403:['龙骨坞','guard',13,'装载龙骨',6,2],
  306:['造船坞','ship',42,'组装云舟',3,2],
  110:['北风驿','gem',14,'北驿验印',0,1],411:['南风驿','heart',19,'南驿验印',0,1],
  313:['浮空港','anchor',41,'交付商船',0,0]
 }},
 {
 name:'日月镜海',port:'映星港',cover:72,icon:'rift',tag:'双塔',cards:[30,31],
 width:18,rows:7,last:[22,17,14],spawn:301,focus:302,goals:[107,507],need:2,gate:'镜心圣城',boss:316,
 places:[['日冕塔','烁日金狮',53,8,36],['月轮塔','逐月灵鹿',55,8,53]],foe:['镜海之主',99,10,55],
 hint:'以日坛、月坛分别解锁对应塔。双塔攻克后，先点亮首攻塔同侧的镜台，在中镜台解开三盏灯的联动机关，再点亮对侧镜台，最后进入镜心圣城。',
 tips:'日塔先破，下回合起每回合多 2 攻击。月塔先破则每回合多 2 护甲。双塔均攻克后，在塔上花 1 移动可穿镜到另一塔。首领白昼有 4 点镜盾，夜里镜盾消失，但反击照常增强。',
 ending:'三面镜子拼出一片完整的海天。雾尽时，八片海域的灯火连成一条归途。初潮港的钟声从身后响起。',
 sites:{301:'home',302:'vault',202:'mine',102:'well',402:'town',503:'mine',203:'town',104:'vault',505:'vault',106:'town',506:'town',206:'well',406:'well',108:'mine',508:'mine',109:'well',509:'well',112:'town',512:'town',312:'well',314:'vault',414:'town',215:'town',304:'foe',204:'foe',404:'foe',210:'foe',410:'foe',315:'foe',214:'foe',415:'foe',4:'mine',611:'vault'},
 holes:[7,207,307,407,607,6,8,606,608,303,305,306,308,309,211,411,2,16,601,616,115,515,412,209,614],
 tasks:{
  103:['日坛','sun',43,'唤醒日印',1,3],504:['月坛','moon',58,'唤醒月印',2,3],
  111:['日镜台','sun',56,'点亮日镜',3,1],313:['中镜台','star',59,'三灯齐明',0,1],511:['月镜台','moon',58,'点亮月镜',3,1]
 }}
];
CHAPTERS.push(...newSeas);
function chapterLimit(ch,diff){return CHAPTERS[ch].last?.[diff]??DIFF[diff][1]}
const oldSea={cells:CELLS,near:NEAR,pos:POS,width:910,height:474.4};
function seaGeometry(m){
 const cells=[],near={},pos={};
 for(let r=0;r<m.rows;r++)for(let c=0;c<m.width-r%2;c++){
  const id=100*r+c;
  if((r===0||r===m.rows-1)&&(c===0||c===m.width-1-r%2)||m.holes.includes(id))continue;
  const p={id,r,c,x:55+100*c+50*(r%2),y:64+86.60254*r};
  cells.push(p);pos[id]=p
 }
 for(const t of cells)near[t.id]=cells.filter(v=>v!==t&&Math.hypot(t.x-v.x,t.y-v.y)<101).map(v=>v.id);
 for(const id of [...m.goals,m.boss,...Object.keys(m.tasks),...Object.keys(m.sites)])if(!pos[id])throw Error(m.name+' 缺少地点 '+id);
 return {cells,pos,near,width:m.width*100+10,height:128+86.60254*(m.rows-1)}
}
const eastCharts=newSeas.map(seaGeometry);
function seaFor(g){return eastward(g)?eastCharts[g.ch-5]:oldSea}
function startEast(hero,diff,ch,seed,entry){
 const m=CHAPTERS[ch],g=start(hero,diff,seed);
 const kit=entry||{cards:[0,0,0,1,1,1,2,2,3,3,4,4,5,6,9,13,15,16,20,21,22,24],gold:5,spark:3,ally:true,scores:[]};
 Object.assign(g,{ch,entry:kit,pos:m.spawn,prev:m.spawn,tiles:{},log:[],deck:[],hand:[],last:m.last[diff],ally:kit.ally,
   spark:kit.spark,gold:kit.gold,phase:1,cargo:'',hull:0,stamp:0});
 for(const {id} of seaFor(g).cells){
  const no=m.goals.indexOf(id),task=m.tasks[id];
  const k=task?'mission':id===m.boss?'boss':no>=0?'keep':m.sites[id]||'wild';
  const t=g.tiles[id]={id,k,no,terrain:m.waters?.includes(id)?2:Math.floor(random(g)*4),done:false,seen:['boss','mission','keep','home','town'].includes(k)};
  if(task)[t.name,t.icon,t.pic]=task;
  if(k==='keep'){t.name=m.places[no][0];setGuardian(t,m.places[no].slice(1),diff)}
  if(k==='boss'){t.name=m.gate;setGuardian(t,m.foe,diff)}
  if(k==='home')t.name=m.port;
  if(k==='home'||k==='town')t.offer=shuffle(g,ELITE.concat(m.cards)).slice(0,3);
  if(k==='foe'){
   const [name,hp,dmg]=ENEMY[Math.floor(random(g)*4)];
   t.enemy=name;t.hp=t.max=scaledHealth(hp+ch*2,diff);t.dmg=dmg+ch
  }
 }
 if(ch===7)g.lamps=[2,3,5,6][(g.origin>>>0)%4];
 g.deck=shuffle(g,kit.cards).concat(m.cards.slice().reverse());
 reveal(g,g.pos);reveal(g,m.focus);turnStart(g);note(g,m.hint);
 return g
}
function highTide(g){return Math.floor((g.round-1)/2)%2===1}
function channelCount(g){return +g.tiles[109].done + +g.tiles[309].done}
function convoyActive(g){return g.ch===6&&g.lit.length>0&&!g.tiles[313].done}
function sailLeft(g){return 3-(g.sailed||0)}
function travelBudget(g){return convoyActive(g)?Math.min(g.pool[0],sailLeft(g)):g.pool[0]}
function docked(g,t){return !!t.offer||t.id===g.stamp}
function mirrors(g){return g.lit[0]===1?[511,313,111]:[111,313,511]}
function eastTargets(g){
 const remaining=ids=>ids.filter(id=>!g.tiles[id].done);
 if(g.ch===5){
  const pre=remaining([103,303]);
  return pre.length?pre:!g.lit.length?[207]:!channelCount(g)?[109,309]:[212]
 }
 if(g.ch===6){
  const pre=remaining([103,403]);
  return pre.length?pre:!g.tiles[306].done?[306]:!g.lit.length?[308]:!g.stamp?[110,411]:!g.tiles[313].done?[313]:[214]
 }
 const choices=[103,504].map((id,i)=>g.tiles[id].done?chapter(g).goals[i]:id);
 const left=remaining(choices);
 return left.length?left:[remaining(mirrors(g))[0]??316]
}
function eastLock(g,t){
 if(t.done)return '';
 const done=id=>g.tiles[id].done;
 if(g.ch===5){
  if(t.k==='keep'&&!(done(103)&&done(303)))return '先完成南北两处测潮';
  if([109,309].includes(t.id)&&!g.lit.length)return '先夺下海门灯塔';
  if(t.k==='boss'&&!channelCount(g))return '先攻下灯塔并开启至少一道闸门'
 }
 if(g.ch===6){
  if(t.id===306&&!(done(103)&&done(403)))return '先收集帆布和龙骨';
  if(t.k==='keep'&&!done(306))return '先在造船坞组装云舟';
  if([110,411].includes(t.id)){
   if(!g.lit.length)return '先夺下关塔，接应商船';
   if(g.stamp)return '已在另一处驿站验印'
  }
  if(t.id===313&&!g.stamp)return '先在南北任意一处驿站验印';
  if(t.k==='boss'&&!done(313))return '须先将验印的商船交付浮空港'
 }
 if(g.ch===7){
  if(t.k==='keep'&&!done([103,504][t.no]))return t.no?'先唤醒月印':'先唤醒日印';
  if(mirrors(g).includes(t.id)){
   if(g.lit.length<2)return '先夺下日冕塔和月轮塔';
   const next=mirrors(g).find(id=>!done(id));
   if(t.id!==next)return '先点亮'+g.tiles[next].name
  }
  if(t.k==='boss'&&!mirrors(g).every(done))return '先按镜序点亮三面镜台'
 }
 return ''
}
function eastBonus(g,i){
 if(g.ch===6&&g.tiles[306].done&&i===0)return 1;
 if(g.ch===7&&g.lit.length&&i===1+g.lit[0])return 2;
 return 0
}
function eastWard(g,t){
 if(t.k!=='boss')return 0;
 if(g.ch===5&&channelCount(g)<2)return 3;
 if(g.ch===7&&!night(g))return 4;
 return 0
}
function eastPrize(g,t){
 g.lit.push(t.no);
 if(g.ch===5)return '海门已开 · 去东岸开启任一闸门';
 if(g.ch===6){g.sailed=0;g.hull=[4,3,2][g.diff];return '商船已跟随 · 选择北风驿或南风驿验印'}
 if(g.lit.length===1)return '先破'+t.name+' · 下回合起每回合 +2 '+(t.no?'护甲':'攻击');
 return '双塔贯通 · 先点亮'+g.tiles[mirrors(g)[0]].name
}
const mirrorMasks=[3,7,6];
function taskOptions(g,t){
 const m=chapter(g),task=m.tasks[t.id];
 if(!task||t.done||eastLock(g,t))return [];
 if(g.ch===7&&t.id===313)return ['左镜','中镜','右镜'].map((verb,i)=>({verb,res:0,n:1,mask:mirrorMasks[i],ok:g.pool[0]>=1}));
 const [,,,verb,res,n]=task;
 const choices=[[verb,res,n]];
 if(n&&res!==0)choices.push(['改用人力',0,res===3&&n===1?2:3]);
 return choices.map(([verb,res,n])=>({verb,res,n,ok:(res===6?g.gold:res===3?g.spark:g.pool[res])>=n}))
}
function eastAction(g,cmd,n){
 const t=g.tiles[g.pos];
 if(fight(g)||g.reward||g.over)return false;
 if(cmd==='warp'){
  if(g.ch!==7||t.k!=='keep'||g.lit.length!==2||g.pool[0]<1)return false;
  g.pool[0]--;g.prev=g.pos;g.pos=chapter(g).goals[1-t.no];g.hit=false;
  reveal(g,g.pos);note(g,'穿镜抵达'+tileName(g.tiles[g.pos])+' · 移动 −1');return true
 }
 if(cmd!=='work'||!Number.isInteger(n))return false;
 const opt=taskOptions(g,t)[n];if(!opt?.ok)return false;
 if(opt.res===6)g.gold-=opt.n;
 else if(opt.res===3)g.spark-=opt.n;
 else g.pool[opt.res]-=opt.n;
 if(opt.mask){
  g.lamps^=opt.mask;
  if(g.lamps!==7){note(g,'转动'+opt.verb+' · 移动 −1，三灯同亮即可解锁');return true}
 }
 t.done=true;
 let result=chapter(g).tasks[t.id][3]+(opt.n?' · '+STAT[opt.res]+' −'+opt.n:'');
 if(g.ch===5&&[109,309].includes(t.id))result+=channelCount(g)===2?' · 浪盾消散':' · 海峡已开，可再开一闸破盾';
 if(g.ch===6){
  if(t.id===306)result+=' · 下回合起每回合 +1 移动';
  if(t.id===110||t.id===411){
   g.stamp=t.id;
   if(t.id===110){receive(g,[0,0,0,2]);result+=' · 星火 +2'}
   else{receive(g,[0,0,0,0,5]);result+=' · 恢复 5 生命'}
  }
  if(t.id===313){receive(g,[0,0,0,1,3,0,3]);result+=' · 恢复 3 生命、1 星火，获得 3 金币'}
 }
 note(g,result+'。下一站 · '+eastTargets(g).map(i=>g.tiles[i].name).join(' / '));return true
}
function shippingRisk(g,left){
 if(!convoyActive(g)||docked(g,g.tiles[g.pos]))return 0;
 return left>=2?0:1
}
function secureShip(g){
 if(!convoyActive(g)||docked(g,g.tiles[g.pos]))return;
 if(g.pool[2]>=2){g.pool[2]-=2;note(g,'护甲 −2，商船顶住横风')}
 else{
  g.hull=Math.max(0,g.hull-1);note(g,'横风击中商船 · 船体 −1');
  if(!g.hull)g.over='wreck'
 }
}
