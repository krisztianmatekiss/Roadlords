import {SEVEN_BUILDINGS as D,GENERAL_SEALS,SLOT_COUNT,STARTING_BUILDINGS,defaultSevenCity,upgradePrice,levelValue,mergedLevel,levelScale,coins} from './data.js';
import {trainingSpeedBonus} from '../data/human-upgrade-balance.js';

export function installSevenEngine(R,S){
 for(const [id,d]of Object.entries(D))if(!R.BUILDINGS[id])R.BUILDINGS[id]={...d,race:'human',category:d.unit?'military':d.economy?'economy':'support',shape:[[0,0]],description:''};
 const owned=c=>!!c?.seven,def=b=>D[b.type],slot=(c,id)=>c.buildings.find(b=>b.id===id&&b.type!=='keep');
 const context=(c,e,fn)=>{const prev=S.context;S.context={c,e};try{return fn();}finally{S.context=prev;}};
 S.neighbors=(c,b)=>{const i=c.seven.slots.indexOf(b.id);return i<0?[]:[c.seven.slots[i-1],c.seven.slots[i+1]].filter(Boolean).map(id=>slot(c,id)).filter(Boolean);};
 S.affects=(c,a,b)=>a.seal?.id==='global'||S.neighbors(c,a).some(x=>x.id===b.id);
 S.power=(c,b)=>{const own=b.seal?.id==='double'?2:1;if(b.type==='townhall')return own;let bonus=0;for(const h of c.buildings)if(h.type==='townhall'&&S.affects(c,h,b))bonus+=(1+.1*(h.level-1))*(h.seal?.id==='double'?2:1);return own*(1+bonus);};
 S.support=(c,b,type)=>c.buildings.filter(a=>a.type===type&&S.affects(c,a,b));
 const sum=(c,type,fn)=>c.buildings.filter(b=>b.type===type).reduce((n,b)=>n+fn(b)*S.power(c,b),0);
 S.discount=(c,b)=>Math.max(.15,S.support(c,b,'builders').reduce((m,a)=>m*Math.max(.2,1-(.2+.008*(a.level-1))*S.power(c,a)),1))*Math.max(.3,1-Math.min(.5,.1*R.countNormal(c,'building_discount')));
 S.price=(c,b)=>{const p=upgradePrice(b.type,b.level);return Object.fromEntries(Object.entries(p).map(([k,v])=>[k,v?Math.max(1,Math.ceil(v*S.discount(c,b))):0]));};
 S.pay=(c,p)=>{if(!p||Object.values(p).some(v=>!Number.isFinite(v)||v<0)||!R.canPay(c,p))return false;for(const k of R.RES)c.resources[k]-=p[k]||0;return true;};
 S.flow=c=>{const gain={wood:3*levelScale(c.seven.hq.production),stone:2*levelScale(c.seven.hq.production),food:3*levelScale(c.seven.hq.production)},use={wood:0,stone:0,food:0};for(const b of c.buildings)if(def(b)?.economy)gain[def(b).economy]+=levelScale(b.level);const mult=1+.1*R.countNormal(c,'production')+sum(c,'guildhouse',b=>.5+.05*(b.level-1));for(const k of R.RES)gain[k]*=mult*(R.hasLeg(c,'full_garrison_economy')&&R.reserveCount(c)>=c.garrisonCap?2:1);for(const b of c.buildings)if(def(b)?.unit){const p=S.profile(c,b);for(const k of R.RES)use[k]+=(p.cost[k]||0)*p.paid/p.time;}return{gain,use};};
 S.recompute=(c,preserve=true)=>{const hp=c.maxHp||20000,ratio=preserve?Math.max(0,c.hp)/hp:1;const l=c.seven.hq;const keep=c.buildings.find(b=>b.type==='keep');if(keep)keep.level=1+Object.values(l).reduce((n,v)=>n+v-1,0);c.maxHp=20000+2000*((l.walls||1)-1);c.hp=Math.min(c.maxHp,c.maxHp*ratio);c.armyCap=Math.min(750,60+10*(l.army-1)+sum(c,'house',b=>10+3*(b.level-1)));c.garrisonCap=Math.min(750,(25+5*(l.garrison-1)+sum(c,'guardhouse',b=>10+3*(b.level-1))+10*R.countNormal(c,'gate_discipline'))*(R.hasLeg(c,'large_garrison')?2:1));const cap=350+100*(l.storage-1)+sum(c,'warehouse',b=>150+30*(b.level-1));c.caps=R.C(cap,cap,cap);for(const k of R.RES)c.resources[k]=Math.min(c.caps[k],Math.max(0,c.resources[k]||0));c.levels={keep:1};for(const b of c.buildings)c.levels[b.type]=1;};
 const recompute=R.recomputeCity;R.recomputeCity=(c,...a)=>owned(c)?S.recompute(c,...a):recompute(c,...a);
 const adjacent=R.adjacentBuildings;R.adjacentBuildings=(c,b)=>owned(c)?S.neighbors(c,b):adjacent(c,b);
 const hall=R.townhallPower;R.townhallPower=(c,b)=>owned(c)?b?S.power(c,b):1:hall(c,b);
 const hasBranch=R.hasBranch,branch=R.branchOf;
 const source=c=>S.context?.c===c?S.context.e:R.sevenBattleActor?.side===R.sideForCity(c)?R.sevenBattleActor:null;
 R.hasBranch=(c,type,id)=>{if(!owned(c))return hasBranch(c,type,id);const e=source(c);return e?((e.sevenSourceType||e.type)===type&&(e.sevenSeal||e.seal)?.branch===id):c.buildings.some(b=>b.type===type&&b.seal?.branch===id);};
 R.branchOf=(c,type)=>owned(c)?(source(c)?.sevenSeal||source(c)?.seal)?.branch||null:branch(c,type);
 for(const name of ['statsFor','makeEntry','releaseUnit']){const fn=R[name];R[name]=(c,e,...args)=>context(c,typeof e==='string'?args[0]||{}:e,()=>fn(c,e,...args));}
 const permanent=R.permanentUnitData;R.permanentUnitData=e=>({...permanent(e),...Object.fromEntries(['sevenSeal','sevenSourceType','sevenDamage','sevenInterval'].filter(k=>k in e).map(k=>[k,e[k]]))});
 const stats=R.statsFor;R.statsFor=(c,e)=>{const st=stats(c,e);if(owned(c)){st.dmg*=e.sevenDamage||1;st.buildingDamage*=e.sevenDamage||1;st.cooldown*=e.sevenInterval||1;}return st;};
 for(const name of ['roadRealAttack','roadRealStructure','applyDirectHit','roadQueueAttack','effectiveMoveSpeed','unitPassesEnemies','spearBastion','priestAction','humanUnitAction','humanBeforeCombat','orcBeforeCombat13','roadDrawUnit'])if(typeof R[name]==='function'){const fn=R[name];R[name]=(u,...a)=>u?.side?context(R.cityForSide(u.side),u,()=>fn(u,...a)):fn(u,...a);}
 const damage=R.damageUnit;R.damageUnit=(u,...a)=>u?.side?context(R.cityForSide(u.side),u,()=>damage(u,...a)):damage(u,...a);
 const key=R.effectiveUnitKey;R.effectiveUnitKey=(c,b)=>owned(c)?D[b.type]?.unit||null:key(c,b);
 const unique=R.isUniqueBuilding;R.isUniqueBuilding=(c,t)=>owned(c)?t==='keep':unique(c,t);
 const time=R.trainingTime;R.trainingTime=(c,b)=>owned(c)?S.profile(c,b).time:time(c,b);
 const gate=R.gateReleaseRate;R.gateReleaseRate=c=>owned(c)?8*(1+.1*R.countNormal(c,'gate_discipline'))*(R.hasLeg(c,'large_garrison')?2:1):gate(c);
 const armor=R.applyArmorSmithEntry,tavern=R.applyTavernOriginBuff;R.applyArmorSmithEntry=(c,b,e)=>owned(c)?e:armor(c,b,e);R.applyTavernOriginBuff=(c,b,e)=>owned(c)?e:tavern(c,b,e);
 const eligibility=R.upgradeCatalog.requirements.allowed;
 R.upgradeCatalog.requirements.allowed=(c,o)=>{if(!owned(c))return eligibility(c,o);const t=R.upgradeCatalog.requirements.targets(o.id);return !t.units.length&&!t.buildings.length||c.buildings.some(b=>t.buildings.includes(b.type)||t.units.includes(D[b.type]?.unit));};
 S.profile=(c,b)=>{const unit=D[b.type].unit,seal=b.seal||{};let time=(R.UNITS[unit].train||20)/levelScale(b.level)/(1+trainingSpeedBonus(R.countNormal(c,'spawn_speed'))),batch=1,paid=1;if(unit==='swordsman'&&R.hasLeg(c,'swordsman_triple')){batch=3;paid=2;time*=2;}if(seal.id==='haste')time/=2;if(seal.id==='elite'||seal.branch==='elite_swordsmen')time*=2;if(seal.id==='batch'){const add=D[b.type].legendary?1:2;batch+=add;paid+=add;}return{unit,time:Math.max(.25,time),batch,paid,cost:R.unitCost(c,unit)};};
 S.gymProfile=(c,b)=>{const neighbors=(b.seal?.id==='global'?c.buildings:S.neighbors(c,b)).filter(a=>D[a.type]?.unit),same=neighbors.length===2&&neighbors[0].type===neighbors[1].type;return{neighbors,time:Math.max(.25,40/levelScale(b.level)/S.power(c,b)/(same?2:1))};};
 S.entry=(c,b,key=D[b.type]?.unit)=>{const damage=1+S.support(c,b,'tavern').reduce((n,a)=>n+(.3+.03*(a.level-1))*S.power(c,a),0),interval=1+S.support(c,b,'tavern').reduce((n,a)=>n+(.1+.01*(a.level-1))*S.power(c,a),0),shield=S.support(c,b,'armorsmith').reduce((n,a)=>n+(.3+.03*(a.level-1))*S.power(c,a),0);const e=R.makeEntry(c,key,{producerMade:true,sevenSourceType:b.type,sevenSeal:b.seal?{...b.seal}:null,sevenDamage:damage,sevenInterval:interval,shieldPct:shield});if(b.seal?.id==='elite'||b.seal?.branch==='elite_swordsmen')e.veteran=true;return e;};
 S.room=c=>R.reserveCount(c)<c.garrisonCap&&R.battlePopulation(c)+c.releaseQueue.length<750;
 S.emit=(c,b,count=1)=>{let made=0;for(let i=0;i<count&&S.room(c);i++){c.garrison.push(S.entry(c,b));made++;}return made;};
 S.insert=(c,type,index)=>{
  const b={id:'s7-'+c.seven.serial++,type,level:1,row:0,col:index,rotation:0,progress:0,credit:0,paid:R.C(),seal:null};
  c.buildings.push(b);c.seven.slots[index]=b.id;c.unlocked.add(type);return b;
 };
 // A chosen card remains an unresolved choice until its target is committed.
 S.place=(c,uid,index,replace=false)=>{
  const x=c.seven,o=x.pending;
  if(!o||o.kind!=='building'||o.uid!==uid||!D[o.id]||!Number.isInteger(index)||index<0||index>=SLOT_COUNT)return false;
  const old=slot(c,x.slots[index]);if(old&&!replace)return false;
  if(old)S.remove(c,old.id);
  S.insert(c,o.id,index);S.recompute(c);S.completePick(c,o);return true;
 };
 S.remove=(c,id)=>{const b=slot(c,id);if(!b)return false;for(const k of R.RES)c.resources[k]=Math.min(c.caps[k],c.resources[k]+Math.floor((b.paid?.[k]||0)*.65));c.seven.slots[c.seven.slots.indexOf(id)]=null;c.buildings=c.buildings.filter(x=>x.id!==id);S.recompute(c);return true;};
 S.move=(c,id,to)=>{const from=c.seven.slots.indexOf(id);if(from<0||!Number.isInteger(to)||to<0||to>=SLOT_COUNT)return false;[c.seven.slots[from],c.seven.slots[to]]=[c.seven.slots[to],id];c.seven.slots.forEach((key,col)=>{const b=slot(c,key);if(b)b.col=col;});S.recompute(c);return true;};
 S.upgrade=(c,id,free=false)=>{const b=slot(c,id);if(!b)return false;const p=S.price(c,b),value=coins(upgradePrice(b.type,b.level));if(!Number.isFinite(value)||!free&&!S.pay(c,p))return false;b.credit=(b.credit||0)+value;b.level++;if(!free){for(const k of R.RES)b.paid[k]=(b.paid[k]||0)+p[k];}S.recompute(c);return true;};
 S.levelPick=(c,uid,id)=>{
  const o=c.seven.pending,b=slot(c,id);
  if(o?.kind!=='building'||o.uid!==uid||!b||b.type!==o.id||!S.upgrade(c,id,true))return false;
  S.completePick(c,o);return true;
 };
 S.merge=(c,from,to)=>{const a=slot(c,from),b=slot(c,to);if(!a||!b||a===b||a.type!==b.type)return false;const credit=(a.credit||levelValue(a.type,a.level))+(b.credit||levelValue(b.type,b.level));b.level=mergedLevel(b.type,credit);b.credit=credit;for(const k of R.RES)b.paid[k]=(b.paid[k]||0)+(a.paid[k]||0);if(!b.seal)b.seal=a.seal;b.progress=Math.min(a.progress||0,b.progress||0);c.seven.slots[c.seven.slots.indexOf(a.id)]=null;c.buildings=c.buildings.filter(x=>x.id!==a.id);S.recompute(c);return true;};
 S.hqPrice=(c,key)=>Object.fromEntries(Object.entries(upgradePrice('keep',c.seven.hq[key]||1)).map(([k,v])=>[k,v?Math.max(1,Math.ceil(v*(1-Math.min(.5,.1*R.countNormal(c,'building_discount'))))):0]));
 S.upgradeHq=(c,key)=>{if(!['production','storage','army','garrison','walls'].includes(key)||!S.pay(c,S.hqPrice(c,key)))return false;c.seven.hq[key]=(c.seven.hq[key]||1)+1;S.recompute(c);return true;};
 S.sealAllowed=(c,b,s)=>{if(!b)return false;if(s.target)return s.target===b.type;if(s.military)return !!D[b.type]?.unit;return s.supports?.includes(b.type);};
 S.applySeal=(c,id,uid)=>{
  const b=slot(c,id),s=c.seven.pending;
  if(!s||s.kind!=='seal'||s.uid!==uid||!S.sealAllowed(c,b,s))return false;
  b.seal={...s};b.progress=0;S.recompute(c);S.completePick(c,s);return true;
 };
 const rejected=new Set(['mage_proliferation','double_choice','wide_choice','instant_l3','high_keep','royal_district','capital_studies','campaign_feast','supply_hub','armor_extended_range','house_militia','tavern_chain','factory_network','chain_spawn','mobilization','no_food','magic_order']);
 S.pools=c=>{const buildings=Object.keys(D).map(id=>({id,kind:'building',name:D[id].name,description:S.description(c,{type:id,level:1,id:'preview'}),icon:D[id].icon,rarity:D[id].legendary?'legendary':'building'}));const normals=[];for(const r of ['common','uncommon','rare'])for(const o of R.normalRarityPool(c,r))if(!c.banned.has(o.id)&&!rejected.has(o.id)&&!['production_army'].includes(o.id)&&!(o.id==='priest_dmg'&&R.hasLeg(c,'sacred_vow')))normals.push({...o,kind:'normal',...(o.id==='building_discount'?{description:`Az épületfejlesztések ${10*R.normalOptionPower(o)}%-kal olcsóbbak, legfeljebb 50%-kal.`}:{})});const armyLegends=new Set(['melee_doctrine','siege_doctrine','regen','momentum','specialization','tower_salvo','tower_rebuild','last_line','holy_retribution','double_assault','mono_veteran','glass_cannon','large_garrison','road_rush','combined_assault','full_garrison_economy','overproduction']);const legends=R.eligibleLegendary(c).filter(o=>!rejected.has(o.id)&&(R.upgradeCatalog.requirements.targets(o.id).units.length||armyLegends.has(o.id))).map(o=>({...o,kind:'legendary',rarity:'legendary'}));const seals=GENERAL_SEALS.filter(s=>c.buildings.some(b=>S.sealAllowed(c,b,s))).map(s=>({...s,kind:'seal',rarity:'seal'}));for(const b of c.buildings)if(D[b.type]?.unit)for(const d of R.V4_BRANCHES[b.type]||[]){if(d.id==='elite_swordsmen')continue;const id=b.type+':'+d.id;if(!seals.some(s=>s.id===id))seals.push({id,target:b.type,branch:d.id,name:d.name,description:d.description,icon:d.icon||'✦',kind:'seal',rarity:'seal'});}return{buildings,normals,legends,seals};};
 S.offerKey=o=>o.kind+':'+o.id+':'+(o.rarity||'');
 S.roll=(c,avoid=[])=>{
  if(c.seven.pending)return false;
  const x=c.seven,p=S.pools(c),selected=[],seen=new Set(),identity=o=>o.kind+':'+o.id;
  const buildings=p.buildings.filter(o=>!D[o.id].legendary),upgrades=[...p.normals,...p.seals];
  x.offerSerial++;
  if(x.locked){selected.push({...x.locked});seen.add(identity(x.locked));}
  const choose=pool=>{
   let list=pool.filter(o=>!seen.has(identity(o))),fresh=list.filter(o=>!avoid.includes(identity(o)));
   if(fresh.length)list=fresh;
   if(!list.length)return false;
   const o={...list[Math.floor(Math.random()*list.length)]};selected.push(o);seen.add(identity(o));return true;
  };
  const chance=Math.min(.35,.05*(1+sum(c,'seven_brothel',b=>1+.05*(b.level-1))));
  const wantLegend=x.legendaryDrought>=19||Math.random()<chance;
  let legend=selected.some(o=>o.rarity==='legendary');
  while(selected.length<4){
   const buildingCount=selected.filter(o=>o.kind==='building').length;
   let pool;
   if(x.picks===0&&!selected.length)pool=buildings.filter(o=>D[o.id].unit);
   else if(wantLegend&&!legend){pool=[...p.legends,...p.buildings.filter(o=>D[o.id].legendary)];}
   else if(selected.length===3&&buildingCount===0)pool=buildings;
   else if(buildingCount>=2)pool=upgrades;
   else{
    const draw=Math.random();pool=draw<.32?buildings:draw<.5?p.seals:p.normals;
    if(pool===p.normals){const draw=Math.random(),rarity=draw<.7?'common':draw<.95?'uncommon':'rare';pool=p.normals.filter(o=>o.rarity===rarity);}
   }
   if(!choose(pool)&&!choose(upgrades)&&!(buildingCount<2&&choose(buildings)))break;
   legend=selected.some(o=>o.rarity==='legendary');
  }
  x.legendaryDrought=legend?0:x.legendaryDrought+1;x.taken=0;
  x.offers=selected.map(o=>({...o,uid:S.offerKey(o)}));
 };
 S.grant=c=>{if(c.seven.offers.length)c.seven.picksDue++;else S.roll(c);};
 S.completePick=(c,o)=>{
  const x=c.seven;x.pending=null;
  if(o.kind==='normal'||o.kind==='legendary')R.applyChoice(c,o);
  x.picks++;x.taken=(x.taken||0)+1;
  if(x.locked&&S.offerKey(x.locked)===S.offerKey(o))x.locked=null;
  const double=x.starters===0&&x.taken===1&&Math.random()<Math.min(.8,sum(c,'seven_chancery',b=>.1+.01*(b.level-1)));
  if(x.starters>0)x.starters--;
  if(x.starters>0){S.roll(c);return true;}
  if(double&&x.offers.length>1){x.offers=x.offers.filter(a=>a.uid!==o.uid);x.offerSerial++;return true;}
  x.offers=[];if(x.picksDue>0){x.picksDue--;S.roll(c);}return true;
 };
 S.take=(c,uid,serial)=>{
  const x=c.seven;if(x.pending||serial!==x.offerSerial)return false;
  const o=x.offers.find(o=>o.uid===uid);if(!o)return false;
  if(o.kind==='building'||o.kind==='seal'){x.pending={...o};return true;}
  return S.completePick(c,o);
 };
 S.cancelPending=c=>{if(!c.seven.pending)return false;c.seven.pending=null;return true;};
 S.lock=(c,uid,serial)=>{if(c.seven.pending||serial!==c.seven.offerSerial)return false;const o=c.seven.offers.find(a=>a.uid===uid);if(!o)return false;c.seven.locked=c.seven.locked&&S.offerKey(c.seven.locked)===S.offerKey(o)?null:{...o};return true;};
 S.reroll=c=>{if(c.seven.pending||!c.seven.offers.length||c.seven.rerolls<1)return false;c.seven.rerolls--;const drought=c.seven.legendaryDrought,taken=c.seven.taken;S.roll(c,c.seven.offers.map(o=>o.kind+':'+o.id));c.seven.legendaryDrought=drought;c.seven.taken=taken;return true;};
 S.ban=(c,uid,serial)=>{
  const x=c.seven,o=x.offers.find(o=>o.uid===uid);
  if(x.pending||serial!==x.offerSerial||!o||o.kind!=='normal'||c.bans<1)return false;
  c.bans--;c.banned.add(o.id);if(x.locked?.id===o.id)x.locked=null;
  const used=x.offers.filter(a=>a!==o).map(a=>a.kind+':'+a.id);
  const pool=S.pools(c).normals.filter(a=>!used.includes(a.kind+':'+a.id));
  const same=pool.filter(a=>a.rarity===o.rarity),list=same.length?same:pool;
  const replacement=list.length?list[Math.floor(Math.random()*list.length)]:null;
  x.offers=x.offers.flatMap(a=>a===o?replacement?[{...replacement,uid:S.offerKey(replacement)}]:[]:[a]);x.offerSerial++;return true;
 };
 S.skip=(c,serial)=>{
  const x=c.seven;if(x.pending||!x.offers.length||serial!==x.offerSerial)return false;
  x.picks++;x.offers=[];x.taken=0;if(x.picksDue>0){x.picksDue--;S.roll(c);}return true;
 };
 S.reset=c=>{R.roadResetCity(c,'human');c.seven=defaultSevenCity();c.seven.hq.walls=1;c.buildings=c.buildings.filter(b=>b.type==='keep');c.terrain=Array(100).fill(null);c.resources=R.C(230,180,140);c.gateMode='auto';c.unlocked=new Set(['keep']);STARTING_BUILDINGS.forEach((type,index)=>S.insert(c,type,index));S.recompute(c,false);};
 S.stepCity=(c,dt)=>{const x=c.seven,flow=S.flow(c);let produced=0;for(const k of R.RES){const n=Math.min(Math.max(0,c.caps[k]-c.resources[k]),flow.gain[k]*dt);c.resources[k]+=n;produced+=n;if(R.hasLeg(c,'overproduction'))c.overflowProgress=(c.overflowProgress||0)+Math.max(0,flow.gain[k]*dt-n);}if((c.overflowProgress||0)>=500){const count=Math.floor(c.overflowProgress/500);c.overflowProgress-=500*count;R.onOverflowStack(c,count);}x.produced+=produced;const merchantPower=sum(c,'seven_merchant',b=>levelScale(b.level));if(merchantPower>0)x.merchantProgress+=produced;const threshold=merchantPower>0?10000/merchantPower:Infinity;if(Number.isFinite(threshold)&&x.merchantProgress>=threshold){x.merchantProgress-=threshold;S.grant(c);}for(const b of c.buildings){if(D[b.type]?.unit){const p=S.profile(c,b);if(!S.room(c))continue;b.progress=Math.min(p.time,(b.progress||0)+dt);if(b.progress>=p.time){const cost=Object.fromEntries(R.RES.map(k=>[k,(p.cost[k]||0)*p.paid]));if(c.garrisonCap-R.reserveCount(c)>=p.batch&&S.pay(c,cost)){S.emit(c,b,p.batch);b.progress=0;}}}else if(b.type==='seven_gym'){const {neighbors,time:t}=S.gymProfile(c,b);if(!neighbors.length||!S.room(c))continue;b.progress=(b.progress||0)+dt;if(b.progress>=t){b.progress%=t;S.emit(c,neighbors[Math.floor(Math.random()*neighbors.length)]);}}else if(b.type==='library'){const t=Math.max(2,60/(1+.08*(b.level-1)));b.progress=(b.progress||0)+dt;if(b.progress>=t){b.progress%=t;x.rerolls+=S.power(c,b);}}else if(b.type==='mastersguild'){const t=Math.max(5,180/(1+.08*(b.level-1)));b.progress=(b.progress||0)+dt;if(b.progress>=t){b.progress%=t;const targets=c.buildings.filter(a=>a.type!=='keep'&&a.type!=='mastersguild');for(let i=0;i<Math.floor(S.power(c,b))&&targets.length;i++)S.upgrade(c,targets[Math.floor(Math.random()*targets.length)].id,true);}}}x.nextPick-=dt;if(x.nextPick<=0){x.timedPicks++;x.nextPick=35*1.035**Math.min(40,x.timedPicks);S.grant(c);}};
 const preview=R.upgradeCopyPreview;
 R.upgradeCopyPreview=(c,o)=>{
  const p=preview(c,o);if(!owned(c)||o.id!=='building_discount')return p;
  return {...p,description:`Az épületfejlesztések ${10*R.normalOptionPower(o)}%-kal olcsóbbak, legfeljebb 50%-kal.`,rows:p.rows.map(row=>({...row,label:'Fejlesztési költség'}))};
 };
 S.description=(c,b)=>{const n=Math.max(0,b.level-1),d=D[b.type],fmt=v=>Math.round(v*10)/10;if(d?.unit)return `${R.UNITS[d.unit].name} képzése · ${fmt((R.UNITS[d.unit].train||20)/levelScale(b.level))} mp.`;if(d?.economy)return `+${fmt(levelScale(b.level))} ${d.economy==='wood'?'fa':d.economy==='stone'?'kő':'élelem'}/mp.`;return({warehouse:`+${150+30*n} tároló minden nyersanyaghoz.`,house:`+${10+3*n} sereghely.`,guardhouse:`+${10+3*n} helyőrségi férőhely.`,armorsmith:`Szomszédos termelők: ${30+3*n}% életerőnyi kezdőpajzs.`,tavern:`Szomszédos termelők: +${30+3*n}% sebzés, +${10+n}% támadásköz.`,townhall:`Szomszédos támogatók hatása +${100+10*n}%.`,seven_brothel:`Legendásesély +${100+5*n}%.`,library:`${Math.ceil(60/(1+.08*n))} mp-enként +1 újrasorsolás.`,mastersguild:`${Math.ceil(180/(1+.08*n))} mp-enként ingyenes szint egy másik épületnek.`,seven_gym:`${fmt(40/levelScale(b.level))} mp-enként ingyen kiképez 1 egységet az egyik mellette álló katonai épületből. Két azonos katonai szomszéddal: ${fmt(20/levelScale(b.level))} mp.`,seven_chancery:`${Math.min(80,10+n)}% esély két lap elvitelére.`,guildhouse:`+${50+5*n}% nyersanyagtermelés.`,seven_merchant:`${Math.round(10000/levelScale(b.level))} megtermelt nyersanyag után egy választás.`,builders:`Szomszédos épületek fejlesztése ${Math.min(80,20+.8*n)}%-kal olcsóbb.`})[b.type]||'';};
 S.command=(c,a)=>{if(!c?.seven||!a||typeof a!=='object'||R.state.ended)return false;if(c.seven.pending&&!['place','level-pick','seal','cancel','gate','speed','pause'].includes(a.type))return false;let ok=false;switch(a.type){case'cancel':ok=S.cancelPending(c);break;case'place':ok=S.place(c,a.id,a.index,!!a.replace);break;case'level-pick':ok=S.levelPick(c,a.uid,a.id);break;case'ban':ok=S.ban(c,a.uid,a.serial);break;case'skip':ok=S.skip(c,a.serial);break;case'upgrade':ok=S.upgrade(c,a.id);break;case'hq':ok=S.upgradeHq(c,a.key);break;case'remove':ok=S.remove(c,a.id);break;case'move':ok=S.move(c,a.id,a.index);break;case'merge':ok=S.merge(c,a.id,a.target);break;case'seal':ok=S.applySeal(c,a.id,a.token);break;case'pick':ok=S.take(c,a.uid,a.serial);break;case'lock':ok=S.lock(c,a.uid,a.serial);break;case'reroll':ok=S.reroll(c);break;case'gate':if(['open','closed','auto'].includes(a.mode)){c.gateMode=a.mode;if(a.mode==='open')R.openWave(c);ok=true;}break;case'speed':if([1,2,3,4].includes(a.value)){R.state.speed=a.value;ok=true;}break;case'pause':R.state.running=!R.state.running;R.$('#pauseBtn').classList.toggle('on',!R.state.running);R.$('#pauseBtn').textContent=R.state.running?'Ⅱ':'▶';ok=true;break;}if(ok){S.notice='';S.changed();return true;}return false;};
 return S;
}
