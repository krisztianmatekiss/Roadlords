import {HQ_PRICES} from './economy-reference.js';
import {PRICE_GROWTH,BASE_ECONOMY,ECONOMY_BUILDINGS,buildingsForRace,capacityScale,SLOT_BALANCE as B,SEVEN_BUILDINGS as D,SLOT_COUNT,defaultSevenCity,upgradePrice,levelValue,mergedLevel,coins,starterBuildings} from './data.js';
import {installSlotProduction} from './production.js';
import {installSlotChoices} from './choices.js';
import {installSlotCopy} from './copy.js';
import {installSlotSupportEffects} from './support-effects.js';

export function installSevenEngine(R,S){
 const owned=c=>!!c?.seven;
 for(const [id,d]of Object.entries(D))if(!R.BUILDINGS[id])R.BUILDINGS[id]={...d,category:d.unit?'military':d.economy?'economy':'support',shape:[[0,0]],description:''};
 S.raw=(c,id)=>c.buildings.find(b=>b.id===id&&b.type!=='keep');
 const mirrors=new WeakMap();
 S.resolve=(c,b)=>{
  if(!b||D[b.type]?.effect!=='mirror')return b;
  if(mirrors.has(b))return mirrors.get(b);
  const proxy=new Proxy(b,{get(target,key){
   const at=c.seven.slots.indexOf(target.id),left=at>0?S.resolve(c,S.raw(c,c.seven.slots[at-1])):null;
   const valid=left&&!left.inactive&&D[left.type]?.effect!=='mirror';
   if(key==='copied')return true;
   if(key==='copySource')return valid?left.id:null;
   if(key==='inactive')return !!target.inactive||!valid;
   if(valid&&['type','seal','undTraining'].includes(key))return left[key];
   if(valid&&key==='level')return left.level+target.level-1;
   return Reflect.get(target,key);
  }});mirrors.set(b,proxy);return proxy;
 };
 S.buildings=c=>c.buildings.map(b=>S.resolve(c,b));
 S.active=c=>S.buildings(c).filter(b=>!b.inactive);
 S.effect=b=>D[b?.type]?.effect||b?.type;
 S.neighbors=(c,b)=>{const i=c.seven.slots.indexOf(b.id);return i<0?[]:[c.seven.slots[i-1],c.seven.slots[i+1]].filter(Boolean).map(id=>S.resolve(c,S.raw(c,id))).filter(b=>b&&!b.inactive);};
 S.affects=(c,a,b)=>a.seal?.id==='global'||S.neighbors(c,a).some(x=>x.id===b.id);
 S.power=(c,b)=>{
  const own=b.seal?.id==='double'?2:1;
  if(b.id==='preview'||S.effect(b)==='townhall')return own;
  if(D[b.type]?.unit||D[b.type]?.economy)return own;
  return own*(1+S.active(c).filter(h=>S.effect(h)==='townhall'&&S.affects(c,h,b)).reduce((n,h)=>n+(1+.1*(h.level-1))*(h.seal?.id==='double'?2:1),0));
 };
 S.support=(c,b,effect)=>S.active(c).filter(a=>S.effect(a)===effect&&S.affects(c,a,b));
 S.sum=(c,effect,value)=>S.active(c).filter(b=>S.effect(b)===effect).reduce((n,b)=>n+value(b)*S.power(c,b),0);
 S.linkedBuildings=(c,b)=>{
  const receives=(a,target)=>{
   const effect=S.effect(a);
   if(effect==='builders')return target.type!=='keep';
   if(effect==='townhall')return !['keep','townhall'].includes(target.type)&&!D[target.type]?.unit&&!D[target.type]?.economy;
   return !!D[a.type]?.neighbors&&!!D[target.type]?.unit;
  };
  return S.active(c).filter(a=>a.id!==b.id&&(receives(b,a)&&S.affects(c,b,a)||receives(a,b)&&S.affects(c,a,b))).map(a=>a.id);
 };
 S.capacityBonus=(c,b)=>{
  const effect=S.effect(b),base=effect==='warehouse'?150:['house','guardhouse'].includes(effect)?10:effect==='hut'?25:effect==='crypt'?20:0;
  return Math.round(base*capacityScale(b.level)*S.power(c,b));
 };
 const capacity=(c,effects)=>S.active(c).filter(b=>effects.includes(S.effect(b))).reduce((n,b)=>n+S.capacityBonus(c,b),0);
 S.discount=(c,b)=>Math.max(.15,S.support(c,b,'builders').reduce((m,a)=>m*Math.max(.2,1-(.2+.008*(a.level-1))*S.power(c,a)),1))*Math.max(.5,1-Math.min(.5,.1*R.countNormal(c,'building_discount')));
 S.price=(c,b)=>Object.fromEntries(Object.entries(upgradePrice(b.type,b.level)).map(([k,n])=>[k,n?Math.max(1,Math.ceil(n*S.discount(c,b))):0]));
 S.credit=c=>c.race==='undead'?S.sum(c,'bank',b=>B.bankCredit+B.bankCreditGrowth*(b.level-1)):0;
 S.canPay=(c,p,credit=false)=>!!p&&R.RES.every(k=>Number.isFinite(p[k]||0)&&(p[k]||0)>=0&&(c.resources[k]||0)+(credit&&k==='wood'?S.credit(c):0)+1e-8>=(p[k]||0));
 S.pay=(c,p,credit=false)=>{if(!S.canPay(c,p,credit))return false;for(const k of R.RES)c.resources[k]-=p[k]||0;const st=R.matchStatistics.of(c);for(const k of R.RES)st.resourcesSpent[k]+=p[k]||0;return true;};
 S.recompute=(c,preserve=true)=>{
  const old=c.maxHp||20000,ratio=preserve?Math.max(0,c.hp)/old:1,l=c.seven.hq;
  const keep=c.buildings.find(b=>b.type==='keep');if(keep)keep.level=1+Object.values(l).reduce((n,v)=>n+v-1,0);
  const base=BASE_ECONOMY[c.race];
  c.maxHp=20000+1000*(l.walls-1);c.hp=Math.min(c.maxHp,c.maxHp*ratio);
  c.armyCap=Math.min(750,Math.round(base.army+3*(l.army-1)+capacity(c,['house','hut','crypt'])));
  c.garrisonCap=Math.min(750,Math.round((base.garrison+2*(l.garrison-1)+capacity(c,['guardhouse','hut'])+10*R.countNormal(c,'gate_discipline'))*(R.hasLeg(c,'large_garrison')?2:1)));
  c.armyCapBase=c.armyCap;c.towerGuardSlots=0;c.rallyCap=0;
  let cap=base.storage+50*(l.storage-1)+capacity(c,['warehouse']);
  if(c.race==='undead')cap*=1+S.sum(c,'bank',b=>1+.1*(b.level-1));
  cap=Math.round(cap);c.caps=R.C(cap,c.race==='undead'?0:cap,c.race==='undead'?0:cap);
  for(const k of R.RES)c.resources[k]=Math.min(c.caps[k],Math.max(c.race==='undead'&&k==='wood'?Math.min(c.resources.wood||0,-S.credit(c)):0,c.resources[k]||0));
  c.levels={keep:1};for(const b of S.active(c))c.levels[b.type]=Math.max(c.levels[b.type]||1,b.level);
 };
 const recompute=R.recomputeCity;R.recomputeCity=(c,...a)=>owned(c)?S.recompute(c,...a):recompute(c,...a);
 const adjacent=R.adjacentBuildings;R.adjacentBuildings=(c,b)=>owned(c)?S.neighbors(c,b):adjacent(c,b);
 const buildings=R.buildingOf;R.buildingOf=(c,type)=>owned(c)?S.active(c).filter(b=>b.type===type&&!(S.resolvingDeath&&['und_garden_of_dead','und_rebirth_tomb'].includes(type))):buildings(c,type);
 const activeSpawners=R.activeSpawners;R.activeSpawners=c=>owned(c)?S.active(c).filter(b=>D[b.type]?.unit):activeSpawners(c);
 const spawners=R.spawnerBuildings;R.spawnerBuildings=c=>owned(c)?R.activeSpawners(c):spawners(c);
 const hall=R.townhallPower;R.townhallPower=(c,b)=>owned(c)?b?S.power(c,b):1:hall(c,b);
 const pay=R.canPay;R.canPay=(c,p)=>owned(c)?S.canPay(c,p,true):pay(c,p);
 const unique=R.isUniqueBuilding;R.isUniqueBuilding=(c,t)=>owned(c)?t==='keep'||!!D[t]?.unique:unique(c,t);
 const context=(c,e,fn)=>{const saved=S.context;S.context={c,e};try{return fn();}finally{S.context=saved;}};
 S.contextFor=context;
 const source=c=>S.context?.c===c?S.context.e:R.combatDamageContext?.source?.side===R.sideForCity(c)?R.combatDamageContext.source:null;
 const hasBranch=R.hasBranch,branch=R.branchOf;
 R.hasBranch=(c,type,id)=>{if(!owned(c))return hasBranch(c,type,id);const e=source(c);return e?((e.sevenSourceType||e.type)===type&&(e.sevenSeal||e.seal)?.branch===id):S.active(c).some(b=>b.type===type&&b.seal?.branch===id);};
 R.branchOf=(c,type)=>owned(c)?(source(c)?.sevenSeal||source(c)?.seal)?.branch||null:branch(c,type);
 for(const name of ['statsFor','makeEntry','releaseUnit']){const fn=R[name];R[name]=(c,e,...args)=>context(c,typeof e==='string'?args[0]||{}:e,()=>fn(c,e,...args));}
 for(const name of ['roadRealAttack','roadRealStructure','applyDirectHit','roadQueueAttack','effectiveMoveSpeed','unitPassesEnemies','spearBastion','priestAction','humanUnitAction','humanBeforeCombat','orcBeforeCombat13','roadDrawUnit','damageUnit','attackBaseDamage','wargThrowRange','undUnitAction'])if(typeof R[name]==='function'){const fn=R[name];R[name]=(u,...a)=>u?.side?context(R.cityForSide(u.side),u,()=>fn(u,...a)):fn(u,...a);}
 const permanent=R.permanentUnitData;R.permanentUnitData=e=>({...permanent(e),...Object.fromEntries(['sevenSeal','sevenSourceType','sevenSourceId','sevenDamage','sevenInterval','sevenHpMult','sevenPoison','sevenSelfDamage','sevenReturnChance','sevenReturned'].filter(k=>k in e).map(k=>[k,e[k]]))});
 const stats=R.statsFor;R.statsFor=(c,e)=>{const st=stats(c,e);if(owned(c)){st.hp*=e.sevenHpMult||1;st.dmg*=e.sevenDamage||1;st.buildingDamage*=e.sevenDamage||1;st.cooldown*=e.sevenInterval||1;}return st;};
 const armor=R.applyArmorSmithEntry,tavern=R.applyTavernOriginBuff;R.applyArmorSmithEntry=(c,b,e)=>owned(c)?e:armor(c,b,e);R.applyTavernOriginBuff=(c,b,e)=>owned(c)?e:tavern(c,b,e);
 const gate=R.gateReleaseRate;R.gateReleaseRate=c=>owned(c)?8*(1+.1*R.countNormal(c,'gate_discipline'))*(R.hasLeg(c,'large_garrison')?2:1):gate(c);
 S.insert=(c,type,index)=>{if(!buildingsForRace(c.race).includes(type)||!Number.isInteger(index)||index<0||index>=SLOT_COUNT||c.seven.slots[index]||D[type].unique&&c.buildings.some(b=>b.type===type))return null;const b={id:'s7-'+c.seven.serial++,type,level:1,row:0,col:index,rotation:0,progress:0,credit:0,paid:R.C(),seal:null};c.buildings.push(b);c.seven.slots[index]=b.id;c.unlocked.add(type);const st=R.matchStatistics.of(c);st.builtTotal++;st.builtByType[type]=(st.builtByType[type]||0)+1;return b;};
 S.place=(c,uid,index,replace=false)=>{
  const x=c.seven,o=x.pending;if(!o||o.kind!=='building'||o.uid!==uid||!D[o.id]||!Number.isInteger(index)||index<0||index>=SLOT_COUNT)return false;
  const old=S.raw(c,x.slots[index]);if(!buildingsForRace(c.race).includes(o.id)||D[o.id].unique&&c.buildings.some(b=>b.type===o.id)||old&&(!replace||old.type===o.id))return false;if(old)S.remove(c,old.id);
  S.insert(c,o.id,index);S.recompute(c);S.completePick(c,o);return true;
 };
 S.remove=(c,id)=>{const b=S.raw(c,id);if(!b)return false;const st=R.matchStatistics.of(c);st.demolishedTotal++;st.demolishedByType[b.type]=(st.demolishedByType[b.type]||0)+1;for(const k of R.RES)c.resources[k]=Math.min(c.caps[k],c.resources[k]+Math.floor((b.paid?.[k]||0)*.65));c.seven.slots[c.seven.slots.indexOf(id)]=null;c.buildings=c.buildings.filter(x=>x.id!==id);S.recompute(c);return true;};
 S.move=(c,id,to)=>{const from=c.seven.slots.indexOf(id);if(from<0||!Number.isInteger(to)||to<0||to>=SLOT_COUNT)return false;[c.seven.slots[from],c.seven.slots[to]]=[c.seven.slots[to],id];c.seven.slots.forEach((key,col)=>{const b=S.raw(c,key);if(b)b.col=col;});S.recompute(c);return true;};
 S.canUpgrade=(c,b)=>{
  if(!b||ECONOMY_BUILDINGS.has(b.type))return false;
  const state=()=>{const e=S.resolve(c,b);return D[e.type]?.unit?JSON.stringify(S.profile(c,e)):S.description(c,e);};
  const before=state(),level=b.level;b.level++;let after;try{after=state();}finally{b.level=level;}
  return before!==after&&Object.values(S.price(c,b)).every(Number.isFinite);
 };
 S.upgrade=(c,id,free=false)=>{
  const b=S.raw(c,id);if(!S.canUpgrade(c,b))return false;const p=S.price(c,b),value=coins(upgradePrice(b.type,b.level));
  if(!Number.isFinite(value)||!free&&!S.pay(c,p,true))return false;
  b.credit=(b.credit||0)+value;b.level++;R.matchStatistics.of(c).buildingUpgrades++;
  if(!free){
   const refund=c.race==='orc'&&Math.random()<Math.min(.6,.12*R.countNormal(c,'orc_refund'));
   if(refund)for(const k of R.RES)c.resources[k]+=p[k]||0;
   else for(const k of R.RES)b.paid[k]=(b.paid[k]||0)+(p[k]||0);
   S.onPaidUpgrade?.(c,b);
  }
  S.recompute(c);return true;
 };
 S.levelPick=(c,uid,id)=>{const o=c.seven.pending,b=S.raw(c,id);if(!o||!['building','level'].includes(o.kind)||o.uid!==uid||!b||b.type!==o.id||!S.upgrade(c,id,true))return false;S.onPaidUpgrade?.(c,b);S.completePick(c,o);return true;};
 S.merge=(c,from,to)=>{const a=S.raw(c,from),b=S.raw(c,to);if(!a||!b||a===b||a.type!==b.type)return false;const credit=(a.credit||levelValue(a.type,a.level))+(b.credit||levelValue(b.type,b.level));b.level=mergedLevel(b.type,credit);b.credit=credit;for(const k of R.RES)b.paid[k]=(b.paid[k]||0)+(a.paid[k]||0);if(!b.seal)b.seal=a.seal;b.progress=Math.min(a.progress||0,b.progress||0);c.seven.slots[c.seven.slots.indexOf(a.id)]=null;c.buildings=c.buildings.filter(x=>x.id!==a.id);S.recompute(c);return true;};
 S.hqPrice=(c,key)=>{
  if(!HQ_PRICES[key]||c.race==='undead'&&['stone','food'].includes(key))return null;
  const p=Object.fromEntries(Object.entries(HQ_PRICES[key]).map(([k,n])=>[k,n?Math.ceil(n*PRICE_GROWTH**Math.max(0,(c.seven.hq[key]||1)-1)):0])),discount=1-Math.min(.5,.1*R.countNormal(c,'building_discount'));
  if(c.race==='undead')return R.C(Math.ceil((key==='wood'?55*PRICE_GROWTH**(c.seven.hq.wood-1):p.wood+p.stone)*discount));
  return Object.fromEntries(Object.entries(p).map(([k,n])=>[k,n?Math.max(1,Math.ceil(n*discount)):0]));
 };
 S.canUpgradeHq=(c,key)=>{const price=S.hqPrice(c,key);return !!price&&Object.values(price).every(Number.isFinite)&&!(key==='army'&&c.armyCap>=750||key==='garrison'&&c.garrisonCap>=750);};
 S.upgradeHq=(c,key)=>{if(!S.canUpgradeHq(c,key)||!S.pay(c,S.hqPrice(c,key),true))return false;c.seven.hq[key]=(c.seven.hq[key]||1)+1;R.matchStatistics.of(c).buildingUpgrades++;S.recompute(c);return true;};
 S.reset=(c,race=c.race||'human')=>{delete c.seven;R.roadResetCity(c,race);c.seven=defaultSevenCity();c.buildings=c.buildings.filter(b=>b.type==='keep');c.terrain=Array(100).fill(null);c.resources=race==='undead'?R.C(280):race==='human'?R.C(110,20,10):R.C(90,20,10);c.bans=5;c.gateMode='auto';c.unlocked=new Set(['keep']);starterBuildings(race).forEach((type,index)=>S.insert(c,type,index));S.recompute(c,false);};
 installSlotProduction(R,S);
 installSlotChoices(R,S);
 installSlotSupportEffects(R,S);
 installSlotCopy(R,S);
 S.command=(c,a)=>{
  if(!owned(c)||!a||typeof a!=='object'||R.state.ended)return false;
  if(c.seven.pending&&!['place','level-pick','seal','cancel','gate','speed','pause','training'].includes(a.type))return false;
  let ok=false;
  switch(a.type){
   case'cancel':ok=S.cancelPending(c);break;case'place':ok=S.place(c,a.id,a.index,!!a.replace);break;case'level-pick':ok=S.levelPick(c,a.uid,a.id);break;
   case'ban':ok=S.ban(c,a.uid,a.serial);break;case'skip':ok=S.skip(c,a.serial);break;case'upgrade':ok=S.upgrade(c,a.id);break;case'hq':ok=S.upgradeHq(c,a.key);break;
   case'remove':ok=S.remove(c,a.id);break;case'move':ok=S.move(c,a.id,a.index);break;case'merge':ok=S.merge(c,a.id,a.target);break;case'seal':ok=S.applySeal(c,a.id,a.token);break;
   case'pick':ok=S.take(c,a.uid,a.serial);break;case'lock':ok=S.lock(c,a.uid,a.serial);break;case'reroll':ok=S.reroll(c);break;
   case'training':{const b=S.raw(c,a.id);if(b?.type==='und_graveyard'&&b.seal?.branch==='elite_skeletons'&&['melee','archer'].includes(a.mode)){b.undTraining=a.mode;ok=true;}break;}
   case'portal':ok=S.togglePortal(c);break;
   case'gate':if(['open','closed','auto'].includes(a.mode)){c.gateMode=a.mode;if(a.mode==='open')R.openWave(c);ok=true;}break;
   case'speed':if([1,2,3,4].includes(a.value)){R.state.speed=a.value;ok=true;}break;
   case'pause':R.state.running=!R.state.running;R.$('#pauseBtn').classList.toggle('on',!R.state.running);R.$('#pauseBtn').textContent=R.state.running?'Ⅱ':'▶';ok=true;break;
  }
  if(ok){S.refreshSealOffers(c);S.notice='';S.changed();return true;}return false;
 };
 return S;
}
