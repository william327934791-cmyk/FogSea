'use strict';
const HERO=[
 {name:'守潮骑士',intro:'每回合额外获得 1 护甲',hp:16,kit:[0,0,1]},
 {name:'逐风游侠',intro:'每回合额外获得 1 移动',hp:16,kit:[1,0,0]},
 {name:'霜河术士',intro:'每回合额外恢复 1 星火',hp:15,kit:[0,0,0]}
];
const DIFF=[['悠行',18,4],['远征',13,0],['绝境',10,0]];
const TYPES=['步法','剑术','守御','秘法','疗愈'];
const STAT=['移动','攻击','护甲','星火','生命','抽牌','金币'];
// The cost of lighting a card and the card's own effect are resolved together.
const CARDS=[
 ['乘风',4,0,[3],[5,0,1]],['斩浪',5,1,[0,3],[0,5]],
 ['潮盾',6,2,[0,0,3],[0,1,5]],['引星',7,3,[0,0,0,2,0,1],null],
 ['踏浪突袭',16,0,[2,2],[3,4]],['守势反击',17,2,[0,2,2],[0,3,4]],
 ['药草',8,4,[0,0,0,0,3],[0,0,0,0,5,1]],
 ['炽焰',9,1,[0,4],[0,7]],['掠空',18,0,[4,0,0,0,0,1],[6,2,0,0,0,1]],
 ['天雷',10,3,[0,3,0,0,0,1],[0,6,0,0,0,1]],
 ['圣辉',11,2,[0,0,4,0,2],[0,2,5,0,4]],
 ['灵泉',19,4,[1,0,0,1,3,1],[2,0,0,1,5,1]],
 ['追猎',20,1,[2,3,0,0,0,0,1],[3,5,0,0,0,0,1]],
 ['秘银壁垒',21,2,[0,2,4],[0,4,6]],['星轨',22,3,[0,0,0,2,0,2],null],
 ['日轮',23,3,[0,4,2],[0,7,3]],['霆跃',24,0,[3,2,0,0,0,1],[5,4,0,0,0,1]],
 ['余烬',25,1,[0,4,0,0,2],[0,6,0,0,4]],
 ['极星罗盘',44,0,[4,0,0,1,0,1],[6,2,0,1,0,1]],['寒霜壁盾',45,2,[0,2,5],[0,4,7,0,2]],
 ['锻火重锤',46,1,[0,6,1],[0,9,3]],['归航灯',47,4,[0,0,3,1,4],[0,2,5,1,6,1]],
 ['踏雷靴',60,0,[4,0,2,1],[6,0,4,2,0,1]],['霹雳矛',61,1,[1,5,1],[2,8,3]],
 ['星辉盾',62,2,[0,0,6,1,2],[0,3,9,1,3]],['月弧镰',63,1,[0,6,0,0,0,1],[0,10,0,0,2,1]]
];
const ELITE=CARDS.map((_,i)=>i).slice(7,18);
const TERRAIN=[['草甸',1],['杉林',2],['浅湾',2],['山口',3]];
const PLACES={
 home:['初潮港',13,'anchor','远征从这里出发。可在港口招募船员、购买卡牌和休整。'],
 town:['风帆镇',13,'house','花费金币在旅店恢复生命，或从三张进阶牌中选购一张。'],
 well:['月影泉',19,'drop','饮用泉水，恢复 5 生命和 2 星火。每座泉水只能饮用一次。'],
 vault:['沉星遗迹',14,'ruin','在遗迹中发现三张进阶牌，免费选一张加入手牌。'],
 mine:['琥珀矿洞',7,'gem','采集矿脉，获得 3 金币和 2 星火。'],
 foe:['雾中伏兵',3,'skull','击退守军可得金币，并挑选一张进阶牌。'],
 fire:['灯塔',12,'flame','击败守卫后自动点亮，获得永久祝福与进阶牌。'],
 boss:['黑潮要塞',15,'castle','三座灯塔照亮航道后，进入要塞击败黑潮之王。'],
 convoy:['遇险船队',42,'ship','击败守卫后带上船队，停靠暖灯港完成护送。'],
 seal:['熔冠封印',43,'gem','夺取后从下一回合起获得祝福。'],
 rod:['引雷塔',56,'bolt','击败守卫后，留在塔上完成校准。'],
 rift:['星界裂隙',58,'rift','击败守卫，封闭裂隙并减轻星核负担。'],
 wild:['',-1,'wind','行经此地可揭开周边的迷雾。']
};
const BOONS=['每回合 +1 移动','每回合 +1 攻击','每回合 +1 护甲'];
const TOWERS=[['北岬灯塔','栖风巨鹰',10,4],['南礁灯塔','熔岩巨像',16,5],['东湾灯塔','冰潮领主',20,6]];
const ENEMY=[['礁石巨蟹',4,2],['雾行海盗',5,3],['缚灵骑士',6,3],['深渊猎手',7,4]];
const ISLANDS={20:'home',2:'fire',44:'fire',16:'fire',7:'boss',
 22:'vault',12:'foe',32:'mine',3:'mine',4:'foe',6:'town',11:'well',14:'town',15:'foe',
 24:'foe',26:'well',28:'vault',30:'foe',33:'town',35:'vault',37:'foe',42:'well',46:'mine'};
const CELLS=[];
for(let r=0;r<5;r++)for(let c=0;c<9-r%2;c++){
 if((r===0||r===4)&&(c===0||c===8))continue;
 CELLS.push({id:r*10+c,r,c,x:55+100*c+50*(r%2),y:64+86.60254*r});
}
const POS=Object.fromEntries(CELLS.map(t=>[t.id,t]));
const NEAR={};
for(const p of CELLS) NEAR[p.id]=CELLS.filter(t=>t!==p&&Math.hypot(t.x-p.x,t.y-p.y)<101).map(t=>t.id);
function random(g){g.seed=(Math.imul(g.seed,1664525)+1013904223)>>>0;return g.seed/4294967296}
function shuffle(g,a){
 const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(random(g)*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b
}
function note(g,line){g.log.unshift([g.round,line]);g.log.length=Math.min(80,g.log.length)}
function night(g){return (g.round-1)%6>=3}
function reveal(g,id){for(let n of [id,...(g.ch>=5?seaFor(g).near:NEAR)[id]])g.tiles[n].seen=true}
function draw(g,n){
 for(let i=0;i<n&&g.hand.length<9;i++){
  if(!g.deck.length){g.deck=shuffle(g,g.bin);g.bin=[]}
  if(!g.deck.length)break;
  g.hand.push(g.deck.pop())
 }
}
const CHAPTERS=[
 {name:'三塔之约',tag:'灯塔',icon:'flame',need:3,goals:[2,44,16],boss:7,gate:'黑潮要塞',hint:'占领三座灯塔，再从东北角攻入黑潮要塞。',ending:'黑潮退散，灯火照亮了北方航路。冰海深处传来三艘遇险船的求救信号。',cover:12},
 {name:'极夜航线',tag:'护送',icon:'anchor',need:2,goals:[2,16,46],boss:41,gate:'深海冰渊',spawn:24,focus:23,cover:41,
  hint:'击败任意两处船队旁的守卫。每救出一队都要单独停靠中央的暖灯港，再到西南冰渊击败巨妖。',ending:'冰海终于解冻。获救的船长交出半张熔岩海图，航线尽头是一座正在苏醒的火山。',
  sites:{24:'home',23:'vault',13:'mine',14:'well',25:'mine',34:'well',36:'vault',26:'town',21:'town',32:'well',42:'mine',33:'town',15:'foe',37:'foe',12:'foe',43:'foe',22:'foe',6:'vault',30:'foe'},
  places:[['雪岬船队','冰甲巨熊',17,5,32],['东峡船队','霜角海盗',20,6,33],['南湾船队','冰原狼王',18,6,34]],
  foe:['极海巨妖',42,7,35],cards:[18,19]},
 {name:'熔冠之巅',tag:'封印',icon:'gem',need:2,goals:[21,26,2],boss:4,gate:'熔冠王座',spawn:44,focus:34,cover:43,
  hint:'从三枚封印中夺取任意两枚，开启北方王座。击倒焚冠君主后，还要在同一格击败熔心古龙。',ending:'古龙化为一场金色的雨。火山彼岸的引雷塔逐一熄灭，远征队转舵驶向雷鸣雨林。',
  sites:{44:'home',34:'vault',33:'mine',32:'well',23:'town',24:'foe',25:'mine',35:'well',36:'foe',14:'well',15:'town',13:'mine',11:'town',5:'vault',7:'foe',16:'well',37:'vault',30:'foe',43:'foe',45:'foe',22:'foe'},
  places:[['赤焰印','焰鬃雄狮',20,6,36],['暮影印','暮影祭司',21,6,37],['金铸印','金铸巨卫',24,7,38]],
  foe:['焚冠君主',26,7,39],dragon:['熔心古龙',34,8,40],cards:[20,21]},
 {name:'雷鸣雨林',tag:'引雷塔',icon:'bolt',need:3,goals:[11,24,46],boss:7,gate:'风暴之眼',spawn:41,focus:31,cover:56,port:'雨幕港',kind:'rod',
  hint:'依次击败三塔守卫，停在塔上花 2 星火或 3 移动校准。每逢第 3、6、9…回合末有雷暴，港镇和已校准的塔可避雷。最后攻入东北风暴之眼。',
  ending:'雷鸣平息，云层间露出一道裂隙。破碎的群岛深处，有人在吸走星核的光。',
  sites:{41:'home',31:'vault',21:'mine',12:'well',23:'town',34:'mine',35:'town',36:'well',26:'vault',16:'town',42:'town',32:'foe',33:'well',13:'foe',14:'mine',15:'foe',25:'foe',27:'foe',44:'foe',4:'well',6:'mine',3:'vault',2:'town'},
  places:[['一 · 林塔','斑影猎豹',23,6,48],['二 · 岩塔','古岩守卫',27,7,49],['三 · 翼塔','金羽雷鸟',31,7,50]],
  foe:['风暴巨蛇',58,9,51],cards:[22,23]},
 {name:'星蚀终夜',tag:'裂隙',icon:'rift',need:2,goals:[21,4,27],boss:24,gate:'星蚀圣殿',spawn:44,focus:34,cover:59,port:'星辉港',kind:'rift',
  hint:'每道开放裂隙在回合末扣 1 星核耐久。每回合可花 3 护甲修复 2 点。封闭两道即可挑战中央女皇，封闭全部则停止流失并解除她的星盾。',
  ending:'最后一片暗影散去，星核重新照亮五片海域。远征队沿着灯塔的光驶回初潮港。',
  sites:{44:'home',34:'vault',33:'mine',32:'town',31:'well',11:'town',12:'mine',3:'well',14:'town',5:'vault',15:'well',26:'town',25:'well',23:'mine',35:'town',36:'mine',37:'vault',46:'well',22:'foe',13:'foe',43:'foe',45:'foe',16:'foe',6:'foe',30:'foe'},
  places:[['西隙','幻夜魔豹',33,8,52],['北隙','月冕灵鹿',35,8,53],['东隙','镜翼骑士',36,8,54]],
  foe:['蚀星女皇',76,9,55],cards:[24,25]}
];
const SEALS=['每回合 +2 攻击','每回合 +1 星火','每回合 +2 护甲'];
function chapter(g){return CHAPTERS[g.ch||0]}
function bonus(g,i){
 if(!g.ch)return Number(g.lit.includes(i));
 const sealForStat=[-1,0,2];
 if(g.ch>=5)return 1+eastBonus(g,i);
 return 1+(g.ch===2&&g.lit.includes(sealForStat[i])?2:0)
}
const CORE_MAX=[14,9,7];
function exposed(g,t=g.tiles[g.pos]){
 return g.ch===3&&!t.offer&&!(t.k==='rod'&&t.done)
}
function forecast(g){
 const here=g.tiles[g.pos];
 const enemy=fight(g)&&!g.hit?retaliation(g,here):0;
 const storm=exposed(g,here)&&g.round%3===0?3:0;
 const drain=g.ch===4?chapter(g).goals.length-g.lit.length:0;
 const loss=Math.max(0,enemy+storm-g.pool[2]);
 if(g.ch===6){const wind=shippingRisk(g,g.pool[2]-enemy);return {enemy,storm,drain,loss,wind,fatal:loss>=g.hp||!!wind&&wind>=g.hull}}
 return {enemy,storm,drain,loss,fatal:loss>=g.hp||(drain>0&&drain>=g.core)}
}
function shield(g,t){
 if(g.ch>=5)return eastWard(g,t);
 return g.ch===4&&t.k==='boss'&&g.lit.length<3?3:0
}
function canTune(g,t=g.tiles[g.pos]){
 return t.k==='rod'&&t.hp===0&&!t.done&&t.no===g.lit.length
}
function canMend(g){
 return g.ch===4&&!g.mended&&g.core<CORE_MAX[g.diff]&&g.pool[2]>=3
}
function settleRound(g){
 const f=forecast(g);
 if(f.enemy||f.storm){
  g.pool[2]=Math.max(0,g.pool[2]-f.enemy-f.storm);
  g.hp=Math.max(0,g.hp-f.loss);
  note(g,(f.enemy?'敌军进攻 '+f.enemy+' ':'')+(f.storm?'雷暴 '+f.storm+' ':'')+'· 损失 '+f.loss+' 生命');
  if(!g.hp)g.over='fallen'
 }
 if(!g.over&&g.ch===6)secureShip(g);
 if(!g.over&&f.drain){
  g.core=Math.max(0,g.core-f.drain);
  note(g,'裂隙侵蚀，星核耐久 −'+f.drain);
  if(!g.core)g.over='eclipse'
 }
}
function scaledHealth(base,diff){return Math.ceil(base*[.7,1,1.25][diff])}
function setGuardian(t,[name,hp,dmg,pic],diff){
 t.enemy=name;t.hp=t.max=scaledHealth(hp,diff);t.dmg=dmg;t.pic=pic
}
function carried(g){
 return {cards:[...g.deck,...g.bin,...g.hand,...g.played],gold:g.gold,ally:g.ally,spark:Math.max(2,g.spark),scores:[...(g.entry?.scores||[]),score(g)]}
}
function voyage(hero=0,diff=1,ch=0,seed=87311,entry=null){
 if(ch>=5)return startEast(hero,diff,ch,seed,entry);
 const g=start(hero,diff,seed);
 if(ch===0)return g;
 const m=CHAPTERS[ch];
 const supplies=entry||{cards:[0,0,0,1,1,1,2,2,3,3,4,4,5,6,9,13,15,16],gold:4,spark:3,ally:true,scores:[]};
 Object.assign(g,{ch,entry:supplies,pos:m.spawn,prev:m.spawn,spark:supplies.spark,gold:supplies.gold,ally:supplies.ally,
  tiles:{},deck:[],hand:[],log:[],cargo:'',phase:1});
 if(ch===4)g.core=CORE_MAX[diff];
 const offers=ELITE.concat(m.cards),kind=m.kind||(ch===1?'convoy':'seal');
 for(const {id} of CELLS){
  const no=m.goals.indexOf(id),k=id===m.boss?'boss':no>=0?kind:m.sites[id]||'wild';
  const t=g.tiles[id]={k,no,terrain:Math.floor(random(g)*4),done:false,seen:no>=0||['home','town','boss'].includes(k)};
  if(no>=0){t.name=m.places[no][0];setGuardian(t,m.places[no].slice(1),diff)}
  if(k==='boss'){t.name=m.gate;setGuardian(t,m.foe,diff)}
  if(k==='home')t.name=m.port||(ch===1?'暖灯港':'余烬港');
  if(k==='town'||k==='home')t.offer=shuffle(g,offers).slice(0,3);
  if(k==='foe'){
   const [name,hp,dmg]=ENEMY[Math.floor(random(g)*4)];
   t.enemy=name;t.hp=t.max=scaledHealth(hp+ch*2,diff);t.dmg=dmg+ch
  }
 }
 // Keep both chapter cards in the first hand, including on a retry.
 g.deck=shuffle(g,supplies.cards).concat(m.cards.slice().reverse());
 reveal(g,g.pos);reveal(g,m.focus);turnStart(g);note(g,m.hint);return g
}
function nextVoyage(g){
 if(g.over!=='won'||(g.ch||0)>=CHAPTERS.length-1)return null;
 return voyage(g.hero,g.diff,(g.ch||0)+1,(Math.imul(g.origin,1664525)+1013904223)>>>0,carried(g))
}
function retryVoyage(g){return voyage(g.hero,g.diff,g.ch||0,g.origin,g.entry)}
function campaignScore(g){return (g.entry?.scores||[]).reduce((a,b)=>a+b,score(g))}
function finishSite(g,t){
 if(t.k==='keep')return eastPrize(g,t);
 if(t.k==='rod'){
  t.done=false;return '守卫已倒下 · 选完奖励后请在塔上校准'
 }
 if(t.k==='rift'){
  g.lit.push(t.no);return tileName(t)+'已封闭 · '+(g.lit.length===3?'女皇星盾消散':'星核每回合少损失 1 点')
 }
 if(t.k==='convoy'){
  g.cargo=t.name;
  return '救出'+t.name+' · 请停靠暖灯港'
 }
 if(t.k==='seal'||t.k==='fire'){
  g.lit.push(t.no);return tileName(t)+' · '+(t.k==='seal'?SEALS:BOONS)[t.no]
 }
 return '击退'+t.enemy+' · 获得 2 金币'
}
function turnStart(g){
 const h=HERO[g.hero];
 g.pool=h.kit.map((n,i)=>n+bonus(g,i)+Number(i===0));
 g.spark=Math.min(6,g.spark+Number(g.hero===2)+Number(g.ch===2&&g.lit.includes(1)));
 g.rallied=false;g.hit=false;if(g.ch===6)g.sailed=0;if(g.ch===4)g.mended=false;
 draw(g,5)
}
function start(hero=0,diff=1,seed=87311){
 const g={v:1,seed,origin:seed,hero,diff,round:1,last:DIFF[diff][1],pos:21,prev:21,
 hp:HERO[hero].hp+DIFF[diff][2],gold:2,spark:2,lit:[],kills:0,tiles:{},log:[],
 deck:[],hand:[],bin:[],played:[],over:'',reward:null,ally:false};
 g.max=g.hp;
 // Keep the first steps predictable while varying the routes through the fog.
 const sites={...ISLANDS};
 for(const group of [[3,4,5],[15,24,25,35],[28,37,45,46,47]]){
  const keys=shuffle(g,group.map(id=>sites[id]));
  group.forEach((id,i)=>{sites[id]=keys[i]})
 }
 for(const {id} of CELLS){
  const k=sites[id]||'wild',terrain=Math.floor(random(g)*4);
  const t=g.tiles[id]={k,terrain,seen:['boss','fire','town','home'].includes(k),done:false};
  if(k==='fire'||k==='boss'||k==='foe'){
   t.no=[2,44,16].indexOf(id);
   const [name,hp,dmg]=k==='fire'?TOWERS[t.no].slice(1):k==='boss'?['黑潮之王',34,7]:ENEMY[id===12?0:Math.floor(random(g)*4)];
   t.enemy=name;t.hp=t.max=Math.ceil(hp*[.7,1,1.25][diff]);t.dmg=dmg
  }
  if(k==='town'||k==='home')t.offer=shuffle(g,ELITE).slice(0,3)
 }
 g.deck=shuffle(g,[0,0,1,1,2,3,4,5,6]).concat([4,3,2,1,0]);
 reveal(g,21);reveal(g,20);reveal(g,22);reveal(g,32);
 g.tiles[21].terrain=0;
 turnStart(g);note(g,'抵达初潮港外。先探索东侧的沉星遗迹，挑选一张进阶牌。');
 return g
}
function tileName(t){if(t.name)return t.name;return t.k==='fire'?TOWERS[t.no][0]:t.k==='wild'?TERRAIN[t.terrain][0]:t.k==='foe'?t.enemy:PLACES[t.k][0]}
function cost(g,t){if(g.ch===5&&t.k==='wild'&&t.terrain===2)return highTide(g)?3:1;if(g.ch===1&&t.k==='wild'&&t.terrain===2&&night(g))return 1;return t.k==='wild'?TERRAIN[t.terrain][1]+Number(night(g)&&t.terrain===1):1}
function fight(g){return g.tiles[g.pos].hp>0}
function locked(g,t){if(g.ch>=5)return !!eastLock(g,t);return (t.k==='rod'&&t.no>g.lit.length)||(t.k==='boss'&&g.lit.length<chapter(g).need)||(t.k==='convoy'&&!!g.cargo&&!t.done)}
function retaliation(g,t){return t.dmg+Number(night(g))+g.diff-1}
function route(g,id){
 const near=g.ch>=5?seaFor(g).near:NEAR;
 if(!near[id]||id===g.pos||fight(g)||locked(g,g.tiles[id]))return null;
 let open=[g.pos],dist={[g.pos]:0},via={};
 while(open.length){
  open.sort((a,b)=>dist[b]-dist[a]);const u=open.pop();
  if(u===id){
   const path=[u];while(path[0]!==g.pos)path.unshift(via[path[0]]);
   return {path,cost:dist[id]}
  }
  if(u!==g.pos&&(g.tiles[u].hp>0||!g.tiles[u].seen))continue;
  for(const v of near[u]){
   const t=g.tiles[v];if(locked(g,t))continue;
   if(!t.seen&&!near[g.pos].includes(v))continue;
   const d=dist[u]+cost(g,t);
   if(d<(dist[v]??Infinity)){dist[v]=d;via[v]=u;open.push(v)}
  }
 }
 return null
}
function effectText(effect){return effect.map((x,i)=>x?(i===5?'抽 '+x+' 张':STAT[i]+' +'+x):'').filter(Boolean).join('　')}
function receive(g,a){
 a.forEach((n,i)=>{
  if(i<3)g.pool[i]+=n;
  if(i===3)g.spark=Math.min(6,g.spark+n);
  if(i===4)g.hp=Math.min(g.max,g.hp+n);
  if(i===5)draw(g,n);
  if(i===6)g.gold+=n
 })
}
function counter(g,t){
 const impact=retaliation(g,t),block=Math.min(g.pool[2],impact);
 g.pool[2]-=block;g.hp=Math.max(0,g.hp-impact+block);
 if(!g.hp)g.over='fallen';
 return impact-block
}
function reward(g,label){g.reward={label,options:shuffle(g,ELITE.concat(chapter(g).cards||[])).slice(0,3)}}
function score(g){
 return Math.max(0,g.lit.length*180+g.kills*65+g.hp*5+g.gold*4+
 Object.values(g.tiles).filter(t=>t.seen).length*2+(g.over==='won'?500+(g.last-g.round)*30:0))
}
function apply(g,cmd,n=0,option=0){
 if(g.over||Boolean(g.reward)!==(cmd==='take'))return false;
 if(g.ch>=5&&(cmd==='work'||cmd==='warp'))return eastAction(g,cmd,n);
 let here=g.tiles[g.pos],out='';
 if(cmd==='play'){
  if(!Number.isInteger(option)||option<0||option>4||!Number.isInteger(n)||n<0||n>=g.hand.length)return false;
  let id=g.hand[n],c=CARDS[id],e=c[3];
  if(option===1){if(!c[4]||!g.spark)return false;g.spark--;e=c[4]}
  if(option>=2){e=[0,0,0];e[option-2]=1}
  g.hand.splice(n,1);g.played.push(id);receive(g,e);
  out=(option===1?'灌注 · ':option>=2?'变招 · ':'')+c[0]+'　'+effectText(e)
 }else if(cmd==='go'){
  let r=route(g,n);if(!r||r.cost>(g.ch===6?travelBudget(g):g.pool[0]))return false;
  if(g.ch===6&&convoyActive(g))g.sailed+=r.cost;
  g.pool[0]-=r.cost;g.prev=r.path.at(-2);g.pos=n;g.hit=false;
  r.path.forEach(v=>reveal(g,v));here=g.tiles[n];
  out='抵达'+tileName(here)+'，消耗 '+r.cost+' 移动';
  if(g.cargo&&here.k==='home'){
   g.lit.push(chapter(g).places.findIndex(p=>p[0]===g.cargo));receive(g,[0,0,0,1,3,0,2]);
   out+='。'+g.cargo+'已送达，生命 +3、星火 +1、金币 +2';g.cargo=''
  }
  if(!here.done){
   if(here.k==='vault'){here.done=true;reward(g,'遗迹中的传承')}
   if(here.k==='mine'){here.done=true;receive(g,[0,0,0,2,0,0,3]);out+='。获得 3 金币、2 星火'}
  }
 }else if(cmd==='take'){
  if(!Number.isInteger(n)||n< -1)return false;
  if(n<0){receive(g,[0,0,0,1,3]);out='放弃选牌，恢复 3 生命和 1 星火'}
  else{
   const id=g.reward.options[n];if(id==null)return false;
   if(here.k==='vault'){if(g.hand.length<9)g.hand.push(id);else g.deck.push(id)}
   else g.bin.push(id);
   out='获得进阶牌「'+CARDS[id][0]+'」'+(here.k==='vault'?'':'，已加入弃牌堆')
  }
  g.reward=null
 }else if(cmd==='tune'){
  if(!canTune(g)||![0,1].includes(n)||(n===0?g.spark<2:g.pool[0]<3))return false;
  if(n===0)g.spark-=2;else g.pool[0]-=3;
  here.done=true;g.lit.push(here.no);g.hp=Math.min(g.max,g.hp+3);
  out=tileName(here)+'校准完成，恢复 3 生命。'+(g.lit.length===3?'风暴之眼已开启':'下一站是'+chapter(g).places[g.lit.length][0])
 }else if(cmd==='mend'){
  if(!canMend(g))return false;
  const gain=Math.min(CORE_MAX[g.diff]-g.core,2);
  g.pool[2]-=3;g.core+=gain;g.mended=true;
  out='消耗 3 护甲，星核耐久 +'+gain
 }else if(cmd==='attack'){
  const ward=shield(g,here);
  if(!fight(g)||g.pool[1]<=ward||g.ch>=5&&locked(g,here))return false;
  const dealt=Math.min(g.pool[1]-ward,here.hp),loss=counter(g,here);
  g.pool[1]-=dealt+ward;here.hp-=dealt;g.hit=true;
  out=(ward?(g.ch===5?'浪盾':g.ch===7?'镜盾':'星盾')+'抵消 '+ward+' 攻击。':'')+'对'+here.enemy+'造成 '+dealt+' 伤害，损失 '+loss+' 生命';
  if(!here.hp&&!g.over){
   g.kills++;here.done=true;
   if(here.k==='boss'&&g.ch===2&&g.phase===1){
    here.done=false;g.phase=2;setGuardian(here,chapter(g).dragon,g.diff);
    out='焚冠君主倒下，熔心古龙现身！可以先结束回合重整手牌。'
   }else if(here.k==='boss'){g.over='won';out=chapter(g).ending}
   else{
    g.gold+=2;
    const result=finishSite(g,here);out+='。'+result;
    reward(g,result)
   }
  }
 }else if(cmd==='retreat'){
  if(!fight(g)||g.pool[0]<1||g.prev===g.pos)return false;
  g.pool[0]--;g.pos=g.prev;g.hit=false;out='撤回'+tileName(g.tiles[g.pos])+'，敌军保留伤势'
 }else if(cmd==='well'){
  if(here.k!=='well'||here.done)return false;
  here.done=true;receive(g,[0,0,0,2,5]);out='泉水恢复 5 生命和 2 星火'
 }else if(cmd==='buy'){
  if(!here.offer||!here.offer.includes(n)||g.gold<3)return false;
  g.gold-=3;here.offer.splice(here.offer.indexOf(n),1);
  if(g.hand.length>=9)g.deck.push(n);else g.hand.push(n);
  out='购买「'+CARDS[n][0]+'」'
 }else if(cmd==='rest'){
  if(!here.offer||g.gold<1||g.hp>=g.max)return false;
  g.gold--;g.hp=Math.min(g.hp+4,g.max);out='在旅店休息，恢复 4 生命'
 }else if(cmd==='hire'){
  if(!here.offer||g.gold<4||g.ally)return false;
  g.gold-=4;g.ally=true;out='招募海隼弓手，每回合可呼叫一次增援'
 }else if(cmd==='rally'){
  if(!g.ally||g.rallied)return false;
  g.rallied=true;g.pool[1]+=2;out='海隼弓手支援，攻击 +2'
 }else if(cmd==='end'){
  settleRound(g);
  if(!g.over&&g.round===g.last)g.over='tide';
  if(!g.over){
   g.round++;g.bin.push(...g.played,...g.hand);g.hand=[];g.played=[];turnStart(g);
   out='第 '+g.round+' 回合 · '+(night(g)?'入夜，敌方反击 +1，杉林移动 +1':'白昼，雾潮稍退')
  }else out=g.over==='wreck'?'商船破损，护航失败':g.over==='eclipse'?'星核熄灭，群岛陷入长夜':g.over==='fallen'?'远征队倒下了':'最后的潮汐吞没了群岛'
 }else return false;
 note(g,out);return true
}
