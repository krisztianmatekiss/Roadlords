import {unitHasBranch} from './unit-branch.js';
import { incomingDamageEstimate } from './target-budget.js';
import { installHumanSpellEffects } from '../rendering/human-spell-effects.js';

// Authoritative combat helpers shared by normal play, spectator tests and the host.
export function installHumanUnitReview(R) {
  const own=u=>R.cityForSide(u.side),human=c=>(c?.race||'human')==='human';
  const has=(u,id)=>R.hasLeg(own(u),id),opposite=side=>side==='player'?'enemy':'player';
  const near=(u,radius,side)=>{const a=[];R.roadVisit(u,radius,v=>{if(R.roadDistance(u,v)<=radius)a.push(v);},side);return a;};
  const stacks=(c,id)=>Math.max(c.legendaryStacks?.[id]||0,R.hasLeg(c,id)?1:0);
  const legend=(id,name,description,key,extra={})=>{
    R.LEGENDARY.push({id,name,description,icon:'✦',race:'human',kind:'legendary',eligible:c=>human(c)&&R.unitAvailable(c,key),...extra});
    R.PICK_UNIT_IMAGES[id]=key;
  };
  const normal=(id,name,description,key)=>{
    R.NORMAL.push({id,name,description,icon:'✦',race:'human',kind:'normal',eligible:c=>human(c)&&R.unitAvailable(c,key)});
    R.PICK_UNIT_IMAGES[id]=key;
  };
  for(let i=R.LEGENDARY.length-1;i>=0;i--)if(['mage_ward','artillery_sighting'].includes(R.LEGENDARY[i].id))R.LEGENDARY.splice(i,1);
  legend('spear_shield_pierce','Résszúrás','A Lándzsások támadásai megkerülik a pajzsot.','spearman');
  legend('spear_shield_discipline','Acélfegyelem','Lándzsások: +40% életerőnyi induló pajzs. Pajzsukat fele sebzés éri.','spearman');
  legend('archer_fire_alone','Szabad lővonal','Íjászok: +30% támadási sebesség, ha nincs előttük saját közelharcos.','archer');
  legend('archer_close_quarters','Közeli halál','Az Íjászok közelről 200% sebzést okoznak.','archer');
  legend('mage_fire_arrows','Tűzzel edzett nyilak','Mágusaid 10 méteres körzetében az Íjászok nyilai 3 Égést okoznak.','mage',{
    eligible:c=>human(c)&&(R.unitAvailable(c,'mage')||R.unitAvailable(c,'archer')),
  });
  legend('cavalry_breakthrough','Áttörés','10 m támadás nélküli mozgás után a Lovag támadása hátralöki és 1 mp-re elkábítja a gyalogosokat. Roham közben minden érintett gyalogosra hat.','knight');
  legend('catapult_double','Kettős hajítás','A Katapultok lövésenként kétszer annyi lövedéket lőnek ki.','catapult');
  legend('mage_fierce_burn','Heves lángok','+50% égési sebzés. Az Égés 1 másodperccel rövidebb ideig tart.','mage',{
    repeatable:true,eligible:c=>human(c)&&R.unitAvailable(c,'mage')&&stacks(c,'mage_fierce_burn')<2,
  });
  legend('mage_fire_aura','Tűzaura','A Mágus 10 mp-es tűzaurával védi egy közeli szövetségesét. Támadói 4 Égést kapnak. Újratöltés: 10 mp.','mage');
  normal('priest_heal_speed','Gyors gyógyítás','A Papok gyógyítási sebessége +4%.','priest');
  normal('mage_burn','Táplált lángok','Minden saját, Égést okozó hatás +2 Égést ad.','mage');
  for(const [id,name]of [['archer_skirmish','Hátráló íjászok'],['holy_retribution','Szent robbanás'],['catapult_range_as','Mozgó ostrom'],['cat_build','Nagyobb lövedékek']]){
    const d=[...R.NORMAL,...R.LEGENDARY].find(d=>d.id===id);if(d)d.name=name;
  }
  R.V4_BRANCHES.magetower=R.V4_BRANCHES.magetower.filter(b=>b.id!=='frost_mages');
  R.V4_BRANCHES.magetower.push({id:'flamethrower',name:'Lángszóró',icon:'♨',description:'−50% hatótáv. A Mágus 5 mp-es lángcsóvája másodpercenként sebzésével megegyező Égést okoz. Újratöltés: 12 mp.'});
  R.V4_BRANCHES.siegeworks.find(b=>b.id==='shrapnel').name='Kőzápor';

  const apply=R.applyChoice;
  R.applyChoice=(c,o,...args)=>{
    if(o.id==='mage_fierce_burn'){
      const n=stacks(c,o.id);if(n>=2)return false;
      c.legendaryStacks||={};c.legendaryStacks[o.id]=n+1;
    }
    const out=apply(c,o,...args);
    if(o.id==='cavalry_charge')for(const u of R.state.units)if(u.alive&&u.side===R.sideForCity(c)&&u.key==='knight'){u.humanCharge=true;u.humanChargeSeen=new Set();}
    return out;
  };
  const eligible=R.eligibleLegendary;
  R.eligibleLegendary=c=>{
    const out=eligible(c),d=R.LEGENDARY.find(d=>d.id==='mage_fierce_burn');
    if(stacks(c,d.id)===1&&d.eligible(c)&&!out.some(o=>o.id===d.id))out.push(d);
    return out;
  };
  const preview=R.upgradeCopyPreview;
  R.upgradeCopyPreview=(c,o)=>{
    if(o.id!=='mage_fierce_burn')return preview(c,o);
    const n=stacks(c,o.id),next=Math.min(2,n+1);
    return {description:R.LEGENDARY.find(d=>d.id===o.id).description,context:'',specialization:'',stacking:`Felvéve: ${n}/2 → ${next}/2`,rows:[{label:'Égési sebzés',before:`+${n*50}%`,after:`+${next*50}%`},{label:'Égési idő',before:`${4-n} mp`,after:`${4-next} mp`}]};
  };
  const stats=R.statsFor;
  R.statsFor=(c,e)=>{const s=stats(c,e);if(e.key==='priest')s.healCooldown/=1+.04*R.countNormal(c,'priest_heal_speed');return s;};
  const price=R.buildPrice;
  R.buildPrice=(c,type,...args)=>{const p=price(c,type,...args);if(type==='magetower'&&R.hasLeg(c,'mage_proliferation'))for(const k of R.RES)p[k]*=5;return p;};
  const release=R.releaseUnit;
  R.releaseUnit=(c,e)=>{
    const u=release(c,e);if(!u)return u;
    if(u.key==='spearman'&&has(u,'spear_shield_discipline'))u.shield+=u.maxHp*.4;
    if(u.key==='knight'){u.humanCharge=has(u,'cavalry_charge');u.humanChargeSeen=new Set();u.knightTravel=0;}
    return u;
  };
  R.absorbHumanShields=(t,amount)=>{
    const ctx=R.combatDamageContext,source=ctx?.source||R.redesignAttackContext?.source;
    if(source?.side!==t.side&&source?.key==='spearman'&&has(source,'spear_shield_pierce')&&(ctx?.attack||R.redesignAttackContext?.melee))return amount;
    const durability=t.key==='spearman'&&has(t,'spear_shield_discipline')?2:1;
    for(const key of ['tempShield','shield']){const shieldFactor=R.orcShieldDamageFactor?.(source,ctx)||1;const hit=Math.min(Math.max(0,t[key]||0),amount*shieldFactor/durability);t[key]=Math.max(0,(t[key]||0)-hit);amount-=hit*durability/shieldFactor;}
    return Math.max(0,amount);
  };
  R.humanBurnEffect=(source,damage)=>{
    const c=source&&own(source),n=c?stacks(c,'mage_fierce_burn'):0;
    return {damage:(Math.max(0,damage)+(c?2*R.countNormal(c,'mage_burn'):0))*(1+.5*n),duration:4-n};
  };
  R.humanCharging=u=>u?.alive&&u.key==='knight'&&!!u.humanCharge;
  const passes=R.unitPassesEnemies;
  R.unitPassesEnemies=u=>R.humanCharging(u)||passes?.(u);
  const speed=R.orcAttackSpeedMult13;
  R.orcAttackSpeedMult13=u=>{
    if(u.key!=='archer'||!has(u,'archer_fire_alone'))return speed(u);
    const dir=u.side==='player'?1:-1;
    const covered=near(u,u.range,u.side).some(v=>v.tags.includes('melee')&&(v.lane-u.lane)*dir>0&&Math.abs((v.offset||0)-(u.offset||0))<=50);
    return speed(u)*(covered?1:1.3);
  };
  R.humanAfterSuccessfulHit=(u,t,ctx)=>{
    if(!ctx?.attack)return;
    if(t.alive&&u.key==='archer'&&u.humanFireArrow)R.applyBurn(t,3,u);
    if(u.key==='knight'&&t.alive&&t.cat==='infantry'&&has(u,'cavalry_breakthrough')&&(ctx.kind==='charge'?u.knightTravel>=100:u.knightStrikeReady)){
      t.stunTime=Math.max(t.stunTime||0,1);if(!t.phalanx&&!R.spearBastion?.(t))R.setBattleLane(t,t.lane+(u.side==='player'?1:-1)*40);
    }
    if(u.alive&&(t.humanAuraUntil||0)>R.ROAD.clock&&t.humanAuraSide)R.applyBurn(u,4,{side:t.humanAuraSide,key:'mage'});
  };
  R.humanUnitAction=(u,opps,dt,s)=>{
    if(R.humanCharging(u)){
      if(R.roadDistance(u,s)<=u.range+2){u.humanCharge=false;u.roadSeek=null;u.roadAim=null;return false;}
      if(u.roadPending)return true;
      const before={lane:u.lane,offset:u.offset||0};R.roadAdvance(u,[],dt,s);
      const dx=u.lane-before.lane,dy=(u.offset||0)-before.offset,len2=dx*dx+dy*dy;
      u.knightTravel=(u.knightTravel||0)+Math.sqrt(len2);
      for(const v of near(before,Math.sqrt(len2)+30,opposite(u.side))){
        if(u.humanChargeSeen.has(v.id)||!R.roadCanPursue(u,v))continue;
        const k=len2?R.clamp(((v.lane-before.lane)*dx+((v.offset||0)-before.offset)*dy)/len2,0,1):0;
        if(Math.hypot(v.lane-before.lane-k*dx,(v.offset||0)-before.offset-k*dy)>25)continue;
        u.humanChargeSeen.add(v.id);
        R.withCombatSource(u,{ranged:false,kind:'charge'},()=>R.applyDirectHit(u,v,R.attackBaseDamage(u,v),{redesignSecondary:true}));
      }
      return true;
    }
    if(u.key==='archer'&&has(u,'archer_skirmish')&&!u.roadPending&&!(u.roadAttack&&R.ROAD.clock<u.roadAttack.end)&&u.cooldown>0){
      let t=null,d=Infinity;for(const v of near(u,u.range,opposite(u.side)))if(R.roadCanPursue(u,v)&&R.roadDistance(u,v)<d){t=v;d=R.roadDistance(u,v);}
      if(t&&d<u.range*.94){
        const dx=u.lane-t.lane,dy=(u.offset||0)-(t.offset||0),length=Math.hypot(dx,dy)||1,step=R.effectiveMoveSpeed(u,own(u))*dt*.5;
        R.setBattleLane(u,u.lane+(length>1?dx/length:u.side==='player'?-1:1)*step);u.offset=R.clamp((u.offset||0)+dy/length*step,-R.ROAD.half,R.ROAD.half);return true;
      }
    }
    return false;
  };
  const queue=R.roadQueueAttack;
  R.roadQueueAttack=(u,t,structure,opts={})=>{
    if(u?.key==='archer'&&has(u,'mage_fire_arrows'))opts={...opts,fireArrow:near(u,100,u.side).some(v=>v.key==='mage')};
    const pending=u?.roadPending,result=queue(u,t,structure,opts);
    if(!pending&&u?.roadPending&&opts.fireArrow)u.roadAttack.fireArrow=true;
    if(u?.key==='knight'&&!pending&&u.roadPending){u.knightStrikeReady=(u.knightTravel||0)>=100;u.knightTravel=0;}
    return result;
  };
  const real=R.roadRealAttack;
  R.roadRealAttack=(u,t,opts={})=>{const fire=u.humanFireArrow;u.humanFireArrow=!!opts.fireArrow;try{return real(u,t,opts);}finally{u.humanFireArrow=fire;if(u.key==='knight')u.knightStrikeReady=false;}};
  const advance=R.roadAdvance;
  R.roadAdvance=(u,...args)=>{const x=u.lane,y=u.offset||0,out=advance(u,...args);if(u.key==='knight'&&!R.humanCharging(u))u.knightTravel=(u.knightTravel||0)+Math.hypot(u.lane-x,(u.offset||0)-y);return out;};
  R.queueHumanVolley=(u,t,a,opts)=>{
    const candidates=near(u,u.range,opposite(u.side)).filter(v=>v!==t&&R.roadCanPursue(u,v));
    candidates.sort((v,w)=>Number(R.roadTargetCovered(u,v))-Number(R.roadTargetCovered(u,w))||R.roadDistance(u,v)-R.roadDistance(u,w)||v.id-w.id);
    for(const next of candidates.slice(0,2)){
      const extra={...a,fireArrow:!!opts.fireArrow,to:next.lane,toOffset:next.offset||0},reserved=incomingDamageEstimate(R,u,next,opts);
      next.roadIncomingDamage=(next.roadIncomingDamage||0)+reserved;R.ROAD.pending.push({u,t:next,a:extra,opts:{...opts,humanSecondary:true},structure:false,reserved});
    }
  };
  R.makeHumanRocks=u=>{
    const scatter=unitHasBranch(R,u,'siegeworks','shrapnel'),copies=has(u,'catapult_double')?2:1,rocks=[];
    const size=1+.1*R.countNormal(own(u),'cat_build');
    for(let copy=0;copy<copies;copy++){
      const count=scatter?3+Math.floor(Math.random()*3):1,weights=Array.from({length:count},()=>scatter?.5+Math.random():1),sum=weights.reduce((a,b)=>a+b,0);
      weights.forEach((value,i)=>{const weight=value/sum,scale=scatter?Math.sqrt(weight):1,angle=i/count*Math.PI*2+Math.random()*.4,radius=u.aoe*(scatter?.6+.4*scale:1);
        rocks.push({dx:scatter?Math.cos(angle)*radius*.65:0,dy:scatter?Math.sin(angle)*radius*.65:0,weight,size:size*scale,radius});});
    }
    return rocks;
  };
  R.damageHumanStructure=(u,s,dmg)=>{
    if(!s.capital&&!s.alive)return;
    if(s.capital){const c=R.cityForSide(s.side);if(c.hp<=0)return;c.hp=Math.max(0,c.hp-dmg);if(!c.hp)R.finish(u.side==='player');}
    else{s.hp=Math.max(0,s.hp-dmg);if(!s.hp){s.alive=false;if(!s.gateTower){R.onTowerLost(R.cityForSide(s.side));R.rewardTowerKill(u.side,s.tier);}}}
  };
  R.resolveHumanRocks=(u,t,dmg,structure,volley)=>{
    const rocks=volley||u.roadAttack?.rocks||R.makeHumanRocks(u),c=own(u),s=structure?t:R.targetStructure(u.side);
    const factor=dmg/Math.max(1e-9,structure?u.buildingDamage:u.damage),impact={lane:t.lane,offset:t.offset??t.lateral??0};
    for(const rock of rocks){
      const center={lane:impact.lane+rock.dx,offset:impact.offset+rock.dy};
      for(const v of near(center,rock.radius,opposite(u.side))){
        R.damageUnit(v,u.damage*factor*rock.weight,u.damageType);
        if(v.alive&&!v.orcLastEvaded&&has(u,'catapult_knockback'))R.pushUnitChain(v,u.side==='player'?1:-1,72);
      }
      if((s.capital||s.alive)&&R.roadDistance(center,s)<=rock.radius)R.damageHumanStructure(u,s,u.buildingDamage*factor*rock.weight);
      R.roadImpactEffect?.(u,{...(u.roadAttack||{}),effect:'rock',to:center.lane,toOffset:center.offset,hit:u.roadAttack?.hit??R.ROAD.clock,radius:rock.radius,rockImpact:true});
    }
    if(!structure)R.afterFirstAttack(u);
  };
  R.updateHumanSpells=(u,opps,dt)=>{
    if(u.key!=='mage')return;
    const now=R.ROAD.clock,c=own(u),flame=unitHasBranch(R,u,'magetower','flamethrower');
    if(!flame&&!has(u,'mage_fire_aura'))return;
    if(u.stunTime>0){u.humanFlameUntil=0;return;}
    if(flame&&(!(u.humanFlameAim?.alive)||now>=(u.humanFlameScan||0))){u.humanFlameAim=near(u,u.range,opposite(u.side)).filter(v=>R.roadCanPursue(u,v)).sort((a,b)=>R.roadDistance(u,a)-R.roadDistance(u,b)||a.id-b.id)[0];u.humanFlameScan=now+.2;}
    const target=flame&&u.humanFlameAim;
    if(unitHasBranch(R,u,'magetower','flamethrower')&&target&&now>=(u.humanFlameReady||0)&&!(u.humanFlameUntil>now)){
      u.humanFlameUntil=now+5;u.humanFlameReady=now+12;u.humanFlameTick=now;u.humanFlameLane=target.lane;u.humanFlameOffset=target.offset||0;
    }
    if(u.humanFlameUntil>now||u.humanFlameTick<u.humanFlameUntil){
      if(target){u.humanFlameLane=target.lane;u.humanFlameOffset=target.offset||0;}
      let ticks=0;while(u.humanFlameTick<=now+1e-8&&u.humanFlameTick<u.humanFlameUntil-1e-8&&ticks++<5){
        u.humanFlameTick+=1;
        const dx=u.humanFlameLane-u.lane,dy=u.humanFlameOffset-(u.offset||0),len=Math.hypot(dx,dy)||1;
        for(const v of near(u,u.range,opposite(u.side))){
          const x=v.lane-u.lane,y=(v.offset||0)-(u.offset||0),along=(x*dx+y*dy)/len,across=Math.abs(x*dy-y*dx)/len;
          if(along>=0&&across<=10+along*.35)R.withCombatSource(u,{attack:true,kind:'flame'},()=>{if(!R.undTryDodge(v,0,u))R.applyBurn(v,R.attackBaseDamage(u,v),u);});
        }
      }
    }
    if(has(u,'mage_fire_aura')&&now>=(u.humanAuraReady||0)){
      const ally=near(u,100,u.side).filter(v=>!(v.humanAuraUntil>now)).sort((a,b)=>Number(b.tags.includes('melee'))-Number(a.tags.includes('melee'))||R.roadDistance(u,a)-R.roadDistance(u,b)||a.id-b.id)[0];
      if(ally){ally.humanAuraUntil=now+10;ally.humanAuraSide=u.side;u.humanAuraReady=now+10;}
    }
  };
  const payload=R.mpFactionUnitPayload;
  R.mpFactionUnitPayload=u=>{
    const p=payload(u),extra={};
    if(u.key==='knight')extra.humanCharge=!!u.humanCharge;
    if(u.humanFlameUntil!==undefined)Object.assign(extra,{humanFlameUntil:u.humanFlameUntil,humanFlameRange:u.range||0,humanFlameLane:u.humanFlameLane||0,humanFlameOffset:u.humanFlameOffset||0});
    if(u.humanAuraUntil)extra.humanAuraUntil=u.humanAuraUntil;
    return Object.keys(extra).length?{...p,...extra}:p;
  };
  const remoteEffects=R.roadRemoteUnitEffects;
  R.roadRemoteUnitEffects=(u,p,byId)=>{
    remoteEffects?.(u,p,byId);
    if(p.humanFlameUntil!==undefined&&R.MP.role==='guest'){u.humanFlameLane=R.PATH_LENGTH-(p.humanFlameLane||0);u.humanFlameOffset=-(p.humanFlameOffset||0);}
  };
  const mirror=R.mpMirrorUnit;
  R.mpMirrorUnit=u=>{const out=mirror(u);if(out.roadAttack?.rocks)out.roadAttack.rocks=out.roadAttack.rocks.map(r=>({...r,dx:-r.dx,dy:-r.dy}));if(u.humanFlameUntil){out.humanFlameLane=R.PATH_LENGTH-u.humanFlameLane;out.humanFlameOffset=-(u.humanFlameOffset||0);}return out;};
  if(window.__ROADLORDS_LEXICON_BRIDGE__)window.__ROADLORDS_LEXICON_BRIDGE__.buildPrice=R.buildPrice;
  installHumanSpellEffects(R);
  Object.assign(window.__ROADLORDS__,{statsFor:R.statsFor,applyBurn:R.applyBurn,releaseUnit:R.releaseUnit,applyChoice:R.applyChoice});
}
