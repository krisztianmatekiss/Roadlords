import {unitHasBranch} from '../../combat/unit-branch.js';
import { UNDEAD_REVIEW as B, UNDEAD_REVIEW_LEGENDS } from '../../data/undead-unit-review.js';

// One authoritative implementation for normal play, campaign and spectator games.
export function installUndeadUnitReview(R){
  for(const list of [R.NORMAL,R.LEGENDARY])for(let i=list.length-1;i>=0;i--)if(['lich_leg_corpse_burst','lich_common_growth'].includes(list[i].id))list.splice(i,1);
  const own=u=>R.cityForSide(u.side),has=(u,id)=>R.hasLeg(own(u),id);
  const opposite=side=>side==='player'?'enemy':'player',now=()=>R.ROAD.clock;
  const near=(u,r,side)=>{const a=[];R.roadVisit(u,r,v=>{if(v.side===side&&R.roadDistance(u,v)<=r)a.push(v);},side);return a;};
  const randomKey=()=>{const keys=Object.keys(R.UNITS).filter(k=>k.startsWith('und_'));return keys[Math.min(keys.length-1,Math.floor(Math.random()*keys.length))];};
  for(const d of UNDEAD_REVIEW_LEGENDS){R.LEGENDARY.push({...d,scope:R.UNITS[d.unit].name,eligible:c=>c.race==='undead'&&R.unitAvailable(c,d.unit)});R.PICK_UNIT_IMAGES[d.id]=d.unit;}
  R.NORMAL.push({id:'lich_common_healing',name:'Falánk lélek',kind:'normal',race:'undead',scope:'Lich',icon:'☠',description:'Lich: +10% gyógyulás minden forrásból.',eligible:c=>c.race==='undead'&&R.unitAvailable(c,'und_lich')});R.PICK_UNIT_IMAGES.lich_common_healing='und_lich';
  const branches={und_ghost_spawner:['Árnyékjáró','Bosszúálló kísértet'],und_vampire_castle:['Hipnózis','Vérvadászat'],und_lich_spawner:['Lélekháló','Bénító kötelék']};
  for(const [type,names]of Object.entries(branches))for(let i=0;i<2;i++)R.V4_BRANCHES[type][i].name=names[i];
  const healing=R.unitHealingMultiplier;R.unitHealingMultiplier=u=>(healing?.(u)||1)*(u.key==='und_lich'?1+.1*R.countNormal(own(u),'lich_common_healing'):1);
  const preview=R.upgradeCopyPreview;
  R.upgradeCopyPreview=(c,o)=>o.id==='lich_common_healing'?{description:R.NORMAL.find(d=>d.id===o.id).description,context:'Lich',stacking:'Halmozható.',rows:[{label:'Kapott gyógyulás',before:`+${10*R.countNormal(c,o.id)}%`,after:`+${10*(R.countNormal(c,o.id)+(R.normalOptionPower?.(o)||1))}%`}]}:preview(c,o);
  R.undInvisible=u=>u?.alive&&(u.undInvisibleUntil||0)>now();
  const pursue=R.roadCanPursue;R.roadCanPursue=(u,t)=>u.side!==t.side&&!R.undInvisible(t)&&pursue(u,t);
  const preferred=R.preferredTarget;
  R.preferredTarget=(u,opps)=>{const t=preferred(u,opps);return t&&R.undInvisible(t)?preferred(u,opps.filter(v=>!R.undInvisible(v))):t;};
  const queueAttack=R.roadQueueAttack;
  R.roadQueueAttack=(u,t,structure,...args)=>{if(!structure&&(u.side===t.side||R.undInvisible(t)))return;return queueAttack(u,t,structure,...args);};
  // Side changes must not turn already queued attacks into friendly fire.
  const real=R.roadRealAttack;R.roadRealAttack=(u,t,...args)=>u.side!==t.side?real(u,t,...args):undefined;
  R.undAfterGhostDodge=u=>{if(has(u,'ghost_leg_invisible'))u.undInvisibleUntil=now()+B.ghostInvisibility;};
  R.undRandomSummonKey=(u,fallback)=>has(u,'necro_leg_random_summon')?randomKey():fallback;
  const curse=(t,duration)=>R.auditApplyCurse(t,'curse',duration,1,false);
  const beamOwners=new Map();R.undReviewBeamOwners=beamOwners;
  const reset=R.roadResetCity;R.roadResetCity=(...args)=>{beamOwners.clear();return reset(...args);};
  const register=(u,t,b)=>{let owners=beamOwners.get(t.id);if(!owners)beamOwners.set(t.id,owners=new Map());owners.set(u.id,{u,beam:b});};
  R.undReviewBeamConnected=(u,t,b)=>{
    register(u,t,b);
    if(unitHasBranch(R,u,'und_lich_spawner','wither_bond')){b.stunUntil=now()+B.lichStun;t.stunTime=Math.max(t.stunTime||0,B.lichStun);}
    if(has(u,'lich_leg_curse'))curse(t,.2);
  };
  R.undReviewBeamTick=(u,t,b)=>{
    register(u,t,b);
    if((b.stunUntil||0)>now())t.stunTime=Math.max(t.stunTime||0,b.stunUntil-now());
    if(has(u,'lich_leg_curse'))curse(t,.2);
  };
  const clearCombat=u=>{
    u.roadAim=null;u.roadSeek=null;u.roadTarget=null;u.roadSeekAt=0;u.roadPending=false;u.roadAttack=null;u.undReviewCast=null;
    R.ROAD.pending=R.ROAD.pending.filter(p=>{if(p.u!==u)return true;R.roadReleaseReservation(p);return false;});
  };
  function changeSide(u,side){
    clearCombat(u);u.side=side;u.roadHomeOffset=u.offset||0;
    // Ongoing tethers cannot attack allies after a conversion.
    for(const v of R.state.units)if(v.undBeams)v.undBeams=v.undBeams.filter(b=>{const t=R.state.units.find(x=>x.id===b.id);return t?.alive&&t.side!==v.side;});
    R.battleSearch=null;R.roadReindex();
  }
  function restoreController(id){for(const t of R.state.units)if(t.alive&&t.undHypnosis?.caster===id){const old=t.undHypnosis;delete t.undHypnosis;t.undConverted=old.converted;changeSide(t,old.side);R.undConvergenceFx(own(t),'hypnosis',t.lane,t.offset,.7);}}
  // Same-unit resurrection and transport must not launder a temporary allegiance
  // into permanent ownership. Fresh units created by death effects stay distinct.
  const permanent=R.permanentUnitData;
  R.permanentUnitData=e=>{const p=permanent(e);if(e.undHypnosis)Object.assign(p,{undHypnosis:{...e.undHypnosis},undReviewTagged:true});return p;};
  const release=R.releaseUnit;
  R.releaseUnit=(c,e)=>{
    const u=release(c,e);
    if(u?.undHypnosis&&!R.state.units.some(v=>v.alive&&v.id===u.undHypnosis.caster)){
      const old=u.undHypnosis;delete u.undHypnosis;u.undConverted=old.converted;changeSide(u,old.side);
    }
    return u;
  };
  R.undHypnotize=(u,t)=>{
    if(!u.alive||!t.alive||u.side===t.side||t.orcHeldBy||t.orcFlight)return false;
    const old=t.undHypnosis;
    t.undHypnosis={caster:u.id,side:old?.side||t.side,converted:old?.converted??!!t.undConverted};t.undReviewTagged=true;t.undConverted=true;
    changeSide(t,u.side);R.undConvergenceFx(own(u),'hypnosis',t.lane,t.offset,1);return true;
  };
  const explosions=[];let processing=false;
  function explodeQueue(){
    if(processing)return;processing=true;
    try{for(let i=0;i<explosions.length;i++){const e=explosions[i];R.withCombatSource(e.u,{attack:false,kind:'lich_explosion'},()=>{for(const t of near(e,B.lichExplosionRadius,opposite(e.u.side)))R.damageUnit(t,e.damage,'magic');});R.undConvergenceFx(own(e.u),'lich_burst',e.lane,e.offset,.8);}}
    finally{explosions.length=0;processing=false;}
  }
  R.undReviewCombatDeath=(dead,killer)=>{
    if(killer&&killer.side!==dead.side){
      if(dead.key==='und_skeleton'&&has(dead,'skeleton_leg_doom')){
        killer.undSkeletonKills=(killer.undSkeletonKills||0)+1;
        if(killer.alive&&killer.undSkeletonKills>=3){killer.undSkeletonDoom=true;killer.undReviewTagged=true;curse(killer,2);}
      }
      if(!dead.undCorpseClaim&&killer.key==='und_necromancer'&&has(killer,'necro_leg_random_raise')&&Math.random()<.5){
        const extra={};if(killer.temporary>0)Object.assign(extra,{undSummoned:true,undNoArmySlot:!!killer.undNoArmySlot,undLifetime:killer.temporary});
        const born=R.undSpawn(own(killer),randomKey(),dead.lane,dead.offset||0,extra);if(born)dead.undCorpseClaim={kind:'necro_random',side:killer.side};
      }
    }
    const owners=beamOwners.get(dead.id);beamOwners.delete(dead.id);
    if(owners)for(const {u,beam}of owners.values())if(u.alive&&u.side!==dead.side&&(u.undBeams||[]).includes(beam)&&has(u,'lich_leg_death_burst'))explosions.push({u,lane:dead.lane,offset:dead.offset||0,damage:u.damage*(1+.4*(beam.age||0))*(R.undSoulDamageMult?.(own(u))||1)});
    explodeQueue();
  };
  const kill=R.killUnit;
  R.killUnit=(u,...args)=>{const alive=u?.alive,out=kill(u,...args);if(alive&&!u.alive)restoreController(u.id);return out;};
  const status=R.updateUnitStatuses;
  R.updateUnitStatuses=(u,dt)=>{const out=status(u,dt);if(u.alive&&u.undSkeletonDoom&&(u.orcCurses?.curse||0)<1)curse(u,2);return out;};
  function startCast(u,kind,t,cd){
    u.undReviewCast={kind,target:t?.id,start:now(),hit:now()+.3,end:now()+.6};u.undReviewReady||={};u.undReviewReady[kind]=now()+cd;
    u.roadMoving=false;if(t)u.roadFace=t.lane>=u.lane?1:-1;
    u.roadAttack={start:now(),launch:now()+.3,hit:now()+.3,end:now()+.6,recovery:.3,lane:u.lane,offset:u.offset||0,to:t?.lane??u.lane,toOffset:t?.offset||0,ranged:kind!=='bite',key:u.key};
  }
  R.undUnitAction=(u,opps,dt)=>{
    if(R.MP.enabled&&R.MP.role==='guest')return false;
    const cast=u.undReviewCast;
    if(cast){
      if(u.stunTime>0){u.undReviewCast=null;return false;}
      if(!cast.resolved&&now()>=cast.hit){
        cast.resolved=true;const t=R.state.units.find(v=>v.id===cast.target&&v.alive&&v.side!==u.side);
        if(cast.kind==='hypnosis'&&t&&R.roadCanPursue(u,t)&&R.roadDistance(u,t)<=B.hypnosisRange)R.undHypnotize(u,t);
        if(cast.kind==='bite'&&t&&R.roadDistance(u,t)<=u.range+12)R.withCombatSource(u,{ranged:false,kind:'vampire_bite'},()=>{const before=t.hp;R.damageUnit(t,R.attackBaseDamage(u,t,2),u.damageType);const dealt=Math.max(0,before-t.hp);if(dealt>0)R.undVampireHeal(u,dealt);R.afterFirstAttack(u);u.undNightSpent=true;R.undConvergenceFx(own(u),'bite',t.lane,t.offset,.7);});
        if(cast.kind==='lich_pulse'){for(const v of near(u,B.lichPulseRange,opposite(u.side)))if(R.roadCanPursue(u,v))R.undConnectBeam(u,v);R.undConvergenceFx(own(u),'lich_pulse',u.lane,u.offset,1);}
      }
      if(now()>=cast.end){u.undReviewCast=null;return false;}return true;
    }
    if(u.stunTime>0||u.roadPending||u.orcHeldBy||u.orcFlight)return false;
    if(!['und_ghost','und_vampire','und_lich'].includes(u.key))return false;
    if((u.undReviewScanAt||0)>now())return false;u.undReviewScanAt=now()+.2;
    const ready=u.undReviewReady||{};
    if(u.key==='und_ghost'&&unitHasBranch(R,u,'und_ghost_spawner','phasewalker')&&(ready.teleport||0)<=now()){
      const t=near(u,B.ghostVision,opposite(u.side)).filter(v=>v.tags.includes('ranged')&&R.roadCanPursue(u,v)).sort((a,b)=>R.roadDistance(u,a)-R.roadDistance(u,b)||a.id-b.id)[0];
      if(t){const from=u.lane,offset=u.offset||0;R.setBattleLane(u,t.lane-(u.side==='player'?1:-1)*15);u.offset=t.offset||0;u.roadHomeOffset=u.offset;u.roadAim=t;u.roadSeek=t;u.cooldown=0;(u.undReviewReady||={}).teleport=now()+B.ghostTeleportCooldown;R.undConvergenceFx(own(u),'shadow',from,offset,.6);R.undConvergenceFx(own(u),'shadow',u.lane,u.offset,.6);R.roadReindex();}
    }
    if(u.key==='und_vampire'){
      if(unitHasBranch(R,u,'und_vampire_castle','blood_brotherhood')&&(ready.hypnosis||0)<=now()){
        const t=near(u,B.hypnosisRange,opposite(u.side)).filter(v=>R.roadCanPursue(u,v)&&!v.orcHeldBy&&!v.orcFlight).sort((a,b)=>R.roadDistance(u,a)-R.roadDistance(u,b)||a.id-b.id)[0];if(t){startCast(u,'hypnosis',t,B.hypnosisCooldown);return true;}
      }
      if(has(u,'vampire_leg_bite')&&(ready.bite||0)<=now()){const t=near(u,u.range,opposite(u.side)).find(v=>R.roadCanPursue(u,v));if(t){startCast(u,'bite',t,B.biteCooldown);return true;}}
    }
    if(u.key==='und_lich'&&unitHasBranch(R,u,'und_lich_spawner','endless_hunger')&&(ready.lich_pulse||0)<=now()&&near(u,B.lichPulseRange,opposite(u.side)).some(v=>R.roadCanPursue(u,v)&&!u.undBeams.some(b=>b.id===v.id))){startCast(u,'lich_pulse',null,B.lichPulseCooldown);return true;}
    return false;
  };
  const battle=R.updateBattle;
  R.updateBattle=dt=>{
    for(const [id,owners]of beamOwners){for(const [caster,{u,beam}]of owners)if(!u.alive||!(u.undBeams||[]).includes(beam)||beam.id!==id)owners.delete(caster);if(!owners.size)beamOwners.delete(id);}
    return battle(dt);
  };
  const payload=R.mpFactionUnitPayload;
  R.mpFactionUnitPayload=u=>{const p=payload(u);return u.key.startsWith('und_')||u.undReviewTagged?{...p,undInvisibleUntil:u.undInvisibleUntil||0,undSkeletonDoom:!!u.undSkeletonDoom,undHypnosis:u.undHypnosis||null,undReviewCast:u.undReviewCast||null}:p;};
  const remote=R.roadRemoteUnitEffects;
  R.roadRemoteUnitEffects=(u,p,byId)=>{remote?.(u,p,byId);if(R.MP.role==='guest'&&p.undHypnosis)u.undHypnosis={...p.undHypnosis,side:opposite(p.undHypnosis.side)};};
  const draw=R.roadDrawUnit;R.roadDrawUnit=(u,dead=false)=>{if(!dead&&R.undInvisible(u)&&u.side==='enemy')return;return draw(u,dead);};
  Object.assign(window.__ROADLORDS__,{killUnit:R.killUnit,updateBattle:R.updateBattle});
}
