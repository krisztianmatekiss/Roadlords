import { ORC_PATCH as B, ORC_PATCH_LEGENDS, orcLegendStacks, orcKillChance, unitDeathFloor } from '../data/orc-patch.js';
import { WARG_THROW_RANGE } from '../data/ranged-balance.js';
import { wargSpearAttackDue } from '../combat/unit-update.js';

export function installOrcPatch(R){
  const own=u=>R.cityForSide(u.side),orc=c=>c?.race==='orc';
  for(let i=R.LEGENDARY.length-1;i>=0;i--)if(R.LEGENDARY[i].id==='orc_transfusion')R.LEGENDARY.splice(i,1);
  for(const d of ORC_PATCH_LEGENDS){
    const key=d.scope==='Dühöngő'?'orc_berserker':d.scope==='Ork Harcos'?'orc_warrior':null;
    R.LEGENDARY.push({...d,eligible:c=>orc(c)&&(key?R.unitAvailable(c,key):R.hasSpawner(c))&&(d.id!=='orc_kill_glory'||orcKillChance(c)<1)});
    if(key)R.PICK_UNIT_IMAGES[d.id]=key;
  }
  const repeated=new Set(ORC_PATCH_LEGENDS.filter(d=>d.repeatable).map(d=>d.id));
  const eligible=R.eligibleLegendary;
  R.eligibleLegendary=c=>{
    const out=eligible(c);
    if(orc(c))for(const d of R.LEGENDARY)if(repeated.has(d.id)&&d.eligible(c)&&!out.some(o=>o.id===d.id))out.push(d);
    return out;
  };
  const apply=R.applyChoice;
  R.applyChoice=(c,o,...args)=>{
    if(o.id==='orc_transfusion')return false;
    if(orc(c)&&o.kind==='legendary'&&repeated.has(o.id)){c.legendaryStacks||={};c.legendaryStacks[o.id]=orcLegendStacks(c,o.id)+1;}
    return apply(c,o,...args);
  };
  R.unitDeathFloor=u=>unitDeathFloor(own(u),u);
  const release=R.releaseUnit;
  R.releaseUnit=(c,e)=>{const u=release(c,e);if(u)u.orcHpFloor=R.unitDeathFloor(u);return u;};
  const stats=R.statsFor;
  R.statsFor=(c,e)=>{
    const s=stats(c,e);
    if(orc(c)){
      if(e.key==='orc_warrior'&&R.hasLeg(c,'orc_warrior_vitality')){s.dmg+=s.hp*B.warriorHpDamage;s.buildingDamage+=s.hp*B.warriorHpDamage;}
      const mult=1+(c.orcKillDamageBonus||0)*B.killDamage;s.dmg*=mult;s.buildingDamage*=mult;
    }
    return s;
  };
  const damage=R.attackBaseDamage;
  const lastStand=u=>orc(own(u))&&R.hasLeg(own(u),'orc_last_stand')&&u.hp<u.maxHp*B.lastStandHp?2:1;
  R.attackBaseDamage=(u,t,m=1)=>damage(u,t,m)*lastStand(u);
  const attack=R.roadRealAttack;
  R.roadRealAttack=(u,t,opts)=>{
    const c=own(u),bonus=c.orcKillDamageBonus||0;
    try{return attack(u,t,opts);}finally{
      // Inner attack wrappers restore temporary damage after a kill. Reapply
      // permanent growth only after those restores have completed.
      if((c.orcKillDamageBonus||0)!==bonus)R.refreshExistingUnitsForCity(c);
    }
  };
  const structure=R.roadRealStructure;
  R.roadRealStructure=(u,t)=>{
    const d=u.damage,b=u.buildingDamage,m=lastStand(u);u.damage*=m;u.buildingDamage*=m;
    try{return structure(u,t);}finally{u.damage=d;u.buildingDamage=b;}
  };
  const kill=R.killUnit;
  R.killUnit=(u,combat=true)=>{
    const alive=u?.alive,out=kill(u,combat);
    if(alive&&!u.alive&&combat&&!(R.MP.enabled&&R.MP.role==='guest')){
      const c=R.cityForSide(u.side==='player'?'enemy':'player'),chance=orc(c)?Math.min(1,orcKillChance(c)):0;
      const gain=chance>0&&Math.random()<chance?1:0;
      if(gain){c.orcKillDamageBonus=(c.orcKillDamageBonus||0)+gain;R.refreshExistingUnitsForCity(c);}
    }
    return out;
  };
  const ranged=u=>u.tags.includes('ranged')||u.key==='orc_warg'&&orcLegendStacks(own(u),'orc_warg_all_spears')>=3;
  R.orcAfterSuccessfulHit=(source,target,ctx)=>{
    if(!source||source.side===target.side||!(ctx.attack||ctx.kind==='beam'))return;
    if(orc(own(source))&&R.hasLeg(own(source),'orc_opening_bleed')&&!source.orcOpeningBloodSpent){source.orcOpeningBloodSpent=true;if(target.alive)target.orcBleed=(target.orcBleed||0)+B.openingBleed;}
    if(target.key==='orc_warg'&&R.hasLeg(own(target),'orc_predator')&&ranged(source)){target.orcRangedAttacker=source.id;target.orcRangedAttackedAt=R.ROAD.clock;target.orcPriorityAt=0;}
  };
  function priority(u){
    if((u.orcPriorityAt||0)>R.ROAD.clock){const t=u.roadSeek;return t?.alive&&ranged(t)&&R.roadCanPursue(u,t)?t:null;}
    let chosen=null,best=Infinity;
    const attacker=R.state.units.find(t=>t.id===u.orcRangedAttacker&&t.alive&&t.side!==u.side);
    if(attacker&&R.ROAD.clock-(u.orcRangedAttackedAt||0)<=6&&ranged(attacker)&&R.roadCanPursue(u,attacker))chosen=attacker;
    if(!chosen)R.roadVisit(u,400,t=>{if(t.side===u.side||!ranged(t)||!R.roadCanPursue(u,t))return;const d=R.roadDistance(u,t);if(d<=400&&(d<best||d===best&&t.id<chosen.id)){chosen=t;best=d;}},u.side==='player'?'enemy':'player');
    u.orcPriorityAt=R.ROAD.clock+.2;
    return chosen;
  }
  R.orcTryHuntThrow=u=>{
    if(!u.alive||u.stunTime>0||u.roadPending||!(u.orcHuntCharges>0))return false;
    let target=null,best=Infinity;
    R.roadVisit(u,(R.wargThrowRange?.(u)??WARG_THROW_RANGE),t=>{if(t.side===u.side||!R.roadCanPursue(u,t))return;const d=R.roadDistance(u,t);if(d<=(R.wargThrowRange?.(u)??WARG_THROW_RANGE)&&d<best){target=t;best=d;}},u.side==='player'?'enemy':'player');
    if(!target){u.orcHuntCharges=0;return false;}
    const ready=u.orcSpearReady;u.orcSpearReady=true;R.roadQueueAttack(u,target,false,{orcHunt:true});u.orcSpearReady=ready;
    if(u.roadPending){u.orcHuntCharges--;return true;}return false;
  };
  const before=R.orcBeforeCombat13;
  R.orcBeforeCombat13=(u,opps,dt)=>{
    u.orcActionQueued=false;u.orcPredatorMoved=false;
    if(u.key==='orc_warg'){
      if(u.roadPending&&u.roadAttack?.orcHunt||R.orcTryHuntThrow(u)){u.orcActionQueued=true;return;}
      if(R.hasLeg(own(u),'orc_predator')){
        const target=priority(u);
        if(target){
          if(!u.roadPending&&wargSpearAttackDue(R,u))u.orcSpearReady=true;
          if(!u.orcSpearReady&&R.phalanxBetween(u,target.lane)){u.orcPredatorTarget=null;return before(u,opps,dt);}
          u.roadSeek=target;u.roadSeekAt=R.ROAD.clock+.3;u.orcPredatorTarget=target.id;u.roadAim=null;
          if(!u.roadPending&&wargSpearAttackDue(R,u))u.orcSpearReady=true;
          if(u.orcSpearReady&&u.cooldown<=0&&!u.roadPending&&R.roadDistance(u,target)<=(R.wargThrowRange?.(u)??WARG_THROW_RANGE)){R.attackUnit(u,target);u.cooldown=u.cooldownTime;u.orcActionQueued=true;}
          return;
        }
        u.orcPredatorTarget=null;
      }
    }
    return before(u,opps,dt);
  };
  const preferred=R.preferredTarget;
  R.preferredTarget=(u,opps)=>{
    if(u.key==='orc_warg'&&R.hasLeg(own(u),'orc_predator')&&u.orcPredatorTarget){
      const t=u.roadSeek;if(t?.alive&&t.id===u.orcPredatorTarget&&R.roadCanPursue(u,t))return R.roadDistance(u,t)<=u.range?t:null;
    }
    return preferred(u,opps);
  };
  const preview=R.upgradeCopyPreview;
  R.upgradeCopyPreview=(c,o)=>{
    if(!repeated.has(o.id))return preview(c,o);
    const n=orcLegendStacks(c,o.id),row=o.id==='orc_bers_abyss'?{label:'Halálküszöb',before:`−${50*n}% Max HP`,after:`−${50*(n+1)}% Max HP`}:{label:'Erősödés esélye ölésenként',before:`${n?Math.min(100,4+n):0}%`,after:`${Math.min(100,5+n)}%`};
    return {description:R.LEGENDARY.find(d=>d.id===o.id).description,rows:[row],context:'',stacking:o.id==='orc_bers_abyss'?'Korlátlanul halmozható.':'Halmozható, legfeljebb 100% esélyig.',specialization:''};
  };
  const signature=R.mpUiCitySignature;R.mpUiCitySignature=c=>signature(c)+'|'+(c.orcKillDamageBonus||0);
  const payload=R.mpFactionUnitPayload;
  R.mpFactionUnitPayload=u=>{
    const p=payload(u);return p||u.orcHpFloor||u.orcOpeningBloodSpent?{...p,orcHpFloor:u.orcHpFloor||0,orcOpeningBloodSpent:!!u.orcOpeningBloodSpent}:p;
  };
}
