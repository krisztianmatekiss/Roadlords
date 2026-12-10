import { RETIRED_UPGRADES, MERGED_UPGRADES } from '../data/faction-cleanup.js';
import { REMOVED_BUILDINGS } from '../data/faction-redesign.js';
export const CAMPAIGN_SCHEMA = 3;
export const CAMPAIGN_SAVE_KEY = 'roadlords:campaign:v1';
export const CAMPAIGN_LENGTH = 5;
export const CAMPAIGN_RACES = ['human', 'orc', 'undead'];

// Existing faction-wide legendaries can seed enemies; they are ordinary
// legendary cards, never a second reward category.
const ENEMY_LEGENDARIES = {
  human:['specialization','wide_choice','double_choice','full_garrison_economy'],
  orc:['orc_momentum','orc_revenge','orc_death_attack','orc_siege_loot'],
  undead:['gen_soul_frugal','und_soul_might','und_death_chain','und_twin_training','und_first_guard','und_raise_enemy','und_fast_poison','und_elite_birth'],
};
const OLD_SHARED=['specialization','wide_choice','double_choice','strategic_superiority','full_garrison_economy','campaign_supplies','campaign_blueprints','campaign_pathfinder'];
const OLD_REPLACEMENTS={
  human:['specialization','wide_choice','double_choice','strategic_superiority','full_garrison_economy','full_garrison_economy','wide_choice','strategic_superiority'],
  orc:['orc_momentum','orc_revenge','orc_siege_loot','orc_skip_power','orc_last_stand','orc_death_attack','orc_death_attack','orc_siege_loot'],
  undead:['und_elite_birth','gen_soul_frugal','und_twin_training','und_death_chain','und_soul_might','und_first_guard','und_fast_poison','und_raise_enemy'],
};
const RETIRED_REWARDS={orc_transfusion:'orc_last_stand',campaign_supplies:'full_garrison_economy',campaign_blueprints:'wide_choice',campaign_pathfinder:'strategic_superiority',orc_war_banner:'orc_death_attack',orc_wandering_camp:'orc_siege_loot'};

export const CAMPAIGN_PROFILES = {
  human: [
    {name:'Kardtestvériség',building:'barracks',branch:'elite_swordsmen'},
    {name:'Lándzsaőrség',building:'spearhall',branch:'bulwark'},
    {name:'Erdei íjászok',building:'archery',branch:'longbowmen'},
    {name:'Vaslovasok',building:'stable',branch:'armored_knights'},
    {name:'Lángőrzők',building:'magetower',branch:'fire_mages'},
  ],
  orc: [
    {name:'Vérfog klán',building:'orc_war'},
    {name:'Dühöngő falka',building:'orc_bers'},
    {name:'Goblin portyázók',building:'orc_gob'},
    {name:'Wargvadászok',building:'orc_warg'},
    {name:'Óriások hordája',building:'orc_troll'},
  ],
  undead: [
    {name:'Csontlégió',building:'und_graveyard',branch:'elite_skeletons'},
    {name:'Rothadó menet',building:'und_morgue',branch:'epidemic'},
    {name:'Kísértetjárás',building:'und_ghost_spawner',branch:'phasewalker'},
    {name:'Sírbéli idézők',building:'und_necro_spawner',branch:'eternal_army'},
    {name:'Vérudvar',building:'und_vampire_castle',branch:'blood_hunt'},
    {name:'Lichek gyülekezete',building:'und_lich_spawner',branch:'endless_hunger'},
  ],
};

export function campaignRandom(seed) {
  let value=seed>>>0;
  return () => ((value=(Math.imul(value,1664525)+1013904223)>>>0)/4294967296);
}

export function campaignEncounters(seed) {
  const random=campaignRandom(seed),pick=values=>values[Math.floor(random()*values.length)],out=[];
  for(let stage=0;stage<4;stage++) {
    const races=CAMPAIGN_RACES.filter(r=>stage<2||out[stage-1].race!==r||out[stage-2].race!==r);
    const race=pick(races),profile=pick(CAMPAIGN_PROFILES[race]),remaining=[...ENEMY_LEGENDARIES[race]],legendaries=[];
    for(let n=0;n<(stage===0?0:stage===3?2:1);n++)legendaries.push(remaining.splice(Math.floor(random()*remaining.length),1)[0]);
    out.push({...profile,race,seed:Math.floor(random()*0x100000000),level:stage>=2?stage===2?3:4:0,legendaries,boss:false});
  }
  out.push({name:'A Vérudvar Ura',race:'undead',building:'und_vampire_castle',branch:'blood_hunt',level:4,seed:Math.floor(random()*0x100000000),legendaries:['und_first_guard','und_elite_birth'],boss:true});
  return out;
}

export const campaignCardKey = card => `${card.kind}:${card.id}:${card.rarity||''}`;
export function newCampaignRun(race,seed,basics=[]) {
  if(!CAMPAIGN_RACES.includes(race))throw new RangeError('Ismeretlen nép');
  return {schema:CAMPAIGN_SCHEMA,seed:seed>>>0,race,stage:0,status:'ready',starters:Object.fromEntries(['keep',...basics].map(id=>[id,{level:1,branch:null}])),permanent:[],rewards:[],loot:null,results:[]};
}

export function readCampaignRun(text,catalog) {
  if(!text)return null;
  try {
    let value=JSON.parse(text);
    const {race,seed,stage,status}=value,rules=catalog[race];
    if(!rules||![1,2,CAMPAIGN_SCHEMA].includes(value.schema)||!Number.isInteger(seed)||seed<0||seed>0xffffffff||!Number.isInteger(stage)||stage<0||stage>=CAMPAIGN_LENGTH||!['ready','battle','reward','defeated','complete'].includes(status)||status==='complete'&&stage!==4||status==='reward'&&stage===4)return null;
    if(value.schema<3){
      if(!Array.isArray(value.relics)||value.relics.length!==stage||new Set(value.relics).size!==stage)return null;
      const ids=value.relics.map(id=>value.schema===1?OLD_REPLACEMENTS[race][OLD_SHARED.indexOf(id)]:RETIRED_REWARDS[id]||id).map(id=>MERGED_UPGRADES[id]||id).filter(id=>!RETIRED_UPGRADES.has(id));
      if(ids.some(id=>!rules.legends.includes(id)))return null;
      value={...newCampaignRun(race,seed,rules.basics),stage,status,results:value.results,permanent:[...new Set(ids)].map(id=>({id,kind:'legendary',count:1})),loot:status==='reward'?{unlocked:['keep',...rules.basics],cards:[]}:null,migrated:true};
    }
    // Preserve existing runs when a retired card is replaced.
    for(const entries of [value.permanent,value.loot?.cards])if(Array.isArray(entries)){
      for(const card of entries)if(card?.id==='orc_transfusion'){card.id='orc_last_stand';card.count=1;}
      for(let i=entries.length-1;i>=0;i--)if(entries[i]?.id==='orc_last_stand'&&entries.findIndex(c=>c?.id==='orc_last_stand')!==i)entries.splice(i,1);
    }
    if(value.permanent?.some(c=>c.id==='skeleton_leg_archer')){
      value.permanent=value.permanent.map(c=>c.id==='skeleton_leg_archer'?{...c,id:'und_rise_archer'}:c);
      value.permanent=value.permanent.filter((c,i,a)=>i===a.findIndex(other=>campaignCardKey(c)===campaignCardKey(other)));
    }
    if(Array.isArray(value.loot?.cards)&&value.loot.cards.some(c=>c?.id==='skeleton_leg_archer')){
      value.loot.cards=value.loot.cards.filter(c=>c?.id!=='skeleton_leg_archer');
    }
    for(const entries of [value.permanent,value.loot?.cards])if(Array.isArray(entries)){
      const merged=new Set();
      for(const entry of entries)if(MERGED_UPGRADES[entry?.id]){entry.id=MERGED_UPGRADES[entry.id];merged.add(entry.id);}
      const seen=new Set();
      for(let i=0;i<entries.length;){const entry=entries[i],key=campaignCardKey(entry);if(RETIRED_UPGRADES.has(entry.id)||merged.has(entry.id)&&seen.has(key)){entries.splice(i,1);continue;}seen.add(key);i++;}
    }
    if(value.starters)for(const id of Object.keys(value.starters)){
      if(REMOVED_BUILDINGS.has(id))delete value.starters[id];
      else if(id==='mastersguild'&&value.starters[id]?.branch==='plan_council')value.starters[id].branch='grandmasters';
      else if(id==='barracks'&&value.starters[id]?.branch==='conscription')value.starters[id].branch='elite_swordsmen';
      else if(id==='barracks'&&value.starters[id]?.branch==='cavalry_barracks')value.starters[id].branch='dual_blades';
    }
    if(Array.isArray(value.loot?.unlocked))value.loot.unlocked=value.loot.unlocked.filter(id=>!REMOVED_BUILDINGS.has(id));
    if(rules.slotRules){
      const levels={...value.economyLevels};
      if(Object.entries(levels).some(([key,n])=>!['wood','stone','food','army','garrison','storage'].includes(key)||!Number.isInteger(n)||n<0||n>10000))return null;
      for(const [id,b]of Object.entries(value.starters||{}))if(rules.economy?.[id]){
        if(!Number.isInteger(b?.level)||b.level<1||b.level>10000)return null;
        for(const key of rules.economy[id])levels[key]=Math.min(10000,(levels[key]||0)+b.level-1);
      }
      value.economyLevels=levels;
      for(const id of Object.keys(value.starters||{}))if(!Object.hasOwn(rules.buildings,id))delete value.starters[id];
      for(const id of ['keep',...rules.basics])if(!Object.hasOwn(value.starters,id))value.starters[id]={level:1,branch:null};
      for(const entries of [value.permanent,value.loot?.cards])if(Array.isArray(entries))for(let i=entries.length-1;i>=0;i--)if(entries[i].kind==='legendary'?!rules.legends.includes(entries[i].id):!rules.normals[entries[i].id])entries.splice(i,1);
      if(value.loot?.unlocked)value.loot.unlocked=value.loot.unlocked.filter(id=>Object.hasOwn(rules.buildings,id));
    }
    const building=id=>Object.hasOwn(rules.buildings,id);
    const card=entry=>entry&&Number.isInteger(entry.count)&&entry.count>0&&entry.count<=10000&&(entry.kind==='normal'?rules.normals[entry.id]?.includes(entry.rarity):entry.kind==='legendary'&&rules.legends.includes(entry.id)&&!entry.rarity);
    if(!value.starters||Array.isArray(value.starters)||Object.keys(value.starters).length>(rules.slotRules?8:rules.basics.length+5))return null;
    for(const id of ['keep',...rules.basics])if(!Object.hasOwn(value.starters,id))return null;
    if(rules.slotRules)for(const [id,b]of Object.entries(value.starters)){
      if(b.branch&&rules.seals[id]?.includes(b.branch))b.seal=b.branch;
      b.branch=null;
      if(b.seal&&!rules.seals[id]?.includes(b.seal))delete b.seal;
    }
    for(const [id,b]of Object.entries(value.starters))if(!building(id)||!b||!Number.isInteger(b.level)||b.level<1||b.level>(rules.slotRules?10000:4)||(!rules.slotRules&&(b.level===4&&rules.buildings[id].length?!rules.buildings[id].includes(b.branch):b.branch!==null)))return null;
    if(!Array.isArray(value.permanent)||!value.permanent.every(card)||value.permanent.reduce((n,c)=>n+c.count,0)>stage*3||new Set(value.permanent.map(campaignCardKey)).size!==value.permanent.length)return null;
    if(!Array.isArray(value.rewards)||value.rewards.length>stage)return null;
    const loot=value.loot;
    if(status==='reward'){
      if(!loot||!Array.isArray(loot.unlocked)||!loot.unlocked.every(building)||new Set(loot.unlocked).size!==loot.unlocked.length||!Array.isArray(loot.cards)||!loot.cards.every(card)||new Set(loot.cards.map(campaignCardKey)).size!==loot.cards.length)return null;
    }else if(loot!==null)return null;
    const clean=c=>({id:c.id,kind:c.kind,...(c.rarity?{rarity:c.rarity}:{}),count:c.count});
    return {...newCampaignRun(race,seed,rules.basics),stage,status,...(rules.slotRules?{economyLevels:value.economyLevels}:{}),starters:Object.fromEntries(Object.entries(value.starters).map(([id,b])=>[id,{level:b.level,branch:b.branch,...(b.seal?{seal:b.seal}:{})}])),permanent:value.permanent.map(clean),rewards:value.rewards.slice(),loot:loot?{unlocked:[...loot.unlocked],cards:loot.cards.map(clean)}:null,results:Array.isArray(value.results)?value.results.slice(0,5).filter(x=>Number.isFinite(x?.time)&&x.time>=0).map(x=>({time:x.time})):[],...(value.migrated?{migrated:true}:{})};
  }catch{return null;}
}
