const $=id=>document.getElementById(id);
const ICONS={
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 rift:'M14 2 4 12l5 1-2 7 13-11-6 1 2-7M2 5l3 2m14 10 3 2M2 17l3-2m14-9 3-2',
 ship:'M12 2v15M9 5 3 14h6ZM15 6l6 8h-6ZM2 17h20l-4 4H6Z',
 compass:'M12 1v4m0 14v4M1 12h4m14 0h4M20.8 12a8.8 8.8 0 1 1-17.6 0 8.8 8.8 0 1 1 17.6 0Z M16 7l-2 7-6 3 2-7Z',
 flame:'M13 2c2 8-5 7-4 13-2-1-3-3-3-5-7 15 19 16 12-3-1 2-2 3-3 3 1-3 0-6-2-8Z M12 14q-5 5 0 7 5-1 0-7Z',
 wind:'M2 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1 0 6M2 16h9a3 3 0 1 1-3 3',
 sword:'M4 20l5-5M5 12l7 7M8 14 18 3l4-1-1 5-11 9M3 19l2 2',
 guard:'M12 2 3 6c0 9 4 14 9 16 5-2 9-7 9-16Z M12 6v12',
 gem:'M12 2l7 5-2 11-5 4-6-4L5 7Z M12 2l-2 7 2 13 3-13-3-7M5 7l5 2h5l4-2',
 heart:'M12 21 3 12C-3 4 7 0 12 7 17 0 27 4 21 12Z',
 coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6l4 6-4 6-4-6Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 moon:'M20 15A10 10 0 0 1 9 3 9.6 9.6 0 1 0 20 15Z',
 house:'M2 11 12 3l10 8M5 10v11h14V10M10 21v-7h4v7',
 anchor:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 8v13M7 11h10M2 15l1-3 3 3M18 15l3-3 1 3M3 13q1 6 9 8 8-2 9-8',
 castle:'M2 21h20M3 21V5h3v3h3V3h6v5h3V5h3v16M9 21v-5a3 3 0 0 1 6 0v5',
 ruin:'M2 20h20M4 20V8l8-5 8 5v12M8 20v-7a4 4 0 1 1 8 0v7M2 9l10-6 10 6',
 drop:'M12 2C9 7 4 11 5 16c2 8 13 7 14 0 1-5-4-9-7-14ZM9 15q0 3 3 3',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
 undo:'M8 4 2 10l6 6M3 10h11q8 0 7 9',
 lock:'M6 10h12v11H6ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 redo:'M21 3v6h-6M21 9a9 9 0 1 0-1 8',
 full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',x:'M5 5l14 14M5 19 19 5',
 next:'M4 12h16M14 6l6 6-6 6',check:'M4 12l5 5L20 6',
 cards:'M7 4h13v17H7Z M4 18 2 3l12-1 M13 8l3 4-3 4-3-4Z',
 log:'M5 3h14v18H5ZM8 8h8m-8 4h8m-8 4h5',
 star:'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z',
 skull:'M8 20v-3a8 8 0 1 1 8 0v3ZM8 11l2 1m6-1-2 1m-2 6v2',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
};
$('sprites').innerHTML='<defs><image id="atlas" width="400" height="400" preserveAspectRatio="none"/><image id="legends" width="400" height="400" preserveAspectRatio="none"/><image id="crew" width="400" height="400" preserveAspectRatio="none"/><image id="eclipse" width="400" height="400" preserveAspectRatio="none"/>'+
 Object.entries(ICONS).map(([key,d])=>`<symbol id="i-${key}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`).join('')+'</defs>';
const icon=(kind,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" class="ico"><use href="#i-${kind}"/></svg>`;
const art=(n,cl='')=>{if(n>=64)return eastArt(n,cl);MistArt.need(['atlas','legends','crew','eclipse'][Math.floor(n/16)]);return `<svg aria-hidden="true" class="art ${cl}" viewBox="${n%4*100+1.5} ${Math.floor((n%16)/4)*100+1.5} 97 97" preserveAspectRatio="xMidYMid slice"><use href="#${n<16?'atlas':n<32?'legends':n<48?'crew':'eclipse'}"/></svg>`};
const symbols=['wind','sword','guard','gem','heart','cards','coin'];
const btn=(act,title,cl='',disabled=false,tip='')=>`<button data-do="${act}" class="${cl}" ${disabled?'disabled':''} ${tip?'aria-label="'+tip+'" title="'+tip+'"':''}>${title}</button>`;
const tool=(a,i,label,disabled=false)=>btn(a,icon(i,19),'tool',disabled,label);
const key='mistwatch.2',historyList=[];
let state=null,focusId=22,popup='',settings=[0,1],zoom=1,toastTimer,saved=true;
function save(){
 try{localStorage.setItem(key,JSON.stringify({g:state,focusId,back:historyList.slice(-8)}));saved=true}catch{saved=false}
}
function restore(){
 try{const data=JSON.parse(localStorage.getItem(key));if(data?.g?.v===1&&CHAPTERS[data.g.ch||0]&&data.g.tiles?.[data.g.pos]){
 state=data.g;focusId=state.tiles[data.focusId]?data.focusId:state.pos;historyList.push(...(data.back||[]))
 }}catch{}
 if(!state)state=start(0,1,Math.floor(Math.random()*4294967296));
 if(fight(state))focusId=state.pos;
}
function notify(text){
 clearTimeout(toastTimer);$('notice').textContent=text;$('notice').classList.add('show');
 toastTimer=setTimeout(()=>$('notice').classList.remove('show'),2100)
}
function stamp(g){
 return `<span class="watch ${night(g)?'night':''}">${icon(night(g)?'moon':'sun',25)}<span>${night(g)?'夜幕':'白昼'}</span><i></i>第 <b>${g.round}</b> / ${g.last} 回合</span>`
}
const chaptersCN=['第一章','第二章','第三章','第四章','第五章',...eastChapters];
function eventPanel(g){
 if(eastward(g))return eastEvent(g);
 const f=forecast(g);
 if(g.ch===3){
  const n=(3-g.round%3)%3, safe=!exposed(g);
  const h=n?'第 '+(g.round+n)+' 回合末雷暴':'本回合末雷暴';
  const s=safe?'处于避雷区':f.storm?'雷击 3 · 护甲可抵挡':'港镇或校准塔可避雷';
  return `<div class="event lightning ${f.storm?'hot':''}">${icon('bolt')}<b>${h}</b><small>${s}</small></div>`
 }
 if(g.ch!==4)return '';
 const cap=CORE_MAX[g.diff],gain=Math.min(cap-g.core,2);
 return `<div class="event nucleus ${g.core<=f.drain*2?'hot':''}">
  <div>${icon('star',15)} 星核 <b>${g.core} / ${cap}</b><small>${f.drain?'回合末 −'+f.drain:'侵蚀已停止'}</small></div>
  <div class="coreline"><i style="width:${100*g.core/cap}%"></i></div>
  ${btn('mend',g.mended?'本回合已修复':!gain?'星核已满':'修复 +'+gain+' · 消耗 3 护甲','mend',!canMend(g))}
 </div>`
}
function roundWarning(g,full=false){
 const f=forecast(g);
 if(g.round===g.last)return '最后一回合，结束即失败。';
 if(f.drain>=g.core&&g.ch===4)return '星核将归零！请先修复星核或关闭裂隙。';
 if(f.wind&&g.hull<=1)return '横风将击沉商船！请留 2 护甲或停靠安全港。';
 if(f.loss>=g.hp)return '结束将损失 '+f.loss+' 生命，队伍会倒下！';
 const parts=[];if(f.wind)parts.push('商船 −1，剩 '+(g.hull-1)+' 点船体');
 if(f.enemy||f.storm){
  if(f.enemy)parts.push('反击 '+f.enemy);
  if(f.storm)parts.push('雷暴 '+f.storm);
  parts.push(f.loss?'生命 −'+f.loss:'护甲足够')
 }
 if(f.drain)parts.push('星核剩 '+(g.core-f.drain));
 if(parts.length)return parts.join(' · ');
 if(canTune(g))return '这座塔尚未校准，仍可在此停留。';
 return full?'剩余 '+g.hand.length+' 张牌会进入弃牌堆。':'结束后弃掉剩余手牌，重新抽 5 张。'
}
function chapterTips(g){
 if(eastward(g))return chapter(g).tips+seaHint(g);
 if(g.ch===3)return '击败守卫只是第一步。选完奖励后留在原格，花 2 星火或 3 移动校准，引雷塔才计入进度并恢复 3 生命。每逢回合数是 3 的倍数，回合末在野外额外遭受 3 伤害，护甲可挡。'
 if(g.ch===4)return '星核归零立即失败。点击星核旁的按钮可在任何地点修复，每回合一次，消耗 3 护甲。每道开放裂隙会在回合末侵蚀 1 耐久。两道已封时，女皇每次抵消 3 攻击，必须至少有 4 攻击才能出手。全部封闭后无需破盾。'
 return ''
}
function navHint(g){
 if(eastward(g))return eastStatus(g);
 if(g.cargo)return '护送回暖灯港';
 const m=chapter(g);
 if(g.lit.length>=m.need)return '击败'+g.tiles[m.boss].enemy;
 if(g.ch===3)return '校准'+m.places[g.lit.length][0];
 if(g.ch===4)return '关闭两道裂隙';
 return ['点亮三座灯塔','解救两支船队','夺取两枚封印'][g.ch||0]
}
function goalList(g){
 if(eastward(g))return eastGoals(g);
 const m=chapter(g),ids=m.goals.concat(g.ch===1?[24,m.boss]:[m.boss]);
 return `<p>${m.hint}</p>${g.ch?'<p class="carry">三塔祝福生效中 · 每回合移动、攻击、护甲各 +1</p>':''}`+
 ids.map(i=>{
  const t=g.tiles[i],port=t.k==='home',done=t.done&&(!g.cargo||g.cargo!==t.name);
  const status=port?(g.cargo?'停靠交付':'集市'):done?'已完成':g.cargo===t.name&&g.cargo?'护送中':canTune(g,t)?'待校准':t.enemy;
  const sub=port?(g.cargo?'点击定位暖灯港，抵达后自动交付':'每次送达恢复 3 生命、1 星火，获得 2 金币'):
    t.k==='boss'?(g.ch===2?'先击败君主，再迎战古龙':'击败首领，完成本章'):
    t.k==='convoy'?(g.cargo===t.name?'目的地为暖灯港':done?'船队已安全抵港':'击败守卫，单独护送回港'):
    t.k==='rod'?(done?'避雷区':locked(g,t)?'先校准前一座塔':'守卫倒下后，花星火或移动校准'):
    t.k==='rift'?(done?'裂隙已封闭':'每关闭一道，每回合少损失 1 星核耐久'):
    t.k==='seal'?SEALS[t.no]:BOONS[t.no];
  return btn('find:'+i,art(port?41:t.pic??PLACES[t.k][1])+`<div><b>${tileName(t)}　${status}</b><small>${sub}</small></div>`+icon('next'),'objective')
 }).join('')
}
function journeyOptions(){
 return `<div class="chapters">${CHAPTERS.map((m,i)=>btn('chapter:'+i,art(m.cover)+`<span><small>${chaptersCN[i]}</small>${m.name}</span>`,settings[2]===i?'picked':'')).join('')}</div>
 <p class="overview">${CHAPTERS[settings[2]].hint}${settings[2]?' 单章起步配有三塔祝福、弓手与进阶牌。':''}</p>`
}
function summaryPanel(g){
 const c=g.ch||0,win=g.over==='won',next=win&&c<CHAPTERS.length-1;
 const message=win?CHAPTERS[c].ending:g.over==='wreck'?'商船被横风击沉。护航时请在回合末留 2 护甲，或停靠港镇、已验印的驿站。':g.over==='eclipse'?'星核已经熄灭。试着把每回合用剩的 3 点护甲投入星核，尽快封闭裂隙。':g.over==='fallen'?'队伍在交锋中倒下。可以撤回上一步，或带着本章开始时的装备重新挑战。':'潮汐吞没了航道。可以重试本章，保留之前章节的战果。';
 const recap=`<div class="finalpic">${art(win?CHAPTERS[c].cover:g.ch?g.tiles[chapter(g).boss].pic:15)}</div><p>${message}</p>
 <h3>${HERO[g.hero].name} · 第 ${g.round} 回合 · 本章 ${score(g)} 分</h3>
 <p>${chapter(g).tag} ${g.lit.length}　击退 ${g.kills} 名敌人　生命 ${g.hp}　累计 ${campaignScore(g)} 分</p>`;
 return recap+(next?`<p class="carry">下一章满血启程，保留英雄、难度、牌组、金币、弓手与三塔祝福。星火至少 2 点，另得两张章节牌。</p>${btn('sail','继续 · '+chaptersCN[c+1]+'「'+CHAPTERS[c+1].name+'」 '+icon('next'),'primary')}`:'')+
 `<div class="actions">${btn('undo','撤回上一步','thin',!historyList.length)}${btn('retry','重试本章','thin')}${btn('new','新远征','thin')}</div>`
}
function embark(g,reset){
 if(!g)return;
 if(reset)historyList.length=0;
 else {historyList.push({g:state,focusId});if(historyList.length>40)historyList.shift()}
 state=g;focusId=chapter(g).focus||22;zoom=1;save();redraw();center(g.pos,false);if(g.ch)modal('goal')
}
function topbar(g){
 const c=g.ch||0,m=chapter(g);
 $('top').innerHTML=`<button class="brand" data-do="new" title="选择章节与角色"><span class="rose">${icon('compass',36)}</span><span>雾海燃灯<small>${chaptersCN[c]} · ${m.name}　⌄</small></span></button>
 ${stamp(g)}<button class="mission" data-do="goal">${icon(m.icon,22)} ${m.tag} <b>${eastward(g)?(stageIndex(g)+1)+' / '+eastStages(g).length:g.lit.length>m.need?'全部完成':g.lit.length+' / '+m.need}</b><span>${navHint(g)}</span></button>
 <nav>${tool('undo','undo','撤销上一步 (Z)',!historyList.length)}${tool('log','log','航海日志')}${tool('guide','book','游戏规则 (?)')}${tool('new','redo','开始新远征')}${tool('full','full','切换全屏')}</nav>`
}
function board(g){
 const east=eastward(g),map=seaFor(g),targets=east?eastTargets(g):[];
 chartArt(g);
 const direct=route(g,focusId);
 const line=east&&(!direct||direct.cost>travelBudget(g))?eastLeg(g,focusId)?.line||direct:direct;
 const polygon='0,-57.7 50,-28.87 50,28.87 0,57.7 -50,28.87 -50,-28.87';
 const hexes=map.cells.map(({id,x,y})=>{
  const t=g.tiles[id],active=focusId===id,adjacent=map.near[g.pos].includes(id),can=adjacent&&cost(g,t)<=travelBudget(g)&&!fight(g)&&!locked(g,t);
  const label=t.seen?tileName(t):'未探索';
  return `<g class="hex ${t.seen?'clear':'fog'} ${can?'reach':''} ${active?'current':''}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${label} ${id}" data-do="select:${id}"><title>${label} · ${id===g.pos?'你的位置':cost(g,t)+' 移动'}</title>
   <polygon points="${polygon}"/>${active?'<polygon class="inset" transform="scale(.90)" points="'+polygon+'"/>':''}
   ${!t.seen?'<text class="unknown" y="7">?</text>':t.k==='wild'&&adjacent&&g.pos!==id?'<text class="fee" y="6">'+cost(g,t)+'</text>':''}</g>`
 }).join('');
 const tokens=map.cells.map(({id,x,y})=>{
  const t=g.tiles[id],k=t.k,me=id===g.pos;
  if(!t.seen||(!me&&k==='wild'))return '';
  const major=me||k==='keep'||k==='mission'||['boss','fire','convoy','seal','rod','rift'].includes(k)||(g.ch===1&&k==='home'),r=me?33:major?28:21;
  const color=me?'#ffd67d':t.done?'#a4ddd1':targets.includes(id)?'#ffd981':k==='mission'?'#82e7fc':k==='keep'?'#ffb580':k==='rod'?'#ffe08c':k==='rift'?'#ebb0ff':k==='convoy'?'#86eeff':k==='fire'||k==='seal'?'#ffbe59':t.hp?'#fa8770':k==='town'||k==='home'?'#e7c381':'#79e0d9';
  const title=me?'你':t.done&&!major?'':major?tileName(t).replace('灯塔','塔'):k==='town'?'风帆镇':k==='home'?tileName(t):'';
  const glyph=t.done?'check':locked(g,t)?'lock':k==='foe'?'skull':t.icon||PLACES[k][2];
  return `<g transform="translate(${x} ${y})" class="token" style="color:${color}">
   ${!me&&targets.includes(id)?'<circle r="38" class="questHalo"/>':''}${!me&&canTune(g,t)?'<circle r="36" class="pulse"/>':''}${me?'<circle r="42" class="pulse"/><path d="M-7 -50h14L0 -41Z" fill="#ffdb89"/>':''}
   <circle r="${r+2}" fill="#04171d" stroke="#071318" stroke-width="2"/>
   <circle r="${r}" fill="${t.hp?'#411c1c':'#09242a'}" stroke="currentColor" stroke-width="2.3"/>
   <circle r="${r-4}" fill="none" stroke="currentColor" opacity=".38"/>
   ${me?`<g clip-path="url(#heroClip)"><image id="heroPortrait" ${MistArt.urls.has("atlas")?`href="${MistArt.urls.get("atlas")}"`:""} x="${-31.7-63.4*g.hero}" y="-31.7" width="253.6" height="253.6" preserveAspectRatio="none"/></g>`:
     `<use href="#i-${glyph}" x="${-r*.6}" y="${-r*.6}" width="${r*1.2}" height="${r*1.2}" class="ico"/>`}
   ${!me&&t.hp?`<g transform="translate(${r-3} ${-r+4})"><circle r="11" stroke="#f7b190" fill="#752d1d"/><text y="4.8">${t.hp}</text></g>`:''}
   ${title&&!me?`<g transform="translate(0 ${r+11})"><rect x="-37" y="-9" width="74" height="19" rx="4" fill="#05151ce8"/><text y="5">${title}</text></g>`:''}
  </g>`
 }).join('');
 const trail=line?`<polyline class="trail" points="${line.path.map(i=>map.pos[i].x+','+map.pos[i].y).join(' ')}"/>`:'';
 $('board').innerHTML=`<div class="surface sea${g.ch||0} ${night(g)?'dark':''}" style="${east?eastSize(g):`width:${zoom*100}%;height:${zoom*100}%`}">
 ${g.ch?'<div class="seascape"></div>':''}<svg viewBox="0 0 ${map.width} ${map.height}" class="chart" xmlns="http://www.w3.org/2000/svg">
 <defs><clipPath id="heroClip"><circle r="31"/></clipPath></defs>
 ${east?eastDecoration(g):''}${hexes} <g pointer-events="none">${trail}${tokens}</g></svg></div>`;
 $('maptools').innerHTML=tool('zoomin','plus','放大地图',zoom>=2)+tool('zoomout','minus','缩小地图',zoom<=1)+tool('locate','compass','定位角色');
 $('mapbox').classList.toggle('expanded',east);
 $('seaNav')?.remove();if(east){$('mapbox').insertAdjacentHTML('beforeend',eastCompass(g));updateRadar()}
}
function stats(e,compact=false){
 return e.map((x,i)=>!x?'':`<span class="s${i}">${icon(symbols[i],compact?15:19)}${compact?'':STAT[i]+' '}+${x}</span>`).join('')
}
function card(id,action='',num='',disabled=false){
 const [name,pic,type,base,boost]=CARDS[id];
 let t=`<div class="cardart">${art(pic)}</div><div class="cost">${num||icon(symbols[type],16)}</div>
 <div class="cap"><b>${name}</b><div class="cardstats">${stats(base,true)}</div></div>`;
 return action?btn(action,t,'card type'+type,disabled,name+' · '+effectText(base)+(boost?'　|　灌注 '+effectText(boost):'')):`<div class="card type${type}">${t}</div>`
}
function tray(g){
 $('tray').innerHTML=`<div class="trayhead"><b>${icon('cards',17)} 手牌 <em>${g.hand.length}</em></b><span>${g.ch?(g.cargo?'护送中 · 请停靠暖灯港':g.phase===2?'古龙已经苏醒 · 留意反击':chapter(g).name+' · '+navHint(g)):g.round===1&&g.pos===21&&focusId===22?'先点右侧「前往」，免费获得一张牌':'点击手牌或按数字键 1 – 9'}</span>
 ${btn('deck','抽牌堆 '+g.deck.length+'　弃牌堆 '+(g.bin.length+g.played.length)+'　'+icon('next',15),'flat')}</div>
 <div class="hand" style="--n:${g.hand.length}">${g.hand.map((id,i)=>card(id,'card:'+i,i+1)).join('')||'<p>手牌已用完，仍可移动或攻击。</p>'}</div>`
}
function details(g){
 const id=focusId,t=g.tiles[id],me=id===g.pos,here=g.tiles[g.pos],r=route(g,id);
 let title=t.seen?tileName(t):'未探明水域',pic=t.seen?PLACES[t.k][1]:-1;
 let line=t.seen?PLACES[t.k][3]:'靠近此地揭开迷雾，发现补给或潜伏的敌军。';
 const ward=shield(g,t),power=Math.max(0,g.pool[1]-ward);
 let action='',extra='',tag=me?'所在位置':t.seen?'目的地':'未知区域';
 if(t.done&&t.k!=='fire')line='此处已探索完毕，可安全通过。';
 if(t.k==='fire')line=t.done?'灯塔已点亮。'+BOONS[t.no]:'点亮后从下回合起，'+BOONS[t.no];
 if(g.ch&&t.k==='home'){
  pic=g.ch===1?41:13;
  line=g.cargo?'停靠后自动送达'+g.cargo+'，恢复 3 生命、1 星火，获得 2 金币。':'港口可购买卡牌、招募弓手或恢复生命。';
 }
 if(t.k==='convoy')line=t.done?(g.cargo===t.name?'船队已跟随。请停靠地图中央的暖灯港。':'船队已安全送达。'):g.cargo?'一次只能护送一支船队。请先停靠暖灯港。':'击败守卫后，护送船队回到中央的暖灯港。';
 if(t.k==='rod')line=t.done?'引雷塔已校准，可在此避雷。':locked(g,t)?'必须按塔序校准。请先去'+chapter(g).places[g.lit.length][0]+'。':canTune(g,t)?'校准后恢复 3 生命。两种费用任选其一。':'击败守卫后，用 2 星火或 3 移动校准。';
 if(t.k==='rift')line=t.done?'这道裂隙已关闭。':'击败守卫后自动封闭，每回合少损失 1 点星核耐久。';
 if(t.k==='seal')line=(t.done?'封印已夺取。':'从下回合起，')+SEALS[t.no];
 if(t.k==='boss'){
  if(g.ch)pic=t.pic;
  line=locked(g,t)?chapter(g).hint:g.ch===2&&g.phase===1?'击败焚冠君主后，原地迎战熔心古龙。':'航道已开启。击败'+t.enemy+'即可完成本章。'
 }
 if(eastward(g)&&['boss','mission','keep'].includes(t.k)){line=eastTile(g,t);pic=t.k==='keep'&&!me?12:t.pic}
 if(g.ch===5&&t.seen&&t.k==='wild'&&t.terrain===2)line=(highTide(g)?'涨潮':'退潮')+'期间浅湾需 '+cost(g,t)+' 移动。每两回合切换潮汐。';
 if(g.ch===4&&ward&&!locked(g,t))line='星盾每次抵消 3 攻击。关闭所有裂隙即可解除。';
 if(t.seen&&t.hp>0){
   const dmg=retaliation(g,t),loss=Math.max(0,dmg-g.pool[2]);
   if(t.k==='foe'){
    pic=[29,30,31,3][ENEMY.findIndex(e=>e[0]===t.enemy)]??3;
    title='雾中伏兵';line='击败可获得 2 金币和一次选牌机会。'
   }
   extra=`<div class="enemy"><b>${t.enemy}</b><span>${icon('heart',15)} ${t.hp}/${t.max}</span><span>${icon('sword',15)} ${dmg}</span></div>`;
   if(me){
    tag=t.k==='boss'&&g.ch===2?'王座之战 · '+g.phase+' / 2':'交战中';if(t.k==='fire')pic=26+t.no;else if(t.pic!=null)pic=t.pic;else if(t.k==='boss')pic=3;
    const lethal=g.hp<=loss;
    line=(ward?(g.ch===7?'镜盾':g.ch===5?'浪盾':'星盾')+' −'+ward+' 攻击。':'')+'本次造成 '+Math.min(power,t.hp)+' 伤害，反击损失 '+loss+' 生命。'+(lethal?'这次交锋会致命！':g.hit?'本回合已交锋，结束时不再受反击。':'本回合若不攻击，结束时也会遭到反击。');
    action=btn('attack',icon('sword')+(power?'发动攻击':ward?'破盾需要至少 '+(ward+1)+' 攻击':'请先打出攻击牌'),'primary red',!power)+btn('retreat','撤退 · 1 移动','thin',!g.pool[0]);
   }
 }
 if(me&&!t.hp){
   if(eastward(g))action=workButtons(g,t);
   if(!action&&canTune(g,t))action=btn('tune:0',icon('gem')+'校准 · 2 星火','primary',g.spark<2)+btn('tune:1',icon('wind')+'校准 · 3 移动','thin',g.pool[0]<3);
   else if(!action&&t.k==='well'&&!t.done)action=btn('well',icon('drop')+'饮用泉水','primary');
   else if(!action&&t.offer)action=btn('market',icon('house')+'进入集市','primary');
   else if(!action)action=g.cargo?btn('find:24',icon('anchor')+'定位暖灯港','primary'):btn('goal',icon('compass')+'查看远征目标','thin');
 }else if(!me){
  if(fight(g))action=btn('locate',icon('sword')+'返回当前战斗','primary');
  else if(locked(g,t))action=g.cargo?btn('find:24','定位暖灯港','primary'):btn('goal',g.ch?navHint(g):'灯塔尚未全部点亮','thin');
   else if(eastward(g)&&(!r||r.cost>travelBudget(g))&&eastLeg(g,id)){
    const leg=eastLeg(g,id);
    action=btn('go:'+leg.dest+':'+id,icon('wind')+'向目标前进 · '+leg.line.cost+' 移动','primary');
    tag='分段航行 · '+(leg.line.path.length-1)+' 格';
    line='本段到'+(g.tiles[leg.dest].seen?tileName(g.tiles[leg.dest]):'迷雾边缘')+'。'+line
   }
   else if(convoyActive(g)&&(!sailLeft(g)||r&&r.cost>sailLeft(g))){
    action=btn('turn','航程不足 · 结束回合','thin');
    line='本回合还可航行 '+sailLeft(g)+' 点。下回合航程重置为 3，验印与撤退不占航程。';
   }
   else if(!r)action=btn('locate','先靠近此地探索','thin');
  else{
   tag='距离 '+(r.path.length-1)+' 格';
   const short=r.cost-g.pool[0];
   action=btn('go:'+id,icon('wind')+(short>0?'还需 '+short+' 移动':'前往 · '+r.cost+' 移动'),'primary',short>0);
  }
 }

 return `<div class="place">
 <div class="scene ${pic<0?'land sea'+(g.ch||0):''}">${pic<0&&g.ch?'<div class="seascape"></div>':''}${pic>=0?art(pic):''}<span>${tag}</span><h2>${title}</h2></div>
 ${extra}<p>${line}</p><div class="ops">${action}</div></div>`
}
function sidebar(g){
 let h=HERO[g.hero];
 $('side').className=g.ch>=3?'hazard':'';
 $('side').innerHTML=`<section class="hero">
 <div class="identity"><span class="avatar">${art(g.hero)}</span><div><h2>${h.name}</h2><small>${h.intro}</small></div></div>
 <div class="gauges"><span class="s4" title="生命">${icon('heart',17)} ${g.hp} / ${g.max}</span><span class="s3" title="星火">${icon('gem',18)} ${g.spark}/6</span><span class="s6" title="金币">${icon('coin',17)} ${g.gold}</span></div>
 <div class="bar"><i style="width:${100*g.hp/g.max}%"></i></div>
 <div class="pools">${g.pool.map((x,i)=>`<div class="s${i}">${icon(symbols[i],21)}<b>${x}</b><small>${STAT[i]}</small></div>`).join('')}</div>
 ${eventPanel(g)}
 ${g.cargo?btn('find:24',icon('ship')+g.cargo+' → 暖灯港','thin cargo'):''}
 ${g.ally?btn('rally',g.rallied?'弓手本回合已出手':'弓手支援 · 攻击 +2','thin',g.rallied):''}
 </section>
 ${details(g)}
 <div class="endarea"><div class="msg ${forecast(g).fatal?'severe':''}">${!saved?'存档不可用。':''}${roundWarning(g)}</div>
 ${btn('turn','结束回合 '+icon('next',20),'end')}</div>`
}
function modal(name,arg){
 popup=name;const g=state,h=HERO[g.hero],here=g.tiles[g.pos];
 let title='',body='',dismiss=true,wide=false;
 if(name==='card'){
  const id=g.hand[arg],c=CARDS[id];if(!c)return;
  title='选择打法';
  const opt=(i,t,e,off=false)=>btn('play:'+arg+':'+i,`<strong>${t}</strong><div class="cardstats">${stats(e)}</div>`,'opt',off);
  body=`<div class="cardpick">${card(id)}<div class="ways">${opt(0,'打出 · '+TYPES[c[2]],c[3])}
  ${c[4]?opt(1,'灌注 · 消耗 1 星火',c[4],!g.spark):''}
  <p>也可弃用牌面效果，换取一项基础能力。</p>
  <div class="flex">${[0,1,2].map(i=>btn('play:'+arg+':'+(i+2),icon(symbols[i],16)+STAT[i]+' +1','thin s'+i)).join('')}</div></div></div>`
 }else if(name==='reward'||name==='market'){
  let market=name==='market',ids=market?here.offer:g.reward.options;
  title=market?'港湾集市 · '+g.gold+' 金币':g.reward.label;dismiss=market;
  body=`<p>${market?(g.gold<3?'购买需 3 金币，当前金币不足。':'每张牌 3 金币，购买后直接入手。各地的货物独立。'):here.k==='vault'?'任选一张牌，立即加入手牌。手牌满 9 张时放到抽牌堆顶。':'选一张加入弃牌堆，洗牌后即可抽到。也可以放弃选牌，恢复生命和星火。'}</p>
  <div class="choices">${ids.map((id,i)=>card(id,market?'buy:'+id:'take:'+i,'',market&&g.gold<3)).join('')||'这里的卡牌已售罄。'}</div>
  <div class="actions">${market?
   btn('rest','休息 +4 生命 · 1 金币','thin',g.gold<1||g.hp===g.max)+btn('hire',g.ally?'已招募海隼弓手':'招募弓手 · 4 金币','thin',g.ally||g.gold<4)
   :btn('take:-1','放弃选牌，恢复 3 生命和 1 星火','thin')}</div>${market?'<p>海隼弓手每回合免费支援一次，提供 2 攻击。</p>':''}`
 }else if(name==='deck'){
  title='远征牌组';wide=true;
  body=[['手牌',g.hand],['抽牌堆 · 不显示抽取顺序',g.deck.slice().sort((a,b)=>a-b)],['本回合已用',g.played],['弃牌堆',g.bin]].map(([s,a])=>`<h3>${s} · ${a.length}</h3><div class="list">${a.map(id=>`<div>${art(CARDS[id][1])}<b>${CARDS[id][0]}</b><small>${effectText(CARDS[id][3])}</small></div>`).join('')}</div>`).join('')
 }else if(name==='log'){
  title='航海日志';body=`<p>${chapter(g).name} · ${DIFF[g.diff][0]} · 海图 ${g.origin} · ${saved?'已自动保存至本机':'本机存档不可用'}</p>`+g.log.map(([r,x])=>`<div class="logrow"><small>回合 ${r}</small>${x}</div>`).join('')
 }else if(name==='goal'){
  title=chaptersCN[g.ch||0]+' · '+chapter(g).name;body=goalList(g);
 }else if(name==='guide'){
  title='远征手册';
  body=`<div class="rules">
  <h3>${chaptersCN[g.ch||0]} · ${chapter(g).name}</h3>
  <p>${chapter(g).hint}${g.ch===1?' 夜里浅湾只需 1 移动。每次送达后可招募或休整。':g.ch===2?' 任选两印即可。赤焰每回合 +2 攻击，暮影 +1 星火，金铸 +2 护甲。君主倒下后可安全结束该回合。':''}</p>
  ${g.ch>=3?'<p class="carry">'+chapterTips(g)+'</p>':''}
  <p>点击顶栏任务查看目标。胜利后选「继续」携带牌组和队伍前往下一章。点击左上标题也可独立开局，确认起航会替换当前远征。</p>
  ${g.ch?'':`<h3>第一步 · 先拿一张进阶牌</h3>
  <p>金色头像是你。开局选中了右侧的「沉星遗迹」，点击「前往」就能免费选牌。随后打出乘风，向北岬灯塔前进。先打护甲牌，再用攻击牌压制守卫。</p>`}
  <h3>目标与时间</h3>
  <p>每章在最后一个回合结束前击败首领。灯塔及封印祝福从下回合起生效。生命归零或超时即失败。每三回合昼夜交替，夜间敌军反击 +1，杉林移动消耗 +1。</p>
  <h3>手牌与资源</h3>
  <p>点手牌或按 1–9 选牌。打出牌获得资源，或消耗 1 颗星火灌注更强效果。任一张牌都能改作 1 移动、攻击或护甲。星火上限 6，手牌上限 9。结束回合清空三项临时能力，弃掉所有手牌并抽 5 张。抽牌堆空时洗入弃牌，本回合打出的牌下回合才进入弃牌堆。</p>
  <h3>航行与补给</h3>
  <p>每回合基础移动 1 点，角色与灯塔提供额外资源。点击地块查看路线，再点「前往」确认。普通地形消耗 1–3 移动，特殊地点均为 1。航线不会自动穿越迷雾或敌人。亮青边表示可进入的邻格。放大后可滚动或拖动画面。第六章起可拖动大海图，点击「全图」查看两岸。点侧栏目标可定位。航线较远时，可连续点「向目标前进」分段探索。</p>
  <div class="legend">${['fire','boss','foe','vault','mine','well','town','home'].map(k=>'<span>'+icon(PLACES[k][2])+PLACES[k][0]+'</span>').join('')}</div>
  <p>泉水可治疗，矿洞自动提供补给，遗迹可免费选牌，港镇可以治疗、买牌或雇佣弓手。已探索的资源点显示勾号。击败灯塔守卫或伏兵获得 2 金币及一次选牌机会。战利品进入弃牌堆，遗迹和集市的牌直接入手。</p>
  <h3>交锋与撤退</h3>
  <p>进入敌军所在格后才能攻击。每次交锋都受到反击，即使击杀也需要护甲。消耗与伤害等量的攻击，护甲先抵挡反击，超出部分扣生命。敌我同时倒下视为失败。若此回合未交锋就结束，敌人会主动攻击一次。可消耗 1 移动退回上一格，守军不会回血。</p>
  <h3>控制与存档</h3>
  <p>按 Z 撤销，Esc 关闭窗口，? 查看手册。行动后自动保存在本机浏览器，使用同一浏览器、同一路径继续游戏。可从右上角重新选择角色与难度。</p><p><a class="readManual" href="./雾海燃灯-详细玩法说明.html" target="_blank" rel="noopener">打开八章详细手册和战斗试算 ↗</a></p></div>`
 }else if(name==='new'){
  title='选择章节与角色';wide=true;
  body=`${journeyOptions()}<div class="pickhero">${HERO.map((v,i)=>btn('choose:'+i,art(i)+'<b>'+v.name+'</b><small>基础生命 '+v.hp+' · '+v.intro+'</small>',settings[0]===i?'picked':'')).join('')}</div>
  <div class="flex levels">${DIFF.map(([s,t],i)=>btn('level:'+i,s+' · '+chapterLimit(settings[2],i)+' 回合',settings[1]===i?'thin picked':'thin')).join('')}</div>
  <p>悠行增加 4 生命，敌人生命降低 30%，反击 −1。绝境中敌人生命增加 25%，反击 +1。敌人生命向上取整。开始后将替换当前进度。</p>
  ${btn('start','扬帆起航 '+icon('next'),'primary')}`
 }else if(name==='over'){
  dismiss=false;const win=g.over==='won';
  title=win?(g.ch===CHAPTERS.length-1?'终章 · 星海归航':chapter(g).name+' · 过关'):'本章失利';
  body=summaryPanel(g)
 }else if(name==='confirm'){
  title='确认结束回合';body=`<p>${roundWarning(g,true)}</p><div class="actions">${btn('close','继续行动','thin')+btn('end','结束回合','primary')}</div>`
 }else if(name==='danger'){
  title='致命反击';body='<p>目前的护甲不足，交锋后生命将归零。可以先打出防御牌或撤退。</p><div class="actions">'+btn('close','重新考虑','thin')+btn('force','仍然攻击','primary red')+'</div>'
 }
 const d=$('pop');d.className=wide?'wide':'';
 d.innerHTML=`<div class="modalhead"><h2>${title}</h2>${dismiss?tool('close','x','关闭'):''}</div><div class="modalbody">${body}</div>`;
 if(!d.open)d.showModal();
 d.scrollTop=0
}
function closePop(){
 popup='';if($('pop').open)$('pop').close();
 if(state.over)modal('over');else if(state.reward)modal('reward')
}
function redraw(){
 topbar(state);board(state);sidebar(state);tray(state);closePop()
}
function center(id,smooth=true){
 if(eastward(state)){focusSea(id,smooth);return}
 if(zoom===1)return;
 const view=$('board'),w=view.clientWidth*zoom,h=view.clientHeight*zoom,s=Math.min(w/910,h/474.4);
 view.scrollTo({left:(w-view.clientWidth)/2+(POS[id].x-455)*s,
 top:(h-view.clientHeight)/2+(POS[id].y-237.2)*s,behavior:'smooth'})
}
function execute(action){
 const [cmd,x,y]=action.split(':'),n=Number(x),opt=Number(y)||0,g=state;
 if(cmd==='close'){closePop();return}
 if(cmd==='full'){
  if(document.fullscreenElement)document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>notify('可按 F11 进入全屏'));
  else notify('可使用浏览器的全屏模式');return
 }
 if(['new','deck','guide','log','goal','market','card'].includes(cmd)){
  if(cmd==='new')settings=[g.hero,g.diff,g.ch||0];modal(cmd,n);return
 }
 if(['select','find','locate'].includes(cmd)){
  focusId=cmd==='locate'?g.pos:n;closePop();board(g);sidebar(g);
  if(cmd!=='select')center(focusId);return
 }
 if(cmd==='fit'&&eastward(g)){zoom=zoom?0:1;board(g);center(g.pos,false);return}
 if(cmd==='zoomout'||cmd==='zoomin'){zoom=Math.min(2,Math.max(1,zoom+(cmd==='zoomin'?.5:-.5)));board(g);center(focusId);return}
 if(cmd==='chapter'){settings[2]=n;modal('new');return}
 if(cmd==='sail'){embark(nextVoyage(g),false);return}
 if(cmd==='retry'&&g.over){embark(retryVoyage(g),false);return}
 if(cmd==='choose'||cmd==='level'){settings[cmd==='choose'?0:1]=n;modal('new');return}
 if(cmd==='start'){
  embark(voyage(...settings,Math.floor(Math.random()*4294967296)),true);return
  
 }
 if(cmd==='undo'){
  if(!historyList.length)return;
  ({g:state,focusId}=historyList.pop());if(!eastward(state)&&!zoom)zoom=1;save();redraw();center(state.pos);notify('已撤销上一步');return
 }
 if(cmd==='turn'){
  if(g.round===g.last||g.hand.length>=3||(fight(g)&&!g.hit)||forecast(g).fatal||forecast(g).storm||forecast(g).wind||canTune(g))modal('confirm');
  else execute('end');return
 }
 if(cmd==='attack'&&g.hp+g.pool[2]<=retaliation(g,g.tiles[g.pos])){modal('danger');return}
 if(cmd==='buy'&&g.gold<3){notify('购买需要 3 金币');return}
 const before={g:JSON.parse(JSON.stringify(g)),focusId};
 if(!apply(g,cmd==='force'?'attack':cmd,n,cmd==='go'?0:opt))return;
 historyList.push(before);if(historyList.length>40)historyList.shift();
 if(['go','retreat','attack','force','warp','work'].includes(cmd))focusId=g.pos;
 // Keep a remote waypoint selected across partial moves. Stop for local interactions.
 if(cmd==='go'&&eastward(g)&&y!==undefined&&g.tiles[opt]&&!fight(g)&&!g.reward){
  const landed=g.tiles[g.pos];
  if(landed.k==='wild'||landed.done)focusId=opt
 }
 save();redraw();if(cmd==='go'||cmd==='retreat'||cmd==='warp')center(g.pos);
 if(!popup)notify(g.log[0][1])
}
const viewport=$('board');let drag=null,blockClick=false;
viewport.addEventListener('pointerdown',e=>{blockClick=false;if((zoom>1||eastward(state)&&zoom)&&e.pointerType==='mouse')drag=[e.clientX,e.clientY,viewport.scrollLeft,viewport.scrollTop]});
window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)>5)blockClick=true;
 if(blockClick){viewport.scrollLeft=drag[2]-dx;viewport.scrollTop=drag[3]-dy}});
window.addEventListener('pointerup',()=>{drag=null;setTimeout(()=>blockClick=false,30)});
window.addEventListener('pointercancel',()=>{drag=null;blockClick=false});
document.addEventListener('click',e=>{
 if(blockClick)return;
 const item=e.target.closest('[data-do]');if(item&&!item.disabled)execute(item.dataset.do)
});
$('pop').addEventListener('cancel',e=>{e.preventDefault();if(!['reward','over'].includes(popup))closePop()});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 if(e.key==='z'||e.key==='Z'){e.preventDefault();execute('undo');return}
 if(popup)return;
 if(e.key==='?')modal('guide');
 if(e.key==='Enter'&&e.target.getAttribute('role')==='button'){execute(e.target.dataset.do);return}
 if(/^[1-9]$/.test(e.key)&&Number(e.key)<=state.hand.length)modal('card',Number(e.key)-1)
});
viewport.addEventListener('scroll',updateRadar,{passive:true});
window.addEventListener('resize',()=>{if(eastward(state)){board(state);center(state.pos,false)}});
restore();save();redraw();if(eastward(state))center(state.pos,false);
