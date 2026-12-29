import {readFileSync, writeFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
import {fileURLToPath} from 'node:url';
const read=(p,enc='utf8')=>readFileSync(new URL(p,import.meta.url),enc);
const rules=read('rules.js')+'\n'+read('east.js');
if(!read('雾海燃灯.html').includes('./east.js'))throw Error('Missing chapter link');
const {eastCharts,CHAPTERS,SEALS,scaledHealth,start,apply,route,CARDS,DIFF,HERO,ENEMY,BOONS,TOWERS,POS,effectText,retaliation}=runInNewContext(rules+'\n;({eastCharts,CHAPTERS,SEALS,scaledHealth,start,apply,route,CARDS,DIFF,HERO,ENEMY,BOONS,TOWERS,POS,effectText,retaliation})');
const {ICONS}=runInNewContext(read('ui.js').split("$('sprites').innerHTML")[0]+'\n;({ICONS})');
const icon=(k,s=20)=>`<svg class="icon" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="${ICONS[k]}"/></svg>`;
const {eastDeck}=runInNewContext(read('east-ui.js')+'\n;({eastDeck})');
const img=n=>n>=64?'<span class="markCard" style="--ink:'+eastDeck[n-64][2]+'">'+img(eastDeck[n-64][0])+icon(eastDeck[n-64][1],18)+'</span>':`<span class="pic p${Math.floor(n/16)}" style="background-position:${n%4*100/3}% ${Math.floor(n%16/4)*100/3}%" aria-hidden="true"></span>`;
const table=(cols,rows,cl='')=>`<div class="scroll"><table class="${cl}"><thead><tr>${cols.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map((x,i)=>i?'<td>'+x+'</td>':'<th scope="row">'+x+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`;
const namePic=(n,label)=>`<span class="label">${img(n)}${label}</span>`;
const head=(id,n,name)=>`<section id="${id}"><h2><span>${n}</span>${name}</h2>`;
const steps=[
 ['前往沉星遗迹，任选一张牌','开局已选好右侧的遗迹，点「前往 · 1 移动」。选牌后先留在手里。',22],
 ['引星 · 打出','星火从 2 变成 4，额外抽 1 张。把新抽到的牌也留着。',22,3],
 ['乘风 · 打出','用普通效果就够了。移动加到 3，省下星火。',22,0],
 ['踏浪突袭 · 灌注','花 1 星火，获得 3 移动和 4 攻击。',22,4,1],
 ['斩浪 · 灌注','再花 1 星火，攻击累积到 9。暂时不用点「发动攻击」。',22,1,1],
 ['潮盾 · 灌注','再花 1 星火，补上最后 1 点攻击，护甲升至 6。',22,2,1],
 ['前往北岬灯塔','点左上方的「北岬塔」，再点「前往 · 2 移动」。路线经过月影泉，绕开红色骷髅。',2],
 ['发动攻击，任选一张战利品','栖风巨鹰有 10 生命，反击 4。你打掉 10 生命，用 4 护甲挡住反击。奖励牌进弃牌堆。',2],
 ['前往琥珀矿洞','点遗迹右下方的宝石格，消耗 3 移动。到达后自动得到 3 金币和 2 星火。',32],
 ['前往矿洞正右边的风帆镇','花最后 1 移动进镇。地图上有多个同名城镇，选紧挨矿洞的那个。',33],
 ['进入集市，招募弓手','花 4 金币雇海隼弓手。还剩 3 金币，可留着补血或以后买牌。',33]
];
function sample(seed=123,diff=1,hero=0,pick=0){
 const g=start(hero,diff,seed);
 const use=(...a)=>{if(!apply(g,...a))throw Error('Walkthrough '+[seed,diff,hero,...a])};
 return steps.map(([title,note,id,card,mode=0],i)=>{
  let path=[];
  if(card!=null)use('play',g.hand.indexOf(card),mode);
  else if(i===7){use('attack');use('take',pick)}
  else if(i===10)use('hire');
  else {path=route(g,id).path;use('go',id);if(i===0)use('take',pick)}
  if(i===10&&(g.hp!==g.max||!g.ally||g.lit.length!==1||g.gold!==3||g.hand.length!==2))throw Error('Opening');
  return {title,note,id,path,pool:[...g.pool,g.spark,g.gold]};
 })
}
for(let h=0;h<3;h++)for(let d=0;d<2;d++)for(let p=0;p<3;p++)for(let seed=0;seed<100;seed++)sample(seed,d,h,p);
const demo=sample();
const stepList=demo.map(({title,note,pool},i)=>`<li><button type="button" data-i="${i}" aria-pressed="${i===0}"><span class="sn">${String(i+1).padStart(2,'0')}</span><span><b>${title}</b><small>${note}</small><small class="printOnly">移动 / 攻击 / 护甲 / 星火 / 金币　${pool.join(' / ')}</small></span></button></li>`).join('');
const poi={2:['北岬塔','flame'],11:['月影泉','drop'],12:['巨蟹','skull'],21:['起点','compass'],22:['遗迹','ruin'],32:['矿洞','gem'],33:['风帆镇','house']};
const loc=id=>[POS[id].x,POS[id].y];
const board=`<svg class="map" viewBox="88 2 388 383" role="img" aria-label="局部示意图。从起点向右去遗迹，绕过巨蟹，经月影泉北上打塔，再南下进矿洞和城镇。">
<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#ffda82"/></marker></defs>
${[1,2,3,10,11,12,13,20,21,22,23,24,30,31,32,33,34,42,43,44].map(id=>`<polygon id="t${id}" transform="translate(${loc(id)})" points="0,-56 48,-28 48,28 0,56 -48,28 -48,-28" fill="${id===12?'#482a2c':poi[id]?'#14424b':'#112e39'}" stroke="#487076"/>`).join('')}
<polyline id="route" fill="none" stroke="#ffda82" stroke-width="4" stroke-dasharray="8 4" stroke-linecap="round" marker-end="url(#arr)" points="155,237 255,237"/>
${Object.entries(poi).map(([id,[name,k]])=>`<g transform="translate(${loc(id)})" fill="${id==12?'#ff9081':'#ffe8b4'}"><circle r="25" cy="-7" fill="#08202a"/><path transform="translate(-14 -21) scale(1.17)" stroke="${id==12?'#ff9081':'#ffe8b4'}" d="${ICONS[k]}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"/><text y="35" text-anchor="middle" font-size="15.5" font-weight="600">${name}</text></g>`).join('')}
</svg>`;
const tips=[
 '赶路。灌注多给 2 移动和 1 护甲。','打完这张还要点「发动攻击」。','灌注能补 1 攻击，正好用来收尾。','星火接近上限时，先花再补。','边赶路边攒攻击，适合进塔前用。','可以在进入敌人格前使用。','灌注还会抽牌，适合缺血时用。',
 '只差大量伤害时用。','跨越高消耗地形，还能补手牌。','先抽牌，再决定是否交锋。','可以同时补血和防住下一次反击。','灌注先付 1 星火，再返还 1 点。','攒钱雇弓手，或补齐一次治疗费。','灌注能挡住远征白昼的东湾守卫。','手牌 9 张时打出，只腾出一个空位。','高攻击兼顾挡伤，适合攻塔。','进攻和赶路都有用，还能抽牌。','生命紧张时先治疗再交锋。',
 '第二章。长途护送时使用，获得星火并抽牌。','第二章。灌注正好挡住巨妖的白昼反击。','第三章。用攻击余量衔接王座的第二阶段。','第三章。生命较低时，先用它补血、加护甲。',
 '第四章。提前留出校准费用，护甲能抵挡雷击。','第四章。边赶路边攒伤害，进塔前使用。','第五章。先留 3 护甲给星核，其余用来挡反击。','第五章。先抽牌，再集中发动攻击以减少破盾次数。',
 '第六章。退潮时快速渡过浅湾。','第六章。补充星火，再打下一张牌。',
 '第七章。赶路兼顾护甲，记得检查航程。','第七章。进攻前补甲，留 2 点防风。',
 '第八章。集中伤害突破白昼镜盾。','第八章。补星火并赶往镜台。'
];
const cards=(lo,hi)=>table(['卡牌','普通打出','灌注 · 花 1 星火','什么时候用'],CARDS.slice(lo,hi).map(([name,pic,,e,b],i)=>[namePic(pic,name),effectText(e),b?effectText(b):'无灌注',tips[i+lo]]),'cards');
const enemyData=[...TOWERS.map(([place,name,h,d],i)=>[place,name,h,d,26+i]),['黑潮要塞','黑潮之王',34,7,3],...ENEMY.map(([name,h,d],i)=>['伏兵',name,h,d,[29,30,31,3][i]])].map(([place,name,h,d,pic],i)=>({
 place,name,pic,bonus:BOONS[i]||(i===3?'完成第一章':'2 金币与选牌机会'),values:DIFF.map((_,diff)=>[Math.ceil(h*[.7,1,1.25][diff]),retaliation({round:1,diff},{dmg:d})])
}));
for(let c=1;c<CHAPTERS.length;c++){
 const ch=CHAPTERS[c],prefix=['','冰海','熔冠','雨林','星界','潮门','云帆','镜海'][c];
 const add=(place,name,hp,dmg,pic,bonus)=>enemyData.push({place,name,pic,bonus,values:DIFF.map((_,diff)=>[scaledHealth(hp,diff),retaliation({round:1,diff},{dmg})])});
 ch.places.forEach(([p,...stats],i)=>add(p,...stats,c===1?'护送回暖灯港':c===2?SEALS[i]:c===3?'原地校准引雷塔':c===4?'封闭裂隙，侵蚀 −1':c===5?'东岸两闸开放':c===6?'接手商船':i?'先破则每回合 +2 护甲':'先破则每回合 +2 攻击'));
 add(ch.gate,...ch.foe,['','完成第二章','转入第二阶段','完成第四章','完成第五章','完成第六章','完成第七章','完成战役'][c]);
 if(ch.dragon)add(ch.gate,...ch.dragon,'完成第三章');
 ENEMY.forEach(([name,h,d],i)=>add(prefix+'伏兵',prefix+' · '+name,h+c*2,d+c,[29,30,31,3][i],'2 金币与选牌机会'))
}
const foes=table(['地点与敌人','悠行','远征','绝境','战果'],enemyData.map(({place,name,pic,values,bonus})=>[namePic(pic,place+' · '+name),...values.map(([h,d])=>h+' / '+d),bonus]),'foes');
const opponents=enemyData.flatMap(e=>{
 const label={'蚀星女皇':'星盾','吞舟海妖':'浪盾'}[e.name];
 if(label)return [{...e,name:e.name+' · '+label+'生效',ward:3},{...e,name:e.name+' · '+label+'解除'}];
 return [{...e,ward:e.name==='镜海之主'?4:0}]
});
const slots={
  later:cards(18,32),
  newMaps:table(['海域','格数','悠行','远征','绝境','章末首领'],CHAPTERS.slice(5).map((ch,i)=>[ch.name,eastCharts[i].cells.length,...ch.last.map(n=>n+' 回合'),ch.foe[0]])),
   steps:stepList,map:board,starter:cards(0,7),advanced:cards(7,18),foes,
  heroes:HERO.map((h,i)=>`<article>${img(i)}<h3>${h.name}</h3><b>基础生命 ${h.hp}</b><p>${h.intro}。${['开局已有 1 护甲，适合第一次远征。','算上基础移动，每回合至少有 2 移动。','第一回合就会恢复，开局有 3 星火。'][i]}</p></article>`).join(''),
  diffs:table(['难度','前五章回合上限','英雄生命','敌人生命','敌人反击'],DIFF.map(([n,r,b],i)=>[n,r,b?'上限与初值 +4':'基础值',['70%','100%','125%'][i],['−1','原值','+1'][i]])),
  sim:JSON.stringify(demo.map(({id,pool,path})=>({id,pool,path:path.map(x=>loc(x).join(',')).join(' ')}))),
  monsters:JSON.stringify(opponents.map(e=>e.values)),wards:JSON.stringify(opponents.map(e=>e.ward||0)),options:opponents.map((e,i)=>`<option value="${i}">${e.name}</option>`).join(''),
  places:table(['地图标记','进入后做什么','次数与收益'],[
   ['bolt','引雷塔','依次击败守卫，再停在塔上付费校准。','2 星火或 3 移动。完成后恢复 3 生命，可避雷。'],
   ['rift','星界裂隙','击败守卫自动封闭。','每回合少损失 1 点星核耐久。'],
   ['ruin','沉星遗迹','自动触发，三选一。选中的牌立即到手。','每处一次。手牌满 9 张时改放抽牌堆顶。'],
   ['gem','琥珀矿洞','停在这里就会自动采集。','每处一次。金币 +3，星火 +2。'],
   ['drop','月影泉','点击「饮用泉水」。可先路过，受伤再回来。','每处一次。生命 +5，星火 +2。'],
   ['anchor','初潮港','点击「进入集市」。起点西边就是港口。','可以买牌、休息、雇弓手。'],
   ['house','风帆镇','与港口相同，每个集市的牌单独计算。','各有 3 张牌，售出后不补货。'],
   ['skull','雾中伏兵','进入后交战。可以绕路避开。','击败得 2 金币，再选牌或恢复。'],
   ['flame','灯塔','击败守卫自动点灯，下一回合开始获得祝福。','也给 2 金币和选牌或恢复的机会。'],
   ['castle','黑潮要塞','点亮全部三塔后，进入要塞击败黑潮之王。','完成第一章，选择继续前往极夜航线。']
  ].map(([k,n,a,b])=>['<span class="label">'+icon(k)+n+'</span>',a,b])),
 };
const guide=read('guide.html').replace(/@@([^@\n]+)@@/g,(_,k)=>{
 if(k.startsWith('i_'))return icon(k.slice(2));
 if(k.startsWith('h_')){const [_,n,...t]=k.split('_');return head(t[0],n,t[1])}
 if(!Object.hasOwn(slots,k))throw Error(k);
 return slots[k]
});
if(guide.includes('@@'))throw Error('Unresolved tokens');
new Script(guide.split('<script>')[1].split('</script>')[0]);
const dest=new URL('雾海燃灯-详细玩法说明.html',import.meta.url);
writeFileSync(dest,guide);
export const result=[fileURLToPath(dest),guide.length];
