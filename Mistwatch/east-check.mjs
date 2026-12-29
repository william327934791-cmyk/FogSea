import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const source=['rules.js','east.js','east-ui.js'].map(read).join('\n');
const test=String.raw`
const ok=(v,m)=>{if(!v)throw Error(m)};
const clone=g=>JSON.parse(JSON.stringify(g));
function exercise(initial,reverse=false,full=false){
 let g=initial,stops=g.ch===5?[202,103,303,205,207,208,109,...(full?[309]:[]),210,212]:
   g.ch===6?[302,103,403,305,306,307,308,309,reverse?411:110,313,214]:
   [302,...(reverse?[504,506,507,103,106,107,507,511,313,111]:[103,106,107,504,506,507,107,111,313,511]),314,316];
 let count=0,log=[],warped=false;
 while(!g.over&&count++<500){
  const t=g.tiles[g.pos],target=stops[0],fightNow=fight(g);
  const use=(...args)=>{
    if(!apply(g,...args))throw Error('invalid '+[g.ch,g.round,g.pos,args]);
    if(['attack','work','warp','end'].includes(args[0]))log.push([g.round,g.pos,args.join('.'),g.hp,g.hull]);
    if(g.reward||args[0]==='end'||args[0]==='work')g=clone(g)
  };
  if(g.reward){
   const want=[31,30,28,29,27,26,25,24,22,23,14,20,19,18,15,16,13,17,12,9,21,11,7,8,10];
   const which=want.find(n=>g.reward.options.includes(n));
   use('take',g.hp<=5?-1:g.reward.options.indexOf(which));continue
  }
  if(t.k==='well'&&!t.done&&(g.hp<g.max||g.spark<5)){use('well');continue}
  if(t.offer&&g.gold>=4&&!g.ally){use('hire');continue}
  if(t.offer&&g.gold>0&&g.max-g.hp>=2){use('rest');continue}
  if(g.ally&&!g.rallied){use('rally');continue}
  const task=t.k==='mission'&&!t.done&&g.pos===target;
  if(task){
   const options=taskOptions(g,t);
   let pick=options.findIndex(o=>o.ok);
   if(g.ch===7&&target===313&&pick>=0){
    for(let plan=1;plan<8;plan++){
     let next=g.lamps;
     for(let j=0;j<3;j++)if(plan&(1<<j))next^=mirrorMasks[j];
     if(next===7){pick=options.findIndex((_,j)=>plan&(1<<j));break}
    }
   }
   if(pick>=0){use('work',pick);continue}
  }
  if(!fightNow&&!task){
   if(g.pos===target){stops.shift();continue}
   if(g.ch===7&&!warped&&t.k==='keep'&&g.lit.length===2&&g.tiles[target].k==='keep'){
    if(g.pool[0]){use('warp');warped=true;continue}
   }else{
    const leg=eastLeg(g,target);
    if(leg){use('go',leg.dest);continue}
    const line=route(g,target);
    if(line&&line.cost<=travelBudget(g)){use('go',target);continue}
   }
  }
  const need=fightNow&&g.pool[2]<retaliation(g,t);
  if(fightNow&&!need&&g.pool[1]>=t.hp+shield(g,t)){use('attack');continue}
  if(g.hand.length){
   const order=[14,3,31,27,28,30,29,26,25,24,23,22,21,19,20,18,15,16,13,9,12,17,7,5,4,1,2,10,11,8,6,0];
   const id=order.find(n=>g.hand.includes(n));
   let opt=g.spark&&CARDS[id][4]&&![0,6].includes(id)?1:0;
   if(id===0&&fightNow&&t.k==='boss')opt=need?4:3;
   if(id===6&&g.hp===g.max)opt=fightNow?need?4:3:2;
   if(!fightNow&&(!CARDS[id][3][0]&&!CARDS[id][3][3]&&!CARDS[id][3][5])){
    if(convoyActive(g)&&g.pool[2]<2&&CARDS[id][3][2])opt=0;
    else if(!task||!CARDS[id][3][chapter(g).tasks[t.id][4]])opt=2
   }
   use('play',g.hand.indexOf(id),opt);continue
  }
  if(fightNow&&g.pool[1]>shield(g,t)){use('attack');continue}
  use('end')
 }
 ok(g.over,'stalled '+g.pos);
 return {g,log,warped}
}
// Validate rule gates even with abundant resources and a fully revealed map.
function boundaries(){
 const seed=73,init=ch=>voyage(0,1,ch,seed);
 for(let c=5;c<=7;c++){
  const g=init(c),m=chapter(g);
  ok(Object.keys(g.tiles).length===[56,71,94][c-5],'chart size');
  for(const t of Object.values(g.tiles))t.seen=true;
  g.pool=[200,200,200];
  for(const id of [...m.goals,m.boss]){
   g.pos=m.spawn;
   ok(!route(g,id)&&!apply(g,'go',id),'cannot bypass locked site');
   g.pos=id;
   ok(!apply(g,'attack'),'locked fight');
  }
  g.pos=m.spawn;
  ok(!apply(g,'work',0)&&!apply(g,'warp'),'invalid tile');
  ok(!route(g,9999),'invalid destination')
 }
 const a=init(5);
 a.pos=103;a.spark=0;a.pool=[2,1,2];
 ok(!apply(a,'work',0)&&apply(a,'work',1)&&a.pool[0]===0,'pay movement');
 ok(!apply(a,'work',1)&&locked(a,a.tiles[207]),'no duplicates');
 a.pos=303;a.spark=1;
 ok(apply(a,'work',0)&&!locked(a,a.tiles[207]),'two samples');
 ok(cost(a,a.tiles[203])===1,'low tide');
 a.round=3;ok(cost(a,a.tiles[203])===3,'high tide');
 a.pos=109;a.pool=[9,9,9];
 ok(!apply(a,'work'),'cannot open before tower');
 a.lit=[0];a.tiles[207].done=true;
 ok(locked(a,a.tiles[212])&&apply(a,'work')&&shield(a,a.tiles[212])===3&&!locked(a,a.tiles[212]),'first gate');
 a.pos=309;ok(apply(a,'work')&&shield(a,a.tiles[212])===0,'second gate');
 let g=init(6);g.pos=306;
 ok(!apply(g,'work'),'no material');
 for(const id of [103,403]){g.pos=id;ok(apply(g,'work',0),'buy part')}
 g.pos=306;ok(apply(g,'work',0),'assemble');
 g.pos=308;g.pool=[12,200,10];
 ok(apply(g,'attack')&&g.hull===3&&apply(g,'take',-1),'begin convoy');
 g.sailed=3;
 ok(!apply(g,'go',309)&&locked(g,g.tiles[214]),'travel limit');
 let risk=clone(g);risk.pool[2]=0;risk.hull=1;
 ok(forecast(risk).fatal&&apply(risk,'end')&&risk.over==='wreck','wreck');
 g.pool[2]=2;
 ok(apply(g,'end')&&g.hull===3&&g.sailed===0,'protect and refill');
 const port=clone(g);port.pos=309;port.pool[2]=0;
 ok(apply(port,'end')&&port.hull===3,'dock');
 g.pos=313;ok(!apply(g,'work',0),'no stamp');
 g.pos=110;ok(apply(g,'work',0)&&locked(g,g.tiles[411]),'exclusive stamp');
 g=clone(g);g.pos=313;
 ok(locked(g,g.tiles[214])&&apply(g,'work')&&!locked(g,g.tiles[214])&&!convoyActive(g),'delivery');
 g=init(7);g.pos=103;g.pool=[60,120,110];
 ok(apply(g,'work')&&!locked(g,g.tiles[107])&&locked(g,g.tiles[507]),'independent altars');
 g.pos=107;ok(apply(g,'attack')&&apply(g,'take',-1)&&!apply(g,'warp')&&locked(g,g.tiles[111]),'one tower');
 g.pos=504;ok(apply(g,'work'),'moon');
 g.pos=507;ok(apply(g,'attack')&&apply(g,'take',-1)&&apply(g,'warp')&&g.pos===107,'both towers');
 g.pos=511;ok(!apply(g,'work',1)&&locked(g,g.tiles[316]),'wrong mirror');
 g.pos=111;ok(apply(g,'work',1),'sun mirror');
 g.pos=313;g.lamps=2;
 ok(!apply(g,'work',3)&&apply(g,'work',0)&&g.lamps===1&&!g.tiles[313].done,'rotate');
 g=clone(g);ok(apply(g,'end')&&g.lamps===1&&apply(g,'work',2)&&g.tiles[313].done,'persist puzzle');
 g.pos=511;ok(locked(g,g.tiles[316])&&apply(g,'work',0)&&!locked(g,g.tiles[316]),'final mirror');
 ok(shield(g,g.tiles[316])===4,'day guard');g.round=4;ok(!shield(g,g.tiles[316]),'night');
}
boundaries();
const series=[];
for(let ch=5;ch<8;ch++)for(let d=0;d<3;d++){
 const record=[];
 for(let h=0;h<3;h++){
  let wins=0,turns=0,loss={};
  for(let seed=1;seed<=8;seed++){
   const original=voyage(h,d,ch,seed);
   const {g,warped}=exercise(original,seed%2===0,seed%3===0);
   if(g.over==='won'){
    wins++;turns+=g.round;if(ch===7)ok(warped,'missing warp')
   }else loss[g.over]=(loss[g.over]||0)+1;
   ok(JSON.stringify(retryVoyage(g))===JSON.stringify(voyage(h,d,ch,seed)),'retry');
  }
  ok(wins>0,"unwinnable "+[ch,d,h]);record.push([wins,wins?+(turns/wins).toFixed(1):null,loss])
 }
 series.push([ch+1,d,record])
}
series`;
export const result=runInNewContext(source+'\n'+test);
