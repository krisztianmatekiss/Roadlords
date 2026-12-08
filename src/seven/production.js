import {ECONOMY_OUTPUT} from './economy-reference.js';
import {SEVEN_BUILDINGS as D,levelScale,capacityScale,SLOT_BALANCE as B} from './data.js';
import {trainingSpeedBonus} from '../data/human-upgrade-balance.js';

export function installSlotProduction(R,S){
 const value=(c,b,effect,fn)=>S.support(c,b,effect).reduce((n,a)=>n+fn(a)*S.power(c,a),0);
 S.overseerProfile=(c,b)=>{
  const speed=Math.max(0,...S.support(c,b,'overseer').map(a=>(B.overseerBase+B.overseerGrowth*(a.level-1))*S.power(c,a)));
  return {speed,hp:speed?B.birthHp:1};
 };
 S.profile=(c,b)=>S.contextFor(c,b,()=>{
  let unit=D[b.type].unit;
  if(b.type==='und_graveyard'&&b.seal?.branch==='elite_skeletons'&&b.undTraining==='archer')unit='und_skeleton_archer';
  const seal=b.seal||{},haste=S.overseerProfile(c,b),bonus=1+trainingSpeedBonus(R.countNormal(c,'spawn_speed'))+(c.race==='undead'&&R.hasLeg(c,'gen_military_speed')?.25:0)+(c.race==='orc'&&R.hasLeg(c,'orc_revenge')?.2*R.towers.filter(t=>t.side===R.sideForCity(c)&&!t.alive).length:0);
  let time=(R.UNITS[unit].train||20)/capacityScale(b.level)/bonus/(1+haste.speed),batch=1,paid=1;
  if(unit==='swordsman'&&R.hasLeg(c,'swordsman_triple')){batch=3;paid=2;time*=2;}
  if(seal.id==='haste')time/=2;
  if(seal.id==='elite'||seal.branch==='elite_swordsmen')time*=2;
  if(seal.id==='batch'){const add=D[b.type].legendary?1:2;batch+=add;paid+=add;}
  if(unit==='und_skeleton'&&seal.branch==='double_summon')batch*=2;
  return {unit,time:Math.max(.5,time),batch,paid,cost:R.unitCost(c,unit)};
 });
 const effective=R.effectiveUnitKey;R.effectiveUnitKey=(c,b)=>c.seven&&D[b.type]?.unit?S.profile(c,b).unit:effective(c,b);
 const time=R.trainingTime;R.trainingTime=(c,b)=>c.seven&&D[b.type]?.unit?S.profile(c,b).time:time(c,b);
 S.gymProfile=(c,b)=>{const neighbors=(b.seal?.id==='global'?S.active(c):S.neighbors(c,b)).filter(a=>D[a.type]?.unit),same=neighbors.length===2&&neighbors[0].type===neighbors[1].type;return {neighbors,time:Math.max(.5,40/levelScale(b.level)/S.power(c,b)/(same?2:1))};};
 S.supportPeriod=b=>b.type==='library'?Math.max(2,60/(1+.08*(b.level-1))):b.type==='mastersguild'?Math.max(5,180/(1+.08*(b.level-1))):0;
 S.entry=(c,b,key=S.profile(c,b).unit,{produced=true}={})=>S.contextFor(c,b,()=>{
  const damage=1+value(c,b,'tavern',a=>.3+.03*(a.level-1)),interval=1/(1-Math.min(.9,value(c,b,'tavern',a=>.1+.01*(a.level-1))));
  const hp=1+value(c,b,'fortitude',a=>B.fortitudeHp*levelScale(a.level)),penalty=Math.max(.1,1-value(c,b,'fortitude',()=>B.fortitudeDamage));
  const drum=value(c,b,'war_drums',a=>B.drumSpeed+B.drumGrowth*(a.level-1)),shield=value(c,b,'armorsmith',a=>.3+.03*(a.level-1));
  const e=R.makeEntry(c,key,{producerMade:produced,sevenSourceType:b.type,sevenSourceId:b.id,sevenSeal:b.seal?{...b.seal}:null,sevenDamage:damage*penalty,sevenHpMult:hp,sevenInterval:interval/(1+drum),shieldPct:shield,
   sevenPoison:value(c,b,'plague',a=>B.plagueBase+B.plagueGrowth*(a.level-1)),sevenSelfDamage:drum?B.selfDamage:0,
   sevenReturnChance:Math.min(B.rebirthMaximum,value(c,b,'rebirth',a=>B.rebirthBase+B.rebirthGrowth*(a.level-1))),
  });
  e.originBuildingId=b.id;
  if(produced){
   const arena=Math.max(0,...S.support(c,b,'arena').map(a=>(B.arenaBase+B.arenaGrowth*(a.level-1)/(a.level-1+B.arenaScale))*S.power(c,a)));
   if(b.seal?.id==='elite'||b.seal?.branch==='elite_swordsmen'||arena&&Math.random()<arena)e.veteran=true;
   e.sevenBirthHp=S.overseerProfile(c,b).hp;
   e.sevenConvert=value(c,b,'blood_armor',a=>B.bloodArmorBase+B.bloodArmorGrowth*(a.level-1));
  }
  return e;
 });
 const release=R.releaseUnit;R.releaseUnit=(c,e)=>{
  const u=release(c,e);if(!u||!c.seven)return u;
  if(e.sevenBirthHp!=null)u.hp=u.maxHp*e.sevenBirthHp;
  if(e.sevenConvert>0){u.shield=(u.shield||0)+u.maxHp*e.sevenConvert;u.hp=Math.max(1,u.hp-u.maxHp*e.sevenConvert);}
  return u;
 };
 S.hasReserveRoom=c=>R.reserveCount(c)<c.garrisonCap&&R.battlePopulation(c)+c.releaseQueue.length<750;
 S.reserveWeight=(c,b)=>S.contextFor(c,b,()=>R.orcReserveWeight({key:S.profile(c,b).unit,orcTrollWeight:b.seal?.branch==='breeding'?2:4,orcSwarm:b.seal?.branch==='swarm'},c));
 S.productionStatus=(c,b)=>{
  if(!D[b.type]?.unit)return b.inactive?'Bal szomszéd kell':'';
  const p=S.profile(c,b),need=p.batch*S.reserveWeight(c,b),room=c.garrisonCap-R.reserveCount(c);
  if(room<need)return room<=0?'Helyőrség tele':`${Math.ceil(need)} férőhely kell`;
  if(!S.hasReserveRoom(c))return 'Sereglimit';
  if(c.race==='undead'&&c.resources.wood<0)return 'Lélekadósság';
  if((b.progress||0)>=p.time&&!S.canPay(c,Object.fromEntries(R.RES.map(k=>[k,(p.cost[k]||0)*p.paid]))))return 'Kevés nyersanyag';
  if((b.progress||0)>=p.time&&!S.recruitBudgetAllows(c,Object.fromEntries(R.RES.map(k=>[k,(p.cost[k]||0)*p.paid]))))return 'Fejlesztésre gyűjt';
  return '';
 };
 S.recruitBudgetAllows=(c,price)=>R.RES.every(k=>(c.resources[k]||0)-(price[k]||0)+1e-8>=(c.seven.ai?.savings?.[k]||0));
 S.emit=(c,b,count=1)=>{let made=0;for(let i=0;i<count&&S.hasReserveRoom(c);i++){if(c.garrisonCap-R.reserveCount(c)+1e-8<S.reserveWeight(c,b))break;if(!R.queueProduced(c,S.entry(c,b)))break;made++;}return made;};
 S.producerOutput=b=>Object.fromEntries(R.RES.map(k=>[k,(ECONOMY_OUTPUT[b.type]?.[k]||0)*capacityScale(b.level)]));
 S.flow=c=>{
  const scale=capacityScale(c.seven.hq.production),gain=c.race==='undead'?R.C(3*scale):R.C(scale,scale,scale),use=R.C();
  for(const b of S.active(c)){const output=S.producerOutput(b);for(const k of R.RES)gain[k]+=output[k];}
  for(const k of R.RES){
   const bonus=c.race==='orc'?.2*R.countNormal(c,'orc_'+k):c.race==='undead'?.05*R.countNormal(c,'gen_soul_abundance'):.1*R.countNormal(c,'production');
   gain[k]*=(1+bonus+S.sum(c,'guildhouse',b=>.5+.05*(b.level-1)))*(R.hasLeg(c,'full_garrison_economy')&&R.reserveCount(c)>=c.garrisonCap?2:1);
  }
  for(const b of S.active(c))if(D[b.type]?.unit){const p=S.profile(c,b);for(const k of R.RES)use[k]+=(p.cost[k]||0)*p.paid/p.time;}
  return {gain,use};
 };
 S.stepCity=(c,dt)=>{
  const x=c.seven,flow=S.flow(c);let produced=0;
  for(const k of R.RES){const n=Math.min(Math.max(0,c.caps[k]-c.resources[k]),flow.gain[k]*dt);c.resources[k]+=n;produced+=n;if(R.hasLeg(c,'overproduction'))c.overflowProgress=(c.overflowProgress||0)+Math.max(0,flow.gain[k]*dt-n);}
  if((c.overflowProgress||0)>=500){const count=Math.floor(c.overflowProgress/500);c.overflowProgress-=500*count;R.onOverflowStack(c,count);}
  x.produced+=produced;
  if(c._matchStats)for(const k of R.RES)c._matchStats.resourcesProduced[k]=(c._matchStats.resourcesProduced[k]||0)+flow.gain[k]*dt;
  const merchantPower=S.sum(c,'seven_merchant',b=>levelScale(b.level));
  if(merchantPower>0){x.merchantProgress+=produced;const threshold=10000/merchantPower;if(x.merchantProgress>=threshold){x.merchantProgress-=threshold;S.grant(c);}}
  if(c.race==='undead'&&S.active(c).some(b=>S.effect(b)==='bank')){x.bankClock+=dt;if(x.bankClock>=60){x.bankClock%=60;const rate=Math.min(.1,S.sum(c,'bank',b=>.05+.005*(b.level-1)));if(c.resources.wood>0)c.resources.wood=Math.min(c.caps.wood,c.resources.wood*(1+rate));}}
  for(const b of S.active(c)){
   if(D[b.type]?.unit){
    const p=S.profile(c,b);if(!S.hasReserveRoom(c))continue;
    b.progress=Math.min(p.time,(b.progress||0)+dt);
    if(b.progress>=p.time&&c.garrisonCap-R.reserveCount(c)+1e-8>=p.batch*S.reserveWeight(c,b)){
     const price=Object.fromEntries(R.RES.map(k=>[k,(p.cost[k]||0)*p.paid]));
     if(S.recruitBudgetAllows(c,price)&&S.pay(c,price)){S.emit(c,b,p.batch);b.progress=0;if(c.race==='undead'&&R.hasLeg(c,'und_twin_training')&&Math.random()<.3)S.emit(c,b);}
    }
   }else if(S.effect(b)==='seven_gym'){
    const {neighbors,time}=S.gymProfile(c,b);if(!neighbors.length||!S.hasReserveRoom(c))continue;b.progress=(b.progress||0)+dt;if(b.progress>=time){b.progress%=time;S.emit(c,neighbors[Math.floor(Math.random()*neighbors.length)]);}
   }else if(['library','mastersguild'].includes(S.effect(b))){
    const time=S.supportPeriod(b);b.progress=(b.progress||0)+dt;
    if(b.progress>=time){b.progress%=time;if(b.type==='library')x.rerolls+=S.power(c,b);else{const targets=c.buildings.filter(a=>a.type!=='keep'&&a.type!=='mastersguild');for(let i=0;i<Math.floor(S.power(c,b))&&targets.length;i++)S.upgrade(c,targets[Math.floor(Math.random()*targets.length)].id,true);}}
   }
  }
  R.updateCivilianMilitia(c,dt);
  if(c.race==='orc'&&R.hasLeg(c,'orc_siege_loot')){const rewards=R.towers.filter(t=>!t.alive&&t.orcKillerSide===R.sideForCity(c)).length*2;if((c.orcSiegeRewards||0)<rewards){c.orcSiegeRewards=(c.orcSiegeRewards||0)+1;S.grant(c,'orc_siege_reward');}}
  x.nextPick-=dt;if(x.nextPick<=0){x.timedPicks++;x.nextPick=35*1.035**Math.min(40,x.timedPicks);S.grant(c);}
 };
}
