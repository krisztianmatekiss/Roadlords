import { WORLD_UNITS_PER_METRE } from '../world/measurements.js';

export function installSwordsmanReview(R) {
  R.LEGENDARY.push({id:'sword_coordination',name:'Összehangolt csapások',icon:'⚔',race:'human',kind:'legendary',
    description:'Kardosaid +1 sebzést okoznak minden másik, ugyanazt az ellenfelet támadó Kardosod után.',
    eligible:c=>(c.race||'human')==='human'&&R.unitAvailable(c,'swordsman')});
  R.LEGENDARY.push({id:'necro_leg_death_watch',name:'Halálőrség',icon:'☠',race:'undead',kind:'legendary',
    description:'A Nekromanta 10 méteres körzetében eleső saját egységek 25% eséllyel, 25% életerővel feltámadnak.',
    eligible:c=>c.race==='undead'&&R.unitAvailable(c,'und_necromancer')});
  R.PICK_IMAGES.sword_coordination=R.PICK_IMAGES.sword_whirlwind||R.UNIT_IMAGES?.swordsman;
  R.PICK_IMAGES.necro_leg_death_watch=R.PICK_IMAGES.necro_leg_quickening||R.PICK_IMAGES.necro_leg_spirits;

  const entry=R.makeEntry;
  R.makeEntry=(c,key,extra={})=>{
    const e=entry(c,key,extra);
    if(key==='swordsman'&&R.hasBranch(c,'barracks','elite_swordsmen')&&
      c.buildings.some(b=>b.id===extra.originBuildingId&&b.type==='barracks'))e.veteran=true;
    return e;
  };
  const stats=R.statsFor;
  R.statsFor=(c,e)=>{
    const s=stats(c,e);
    if(e.key==='swordsman'&&R.hasBranch(c,'barracks','dual_blades')){
      s.hp*=.7;s.cooldown/=2;s.speed*=1.6;
    }
    return s;
  };
  R.swordFocusBonus=(u,t)=>{
    if(u.key!=='swordsman'||!t?.alive||!R.hasLeg(R.cityForSide(u.side),'sword_coordination'))return 0;
    let count=0;
    R.roadVisit(t,10*WORLD_UNITS_PER_METRE,v=>{
      if(v===u||!v.alive||v.side!==u.side||v.key!=='swordsman'||v.stunTime>0)return;
      if((v.roadAim===t||v.roadTarget===t.id)&&R.roadDistance(v,t)<=v.range)count++;
    },u.side);
    return count;
  };
  const hit=R.applyDirectHit;
  R.applyDirectHit=(u,t,damage,opts={})=>hit(u,t,damage+R.swordFocusBonus(u,t),opts);

  // One aura roll per corpse, independent of the number of nearby casters.
  // Runs before generic resurrection, and shares its corpse claim with it.
  const death=R.undOnCombatDeath;
  R.undOnCombatDeath=u=>{
    const c=R.cityForSide(u.side);
    if(!(R.MP.enabled&&R.MP.role==='guest')&&!u.undCorpseClaim&&c?.race==='undead'&&
      R.hasLeg(c,'necro_leg_death_watch')&&R.UNITS[u.key]){
      let watched=false;
      R.roadVisit(u,10*WORLD_UNITS_PER_METRE,v=>{
        if(v!==u&&v.alive&&v.side===u.side&&v.key==='und_necromancer'&&R.roadDistance(u,v)<=10*WORLD_UNITS_PER_METRE)watched=true;
      },u.side);
      if(watched&&Math.random()<.25){
        const born=R.undSpawn(c,u.key,u.lane,u.offset||0,{
          ...R.permanentUnitData(u),undConverted:!!u.undConverted||R.UNITS[u.key].race!=='undead',
          undSummoned:!!u.undSummoned||u.temporary>0,undNoArmySlot:!!u.undNoArmySlot,
          undLifetime:Math.max(0,u.temporary||0),undSpawnHp:.25,
        });
        if(born){u.undCorpseClaim={kind:'death_watch',side:u.side};R.undConvergenceFx(c,'infection',born.lane,born.offset);}
      }
    }
    return death?.(u);
  };
  Object.assign(window.__ROADLORDS__,{statsFor:R.statsFor,makeEntry:R.makeEntry});
}
