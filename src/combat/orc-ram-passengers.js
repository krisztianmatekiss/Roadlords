// Embarked troops remain entries, not extra battlefield actors. Their shots use
// the normal queue and carry their own stats, cooldowns and upgrade effects.
export function installOrcRamPassengers(R,{own,has,near,opposite}){
 function refresh(c,e,s){
  const v=R.statsFor(c,e);Object.assign(s,{maxHp:v.hp,damage:v.dmg,buildingDamage:v.buildingDamage,baseCooldownTime:v.cooldown,cooldownTime:v.cooldown,range:v.range,aoe:v.aoe});
 }
 R.endRamPassenger=e=>{const s=e.orcPassenger;if(!s)return;e.firstHits=s.firstHitsRemaining;e.orcPassengerCooldown=s.cooldown;s.alive=false;s.roadDiedAt=R.ROAD.clock;delete e.orcPassenger;};
 const updated=R.refreshExistingUnitsForCity;
 R.refreshExistingUnitsForCity=c=>{const out=updated(c);for(const ram of R.state.units)if(ram.alive&&ram.side===R.sideForCity(c))for(const e of ram.orcCargo||[])if(e.orcPassenger)refresh(c,e,e.orcPassenger);return out;};
 return (ram,opps,dt)=>{
  if(ram.key!=='orc_ram'||!ram.orcCargo?.length||!has(ram,'orc_ram_firing')||R.MP.enabled&&R.MP.role==='guest')return;
  const c=own(ram);
  ram.orcCargo.forEach((e,i)=>{
   const base=R.UNITS[e.key];if(!base?.tags.includes('ranged'))return;
   let s=e.orcPassenger;
   if(!s){s=e.orcPassenger={...e,id:`ram:${ram.id}:${i}`,side:ram.side,key:e.key,alive:true,hp:1,shield:0,tempShield:0,damageType:base.damageType||'physical',tags:[...base.tags],cat:base.cat,cooldown:0,attackCount:0,firstHitsRemaining:e.firstHits||0,firstMult:e.firstMult||1,baseSpeed:0,orcTransportId:ram.id,stunTime:0};refresh(c,e,s);}
   s.lane=ram.lane;s.offset=ram.offset||0;s.cooldown=Math.max(0,s.cooldown-dt);s.cooldownTime=s.baseCooldownTime/R.orcAttackSpeedMult13(s);
   if(s.cooldown>0||s.roadPending)return;
   const t=near(s,s.range,opposite(ram.side)).filter(v=>!v.orcHeldBy&&!v.orcFlight&&!R.roadTargetCovered(s,v)).sort((a,b)=>R.roadDistance(s,a)-R.roadDistance(s,b)||a.id-b.id)[0];
   if(t){R.attackUnit(s,t);if(s.roadPending)s.cooldown=s.cooldownTime;}
  });
 };
}
