import {SEVEN_BUILDINGS as D,SLOT_BALANCE as B,levelScale} from './data.js';

export function installSlotSupportEffects(R,S){
 const side=c=>R.sideForCity(c),enemy=u=>R.cityForSide(u.side==='player'?'enemy':'player');
 const economy=R.undEconomy;
 R.undEconomy=c=>c.seven?{buildings:S.active(c),production:1,abundance:1+.05*R.countNormal(c,'gen_soul_abundance'),upkeep:new Map(c.buildings.map(b=>[b.id,0])),speed:new Map(),totalUpkeep:0,poisonHits:0,poisonMult:1}:economy(c);
 const credit=R.undCredit;R.undCredit=c=>c.seven?S.credit(c):credit(c);
 const souls=R.undAddSouls;
 R.undAddSouls=(c,amount,interest=false)=>{
  if(!c.seven)return souls(c,amount,interest);
  const gain=Math.min(Math.max(0,c.caps.wood-c.resources.wood),amount*(interest?1:1+.05*R.countNormal(c,'gen_soul_abundance')));c.resources.wood+=gain;
  if(c._matchStats)c._matchStats.resourcesProduced.wood+=gain;return gain;
 };
 const queue=R.queueProduced;
 R.queueProduced=(c,e,...args)=>{
  if(!c.seven)return queue(c,e,...args);
  if(!S.hasReserveRoom(c)||c.garrisonCap-R.reserveCount(c)+1e-8<R.orcReserveWeight(e,c))return false;
  c.garrison.push(e);const st=R.matchStatistics.of(c);st.unitProducedTotal++;st.unitProducedByType[e.key]=(st.unitProducedByType[e.key]||0)+1;return true;
 };
 S.stepSupportCity=(c,dt)=>{
  if(c.undeadState?.freeQueue)for(let i=0;i<10&&c.undeadState.freeQueue.length;i++){if(!R.queueProduced(c,c.undeadState.freeQueue[0]))break;c.undeadState.freeQueue.shift();}
  if(c.undPortalEnabled&&c.seven.portalUntil<=R.state.time)c.undPortalEnabled=false;
 };
 S.onPaidUpgrade=(c,b)=>{
  for(const a of S.support(c,b,'relay')){
   const neighbors=S.neighbors(c,a),other=neighbors.find(x=>x.id!==b.id);if(!other)continue;
   const chance=Math.min(B.relayMaximum,(B.relayBase+B.relayGrowth*(a.level-1))*S.power(c,a)*(neighbors.length===2&&neighbors.every(x=>D[x.type]?.unit)?2:1));
   if(Math.random()<chance)S.upgrade(c,other.id,true);
  }
 };
 const successful=R.orcAfterSuccessfulHit;
 R.orcAfterSuccessfulHit=(u,t,ctx)=>{successful?.(u,t,ctx);if(u?.sevenPoison>0&&t.alive&&t.side!==u.side&&(ctx.attack||ctx.kind==='beam'))R.undPoison(t,u.sevenPoison,R.cityForSide(u.side));};
 const selfDamage=u=>{
  if(!u?.alive||!(u.sevenSelfDamage>0))return;
  u.hp-=u.maxHp*u.sevenSelfDamage;
  if(u.hp<=(R.unitDeathFloor?.(u)||0))R.withCombatSource(u,{attack:false,kind:'self_harm'},()=>R.killUnit(u,true));
 };
 const hit=R.roadRealAttack;
 R.roadRealAttack=(u,t,opts={})=>{const out=hit(u,t,opts);const group=opts.humanVolley||opts.shamanVolley;if(!group||!group.sevenSelfPaid){if(group)group.sevenSelfPaid=true;selfDamage(u);}return out;};
 const structure=R.roadRealStructure;R.roadRealStructure=(u,t,...args)=>{const out=structure(u,t,...args);selfDamage(u);return out;};
 const stats=R.statsFor;
 R.statsFor=(c,e)=>{
  const st=stats(c,e);
  if(c.seven&&e.key==='orc_warrior'&&e.sevenHpMult>1&&R.hasLeg(c,'orc_warrior_vitality')){const extra=st.hp*(1-1/e.sevenHpMult)*.01*(e.sevenDamage||1);st.dmg+=extra;st.buildingDamage+=extra;}
  return st;
 };
 const kill=R.killUnit;
 R.killUnit=(u,combat=true)=>{
  const wasAlive=u?.alive,oldContext=S.resolvingDeath;S.resolvingDeath=true;let out;
  try{out=kill(u,combat);}finally{S.resolvingDeath=oldContext;}
  if(!wasAlive||u.alive||!combat||R.MP.enabled&&R.MP.role==='guest')return out;
  const own=R.cityForSide(u.side),opponent=enemy(u);
  if(own.seven&&u.sevenReturnChance>0&&!u.sevenReturned&&!u.undCorpseClaim&&Math.random()<u.sevenReturnChance){
   R.undQueueFree(own,u.key,{...R.permanentUnitData(u),sevenReturned:true,undReborn:true,undSpawnHp:.5});u.undCorpseClaim={kind:'slot_return',side:u.side};
  }
  if(opponent.seven&&opponent.race==='undead'&&!u.undCorpseClaim&&R.isOwnHalf({side:side(opponent),lane:u.lane})){
   const gardens=S.active(opponent).filter(b=>S.effect(b)==='garden');
   const chances=gardens.map(b=>Math.min(B.gardenMaximum,(B.gardenBase+B.gardenGrowth*(b.level-1)+.02*R.countNormal(opponent,'garden_chance'))*S.power(opponent,b)));
   const total=1-chances.reduce((n,p)=>n*(1-p),1);
   if(total&&Math.random()<total){
    const garden=gardens[Math.floor(Math.random()*gardens.length)],suppliers=(garden.seal?.id==='global'?S.active(opponent):S.neighbors(opponent,garden)).filter(b=>D[b.type]?.unit);
    const supplier=suppliers[Math.floor(Math.random()*suppliers.length)],key=supplier?S.profile(opponent,supplier).unit:'und_skeleton';
    const extra=supplier?S.entry(opponent,supplier,key,{produced:false}):{};extra.producerMade=false;
    if(R.undSpawn(opponent,key,u.lane,u.offset||0,extra))u.undCorpseClaim={kind:'slot_garden',side:side(opponent)};
   }
  }
  return out;
 };
 const advance=R.undTerritoryAdvance,amplification=R.undTerritoryAmplification;
 R.undTerritoryAmplification=c=>c.seven?1+S.sum(c,'territory',b=>B.territoryAmplification+B.territoryAmplificationGrowth*(b.level-1)):amplification(c);
 R.undTerritoryAdvance=c=>c.seven?c.race==='undead'?Math.min(R.PATH_LENGTH/2-20,(12*R.countNormal(c,'und_territory')+S.sum(c,'territory',b=>B.territoryBase+B.territoryGrowth*(b.level-1)))*10*R.undTerritoryAmplification(c)):0:advance(c);
 const portal=R.undPortalOperational,cooldown=R.undPortalCooldown,toggle=R.setPortalEnabled;
 S.portalProfile=c=>{const portals=S.active(c).filter(b=>S.effect(b)==='portal'),level=Math.max(1,...portals.map(b=>b.level));return {duration:B.portalDuration*Math.max(1,portals.reduce((n,b)=>n+S.power(c,b),0)),cooldown:Math.max(B.portalMinimum,B.portalCooldown/levelScale(level))};};
 S.togglePortal=(c,enabled=!c.undPortalEnabled)=>{
  if(!S.active(c).some(b=>S.effect(b)==='portal'))return false;
  if(enabled){if(c.seven.portalReady>R.state.time)return false;const p=S.portalProfile(c);c.seven.portalUntil=R.state.time+p.duration;c.seven.portalReady=c.seven.portalUntil+p.cooldown;}
  else c.seven.portalUntil=0;
  c.undPortalEnabled=enabled;return true;
 };
 R.undPortalOperational=c=>c.seven?!!c.undPortalEnabled&&c.seven.portalUntil>R.state.time&&S.active(c).some(b=>S.effect(b)==='portal'):portal(c);
 R.undPortalCooldown=c=>c.seven?Math.max(0,c.seven.portalReady-R.state.time):cooldown(c);
 R.setPortalEnabled=(c,on)=>c.seven?S.togglePortal(c,on):toggle(c,on);
 S.towerProfile=(c,b)=>({targets:Math.min(B.towerBeamLimit,Math.floor((2+Math.floor((b.level-1)/B.towerExtraEvery))*S.power(c,b))),damage:B.towerBase*levelScale(b.level),ramp:B.towerRamp*levelScale(b.level)});
 const towerUpdate=R.undUpdateDarkTowers;
 R.undUpdateDarkTowers=dt=>{
  if(!R.P.seven&&!R.E.seven)return towerUpdate(dt);
  if(R.MP.enabled&&R.MP.role==='guest')return;
  const cities=[R.P,R.E].filter(c=>c.seven&&c.race==='undead'),active=new Map(cities.map(c=>[c,S.active(c).filter(b=>S.effect(b)==='dark_tower')]));
  if(!cities.some(c=>active.get(c).length))return;
  const byId=new Map(R.state.units.filter(u=>u.alive).map(u=>[u.id,u]));
  for(const c of [R.P,R.E])if(c.seven&&c.race==='undead'){
   const towers=active.get(c);if(!towers.length)continue;
   const ownSide=side(c),valid=u=>u?.alive&&u.side!==ownSide&&R.isOwnHalf({side:ownSide,lane:u.lane});
   c.seven.towerClock=(c.seven.towerClock||0)+dt;const ticks=Math.floor(c.seven.towerClock+1e-8);c.seven.towerClock-=ticks;
   const targets=[...byId.values()].filter(valid).sort((a,b)=>(R.countNormal(c,'und_tower_ranged_priority')?Number(b.tags.includes('ranged'))-Number(a.tags.includes('ranged')):0)||(ownSide==='player'?a.lane-b.lane:b.lane-a.lane)||a.id-b.id);
   for(const b of towers){
    const p=S.towerProfile(c,b),held=new Map((b.undTowerBeams||[]).filter(beam=>valid(byId.get(beam.id))).map(beam=>[beam.id,beam]));
    const selected=R.countNormal(c,'und_tower_ranged_priority')?targets:[...held.keys()].map(id=>byId.get(id)).concat(targets.filter(u=>!held.has(u.id)));
    b.undTowerBeams=selected.slice(0,p.targets).map(u=>held.get(u.id)||{id:u.id,age:0});
    for(let i=0;i<ticks;i++)for(const beam of b.undTowerBeams){const target=byId.get(beam.id);if(!valid(target))continue;R.withCombatSource(null,{attack:true,ranged:true,kind:'dark_tower'},()=>R.damageUnit(target,p.damage+p.ramp*beam.age,'magic'));beam.age++;}
   }
  }
 };
}
