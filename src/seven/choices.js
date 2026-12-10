import {SEVEN_BUILDINGS as D,GENERAL_SEALS,PICK_RULES,buildingsForRace,starterBuildings,SLOT_REMOVED_UPGRADES as removed} from './data.js';

export function installSlotChoices(R,S){
 const shuffle=list=>{const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
 // One live catalog drives offers, the codex, campaign grants and deck faces.
 for(const list of [R.NORMAL,R.LEGENDARY])for(let i=list.length-1;i>=0;i--)if(removed.has(list[i].id))list.splice(i,1);
 const faction=R.factionMatches;R.factionMatches=(race,def,id)=>id==='keep'?true:Object.hasOwn(R.BUILDINGS,id)?buildingsForRace(race).includes(id):faction(race,def,id);
 const basics=R.factionBasics;R.factionBasics=race=>buildingsForRace(race).length?starterBuildings(race):basics(race);
 const requirement=R.upgradeCatalog.requirements.allowed;
 R.upgradeCatalog.requirements.allowed=(c,o)=>{
  if(!c.seven)return requirement(c,o);
  const t=R.upgradeCatalog.requirements.targets(o.id);
  return !t.units.length&&!t.buildings.length||S.active(c).some(b=>t.buildings.includes(b.type)||t.units.includes(D[b.type]?.unit)||D[b.type]?.unit==='und_skeleton'&&t.units.includes('und_skeleton_archer'));
 };
 S.sealAllowed=(c,b,s)=>{
  if(!b||b.seal||D[b.type]?.effect==='mirror'||b.type==='keep')return false;
  const d=D[b.type];if(!d)return false;
  if(s.target)return s.target===b.type;if(s.military)return !!d.unit;
  if(s.neighborSupport)return !!d.neighbors||['armorsmith','tavern','townhall','builders','seven_gym'].includes(b.type);
  return s.support&&!d.unit&&!d.economy||s.supports?.includes(b.type);
 };
 S.applySeal=(c,id,uid)=>{const b=S.raw(c,id),s=c.seven.pending;if(!s||s.kind!=='seal'||s.uid!==uid||!S.sealAllowed(c,b,s))return false;b.seal={...s};b.progress=0;S.recompute(c);S.completePick(c,s);return true;};
 S.optionCopy=(c,o)=>{
  if(o.id==='building_discount')return `Az épületfejlesztések ${10*R.normalOptionPower(o)}%-kal olcsóbbak, legfeljebb 50%-kal.`;
  if(o.id==='orc_refund')return `Épületfejlesztéskor ${12*R.normalOptionPower(o)}% eséllyel visszakapod az árát. Legfeljebb 60%.`;
  if(o.id==='garden_chance')return `Holtak kertje: +${2*R.normalOptionPower(o)} százalékpont feltámasztási esély.`;
  if(o.id==='orc_siege_loot')return 'Lerombolt ellenséges tornyonként kétszer fejleszthetsz egy épületet +1 szinttel.';
  if(o.id==='tower_salvo')return 'A tornyaid és a fővárosod lövési pontjai támadásonként +1 teljes sebzésű lövedéket lőnek.';
  return o.description;
 };
 for(const list of [R.NORMAL,R.LEGENDARY])for(const o of list)o.description=S.optionCopy(R.P,o);
 S.pools=c=>{
  const buildings=buildingsForRace(c.race).filter(id=>!c.banned.has(id)&&(!D[id].unique||!c.buildings.some(b=>b.type===id))).map(id=>({id,kind:'building',name:D[id].name,description:S.description(c,{type:id,level:1,id:'preview'}),icon:D[id].icon,rarity:D[id].legendary?'legendary':'building',race:c.race}));
  const normals=[];
  for(const rarity of ['common','uncommon','rare'])for(const o of R.normalRarityPool(c,rarity))if(!c.banned.has(o.id)&&!removed.has(o.id)&&!(o.id==='priest_dmg'&&R.hasLeg(c,'sacred_vow')))normals.push({...o,kind:'normal',description:S.optionCopy(c,o)});
  const legends=R.eligibleLegendary(c).filter(o=>!removed.has(o.id)).map(o=>({...o,description:S.optionCopy(c,o),kind:'legendary',rarity:'legendary'}));
  const seals=GENERAL_SEALS.filter(s=>c.buildings.some(b=>S.sealAllowed(c,b,s))).map(s=>({...s,kind:'seal',rarity:'seal'}));
  for(const b of S.active(c))if(D[b.type]?.unit)for(const d of R.V4_BRANCHES[b.type]||[]){
   if(d.id==='elite_swordsmen')continue;
   const id=b.type+':'+d.id;if(seals.some(s=>s.id===id))continue;
   let description=d.description;
   if(b.type==='orc_troll'&&d.id==='breeding')description='A Trollok életereje, sebzése és képzési ára feleződik. Két sereghelyet foglalnak.';
   seals.push({id,target:b.type,branch:d.id,name:d.name,description,icon:d.icon||'✦',kind:'seal',rarity:'seal'});
  }
  return {buildings,normals,legends,seals:seals.filter(s=>c.buildings.some(b=>S.sealAllowed(c,b,s)))};
 };
 S.refreshSealOffers=c=>{
  const x=c.seven,valid=o=>c.buildings.some(b=>S.sealAllowed(c,b,o));let changed=false;
  if(x.locked?.kind==='seal'&&!valid(x.locked)){x.locked=null;changed=true;}
  const invalid=x.offers.filter(o=>o.kind==='seal'&&!valid(o));
  if(invalid.length){
   const p=S.pools(c),used=new Set(x.offers.filter(o=>!invalid.includes(o)).map(o=>o.kind+':'+o.id));
   let buildingCount=x.offers.filter(o=>o.kind==='building').length;
   x.offers=x.offers.flatMap(o=>{
    if(!invalid.includes(o))return [o];
    const list=[...p.normals,...(buildingCount<2?p.buildings.filter(o=>o.rarity!=='legendary'):[])].filter(o=>!used.has(o.kind+':'+o.id));
    const replacement=list[Math.floor(Math.random()*list.length)];if(!replacement)return [];
    used.add(replacement.kind+':'+replacement.id);if(replacement.kind==='building')buildingCount++;return [{...replacement,uid:S.offerKey(replacement)}];
   });changed=true;
  }
  if(changed)x.offerSerial++;
 };
 S.offerKey=o=>o.kind+':'+o.id+':'+(o.rarity||'');
 S.roll=(c,avoid=[],source='timer')=>{
  if(c.seven.pending)return false;
  const x=c.seven,p=S.pools(c),selected=[],seen=new Set(),identity=o=>o.kind+':'+o.id;
  x.offerSource=source;x.offerSerial++;
  if(['orc_siege_loot','orc_siege_reward'].includes(source)){
   const types=[...new Set(c.buildings.filter(b=>b.type!=='keep').map(b=>b.type))];
   x.offers=shuffle(types).slice(0,4).map(id=>({id,kind:'level',name:D[id].name,description:'+1 ingyenes szint.',uid:'level:'+id,rarity:'building'}));x.taken=0;return;
  }
  const buildings=p.buildings.filter(o=>!D[o.id].legendary);
  const opening=x.starters>0||source==='start';
  if(opening){
   // Opening buildings do not advance legendary pity or force a military card.
   let pool=buildings.filter(o=>D[o.id].unit);if(!pool.length)pool=buildings;
   const held=x.locked?.kind==='building'?buildings.find(o=>o.id===x.locked.id):null;
   x.openingSeen||=[];const fresh=pool.filter(o=>o.id!==held?.id&&!x.openingSeen.includes(o.id)),seen=pool.filter(o=>o.id!==held?.id&&x.openingSeen.includes(o.id));
   x.offers=[...(held?[held]:[]),...shuffle(fresh),...shuffle(seen)].slice(0,4).map(o=>({...o,uid:S.offerKey(o)}));
   x.openingSeen=[...new Set([...x.openingSeen,...x.offers.map(o=>o.id)])];x.taken=0;return true;
  }
  if(x.locked?.kind==='seal'&&!p.seals.some(o=>o.id===x.locked.id))x.locked=null;
  if(x.locked?.kind==='building'&&!p.buildings.some(o=>o.id===x.locked.id))x.locked=null;
  if(x.locked){selected.push({...x.locked});seen.add(identity(x.locked));}
  const choose=pool=>{
   let list=pool.filter(o=>!seen.has(identity(o))),fresh=list.filter(o=>!avoid.includes(identity(o)));if(fresh.length)list=fresh;if(!list.length)return false;
   const o={...list[Math.floor(Math.random()*list.length)]};selected.push(o);seen.add(identity(o));return true;
  };
  const chance=Math.min(.5,PICK_RULES.legendaryChance*(1+S.sum(c,'seven_brothel',b=>1+.05*(b.level-1))));
  const due=x.legendaryDrought>=PICK_RULES.legendaryMisses||R.state.time-(x.lastLegendaryAt||0)>=PICK_RULES.legendaryWait;
  const wantLegend=due||Math.random()<chance,wantSeal=Math.random()<PICK_RULES.sealChance;
  // A carried card neither consumes a fresh legendary roll nor resets pity.
  const freshLegend=()=>selected.some(o=>o.rarity==='legendary'&&(!x.locked||identity(o)!==identity(x.locked)));
  const sealPool=()=>wantSeal&&!selected.some(o=>o.kind==='seal')?p.seals:[];
  while(selected.length<4){
   const buildingCount=selected.filter(o=>o.kind==='building').length;let pool;
   if(wantLegend&&!freshLegend()){
    const available=list=>list.filter(o=>!seen.has(identity(o))),legendaryBuildings=available(p.buildings.filter(o=>D[o.id].legendary)),legends=available(p.legends),preferBuildings=Math.random()<.5;
    pool=preferBuildings?legendaryBuildings:legends;if(!pool.length)pool=preferBuildings?legends:legendaryBuildings;
   }
   else if(sealPool().length)pool=sealPool();
   else if(selected.length===3&&buildingCount===0)pool=buildings;
   else if(buildingCount>=2)pool=p.normals;
   else{pool=Math.random()<.32?buildings:p.normals;if(pool===p.normals){const draw=Math.random(),rarity=draw<.7?'common':draw<.95?'uncommon':'rare';pool=p.normals.filter(o=>o.rarity===rarity);}}
   if(!choose(pool)&&!choose(p.normals)&&!(buildingCount<2&&choose(buildings))&&!choose(sealPool()))break;
  }
  if(freshLegend()){x.legendaryDrought=0;x.lastLegendaryAt=R.state.time;}else x.legendaryDrought++;
  x.taken=0;x.offers=selected.map(o=>({...o,uid:S.offerKey(o)}));return true;
 };
 S.grant=(c,source='timer')=>{if(c.seven.offers.length||c.seven.pending){c.seven.picksDue++;c.seven.rewardQueue.push(source);}else S.roll(c,[],source);};
 const next=c=>{const x=c.seven;x.offers=[];if(x.picksDue>0){x.picksDue--;S.roll(c,[],x.rewardQueue.shift()||'timer');}};
 S.completePick=(c,o)=>{
  const x=c.seven;x.pending=null;
  if(o.kind==='normal'||o.kind==='legendary'){const before=c.rerolls||0;R.applyChoice(c,o);x.rerolls+=Math.max(0,(c.rerolls||0)-before);}
  S.recompute(c);if(o.kind==='building')R.matchStatistics.of(c).buildingUnlocks++;x.picks++;c.pickCount=x.picks;x.taken=(x.taken||0)+1;
  const record=x.pickLog.find(e=>e.id===o.id&&e.kind===o.kind&&e.rarity===o.rarity);if(record)record.count++;else x.pickLog.push({id:o.id,kind:o.kind,rarity:o.rarity,count:1,...(['seal','building'].includes(o.kind)?{card:{...o}}:{})});
  x.lastChoice={...o};S.onChoice?.(c,o);
  if(x.locked&&S.offerKey(x.locked)===S.offerKey(o))x.locked=null;
  const double=x.starters===0&&x.taken===1&&Math.random()<Math.min(.8,S.sum(c,'seven_chancery',b=>.1+.01*(b.level-1)));
  if(x.starters>0)x.starters--;
  if(x.starters>0){S.roll(c,[],'start');return true;}
  if(double&&x.offers.length>1){x.offers=x.offers.filter(a=>a.uid!==o.uid);x.offerSerial++;return true;}
  next(c);return true;
 };
 S.take=(c,uid,serial)=>{const x=c.seven;if(x.pending||serial!==x.offerSerial)return false;const o=x.offers.find(o=>o.uid===uid);if(!o||o.kind==='seal'&&!c.buildings.some(b=>S.sealAllowed(c,b,o)))return false;if(['building','seal','level'].includes(o.kind)){x.pending={...o};return true;}return S.completePick(c,o);};
 S.cancelPending=c=>{if(!c.seven.pending)return false;c.seven.pending=null;return true;};
 S.lock=(c,uid,serial)=>{const x=c.seven;if(x.pending||serial!==x.offerSerial)return false;const o=x.offers.find(o=>o.uid===uid);if(!o||o.kind==='level')return false;x.locked=x.locked&&S.offerKey(x.locked)===S.offerKey(o)?null:{...o};return true;};
 S.reroll=c=>{const x=c.seven;if(x.pending||!x.offers.length||x.rerolls<1)return false;x.rerolls--;const drought=x.legendaryDrought,taken=x.taken;S.roll(c,x.offers.map(o=>o.kind+':'+o.id),x.offerSource);x.legendaryDrought=Math.min(drought,x.legendaryDrought);x.taken=taken;return true;};
 S.ban=(c,uid,serial)=>{
  const x=c.seven,o=x.offers.find(o=>o.uid===uid);if(x.pending||serial!==x.offerSerial||!o||!['normal','building'].includes(o.kind)||c.bans<1)return false;
  c.bans--;c.banned.add(o.id);if(x.locked?.id===o.id)x.locked=null;
  const used=x.offers.filter(a=>a!==o).map(a=>a.kind+':'+a.id),pools=S.pools(c),pool=(o.kind==='building'?pools.buildings:pools.normals).filter(a=>!used.includes(a.kind+':'+a.id)),same=pool.filter(a=>a.rarity===o.rarity),list=same.length?same:pool.filter(a=>!c.seven.starters||a.rarity!=='legendary'),replacement=list.length?list[Math.floor(Math.random()*list.length)]:null;
  x.offers=x.offers.flatMap(a=>a===o?replacement?[{...replacement,uid:S.offerKey(replacement)}]:[]:[a]);x.offerSerial++;return true;
 };
 S.skip=(c,serial)=>{const x=c.seven;if(x.pending||!x.offers.length||serial!==x.offerSerial)return false;x.picks++;c.pickCount=x.picks;x.taken=0;R.recordOrcSkippedUpgrade?.(c);if(x.starters>0&&--x.starters>0)S.roll(c,[],'start');else next(c);return true;};
 const queue=R.queueChoice;R.queueChoice=(source='timer')=>R.P.seven?S.grant(R.P,source):queue(source);
 const enemy=R.grantEnemyPick;R.grantEnemyPick=(source='timer')=>R.E.seven?S.grant(R.E,source):enemy(source);
 const preview=R.upgradeCopyPreview;
 R.upgradeCopyPreview=(c,o)=>{const p=preview(c,o);if(!c.seven)return p;return {...p,description:S.optionCopy(c,{...o,description:p.description}),rows:p.rows.map(row=>o.id==='building_discount'?{...row,label:'Fejlesztési költség'}:row)};};
}
