'use strict';
const eastChapters=['第六章','第七章','第八章'];
const eastDeck=[
 [4,'wind','#91f4e9'],[12,'ship','#ffd678'],[18,'ship','#c7ffdf'],
 [6,'guard','#ffbb75'],[5,'sun','#ffe077'],[58,'moon','#ddc3ff'],
 [35,'drop','#8ffcfe'],[42,'wind','#ffd678'],[59,'rift','#dcc8ff']
];
function eastArt(n,cl){
 const [base,sigil,ink]=eastDeck[n-64];const sheet=['atlas','legends','crew','eclipse'][Math.floor(base/16)];
 MistArt.need(sheet);
 return `<svg aria-hidden="true" viewBox="0 0 100 100" class="art ${cl}" preserveAspectRatio="xMidYMid slice">
 <svg width="100" height="100" viewBox="${base%4*100+2} ${Math.floor(base%16/4)*100+2} 96 96"><use href="#${sheet}"/></svg>
 <g stroke="${ink}" style="color:${ink}" fill="none">
 <path d="M50 3 60 29 96 50 60 71 50 97 40 71 4 50 40 29Z" opacity=".65" fill="#101f32" fill-opacity=".5"/>
 <circle cx="50" cy="50" r="24" fill="#041826" fill-opacity=".89" stroke-width="1.3"/>
 <circle cx="50" cy="50" r="28" stroke-dasharray="1 3" stroke-width="2"/>
 <use class="ico" href="#i-${sigil}" x="35" y="35" width="30" height="30"/></g></svg>`
}
function eastStatus(g){
 const targets=eastTargets(g),t=g.tiles[targets[0]];
 if(fight(g))return '迎战'+g.tiles[g.pos].enemy;
 if(targets.length===2){
  if(g.ch===5)return t.k==='mission'&&g.lit.length?'任选一闸开启':'南北两台测潮';
  if(g.ch===6)return g.lit.length?'任选一驿验印':'收集帆布和龙骨';
  return '夺取日月双塔'
 }
 return (t.k==='boss'?'进攻':t.k==='keep'?'攻取':'前往')+t.name
}
function eastStages(g){
 const m=chapter(g);
 return g.ch===5?
 [['测潮',[103,303]],['攻塔',[207]],['开闸 · 至少一处',[109,309]],['决战',[m.boss]]]:
 g.ch===6?[['备料',[103,403]],['造船',[306]],['攻塔',[308]],['护航 · 任选一驿',[110,411]],['交付',[313]],['决战',[m.boss]]]:
 [['日月两线 · 顺序自选',[103,107,504,507]],['镜序 · '+(g.lit.length?mirrors(g).map(id=>g.tiles[id].name[0]).join(' → '):'首攻塔决定先后'),mirrors(g)],['决战',[m.boss]]]
}
function stageIndex(g){
 const ids=eastTargets(g);return eastStages(g).findIndex(([,sites])=>sites.includes(ids[0]))
}
function eastEvent(g){
 const stages=eastStages(g),stage=stageIndex(g),targets=eastTargets(g);
 const head=g.ch===5?(highTide(g)?'涨潮 · 浅湾 3 移动':'退潮 · 浅湾 1 移动')+' / '+(g.round%2?2:1)+' 回合':
 g.ch===6?(convoyActive(g)?'船体 '+g.hull+' · 航程 '+sailLeft(g)+'/3 · '+(docked(g,g.tiles[g.pos])?'避风':forecast(g).wind?'损 1':'留 2 甲'):g.tiles[313].done?'商船已抵港':g.tiles[306].done?'云舟就绪 · 额外移动 +1':'造船材料 '+(+g.tiles[103].done + +g.tiles[403].done)+' / 2'):
 !g.lit.length?'先破日塔加攻，月塔加甲':(g.lit[0]?'月印 · 护甲 +2':'日印 · 攻击 +2')+' / '+mirrors(g).map(i=>g.tiles[i].name[0]).join(' → ');
 const choices=targets.map(id=>btn('find:'+id,icon(g.tiles[id].icon||PLACES[g.tiles[id].k][2],14)+g.tiles[id].name,'pin'+(id===focusId?' chosen':''))).join('');
 return `<div class="eastEvent ${forecast(g).wind?'danger':''}"><button data-do="goal" class="phaseLine" title="查看任务链"><b>${stage+1} / ${stages.length} · ${stages[stage][0].split(' · ')[0]}</b><span>${head}</span></button><div class="pinLine">${choices}</div></div>`
}
function eastGoals(g){
 const m=chapter(g),targets=eastTargets(g),n=stageIndex(g);
 return `<p>${m.hint}</p><p class="carry">${m.tips}</p>`+eastStages(g).map(([label,sites],j)=>
  `<div class="taskBand ${n===j?'active':''}"><h3>${n>j?'✓':j+1+'　'} ${label}</h3>`+sites.map(id=>{
   const t=g.tiles[id],why=eastLock(g,t);
   const status=t.done?'完成':why?'未解锁':targets.includes(id)?'当前目标':'可选';
   const info=t.done?'已完成':why||eastTile(g,t);
   return btn('find:'+id,art(t.k==='mission'?t.pic:t.k==='keep'?12:m.cover)+`<div><b>${t.name}　${status}</b><small>${info}</small></div>`+icon('next'),'objective'+(!t.done&&targets.includes(id)?' activeTask':''))
  }).join('')+'</div>').join('')
}
function eastTile(g,t){
 if(t.done){
  if(g.ch===7&&t.k==='keep'&&g.lit.length===2)return '双塔已通，可花 1 移动快速穿镜。';
  return '已完成。点上方任务名可定位下一站。'
 }
 const why=eastLock(g,t);
 if(why)return why+'。点顶栏可查看任务顺序。';
 if(t.k==='boss'){
  if(g.ch===5)return channelCount(g)===2?'浪盾已解除，可以决战。':'浪盾每击抵挡 3 点攻击。多开一道闸即可破盾。';
  if(g.ch===6)return '商船已抵港。击败夺帆领主，夺回航线。';
  return night(g)?'夜幕下镜盾消散，敌军反击 +1。':'白昼镜盾每击抵挡 4 点攻击，夜间消失。'
 }
 if(t.k==='keep')return g.ch===5?'击败守卫，通往东岸的潮闸将开放。':g.ch===6?'攻下此塔即接手商船，每回合航程 3。回合末留 2 护甲挡风。':g.lit.length?'攻下此塔开启穿镜与镜台。':t.no?'若先破此塔，每回合 +2 护甲，镜序为月、中、日。':'若先破此塔，每回合 +2 攻击，镜序为日、中、月。';
 if(t.k==='mission'){
  if(g.ch===7&&t.id===313)return '每转一次花 1 移动，切换本灯和相邻灯的亮灭。三灯全亮即可通过。';
  const bonus=g.ch===6?({110:'北驿补 2 星火。',411:'南驿恢复 5 生命。',313:'交船后可进入王庭。',306:'造好后每回合 +1 移动。'})[t.id]:null;
  const costs=taskOptions(g,t).map(x=>x.n?x.n+' '+STAT[x.res]:'免费').join(' 或 ');
  return chapter(g).tasks[t.id][3]+' · '+costs+'。'+(bonus||'须停在这里完成操作。')
 }
 return ''
}
function workButtons(g,t){
 if(t.k==='keep'&&g.ch===7&&g.lit.length===2)return btn('warp',icon('rift')+'穿镜到另一塔 · 1 移动','primary',!g.pool[0]);
 if(g.ch===7&&t.id===313&&!t.done){
  return '<div class="mirrors">'+taskOptions(g,t).map(({verb,ok},i)=>{
   const lit=!!(g.lamps&(1<<i));
   return btn('work:'+i,icon('star',21)+verb+(lit?' · 亮':' · 暗'),'glass'+(lit?' lit':''),!ok)
  }).join('')+'</div>'
 }
 return taskOptions(g,t).map(({verb,res,n,ok},i)=>btn('work:'+i,verb+(n?' · '+n+' '+STAT[res]:''),i?'thin':'primary',!ok)).join('')
}
function seaHint(g){
 if(g.ch===5)return '浅湾在第 1、2 回合退潮，第 3、4 回合涨潮，之后循环。';
 if(g.ch===6)return '航程每回合重置，撤退不占航程。遇到敌人时先结算反击，剩余护甲再用于保护商船。';
 return '可随时在任务面板确认镜台顺序。日镜和月镜各花 1 星火或 2 移动。中镜台需要转动镜子，让三灯同亮。'
}

// Find a leg toward a distant goal without revealing or skipping unseen terrain.
function eastLeg(g,id){
 if(id===g.pos||fight(g)||locked(g,g.tiles[id])||!travelBudget(g))return null;
 const {near}=seaFor(g),dist={[g.pos]:0},via={},todo=[g.pos];
 while(todo.length){
  todo.sort((a,b)=>dist[b]-dist[a]);const u=todo.pop();
  if(u===id)break;
  for(const v of near[u]){
   const t=g.tiles[v];
   if(locked(g,t))continue;
   const d=dist[u]+(t.seen?cost(g,t):2)+(v!==id&&t.seen&&t.hp?30:0);
   if(d<(dist[v]??Infinity)){dist[v]=d;via[v]=u;todo.push(v)}
  }
 }
 if(!Number.isFinite(dist[id]))return null;
 const ids=[id];while(ids[0]!==g.pos)ids.unshift(via[ids[0]]);
 let leg=null;
 for(const dest of ids.slice(1)){
  const t=g.tiles[dest];
  if(t.seen&&t.hp&&dest!==id)break;
  const line=route(g,dest);
  if(!line||line.cost>travelBudget(g))break;
  leg={dest,line};
  if(!t.seen)break
 }
 return leg
}
function eastSize(g){
 const c=seaFor(g),v=$('board');
 const s=Math.max(0.56,v.clientWidth/1000,v.clientHeight/c.height)*zoom;
 return zoom===0?`width:100%;height:100%`:`width:${Math.ceil(c.width*s)}px;height:${Math.ceil(c.height*s)}px`
}
function chartScale(g){
 const v=$('board'),el=v.firstElementChild,c=seaFor(g);
 const w=el.offsetWidth,h=el.offsetHeight;
 const s=Math.min(w/c.width,h/c.height);
 return {v,w,h,s,c,ox:(w-c.width*s)/2,oy:(h-c.height*s)/2}
}
function focusSea(id,smooth=true){
 const {v,s,c,ox,oy}=chartScale(state),p=c.pos[id];if(!p)return;
 v.scrollTo({left:ox+p.x*s-v.clientWidth/2,top:oy+p.y*s-v.clientHeight/2,behavior:smooth?'smooth':'instant'})
}
function eastCompass(g){
 const {cells,width,height,pos}=seaFor(g),targets=eastTargets(g);
 const dots=cells.map(({id,x,y})=>{
  const t=g.tiles[id],me=g.pos===id,next=targets.includes(id);
  const col=me?'#fff7d3':next?'#ffca54':t.k==='boss'?'#fc8c83':t.done?'#66d7cb':t.seen?'#598586':'#38515f';
  return `<circle cx="${x}" cy="${y}" r="${me?43:next?37:24}" fill="${col}" />`
 }).join('');
 const p=pos[g.pos];
 return `<div id="seaNav"><button data-do="fit" title="全图与近景切换" aria-label="切换全图与近景">${icon(zoom?'full':'plus',16)}${zoom?'全图':'近景'}</button>
 <svg class="radar" viewBox="0 0 ${width} ${height}" role="img" aria-label="航线总览，白点为你，金点是目标">${dots}<circle cx="${p.x}" cy="${p.y}" r="47" stroke="#fff8ca" stroke-width="11" fill="none"/><rect id="sight" rx="18" fill="#a6fffa18" stroke="#acf5ea" stroke-width="8"/></svg></div>`
}
function updateRadar(){
 const rect=$('sight');if(!rect||!state||!eastward(state))return;
 const {v,c,s,ox,oy}=chartScale(state);
 if(!s)return;
 const x=Math.max(0,(v.scrollLeft-ox)/s),y=Math.max(0,(v.scrollTop-oy)/s);
 for(const [k,val] of Object.entries({x,y,width:Math.min(c.width-x,v.clientWidth/s),height:Math.min(c.height-y,v.clientHeight/s)}))rect.setAttribute(k,val)
}
function eastDecoration(g){
 const c=seaFor(g),m=chapter(g);
 const color=['#a2e7e5','#ffe2a6','#e9c1ff'][g.ch-5];
 const cut=c.pos[m.goals[0]].x;
 let waves='';
 for(let y=24;y<c.height;y+=32){
  const dx=6*Math.sin(y/92);
  waves+=`<path d="M${cut-24+dx} ${y}q7 -8 14 0t14 0t14 0" stroke="${color}" stroke-width="2" fill="none" opacity=".54"/>`
 }
 const names=[['测潮浅滩','双闸海峡'],['造船群岛','东境商路'],['双塔群岛','镜心海域']][g.ch-5];
 return `<g pointer-events="none"><rect x="${cut-46}" width="92" height="${c.height}" rx="40" fill="#061a30a8"/>${waves}
 ${names.map((name,j)=>`<g transform="translate(${j?c.width-83:78},24)"><rect x="-65" y="-15" height="30" width="130" rx="15" fill="#041724da" stroke="${color}"/><text y="5" style="font-size:15px;letter-spacing:.16em">${name}</text></g>`).join('')}</g>`
}
function chartArt(g){
 const name=['isles','voyage','voyage','storm','storm','voyage','storm','storm'][g.ch||0];
 MistArt.need(name);MistArt.need('atlas')
}
