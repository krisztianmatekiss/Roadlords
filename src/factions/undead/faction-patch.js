import { UNDEAD_FACTION_PATCH as B } from '../../data/undead-faction-patch.js';

export function installUndeadFactionPatch(R){
  const own=u=>R.cityForSide(u.side),isUndead=c=>c?.race==='undead';
  const stats=R.statsFor;
  R.statsFor=(c,e)=>{
    const s=stats(c,e);
    if(e.key==='und_necromancer'){
      if(R.hasLeg(c,'necro_leg_war_caster')){s.dmg*=3;s.buildingDamage*=3;s.cooldown/=2;}
      if(R.hasLeg(c,'necro_leg_cursed_blast'))s.aoe=B.areaRadius;
    }
    if(e.key==='und_lich'&&R.hasLeg(c,'lich_leg_far_reach'))s.range*=1.5;
    return s;
  };
  const effective=R.effectiveUnitKey;
  R.effectiveUnitKey=(c,b)=>b.type==='und_graveyard'&&R.hasBranch(c,b.type,'elite_skeletons')&&b.undTraining==='archer'?'und_skeleton_archer':effective(c,b);
  const spawn=R.normalSpawn;
  R.normalSpawn=(c,b)=>{
    if(b.type==='und_graveyard'&&R.hasBranch(c,b.type,'elite_skeletons')&&!R.MP.enabled&&(c===R.E||R.spectator?.active)){
      const screen=c.buildings.some(other=>other.id!==b.id&&!other.inactive&&R.UNITS[R.effectiveUnitKey(c,other)]?.tags.includes('melee'));
      b.undTraining=screen?'archer':'melee';
    }
    return spawn(c,b);
  };
  const unique=R.isUniqueBuilding;
  R.isUniqueBuilding=(c,type)=>type==='und_garden_of_dead'&&R.hasLeg(c,'und_garden_colony')?false:unique(c,type);
  const definition=R.buildingDefinition;
  R.buildingDefinition=(c,type)=>{
    const d=definition(c,type);
    return type==='und_garden_of_dead'&&R.hasLeg(c,'und_garden_colony')?{...d,unique:false,upkeep:d.upkeep*10}:d;
  };
  const move=R.effectiveMoveSpeed;
  R.effectiveMoveSpeed=(u,c)=>{
    const fighting=u.roadPending||[u.roadAim,u.roadSeek].some(t=>t?.alive&&R.roadDistance(u,t)<=u.range);
    return move(u,c)*(u.key==='und_vampire'&&R.hasLeg(c,'vampire_leg_hunt_march')&&!fighting?2:1);
  };
  const controls=R.redesignBuildingControls;
  R.redesignBuildingControls=(c,b)=>{
    const html=controls?.(c,b)||'';
    if(b.type!=='und_graveyard'||!R.hasBranch(c,b.type,'elite_skeletons'))return html;
    return html+`<div class="undTrainingMode"><b>Képzett egység</b>${[['melee','Csontváz'],['archer','Csontváz Íjász']].map(([key,label])=>`<button type="button" data-und-graveyard="${b.id}" data-und-training="${key}" aria-pressed="${(b.undTraining||'melee')===key}">${label}</button>`).join('')}</div>`;
  };
  R.setGraveyardTraining=(c,id,mode)=>{
    const b=R.getBuilding(c,id);
    if(!b||b.type!=='und_graveyard'||!R.hasBranch(c,b.type,'elite_skeletons')||!['melee','archer'].includes(mode))return false;
    b.undTraining=mode;R.recomputeCity(c,true);return true;
  };
  document.addEventListener('click',event=>{
    const el=event.target.closest?.('[data-und-graveyard]');if(!el)return;
    if(!R.setGraveyardTraining(R.P,el.dataset.undGraveyard,el.dataset.undTraining))return;
    R.renderStatic();if(R.MP.enabled){if(R.MP.role==='guest')R.mpSendStrategy(true);else R.mpSendSnapshot(true);}
  });
  const signature=R.mpUiCitySignature;
  R.mpUiCitySignature=c=>signature(c)+'|'+c.buildings.filter(b=>b.type==='und_graveyard').map(b=>b.id+':'+(b.undTraining||'melee')).join(',');
  const guest=R.mpApplyGuestStrategy;
  R.mpApplyGuestStrategy=(data,...args)=>{
    if(data?.buildings)data={...data,buildings:data.buildings.map(b=>b.type==='und_graveyard'?{...b,undTraining:b.undTraining==='archer'?'archer':'melee'}:b)};
    return guest(data,...args);
  };
  const preview=R.upgradeCopyPreview;
  R.upgradeCopyPreview=(c,o)=>o.id==='necro_leg_zombie'?{
    description:R.LEGENDARY.find(d=>d.id===o.id).description,context:'Nekromanta',stacking:'Halmozható.',
    rows:[{label:'Zombi idézésenként',before:String(R.undLegendStacks(c,o.id)),after:String(R.undLegendStacks(c,o.id)+1)}],
  }:preview(c,o);
  // Existing effects and spawn paths are reused for all new cards.
  R.undHomeVampireReturn=dead=>{
    const c=own(dead);
    if(dead.undCorpseClaim||dead.key!=='und_vampire'||!isUndead(c)||!R.hasLeg(c,'vampire_leg_home_return')||!R.isOwnHalf(dead)||Math.random()>=.5)return;
    const born=R.undSpawn(c,dead.key,dead.lane,dead.offset||0,{...R.permanentUnitData(dead),undSpawnHp:.5});
    if(born){dead.undCorpseClaim={kind:'vampire_home_return',side:dead.side};R.undConvergenceFx(c,'infection',dead.lane,dead.offset||0);}
  };
  R.undLichBurst=(u,target)=>{
    const remaining=Math.max(0,target.hp),victims=[];
    R.roadVisit(target,B.areaRadius,v=>{if(v.alive&&v.side!==u.side&&v!==target&&R.roadDistance(v,target)<=B.areaRadius)victims.push(v);},target.side);
    target.hp=0;R.killUnit(target,true);
    for(const v of victims)if(v.alive)R.damageUnit(v,remaining,'magic');
    R.undConvergenceFx(own(u),'lich_burst',target.lane,target.offset||0,.9);
  };
  Object.assign(window.__ROADLORDS__,{statsFor:R.statsFor,effectiveUnitKey:R.effectiveUnitKey,isUniqueBuilding:R.isUniqueBuilding});
}
