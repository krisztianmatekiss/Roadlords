import {SEVEN_BUILDINGS as D} from './data.js';

// Both opponents use this planner independently. It evaluates the current
// economy, investments and board; it never receives cards outside its offers.
export function installSlotAI(R,S){
 const random=c=>{const ai=c.seven.ai||=( {seed:Math.floor(Math.random()*0xffffffff),next:0,arrange:0} );ai.seed=(Math.imul(ai.seed,1664525)+1013904223)>>>0;return ai.seed/4294967296;};
 const family=key=>key==='und_skeleton_archer'?'und_skeleton':key;
 const military=c=>S.active(c).filter(b=>D[b.type]?.unit);
 const investments=(c,key)=>{
  key=family(key);let value=0;
  for(const [id,n]of Object.entries(c.normal))if(R.upgradeCatalog.requirements.targets(id).units.includes(key))value+=n;
  for(const id of c.legends)if(R.upgradeCatalog.requirements.targets(id).units.includes(key))value+=4;
  for(const b of military(c))if(family(S.profile(c,b).unit)===key)value+=(b.level-1)*.15+(b.seal?2:0);
  return value;
 };
 function buildingValue(c,b){
  const d=D[b.type];if(!d)return -100;
  if(d.unit)return 12+investments(c,S.profile(c,b).unit)*2+b.level*.5;
  if(d.economy){const f=S.flow(c),keys=d.effect==='work'?['wood','stone']:d.effect==='hunt'?['food']:d.effect==='well'?['wood']:[d.economy];return 5+Math.max(...keys.map(k=>f.use[k]/Math.max(1,f.gain[k])))*8+b.level*.3;}
  if(['house','hut','crypt'].includes(S.effect(b)))return c.armyCap-R.fieldUnitCount(c)<20?15:4;
  if(S.effect(b)==='warehouse')return R.RES.some(k=>c.resources[k]>c.caps[k]*.8)?12:4;
  if(d.neighbors&&!S.linkedBuildings(c,b).length)return 1;
  return 10+b.level*.4;
 }
 S.aiScore=(c,o)=>{
  const army=military(c),units=army.map(b=>S.profile(c,b).unit),flow=S.flow(c);
  if(o.kind==='level')return 22;
  if(o.kind==='building'){
   const d=D[o.id],same=c.buildings.filter(b=>b.type===o.id);
   if(d.unit){
    const unit=d.unit,other=new Set(units),cost=R.unitCost(c,unit),funded=R.RES.every(k=>(cost[k]||0)/(R.UNITS[unit].train||20)<flow.gain[k]*.85);
    const ranged=R.UNITS[unit].tags.includes('ranged'),complement=units.length&&!units.some(k=>R.UNITS[k].tags.includes('ranged')===ranged)?5:0;
    return (army.length?other.has(unit)?15:other.size<2?19:3:45)+investments(c,unit)*2+complement+(funded?2:-8)+(d.legendary&&!same.length?10:0)-(same.length>1?6:0);
   }
   if(d.economy){const short=R.RES.some(k=>c.caps[k]>0&&(flow.gain[k]<flow.use[k]*1.2||c.resources[k]<30));return (short?28:10)+(same.length?0:3);}
   if(d.neighbors)return (army.length?20:5)+(same.length?-6:2);
   if(['house','hut','crypt'].includes(S.effect({type:o.id})))return c.armyCap-R.fieldUnitCount(c)<15?27:4;
   if(S.effect({type:o.id})==='warehouse')return R.RES.some(k=>c.resources[k]>c.caps[k]*.85)?19:5;
   return 15+(d.legendary?4:0)-(same.length?5:0);
  }
  if(o.kind==='seal')return 20+Math.max(0,...c.buildings.filter(b=>S.sealAllowed(c,b,o)).map(b=>(b.seal?-10:3)+(D[b.type]?.unit?investments(c,D[b.type].unit):2)));
  const targets=R.upgradeCatalog.requirements.targets(o.id).units;
  const score=targets.length?Math.max(...targets.map(k=>units.filter(u=>family(u)===family(k)).length*3+investments(c,k))):4;
  if(o.id==='production'||o.id==='gen_soul_abundance'||/^orc_(wood|stone|food)$/.test(o.id))return R.RES.some(k=>flow.use[k]>flow.gain[k]*.8)?30:14;
  if(o.id==='building_discount'||o.id==='orc_refund')return R.state.time<300?23:14;
  if(/_hp$/.test(o.id)&&targets.every(k=>R.UNITS[k]?.tags.includes('ranged')))return 8+score*.4;
  return (o.kind==='legendary'?28:12)+score+(o.rarity==='rare'?4:o.rarity==='uncommon'?2:0);
 };
 function connection(c,a,b){
  const da=D[a?.type],db=D[b?.type];if(!da||!db)return 0;
  let score=0;
  if(da.neighbors&&db.unit)score+=4+investments(c,db.unit)*.15;
  if(S.effect(a)==='townhall'&&!db.unit&&!db.economy&&b.type!=='townhall')score+=4;
  if(S.effect(a)==='builders')score+=1;
  if(S.effect(a)==='mirror')score+=db.unit?6:3;
  return score;
 }
 const layoutScore=(c,slots)=>{const actual=c.seven.slots;c.seven.slots=slots;try{let sum=0;for(let i=0;i<slots.length-1;i++){const a=S.resolve(c,S.raw(c,slots[i])),b=S.resolve(c,S.raw(c,slots[i+1]));sum+=connection(c,a,b)+connection(c,b,a);}return sum;}finally{c.seven.slots=actual;}};
 function target(c,o){
  const x=c.seven,same=c.buildings.filter(b=>b.type===o.id).sort((a,b)=>a.level-b.level)[0];
  if(same)return S.levelPick(c,o.uid,same.id);
  let best=-Infinity,index=-1;
  for(let i=0;i<x.slots.length;i++){
   const old=S.raw(c,x.slots[i]),ghost={id:'candidate',type:o.id,level:1},left=S.resolve(c,S.raw(c,x.slots[i-1])),right=S.resolve(c,S.raw(c,x.slots[i+1]));
   let score=connection(c,ghost,left)+connection(c,left,ghost)+connection(c,ghost,right)+connection(c,right,ghost);
   if(old)score-=buildingValue(c,old)+4;
   else score+=10+(i===4||i===6?D[o.id].unit?1:0:0);
   score+=random(c)*.5;if(score>best){best=score;index=i;}
  }
  return index>=0&&S.place(c,o.uid,index,true);
 }
 S.aiChoose=c=>{
  const x=c.seven;let guard=0;
  while((x.offers.length||x.pending)&&guard++<12){
   if(x.pending){const o=x.pending;if(o.kind==='building'||o.kind==='level'){if(!target(c,o))break;}else{const b=c.buildings.filter(b=>S.sealAllowed(c,b,o)).sort((a,b)=>(b.seal?-10:0)-(a.seal?-10:0)+buildingValue(c,b)-buildingValue(c,a))[0];if(!b||!S.applySeal(c,b.id,o.uid)){S.cancelPending(c);S.skip(c,x.offerSerial);}}continue;}
   const ranked=x.offers.map(o=>({o,score:S.aiScore(c,o)+(o.kind==='building'&&!c.buildings.some(b=>b.type===o.id)&&x.slots.some(id=>!id)?7:0)+random(c)*5})).sort((a,b)=>b.score-a.score);
   if(!ranked.length)break;
   if(ranked[0].score<9&&x.rerolls>=1){S.reroll(c);continue;}
   if(ranked[1]?.score>25&&!x.locked&&ranked[1].o.kind!=='level')S.lock(c,ranked[1].o.uid,x.offerSerial);
   if(!S.take(c,ranked[0].o.uid,x.offerSerial))break;
  }
 };
 // A local producer choice is tactical, not an extra draft card. Keep a
 // frontline while using the Cemetery's archer seal, with hysteresis so
 // casualties cannot make it switch back and forth every decision tick.
 S.aiModes=c=>{
  const side=R.sideForCity(c),army=military(c),front=[...R.state.units.filter(u=>u.alive&&u.side===side),...c.garrison,...c.releaseQueue].filter(u=>R.UNITS[u.key]?.tags.includes('melee')&&R.UNITS[u.key].cat!=='siege').length;
  for(const b of army)if(!b.copied&&b.type==='und_graveyard'&&b.seal?.branch==='elite_skeletons'){
   const otherFront=army.some(a=>!a.copied&&a.id!==b.id&&R.UNITS[S.profile(c,a).unit].tags.includes('melee'));
   if(otherFront||front>=12)b.undTraining='archer';else if(front<=4)b.undTraining='melee';
  }
 };
 S.aiTick=c=>{
  S.aiChoose(c);const x=c.seven;random(c);const ai=x.ai;
  if(ai.next>R.state.time)return;ai.next=R.state.time+1.5;
  S.aiModes(c);
  const side=R.sideForCity(c),enemies=R.state.units.filter(u=>u.alive&&u.side!==side),friends=R.state.units.filter(u=>u.alive&&u.side===side);
  const home=u=>side==='player'?u.lane<R.PATH_LENGTH*.18:u.lane>R.PATH_LENGTH*.82;
  if(c.race==='undead'&&S.active(c).some(b=>S.effect(b)==='portal')){
   const danger=enemies.filter(home).length>friends.filter(home).length+2;
   if(c.undPortalEnabled&&danger)S.togglePortal(c,false);
   else if(!danger&&!c.undPortalEnabled&&x.portalReady<=R.state.time&&R.reserveCount(c)>=5&&enemies.filter(u=>u.tags.includes('ranged')&&R.isOwnHalf({side,lane:u.lane})).length>=3){S.togglePortal(c,true);R.openWave(c);}
  }
  if(x.offers.length||x.pending)return;
  const flow=S.flow(c),reserves=Object.fromEntries(R.RES.map(k=>[k,Math.min(c.caps[k]*.3,flow.use[k]*15)]));
  const budget=p=>Object.fromEntries(R.RES.map(k=>[k,Math.min(c.caps[k],(p[k]||0)+reserves[k]*.6)]));
  const canBuy=p=>S.canPay(c,p)&&R.RES.every(k=>c.resources[k]+1e-8>=budget(p)[k]);
  const demand=Object.fromEntries(R.RES.map(k=>[k,(k==='food'?.7:2)+(flow.use[k]||0)*1.25]));
  const weights=Object.fromEntries(R.RES.map(k=>[k,(c.race==='undead'&&k!=='wood')?0:(demand[k]/Math.max(.1,flow.gain[k]))*(1+Math.max(0,1-c.resources[k]/Math.max(1,c.caps[k])))]));
  const candidates=[],economicPlans=[];ai.savings=null;
  function economic(key,b){
   const price=b?S.price(c,b):S.hqPrice(c,'production');
   const before=flow.gain,level=b?b.level:x.hq.production;if(b)b.level++;else x.hq.production++;
   const after=S.flow(c).gain;if(b)b.level=level;else x.hq.production=level;
   const gain=R.RES.reduce((n,k)=>n+Math.max(0,after[k]-before[k])*weights[k],0),cost=R.RES.reduce((n,k)=>n+(price[k]||0),0);
   const plan={price,value:gain/Math.max(1,cost)*100,run:()=>b?S.upgrade(c,b.id):S.upgradeHq(c,'production')};
   economicPlans.push(plan);if(canBuy(price))candidates.push(plan);
  }
  economic('production');for(const b of c.buildings)if(D[b.type]?.economy)economic(null,b);
  const strained=R.RES.some(k=>flow.use[k]>flow.gain[k]*.85||flow.use[k]>0&&c.resources[k]<flow.use[k]*8);
  if(strained){
   const desired=economicPlans.sort((a,b)=>b.value-a.value)[0];
   if(desired&&!canBuy(desired.price)){
    // Saving is part of the production budget, not a race-specific build order.
    const fits=R.RES.every(k=>(desired.price[k]||0)<=c.caps[k]);
    const price=fits?desired.price:S.hqPrice(c,'storage');
    if(R.RES.every(k=>(price[k]||0)<=c.caps[k])){
     ai.savings=budget(price);
     if(!fits&&canBuy(price)){S.upgradeHq(c,'storage');ai.savings=null;return;}
     if(!canBuy(price))return;
    }
   }
  }
  for(const b of c.buildings)if(D[b.type]&&!D[b.type].economy&&canBuy(S.price(c,b))){
   const d=D[b.type],cost=Object.values(S.price(c,b)).reduce((a,b)=>a+b,0),priority=d.unit?(strained?0.2:1.6):d.neighbors?(strained?0.1:0.35):0.35;
   // Do not pay for throughput that is already stopped by both population caps.
   if(d.unit){
    if(R.reserveCount(c)>=c.garrisonCap&&R.fieldUnitCount(c)>=c.armyCap*.95)continue;
    const before=S.profile(c,b).time;b.level++;const after=S.profile(c,b).time;b.level--;
    if(after>=before-1e-8)continue;
   }
   candidates.push({value:priority*(1+buildingValue(c,b)/20)/(Math.max(15,cost)/35),run:()=>S.upgrade(c,b.id)});
  }
  for(const key of ['army','garrison','storage','walls']){
   const needed=key==='army'?R.fieldUnitCount(c)>c.armyCap*.8:key==='garrison'?R.reserveCount(c)>c.garrisonCap*.8:key==='storage'?R.RES.some(k=>c.caps[k]>0&&c.resources[k]>c.caps[k]*.85):c.hp<c.maxHp*.6&&enemies.some(home);
   if(needed&&canBuy(S.hqPrice(c,key)))candidates.push({value:key==='walls'?3:2,run:()=>S.upgradeHq(c,key)});
  }
  candidates.sort((a,b)=>b.value-a.value);candidates[0]?.run();
  if(ai.arrange<R.state.time){
   ai.arrange=R.state.time+10;const baseline=layoutScore(c,x.slots);let best=baseline+.5,move=null;
   for(let i=0;i<x.slots.length;i++)for(let j=i+1;j<x.slots.length;j++){if(!x.slots[i]&&!x.slots[j])continue;const trial=[...x.slots];[trial[i],trial[j]]=[trial[j],trial[i]];const score=layoutScore(c,trial);if(score>best){best=score;move=x.slots[i]?{id:x.slots[i],index:j}:{id:x.slots[j],index:i};}}
   if(move)S.move(c,move.id,move.index);
  }
 };
}
