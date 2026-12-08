import {unitHasBranch} from './unit-branch.js';
import { ORC_REVIEW as B, ORC_REVIEW_LEGENDS, ORC_REVIEW_BRANCHES } from '../data/orc-unit-review.js';
import { installOrcTrollAbilities } from './orc-troll-abilities.js';
import { installOrcRamPassengers } from './orc-ram-passengers.js';
import { installOrcReviewEffects } from '../rendering/orc-review-effects.js';

export function installOrcUnitReview(R){
 const own=u=>R.cityForSide(u.side),has=(u,id)=>R.hasLeg(own(u),id),opposite=side=>side==='player'?'enemy':'player';
 const stacks=(c,id)=>Math.max(c.legendaryStacks?.[id]||0,R.hasLeg(c,id)?1:0);
 const near=(u,r,side)=>{const a=[];R.roadVisit(u,r,v=>{if(R.roadDistance(u,v)<=r)a.push(v);},side);return a;};
 const setCopy=(id,name,description)=>{const d=[...R.NORMAL,...R.LEGENDARY].find(d=>d.id===id);if(d)Object.assign(d,{...(name?{name}:{}),description});};
 for(let i=R.LEGENDARY.length-1;i>=0;i--)if(R.LEGENDARY[i].id==='orc_trojan')R.LEGENDARY.splice(i,1);
 for(const d of ORC_REVIEW_LEGENDS){R.LEGENDARY.push({...d,eligible:c=>c.race==='orc'&&R.unitAvailable(c,d.unit)});R.PICK_UNIT_IMAGES[d.id]=d.unit;}
 R.NORMAL.push({id:'orc_warg_range',name:'Hosszú lándzsák',description:'Warglovas: +10% közelharci és dobási hatótáv.',race:'orc',icon:'➶',eligible:c=>c.race==='orc'&&R.unitAvailable(c,'orc_warg')});R.PICK_UNIT_IMAGES.orc_warg_range='orc_warg';
 for(const [type,branches]of Object.entries(ORC_REVIEW_BRANCHES))R.V4_BRANCHES[type]=branches.map(([id,name,description])=>({id,name,description,icon:'✦'}));
 Object.assign(R.V4_BRANCHES.orc_troll.find(b=>b.id==='earthshaker'),{name:'Pusztító csapások',description:'A Troll területi találatai is 100% sebzést okoznak.'});
 setCopy('orc_warg_all_spears','Lándzsamesterek','Minden harmadik támadás lándzsadobás. További felvételek: minden második, majd minden támadás.');
 const frequency=R.LEGENDARY.find(d=>d.id==='orc_warg_all_spears');frequency.repeatable=true;const originalEligible=frequency.eligible;frequency.eligible=c=>originalEligible(c)&&stacks(c,frequency.id)<3;
 setCopy('orc_cargo',null,'A Faltörő kos +2 egységet szállíthat.');setCopy('orc_bleed',null,'A Harcosok találatai +2 Vérzést okoznak.');
 setCopy('orc_last_rampage',null,'10% életerő alatt a Troll háromszoros támadási sebességet kap.');
 setCopy('orc_siege_shield',null,'A kos átveszi a 8 méteren belüli szövetségeseket érő sebzés felét.');
 setCopy('orc_horde_heart',null,'A Harcos +3% életerőt kap minden másik, 8 méteren belüli Harcos után.');
 setCopy('orc_curse_spread',null,'Halálkor az Átok egy 10 méteren belüli ellenségre száll, és 0,5 mp-re elkábítja.');
 const cargo=R.NORMAL.find(d=>d.id==='orc_cargo');cargo.eligible=c=>c.race==='orc'&&R.unitAvailable(c,'orc_ram');
 // Remove an obsolete spell transport dependency from campaign grants as well.
 const repeat=new Set(['orc_warg_all_spears','orc_warg_critical']);
 const apply=R.applyChoice;
 R.applyChoice=(c,o,...args)=>{
  if(o.id==='orc_trojan')return false;
  if(o.kind==='legendary'&&repeat.has(o.id)){const n=stacks(c,o.id);if(o.id==='orc_warg_all_spears'&&n>=3)return false;c.legendaryStacks||={};c.legendaryStacks[o.id]=n+1;}
  return apply(c,o,...args);
 };
 const eligible=R.eligibleLegendary;
 R.eligibleLegendary=c=>{const out=eligible(c);for(const d of R.LEGENDARY)if(repeat.has(d.id)&&d.eligible(c)&&!out.some(o=>o.id===d.id))out.push(d);return out;};
 const preview=R.upgradeCopyPreview;
 R.upgradeCopyPreview=(c,o)=>{
  if(!repeat.has(o.id))return preview(c,o);
  const n=stacks(c,o.id),next=o.id==='orc_warg_all_spears'?Math.min(3,n+1):n+1;
  return {description:R.LEGENDARY.find(d=>d.id===o.id).description,context:'',specialization:'',stacking:o.id==='orc_warg_all_spears'?`Felvéve: ${n}/3 → ${next}/3`:'Halmozható.',rows:o.id==='orc_warg_all_spears'?[{label:'Dobás gyakorisága',before:`Minden ${4-n}. támadás`,after:next===3?'Minden támadás':`Minden ${4-next}. támadás`}]:[{label:'Kritikus esély / sebzés',before:`+${50*n}% / +${50*n}%`,after:`+${50*next}% / +${50*next}%`}]};
 };
 R.wargMeleeRange=u=>30*(1+.1*R.countNormal(own(u),'orc_warg_range'));
 R.wargThrowRange=u=>230*(1+.1*R.countNormal(own(u),'orc_warg_range'))*(unitHasBranch(R,u,'orc_warg','pack')?.5:1);
 R.ramCargoCapacity=(c,u=null)=>(4+2*R.countNormal(c,'orc_cargo'))*((u?unitHasBranch(R,u,'orc_ram','rush',c):R.hasBranch(c,'orc_ram','rush'))?2:1);
 const stats=R.statsFor;
 R.statsFor=(c,e)=>{const s=stats(c,e);if(e.key==='orc_warg')s.range=(stacks(c,'orc_warg_all_spears')>=3?230*(R.hasBranch(c,'orc_warg','pack')?.5:1):s.range)*(1+.1*R.countNormal(c,'orc_warg_range'));if(e.key==='orc_troll')s.hp+=e.orcConsumedHp||0;return s;};
 const crit=window.__ROADLORDS_ORCS__.critMult;
 window.__ROADLORDS_ORCS__.critMult=(c,base=2,u)=>{
  if(u?.key!=='orc_warg')return crit(c,base);
  const n=stacks(c,'orc_warg_critical'),guaranteed=!u.orcUsingSpear&&!u.orcSpearReady&&u.orcMeleeCritReady;
  const chance=.1*R.countNormal(c,'orc_spear_crit')+.04*R.countNormal(c,'orc_crit')+.5*n+(guaranteed?1:0),full=Math.floor(chance+1e-9),rest=Math.max(0,chance-full);
  return (base+.5*n)**(full+(rest>0&&Math.random()<rest?1:0));
 };
 const baseDamage=R.attackBaseDamage;
 R.attackBaseDamage=(u,t,m=1)=>baseDamage(u,t,m)*(u.key==='orc_warg'&&!u.orcUsingSpear&&!u.orcSpearReady&&unitHasBranch(R,u,'orc_warg','pack')?2:1);
 R.orcShieldDamageFactor=(source,ctx)=>source?.key==='orc_shaman'&&ctx?.attack&&has(source,'orc_shaman_shield')?3:1;
 const attackSpeed=R.orcAttackSpeedMult13;
 R.orcAttackSpeedMult13=u=>attackSpeed(u)*(u.key==='orc_troll'&&u.hp<u.maxHp*.1&&has(u,'orc_last_rampage')?3:1);
 const status=R.updateUnitStatuses;
 R.updateUnitStatuses=(u,dt)=>{u.orcBlindTime=Math.max(0,(u.orcBlindTime||0)-dt);return status(u,dt);};
 const badges=R.unitStatusBadges;
 R.unitStatusBadges=u=>{const a=badges(u);if(u.orcBlindTime>0)a.push(['blind',0]);return a;};
 const defs=window.__ROADLORDS_STATUSES__.defs;
 defs.blind=['Vakítás','◉','#eed68a','4 másodpercig 90% eséllyel elhibázza a támadásait.'];window.__ROADLORDS_STATUSES__.badges=R.unitStatusBadges;
 const successful=R.orcAfterSuccessfulHit;
 R.orcAfterSuccessfulHit=(u,t,ctx)=>{
  successful?.(u,t,ctx);
  if(!t.alive||u?.key!=='orc_shaman'||!ctx?.attack)return;
  if(has(u,'orc_shaman_blind')&&Math.random()<.25)t.orcBlindTime=B.blindDuration;
  if(has(u,'orc_shaman_disintegrate')&&Math.random()<.01){R.withCombatSource(u,{attack:false,kind:'execution'},()=>R.killUnit(t,true));R.orcReviewFx?.('disintegrate',u,t);}
 };
 const missAttack=(u,opts={})=>{
  const volley=opts.humanVolley||opts.shamanVolley;
  if(!volley||volley.opening==null){const opening=R.consumeOpeningAttack(u);if(volley)volley.opening=opening;u.attackCount=(u.attackCount||0)+1;R.afterFirstAttack(u);}
  if(u.key==='und_vampire')u.undNightSpent=true;
  if(u.chargeReady)u.chargeReady=false;
 };
 const afterThrow=(u,t,position)=>{
  if(has(u,'orc_warg_spear_crit'))u.orcMeleeCritReady=true;
  if(u.alive&&!u.orcDeathActor&&t.alive&&has(u,'orc_warg_leap')&&!u.orcLeap)u.orcLeap={start:R.ROAD.clock,end:R.ROAD.clock+.35,from:position.lane,offset:position.offset,targetId:t.id};
 };
 const real=R.roadRealAttack;
 R.roadRealAttack=(u,t,opts={})=>{
  const spear=u.key==='orc_warg'&&!!u.orcSpearReady,melee=u.key==='orc_warg'&&!spear;
  const opening=u.firstHitsRemaining,position={lane:u.lane,offset:u.offset||0};
  if((u.orcBlindTime||0)>0&&Math.random()<B.blindMiss){missAttack(u,opts);if(spear)afterThrow(u,t,position);else if(melee)u.orcMeleeCritReady=false;R.spark(t.lane,'ELHIBÁZTA','#eed68a');return;}
  let result;
  if(u.key==='orc_shaman'&&has(u,'orc_shaman_chain')){
   const volley=opts.shamanVolley,first=!volley||volley.opening==null,m=(opts.mult||1)*(first?R.consumeOpeningAttack(u):volley.opening);
   if(first){u.attackCount=(u.attackCount||0)+1;if(volley)volley.opening=m/(opts.mult||1);}
   const seen=opts.shamanVolley?(opts.shamanVolley.orcChainSeen||=new Set()):new Set();
   const primaries=new Set(opts.shamanVolley?R.ROAD.pending.filter(p=>p.u===u&&p.opts?.shamanVolley===opts.shamanVolley).map(p=>p.t.id):[]);
   let v=t,last=u;
   R.withCombatSource(u,{ranged:true,kind:'lightning'},()=>{
    for(let i=0;i<5&&v;i++){
     seen.add(v.id);R.orcReviewFx?.('lightning',last,v);
     R.damageUnit(v,R.attackBaseDamage(u,v,m*2**-i),u.damageType);
     if(v.alive&&!v.orcLastEvaded)window.__ROADLORDS_ORCS__.applyCurse(v,'curse',4,(Math.min(.6,.25+.04*R.countNormal(own(u),'orc_curse_duration')))/.25,unitHasBranch(R,u,'orc_shaman','strong_curses'));
     last=v;v=near(last,B.chainRange,opposite(u.side)).filter(x=>!seen.has(x.id)&&!primaries.has(x.id)).sort((a,b)=>R.roadDistance(last,a)-R.roadDistance(last,b)||a.id-b.id)[0];
    }
   });
   if(first)R.afterFirstAttack(u);
  }else result=real(u,t,opts);
  if(spear)afterThrow(u,t,position);else if(melee&&opening!==undefined)u.orcMeleeCritReady=false;
  return result;
 };
 const structure=R.roadRealStructure;
 R.roadRealStructure=(u,t,...args)=>{
  if((u.orcBlindTime||0)>0&&Math.random()<B.blindMiss){missAttack(u);return;}
  const melee=u.key==='orc_warg'&&!u.orcSpearReady,m=(melee&&unitHasBranch(R,u,'orc_warg','pack')?2:1)*(u.cat!=='siege'&&!t.capital&&(t.orcBreachUntil||0)>R.ROAD.clock?B.ramBreachMultiplier:1);
  const d=u.damage,b=u.buildingDamage,opening=R.openingAttackMultiplier(u);u.damage*=m;u.buildingDamage*=m;
  try{
   const out=structure(u,t,...args);
   if(u.key==='orc_ram'&&t.alive&&!t.capital&&has(u,'orc_ram_breach'))t.orcBreachUntil=R.ROAD.clock+B.ramBreachDuration;
   if(u.key==='orc_troll'){
    u.attackCount=(u.attackCount||0)+1;
    const quake=has(u,'orc_troll_quake')&&u.attackCount%3===0,center={lane:t.lane,offset:t.offset??t.lateral??0},radius=u.aoe*(quake?3:1),ratio=unitHasBranch(R,u,'orc_troll','earthshaker')?1:.5;
    R.withCombatSource(u,{ranged:false,kind:'troll_splash'},()=>{for(const v of near(center,radius,opposite(u.side))){R.damageUnit(v,R.attackBaseDamage(u,v,opening*ratio),'physical');if(quake&&v.alive&&!v.orcLastEvaded)v.stunTime=Math.max(v.stunTime||0,1);}});
   }
   return out;
  }
  finally{u.damage=d;u.buildingDamage=b;if(melee)u.orcMeleeCritReady=false;}
 };
 const queue=R.roadQueueAttack;
 R.roadQueueAttack=(u,t,structure,opts={})=>{const pending=u.roadPending,out=queue(u,t,structure,opts);if(!pending&&u.roadPending){if(u.key==='orc_shaman'&&has(u,'orc_shaman_chain'))u.roadAttack.orcLightning=true;if(u.key==='orc_troll')u.roadAttack.groundQuake=has(u,'orc_troll_quake')&&((u.attackCount||0)+1)%3===0;}return out;};
 const before=R.orcBeforeCombat13;
 R.orcBeforeCombat13=(u,...args)=>{if(u.orcForceMelee){u.orcSpearReady=false;return;}return before(u,...args);};
 // Shared per-actor abilities: guest snapshots only render, the host resolves.
 const troll=installOrcTrollAbilities(R,{own,has,near,opposite});
 const passengers=installOrcRamPassengers(R,{own,has,near,opposite});
 R.orcUnitAction=(u,opps,dt)=>{
  if(u.orcHeldBy||u.orcFlight)return true;
  if(u.orcLeapStrikePending){if(u.roadPending)return true;u.orcLeapStrikePending=false;}
  if(u.orcLeap){
   const a=u.orcLeap,t=R.state.units.find(v=>v.id===a.targetId&&v.alive),k=R.clamp((R.ROAD.clock-a.start)/(a.end-a.start),0,1);
   if(!t){u.orcLeap=null;return false;}
   const to=t.lane-(u.side==='player'?1:-1)*12;R.setBattleLane(u,a.from+(to-a.from)*k);u.offset=R.clamp(a.offset+((t.offset||0)-a.offset)*k,-R.ROAD.half,R.ROAD.half);
   if(k>=1){u.orcLeap=null;if(u.stunTime<=0){const ready=u.orcSpearReady;u.orcForceMelee=true;u.orcSpearReady=false;try{R.roadQueueAttack(u,t,false,{orcFreeMelee:true});u.orcLeapStrikePending=!!u.roadPending;}finally{u.orcForceMelee=false;u.orcSpearReady=ready;}}}
   return true;
  }
  if(troll(u,opps,dt))return true;
  if(u.stunTime>0)return false;
  passengers(u,opps,dt);return false;
 };
 const payload=R.mpFactionUnitPayload;
 R.mpFactionUnitPayload=u=>{const p=payload(u),extra={};for(const key of ['orcBlindTime','orcConsumedHp','orcSkill','orcHeldBy','orcFlight','orcLeap'])if(u[key])extra[key]=u[key];return Object.keys(extra).length?{...p,...extra}:p;};
 const remote=R.roadRemoteUnitEffects;
 R.roadRemoteUnitEffects=(u,p,byId)=>{remote?.(u,p,byId);if(R.MP.role==='guest'){
  for(const key of ['orcBlindTime','orcConsumedHp','orcSkill','orcHeldBy','orcFlight','orcLeap'])u[key]=p[key]||null;
  if(u.orcSkill)u.orcSkill={...u.orcSkill,to:R.PATH_LENGTH-u.orcSkill.to,toOffset:-(u.orcSkill.toOffset||0)};
  if(u.orcFlight)u.orcFlight={...u.orcFlight,from:R.PATH_LENGTH-u.orcFlight.from,to:R.PATH_LENGTH-u.orcFlight.to,offset:-(u.orcFlight.offset||0),toOffset:-(u.orcFlight.toOffset||0)};
  if(u.orcLeap)u.orcLeap={...u.orcLeap,from:R.PATH_LENGTH-u.orcLeap.from,offset:-(u.orcLeap.offset||0)};
 }};
 installOrcReviewEffects(R);
 Object.assign(window.__ROADLORDS__,{statsFor:R.statsFor,applyChoice:R.applyChoice,ramCargoCapacity:R.ramCargoCapacity,wargThrowRange:R.wargThrowRange});
}
