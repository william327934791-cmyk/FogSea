import {readFileSync} from 'node:fs';
import {runInNewContext, Script} from 'node:vm';
const read = n=>readFileSync(new URL(n,import.meta.url),'utf8');
const html=read('雾海燃灯.html');
const names=[...html.matchAll(/<script defer src="\.\/(.*?)"/g)].map(m=>m[1]);
if(html!==read('index.html')||names.length!==6||html.includes('base64'))throw Error('Entry mismatch');
new Script(names.map(read).join('\n'));
const rules=read('rules.js')+'\n'+read('east.js');
for(const img of ['isles','atlas','legends','crew','voyage','eclipse','storm']){
 if(!read('art/'+img+'.js').startsWith('MistArt.install("'+img+'"'))throw Error(img)
}
const tests=`
function assert(x,m){if(!x)throw Error(m)}
function runGame(hero,diff,seed,game){
 let g=game||start(hero,diff,seed), log=[];
 let steps=g.ch===3?[31,21,11,12,23,24,34,35,46,36,26,16,7]:g.ch===4?[34,33,32,31,21,11,12,3,4,14,24]:g.ch===1?[23,13,3,2,3,13,24,25,26,16,26,25,24,33,32,42,41]:g.ch===2?[34,33,32,31,21,31,32,23,13,3,2,3,13,14,4]:[22,11,2,11,22,32,43,44,33,34,25,26,16,7];
 let goal=steps.shift();
 for(let k=0;k<180&&!g.over;k++){
  let play=(cmd,n=0,opt=0)=>{
   let phase=g.phase,hp=g.hp;
   assert(apply(g,cmd,n,opt),[g.round,g.pos,cmd,n,opt].join('/'));
   if(['go','attack','end','hire'].includes(cmd))log.push(g.round+': '+g.log[0][1]);
   g=JSON.parse(JSON.stringify(g));
   if(g.phase===2&&phase===1){
    assert(!g.over&&g.hit&&g.tiles[4].enemy==='熔心古龙','phase');
    let check=JSON.parse(JSON.stringify(g));
    apply(check,'end');assert(check.hp===g.hp,'one retaliation')
   }
   assert(g.hp>=0&&g.hp<=g.max&&g.spark>=0&&g.spark<=6&&g.hand.length<=9&&g.pool.every(x=>x>=0),'resources');
  };
  let t=g.tiles[g.pos],cards=g.hand;
  if(g.reward){
   let pref=[24,25,22,23,18,19,20,21,15,16,12,13,9,17,14,7,11,8,10];
   play('take',g.reward.options.indexOf(pref.find(x=>g.reward.options.includes(x))));continue
  }
  if(t.k==='well'&&!t.done&&(g.hp<g.max||g.spark<3)){play('well');continue}
  if(t.offer&&g.gold>=4&&!g.ally){play('hire');continue}
  if(t.offer&&g.gold>0&&g.max-g.hp>=2){play('rest');continue}
  if(g.ally&&!g.rallied){play('rally');continue}
  if(g.cargo){
   assert(!route(g,46),'one convoy at a time');
   assert(!route(g,41),'cannot enter abyss before delivery')
  }
  let pending=canTune(g,t);
  if(pending&&(g.spark>=2||g.pool[0]>=3)){play('tune',g.pool[0]>=3&&g.spark<3?1:0);continue}
  if(!fight(g)&&!pending){
   if(g.pos===goal)goal=steps.shift();
   const r=route(g,goal);assert(r,'no route '+g.pos+' -> '+goal);
   if(r.cost<=g.pool[0]){play('go',goal);continue}
  }
  const need=fight(g)&&retaliation(g,t)>g.pool[2];
  if(fight(g)&&g.pool[1]>=t.hp+shield(g,t)&&!need){play('attack');continue}
  if(cards.length){
   const order=fight(g)?[14,3,25,24,23,22,21,19,20,18,15,16,13,9,12,17,7,5,4,1,2,10,11,8,6,0]:[14,3,22,23,25,24,18,21,19,20,16,12,4,8,0,11,15,13,9,17,7,5,1,2,10,6];
   let id=order.find(n=>cards.includes(n)), option=g.spark&&CARDS[id][4]&&![0,6].includes(id)?1:0;
   if(id===0&&fight(g)&&t.k==='boss')option=need?4:3;
   if(id===6&&g.hp===g.max)option=need?4:3;
   if(pending&&!CARDS[id][3][0]&&!CARDS[id][3][3])option=2;
   play('play',cards.indexOf(id),option);continue
  }
  if(canMend(g)&&forecast(g).drain>0&&(!fight(g)||g.hit||g.pool[2]>=retaliation(g,t)+3||g.core<=forecast(g).drain)){play('mend');continue}
  if(fight(g)&&g.pool[1]>shield(g,t)){play('attack');continue}
  play('end')
 }
 return {g,hero,diff,seed,round:g.round,lit:g.lit,hp:g.hp,over:g.over,score:score(g),log}
}
const count=g=>g.deck.length+g.bin.length+g.played.length+g.hand.length;
assert(new Set(CARDS.map(c=>c[1])).size===32,'unique artwork');
assert(CELLS.length===39,'board size');
for(let d=0;d<3;d++){
 const idle=start(0,d);
 for(let i=1;i<=idle.last;i++){
  assert(count(idle)===14&&idle.round===i&&!idle.over,'reshuffle');
  assert(night(idle)===(Math.floor((i-1)/3)%2===1),'day/night');
  assert(apply(idle,'end'),'end')
 }
 assert(idle.over==='tide'&&!apply(idle,'end'),'timeout');
 const ambush=start(0,d);
 assert(!apply(ambush,'go',7)&&!apply(ambush,'play',0,8),'illegal move');
 assert(apply(ambush,'go',22)&&ambush.reward&&!apply(ambush,'end'),'reward modal');
 assert(apply(ambush,'take',0)&&count(ambush)===15&&ambush.hand.length===6,'vault');
 assert(apply(ambush,'play',0,1)&&apply(ambush,'go',2),'combat');
 assert(!apply(ambush,'go',32)&&apply(ambush,'play',0,3)&&apply(ambush,'attack'),'blocked travel');
 const damage=ambush.tiles[2].hp;
 assert(apply(ambush,'retreat')&&apply(ambush,'go',2)&&ambush.tiles[2].hp===damage,'retreat and wounds');
 while(!ambush.over)assert(apply(ambush,'end'),'enemy attack');
 assert(ambush.over==='fallen','defeat');
}
const shop=start(0,1);
assert(apply(shop,'play',0,1)&&apply(shop,'go',32)&&shop.gold===5,'mine');
assert(apply(shop,'go',33),'town');
const product=shop.tiles[33].offer[0];
assert(apply(shop,'buy',product)&&shop.hand.includes(product)&&!apply(shop,'buy',product)&&shop.gold===2,'market');
const wins=[];
for(let d=0;d<3;d++)for(let h=0;h<3;h++){
 const samples=Array.from({length:30},(_,i)=>runGame(h,d,i+10001));
 const n=samples.filter(g=>g.over==='won'&&g.lit.length===3&&g.hp>0).length;
 assert(n>0,'no winning path');
 wins.push([DIFF[d][0],HERO[h].name,n])
}
const full=runGame(0,1,87311);
assert(full.over==='won'&&full.round>1,'campaign completion');
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// Scripted edge cases for the storm, calibration, exposure and star core.
{
 const g=voyage(0,1,3,199);
 assert(locked(g,g.tiles[24])&&locked(g,g.tiles[46]),'rod order');
 g.pos=11;g.tiles[11].hp=0;g.round=3;g.pool=[2,1,0];g.spark=1;
 assert(!apply(g,'tune',0)&&!apply(g,'tune',1)&&!apply(g,'tune',2),'insufficient resources');
 assert(forecast(g).storm===3,'unfinished rod is exposed');
 g.spark=2;assert(apply(g,'tune',0)&&g.spark===0&&!apply(g,'tune',0)&&forecast(g).storm===0,'tuned shelter');
 assert(!locked(g,g.tiles[24])&&locked(g,g.tiles[46]),'only next tower');
 g.pos=24;g.tiles[24].hp=0;g.pool[0]=3;
 assert(apply(g,'tune',1)&&!g.pool[0]&&g.lit.length===2,'tune with movement');
 g.pos=46;g.pool[2]=5;
 assert(forecast(g).loss===5&&apply(g,'end')&&g.hp===g.max-5,'combined enemy and storm damage');
 g.round=6;g.pos=35;assert(!forecast(g).storm,'town safe')
}
{
 const g=voyage(0,1,4,200);
 assert(!apply(g,'mend')&&g.core===9,'full core');
 assert(apply(g,'end')&&g.core===6,'drain');
 g.pool[2]=7;
 assert(apply(g,'mend')&&g.pool[2]===4&&g.core===8&&!apply(g,'mend'),'one repair');
 g.lit=[0,1];g.pos=24;g.pool=[0,3,9];
 assert(!apply(g,'attack')&&g.tiles[24].hp===76,'shield threshold');
 g.pool[1]=10;assert(apply(g,'attack')&&g.tiles[24].hp===69&&g.pool[1]===0,'shield deduction');
 g.lit.push(2);g.pool=[0,10,9];assert(!forecast(g).drain&&apply(g,'attack')&&g.tiles[24].hp===59,'third rift');
 const f=voyage(0,1,4,200);
 for(let i=0;i<3;i++)apply(f,'end');
 assert(f.over==='eclipse'&&!f.core&&f.hp===f.max,'core failure');
}
const independent=[];
for(let c=3;c<=4;c++)for(let d=0;d<3;d++)for(let h=0;h<3;h++){
 let completed=0;
 for(let s=100;s<115;s++){
  const g=runGame(h,d,s,voyage(h,d,c,s)).g;
  if(g.over==='won')completed++;
 }
 assert(completed>0,'standalone win '+c+'.'+d+'.'+h);independent.push(completed)
}
const series=[],rounds=[];
for(let d=0;d<3;d++)for(let h=0;h<3;h++){
 let n=0;
 for(let seed=100;seed<124;seed++){
  let g=start(h,d,seed),points=0,turns=[];
  for(let c=0;c<5;c++){
   const original=JSON.stringify(g);
   assert(!route(g,chapter(g).boss),'locked boss');
   const out=runGame(h,d,g.origin,g);g=out.g;
   assert(JSON.stringify(retryVoyage(g))===original,'retry starting state');
   assert(g.over,'unexpected stall');
   if(g.over!=='won')break;
   points+=score(g);
   assert(campaignScore(g)===points,'cumulative score');
   turns.push(g.round);
   if(c===2)assert(g.phase===2,'both phases');
   if(c===4){assert(nextVoyage(g).ch===5&&g.core>0,'continue east');n++;if(d===1)rounds.push(turns);break}
   const old=g;
   g=nextVoyage(JSON.parse(JSON.stringify(old)));
   assert(g.ch===c+1&&g.round===1&&g.hp===g.max&&old.hero===g.hero&&g.diff===old.diff,'next chapter');
   assert(count(g)===count(old)+2&&same(g.hand.slice(0,2),chapter(g).cards),'inherited deck');
   assert(g.gold===old.gold&&g.ally===old.ally&&g.spark>=2,'inherited supplies');
  }
 }
 series.push([d,h,n]);assert(n>0,'no full win for hero and difficulty')
}
for(let c=1;c<5;c++)for(let h=0;h<3;h++){
 let g=voyage(h,1,c,100);assert(g.ally&&count(g)===20&&g.entry.scores.length===0,'chapter select');
 assert(same(g,retryVoyage(g)),'reset')
}
const result={games:270,wins,round:full.round,score:full.score,campaigns:216,series,independent,avgTurns:[2,3,4].map(i=>(rounds.reduce((sum,r)=>sum+r[i],0)/rounds.length).toFixed(2))};
result
`;
export const result=runInNewContext(rules+'\n'+tests);
