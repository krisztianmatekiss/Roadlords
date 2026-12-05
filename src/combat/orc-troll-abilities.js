import { ORC_REVIEW as B } from '../data/orc-unit-review.js';

// Small, explicit cast states. Flights outlive their caster just like projectiles.
export function installOrcTrollAbilities(R,{own,has,near,opposite}){
 const flights=[];R.orcReviewFlights=flights;
 const byId=id=>R.state.units.find(v=>v.id===id);
 const drop=(u,t)=>{if(t?.orcHeldBy===u.id){t.orcHeldBy=null;t.lane=u.lane;t.offset=u.offset||0;t.stunTime=Math.max(t.stunTime||0,.25);}u.orcSkill=null;};
 const activeTarget=t=>t?.alive&&!t.orcHeldBy&&!t.orcFlight&&!t.orcDeathDefiance;
 const hit=(u,t,damage,stun)=>R.withCombatSource(u,{ranged:true,kind:'troll_throw'},()=>{
  const before=t.hp+(t.shield||0)+(t.tempShield||0);R.damageUnit(t,damage,'physical');
  if(t.alive&&!t.orcLastEvaded&&t.hp+(t.shield||0)+(t.tempShield||0)<before)t.stunTime=Math.max(t.stunTime||0,stun);
 });
 function land(f){
  const t=f.target;if(!t.alive||!R.state.units.includes(t)){t.orcFlight=null;return;}
  t.lane=f.to;t.offset=f.toOffset;t.orcFlight=null;
  const victims=near(t,B.trollThrowRadius,opposite(f.source.side));
  if(!victims.includes(t))victims.push(t);
  for(const v of victims)if(v.alive)hit(f.source,v,R.attackBaseDamage(f.source,v,B.trollThrowDamage/110),1);
  R.orcReviewFx?.('throwImpact',f.source,t);
 }
 const battle=R.updateBattle;
 R.updateBattle=dt=>{
  if(!(R.MP.enabled&&R.MP.role==='guest')){
   let n=0;
   for(const f of flights){
    const t=f.target;if(!t.alive||!R.state.units.includes(t)){t.orcFlight=null;continue;}
    const k=R.clamp((R.ROAD.clock-f.start)/(f.end-f.start),0,1);t.lane=f.from+(f.to-f.from)*k;t.offset=f.offset+(f.toOffset-f.offset)*k;
    if(k>=1)land(f);else flights[n++]=f;
   }
   flights.length=n;
  }
  return battle(dt);
 };
 const kill=R.killUnit;
 R.killUnit=(u,...args)=>{const alive=u?.alive,out=kill(u,...args);if(alive&&!u.alive){if(u.orcSkill)drop(u,byId(u.orcSkill.targetId));u.orcHeldBy=null;}return out;};
 function start(u,kind,t,cooldown){
  u.orcSkill={kind,start:R.ROAD.clock,hit:R.ROAD.clock+(kind==='consume'?.85:.55),end:R.ROAD.clock+(kind==='consume'?1.15:.8),targetId:t.id,to:t.lane,toOffset:t.offset||0};
  u.orcSkillReady||={};u.orcSkillReady[kind]=R.ROAD.clock+cooldown;u.roadFace=t.lane>=u.lane?1:-1;u.roadMoving=false;
  // Dedicated cached rig poses use this animation, without queuing an AA.
  u.roadAttack={start:u.orcSkill.start,launch:u.orcSkill.hit,hit:u.orcSkill.hit,end:u.orcSkill.end,recovery:.25,lane:u.lane,offset:u.offset||0,to:t.lane,toOffset:t.offset||0,ranged:false,key:u.key};
  if(kind==='consume'||kind==='throw'){t.orcHeldBy=u.id;t.stunTime=Math.max(t.stunTime||0,u.orcSkill.end-R.ROAD.clock);}
 }
 return (u,opps,dt)=>{
  if(u.key!=='orc_troll'||R.MP.enabled&&R.MP.role==='guest')return false;
  const a=u.orcSkill;
  if(a){
   const t=byId(a.targetId);
   if(!t?.alive||u.stunTime>0){drop(u,t);return false;}
   if(t.orcHeldBy===u.id){t.lane=u.lane;t.offset=u.offset||0;}
   if(!a.resolved&&R.ROAD.clock>=a.hit){
    a.resolved=true;
    if(a.kind==='consume'){
     const amount=t.maxHp;t.orcHeldBy=null;t.undCorpseClaim={kind:'consumed',side:u.side};
     R.withCombatSource(u,{ranged:false,kind:'consume'},()=>R.killUnit(t,true));
     if(!t.alive){u.orcConsumedHp=(u.orcConsumedHp||0)+amount;u.maxHp+=amount;R.healUnit(u,amount);R.orcReviewFx?.('consume',u,u);}else delete t.undCorpseClaim;
    }else if(a.kind==='throw'){
     t.orcHeldBy=null;
     const enemies=opps.filter(v=>activeTarget(v)&&v!==t&&Math.abs(v.lane-u.lane)<=B.trollThrowRange);
     const dir=u.side==='player'?1:-1;
     enemies.sort((x,y)=>Number(y.tags.includes('ranged'))-Number(x.tags.includes('ranged'))||(y.lane-x.lane)*dir||x.id-y.id);
     const back=enemies[0],distance=back?R.clamp((back.lane-u.lane)*dir,80,B.trollThrowRange):B.trollThrowRange;
     const f={source:u,target:t,start:R.ROAD.clock,end:R.ROAD.clock+.8,from:u.lane,offset:u.offset||0,to:R.clamp(u.lane+dir*distance,8,R.PATH_LENGTH-8),toOffset:R.clamp(back?.offset||0,-R.ROAD.half,R.ROAD.half)};
     t.orcFlight={start:f.start,end:f.end,from:f.from,offset:f.offset,to:f.to,toOffset:f.toOffset};flights.push(f);
    }else{
     const dx=a.to-u.lane,dy=a.toOffset-(u.offset||0),length=Math.hypot(dx,dy)||1,cos=Math.cos(B.trollSweepAngle*Math.PI/360);
     R.withCombatSource(u,{ranged:false,kind:'sweep'},()=>{
      for(const v of near(u,B.trollSweepRange,opposite(u.side))){
       const vx=v.lane-u.lane,vy=(v.offset||0)-(u.offset||0),d=Math.hypot(vx,vy);
       if(d&&((vx*dx+vy*dy)/(d*length))<cos)continue;
       R.damageUnit(v,R.attackBaseDamage(u,v),'physical');
       if(v.alive&&!v.orcLastEvaded&&!v.phalanx&&!R.spearBastion?.(v)){
        const distance=d||1;R.setBattleLane(v,v.lane+(d?vx/d:u.side==='player'?1:-1)*B.trollSweepPush);v.offset=R.clamp((v.offset||0)+vy/distance*B.trollSweepPush,-R.ROAD.half,R.ROAD.half);
       }
      }
     });R.orcReviewFx?.('sweep',u,{lane:a.to,offset:a.toOffset});
    }
   }
   if(R.ROAD.clock>=a.end){if(t.orcHeldBy===u.id)drop(u,t);else u.orcSkill=null;return false;}
   return true;
  }
  if(u.stunTime>0||u.roadPending)return false;
  const ready=u.orcSkillReady||{},now=R.ROAD.clock,targets=near(u,u.range,opposite(u.side)).filter(activeTarget).sort((a,b)=>R.roadDistance(u,a)-R.roadDistance(u,b)||a.id-b.id);
  if(has(u,'orc_troll_consume')&&(ready.consume||0)<=now){const t=targets[0];if(t){start(u,'consume',t,B.trollConsumeCooldown);return true;}}
  if(has(u,'orc_troll_throw')&&(ready.throw||0)<=now&&opps.some(v=>activeTarget(v)&&(v.lane-u.lane)*(u.side==='player'?1:-1)>=0&&R.roadDistance(u,v)<=B.trollThrowRange)){
   const candidates=[...targets,...near(u,u.range,u.side).filter(v=>activeTarget(v)&&v.cat==='infantry'&&v.tags.includes('melee')&&v.hp>u.damage*B.trollThrowDamage/110)].filter(v=>v.cat==='infantry');
   const t=candidates[0];if(t){start(u,'throw',t,B.trollThrowCooldown);return true;}
  }
  if(has(u,'orc_troll_sweep')&&(ready.sweep||0)<=now){const t=near(u,B.trollSweepRange,opposite(u.side)).filter(activeTarget).sort((a,b)=>R.roadDistance(u,a)-R.roadDistance(u,b)||a.id-b.id)[0];if(t){start(u,'sweep',t,B.trollSweepCooldown);return true;}}
  return false;
 };
}
