import { installAiArmyIntent } from './army-intent.js';
import { installAiInvestmentPlan } from './investment-plan.js';
import { installAiBuildingControls } from './building-controls.js';
import { installAiEvaluation } from './evaluation.js';
import { installAiActions } from './actions.js';
import { installSharedAiPlacement } from './shared-placement.js';
import { installAiBattleAwareness } from './battle-awareness.js';
import { installAiGrowthPolicy } from './growth-policy.js';
import { installAiStrategyPlanner } from './strategy-planner.js';
import { installAiRedevelopment } from './redevelopment.js';
import { BUILDING_MECHANICS, CONDITIONAL_EFFECTS, UNIT_FEATURES, cardTargets } from './mechanics.js';
import { levelValue } from '../data/faction-redesign.js';
import { rankAiAlternatives } from './variety.js';

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const sum = values => values.reduce((n, x) => n + x, 0);

// This is the sole live construction/choice planner for all three factions.
// Faction modules retain combat, prices, effects and legal-placement rules.
export function installSharedAiPlanner(R) {
  installAiEvaluation(R);
  installAiActions(R);
  installSharedAiPlacement(R);
  installAiBattleAwareness(R);
  installAiGrowthPolicy(R);
  installAiStrategyPlanner(R);
  installAiRedevelopment(R);
  installAiArmyIntent(R);
  installAiInvestmentPlan(R);
  installAiBuildingControls(R);
  let decision = null;
  const available = c => R.aiFactionBuildings(c).filter(type => type !== 'keep' && c.unlocked.has(type) && R.canBuildArmyCapacity(c,type) &&
    (!R.isUniqueBuilding(c, type) || !R.hasBuilding(c, type)));
  const previewBuilding = (c, type, cell, measure) => R.aiPreview(c, shadow => {
    const price=R.placementPrice(shadow,type,...cell);
    for(const r of R.RES)shadow.resources[r]=Math.max(0,shadow.resources[r]-(price[r]||0));
    shadow.buildings.push({id: 'shared-build-preview', type, row: cell[0], col: cell[1], rotation: cell[2],
      level: R.levelOf(shadow, type), progress: 0});
  }, measure);

  function context(c) {
    const metrics = R.aiPreview(c,()=>{}), resources = R.aiResourceKeys(c);
    const battle=R.aiBattleState(c),observed=battle.foes.map(e=>e.u),army=battle.allies.map(e=>e.u);
    const deep=battle.threats.map(e=>e.u),pressure=battle.urgent;
    const military = available(c).filter(type => R.BUILDINGS[type].unit);
    const producers = available(c).filter(type => BUILDING_MECHANICS[type]?.produces);
    const strategy=R.aiStrategy(c,{metrics,battle,pressure});
    const intent=R.aiArmyIntent(c,{metrics,battle,strategy});
    const growth=R.aiGrowthTargets(c,metrics,battle,military,intent,strategy),target=growth.target;
    return { c, metrics, resources, observed, army, pressure, deep, military, producers, target,battle,growth,strategy,intent,
      options: new Map(), buildings: new Map(), successors: new Map() };
  }
  function duringDecision(action,city=decision?.c||R.E) {
    if (decision?.c===city) return action(decision);
    const previous=decision,cache = R.aiDecisionCache,observations=R.aiObservationContext;
    R.aiDecisionCache = new Map();
    R.aiObservationContext = new Map();
    try { decision = context(city); return action(decision); }
    finally { decision = previous; R.aiDecisionCache = cache;R.aiObservationContext=observations; }
  }
  function priceWait(c, price, metrics) {
    let wait = 0;
    for (const r of R.aiResourceKeys(c)) {
      if ((price[r] || 0) > c.caps[r]) return Infinity;
      const short = (price[r] || 0) - c.resources[r];
      if (short > 0) wait = Math.max(wait, short / Math.max(.05, metrics.gain[r] - metrics.use[r]));
    }
    return wait;
  }
  function investment(c, key) {
    let value = 0;
    for (const [id, n] of Object.entries(c.normal)) if (cardTargets(R, {id, kind:'normal'}).includes(key)) value += Math.sqrt(n);
    for (const id of c.legends) if (cardTargets(R, {id, kind:'legendary'}).includes(key)) value += 3;
    return Math.min(15, value);
  }
  function militaryScore(type, ctx) {
    const purpose=R.aiMilitaryPurpose(type,ctx);
    if(!purpose?.needed)return -100;
    const count=ctx.metrics.units[purpose.key]?.count||0;
    const saturation=purpose.role==='core'?0:Math.max(0,count-purpose.desired+1)*12;
    return purpose.value+(purpose.role==='core'?8:4)-saturation;
  }
  function passive(c, metrics) {
    let value = 0;
    for (const b of c.buildings.filter(b=>!b.inactive)) {
      const lv = b.level;
      if (b.type === 'library') value += Math.min(12, 2 + lv * 2) * Math.max(.25,1-R.state.time/2400) * R.townhallPower(c,b);
      if (b.type === 'mastersguild') value += (3 + lv * 2) * Math.min(1, c.buildings.length / 12) * R.townhallPower(c,b);
      if (b.type === 'orc_totem') value += 5 * 300 / levelValue(lv,[300,260,220,160]) * Math.min(2, metrics.power / 8);
      if (b.type === 'orc_slave') value += Math.min(6, metrics.power * .25) * lv;
      if (b.type === 'und_soul_bank') value += Math.max(0,(Math.max(0,c.resources.wood-500)*levelValue(lv,[.05,.06,.08,.10])/60)*.5-(R.buildingDefinition(c,b.type).upkeep||0))*4;
      if (b.type === 'orc_raider') value += R.activeSpawners(c).filter(p=>R.aiSupportAffects(c,b,p)).length * levelValue(lv,[1,1.5,2.2,4]);
      if (b.type === 'orc_tunnel') value += Math.min(8, R.activeSpawners(c).filter(p=>R.aiSupportAffects(c,b,p)).length * 2);
      if (b.type === 'und_border_obelisk') value += lv * (.6 + (metrics.features.territory || 0) * 1.5);
      if (b.type === 'und_dark_tower') value += (2 + lv) * Math.min(2, metrics.power / 8);
      if (b.type === 'und_otherworld_portal') value += R.aiPortalUtility?.(c,metrics)||0;

    }
    return value;
  }
  function valueDelta(before, after, c, beforePassive, afterPassive) {
    return R.aiMetricDelta(before, after, c) + afterPassive - beforePassive;
  }
  R.aiPassiveValue=passive;

  function opportunity(type, ctx) {
    if (ctx.buildings.has(type)) return ctx.buildings.get(type);
    const {c, metrics} = ctx, m = BUILDING_MECHANICS[type] || {};
    const cell = R.findCell(c, type), price = cell ? R.placementPrice(c,type,...cell) : R.buildPrice(c,type);
    const result = {type, cell, price, score:-100, wait:priceWait(c,price,metrics), after:null};
    ctx.buildings.set(type,result);
    if (!cell) return result;
    const measured = previewBuilding(c,type,cell,shadow => {
      const after = R.aiCityMetrics(shadow); return {after, passive:passive(shadow,after)};
    });
    const after = result.after = measured.after;
    const benefit=valueDelta(metrics,after,c,passive(c,metrics),measured.passive);
    let score = benefit;
    const area = R.cityBuildingCells(c,{type,row:0,col:0,rotation:cell[2]}).length;
    if (m.produces) {
      let repair = 0, improvesNeededIncome = false;
      for (const r of ctx.resources) {
        const deficit = Math.max(0,ctx.target[r]-metrics.gain[r]);
        // Reward relief of the actual bottleneck. Dividing only by the target
        // perversely favors small goals over the resource funding expansion.
        const shortage = Math.min(1, deficit / Math.max(1, ctx.target[r]));
        const improvement = Math.min(deficit, Math.max(0,
          (after.gain[r]-after.use[r])-(metrics.gain[r]-metrics.use[r])));
        if (improvement > .01) improvesNeededIncome = true;
        repair += improvement / Math.max(1,metrics.gain[r]) * shortage;
      }
      // A small remaining shortage is still worth fixing. Otherwise military
      // waits for income while the last required mill is scored as useless.
      score += repair * 48 + (improvesNeededIncome ? 9 : -18);
      if (!metrics.power && repair > .05) score += 12;
      if (ctx.resources.some(r=>metrics.use[r]>metrics.gain[r] && after.gain[r]>metrics.gain[r])) score += 30;
    } else if (R.BUILDINGS[type].unit) {
      score = militaryScore(type,ctx) + Math.min(12,score*.15);
      const ready = ctx.resources.every(r => metrics.gain[r] + .01 >= ctx.target[r]);
      if (!ready && !ctx.pressure) score -= ctx.battle.safeOpening?48:25;
      if (ctx.pressure) score += metrics.power?25:65;
      if (ctx.resources.some(r=>after.use[r] > after.gain[r]*.98 && c.resources[r]-(price[r]||0)<Math.max(0,after.use[r]-after.gain[r])*45)) score -= 40;
      if (sum(Object.values(metrics.units).map(u=>u.count)) < 2 && ready) score += 8;
    } else if (m.capacity || m.reserve) {
      // Standing garrisons cannot justify unlimited field capacity. Count
      // actual field units plus one deployable wave, and value only real gains.
      const field = R.fieldUnitCount(c), committed = field + Math.min(R.reserveCount(c),Math.max(8,metrics.power*8));
      if (m.capacity) score += after.armyCap > metrics.armyCap ? committed > c.armyCap*.8 ? 28 : committed > c.armyCap*.6 ? 6 : -30 : -35;
      if (m.reserve && R.reserveCount(c)>=(c.garrisonCap+c.rallyCap)*.8 && after.reserveCap>metrics.reserveCap) score += 12;
      if ((R.battlePopulationRoom?.(c) ?? Infinity) <= 0) score -= 60;
    } else if (m.storage) {
      score += R.aiStoragePressure(c,metrics) ? 25 : -45;
    } else {
      if (!metrics.power) score -= 25;
      // An invasion raises the value of a useful marginal defense, not every
      // duplicate carrying a defense tag. Flat urgency rewards can otherwise
      // outbid the income and recruitment needed to sustain that defense.
      if(ctx.pressure&&m.features?.includes('defense'))score+=Math.min(25,Math.max(0,benefit)*2);
      score += benefit>.1?Math.min(5,metrics.power/5):-20;
      if (R.activeSpawners(c).length >= 3 && !R.hasBuilding(c,type)) score += 4;
    }
    // Expensive 2x2/3x3 buildings and sustained operating costs have real
    // opportunity costs even when the treasury currently covers their price.
    const costTime = sum(ctx.resources.map(r=>(price[r]||0)/Math.max(1,metrics.gain[r])));
    score -= Math.min(12,costTime*.10) + Math.max(0,area-1)*.45;
    score -= Math.min(25,result.wait*.10);
    if (ctx.resources.some(r=>after.gain[r]<after.use[r] && after.gain[r]-after.use[r]<metrics.gain[r]-metrics.use[r]-1e-6 && !R.BUILDINGS[type].unit)) score -= 45;
    result.score = score+R.aiStrategyBuildBonus(c,type,ctx)-R.aiRedevelopmentTypePenalty(c,type,ctx);
    return result;
  }

  function successorValue(type, ctx) {
    if (ctx.successors.has(type)) return ctx.successors.get(type);
    const {c,metrics} = ctx, level=R.levelOf(c,type);
    if (level>=4 || !R.hasBuilding(c,type)) return 0;
    const branches = R.aiBuildingBranches(c,type);
    const options = branches.length ? branches.map(b=>({kind:'building_branch',id:type,branch:b.id})) : [{kind:'building_branch',id:type}];
    let best = 0;
    for (const o of options) {
      const measured = R.aiPreviewChoice(c,o,shadow=> {
        const after=R.aiCityMetrics(shadow);
        return {after,passive:passive(shadow,after)};
      });
      const value=valueDelta(metrics,measured.after,c,passive(c,metrics),measured.passive);
      if(BUILDING_MECHANICS[o.id]?.capacity && measured.after.armyCap<=metrics.armyCap && measured.after.reserveCap<=metrics.reserveCap) return 0;
      best = Math.max(best,value);
    }
    const discounted = Math.min(9,best * (level===3?.20:.08));
    ctx.successors.set(type,discounted); return discounted;
  }
  function scoreChoice(o, ctx) {
    const signature = `${R.choiceKey(o)}:${o.rarity || ''}`;
    if (ctx.options.has(signature)) return ctx.options.get(signature);
    const {c,metrics} = ctx;
    let score,readiness=1;
    if (o.kind === 'building') {
      if(!R.canBuildArmyCapacity(c,o.id))return -100;
      // An unlock has option value but no imaginary free building. Preview its
      // best legal footprint, then discount construction time and affordability.
      const opp = opportunity(o.id,ctx), type = R.BUILDINGS[o.id], m=BUILDING_MECHANICS[o.id]||{};
      score = opp.cell ? 4 + Math.max(-5,opp.score) * .48 : -8;
      if (type?.unit) {
        score += investment(c,type.unit) * .6;
        const prospective=R.aiPreviewChoice(c,o,shadow=>R.aiArmyIntent(shadow,{metrics,battle:ctx.battle,strategy:ctx.strategy}));
        const purpose=prospective.purposes.get(o.id);
        // Current intent cannot contain a still-locked producer. Scoring its
        // construction with that intent gave almost every new army direction
        // -100 before it was even considered, trapping the opening unit forever.
        const options=R.aiRecruitmentOptions(c,metrics,ctx.battle),alternatives=options.filter(p=>!R.factionBasics(c.race).includes(p.type));
        if(purpose){
          score=4+2*Math.log1p(Math.max(0,purpose.value))+investment(c,type.unit)*.6;
          score-=Math.min(3,Math.max(0,opp.wait-30)/45);
          if(purpose?.needed)score+=purpose.role==='core'?2:4;
          else if(alternatives.length>=2)score-=6;
        }
      }
      if (m.capacity && c.armyCap<=R.fieldUnitCount(c)+R.reserveCount(c)+15) score += 12;
      if (m.features?.some(x=>(metrics.features[x]||0)>0)) score += 3;
      if (c.unlocked.has(o.id)) score = -100;
    } else {
      const measured = R.aiPreviewChoice(c,o,shadow=>{
        const after=R.aiCityMetrics(shadow);
        const recruit=['building_upgrade','building_branch'].includes(o.kind)&&R.BUILDINGS[o.id]?.unit
          ?R.aiRecruitmentOptions(shadow,after,ctx.battle,o.id)[0]:null;
        return {after,passive:passive(shadow,after),readiness:R.aiCardReadiness(shadow,o),recruit};
      });
      const value=valueDelta(metrics,measured.after,c,passive(c,metrics),measured.passive);
      if(BUILDING_MECHANICS[o.id]?.capacity && measured.after.armyCap<=metrics.armyCap && measured.after.reserveCap<=metrics.reserveCap) return -100;
      readiness=measured.readiness;
      score = value + R.aiConditionalCardValue(o,c,metrics,readiness);
      const previousRecruit=ctx.intent.purposes.get(o.id);
      if(measured.recruit&&previousRecruit?.throughput>0){
        // Upgrading one useful complementary line must be judged as a better
        // recruit as well as a small fraction of an already large old army.
        const gain=measured.recruit.throughput/previousRecruit.throughput-1;
        if(previousRecruit.role)score+=Math.min(12,Math.max(0,gain)*12);
      }
      if(ctx.pressure&&CONDITIONAL_EFFECTS[o.id]?.features.includes('defense'))score+=16;
      if (o.kind === 'building_upgrade') score += successorValue(o.id,ctx);
      if (o.kind==='building_upgrade'||o.kind==='building_branch') score += Math.min(4,R.buildingOf(c,o.id).length*.3);
      // Non-stat links still matter for a near-future unlocked unit, without
      // valuing an unbuilt army as highly as the one already being produced.
      if (o.kind==='normal'||o.kind==='legendary') {
        const relevance=R.aiCardRelevance(o,c,metrics);
        if (value<.1 && relevance<1) score += relevance*2;
      }
    }
    score+=R.aiStrategyChoiceBonus(c,o,ctx.strategy)*(ctx.pressure?.25:1)*readiness;
    score=Number.isFinite(score)?score:-100;
    ctx.options.set(signature,score); return score;
  }
  R.scoreAiChoice = R.scoreAiChoiceV17 = (o,c=R.E) => duringDecision(ctx=>scoreChoice(o,ctx),c);
  R.aiMilitaryScore = R.aiCompositionScore = (type,c=R.E) => duringDecision(ctx=>militaryScore(type,ctx),c);
  R.aiMilitaryPool = (c=R.E) => duringDecision(ctx=>ctx.military.filter(type=>R.aiMilitaryPurpose(type,ctx)?.needed).sort((a,b)=>militaryScore(b,ctx)-militaryScore(a,ctx)),c);
  R.aiPlannedInvestment=(c=R.E)=>duringDecision(ctx=>R.aiPlanInvestment(c,ctx),c);
  R.aiIntentFor=(c=R.E)=>duringDecision(ctx=>ctx.intent,c);
  R.aiConstructionOpportunities = (c=R.E) => duringDecision(ctx=>available(ctx.c).map(type=>opportunity(type,ctx)).sort((a,b)=>b.score-a.score),c);
  R.aiResourceTargets = (extra=R.C()) => duringDecision(ctx=>Object.fromEntries(R.RES.map(r=>[r,ctx.target[r]+(extra[r]||0)*1.18])));
  R.aiRememberChoice = (o,c=R.E) => {
    if (!o) return;
    c.aiLastChoiceKey=R.choiceKey(o);
    c.aiDoctrine=null;
    if(o.kind==='building' && R.BUILDINGS[o.id]?.unit){c._aiSharedPreferred=o.id;(c._aiDraftProducers||={})[o.id]=true;}
  };

  R.aiChooseOptions = (options, {source,tier,subtype,city=R.E}) => duringDecision(ctx=>{
    const rank=arr=>arr.map(o=>({o,score:scoreChoice(o,ctx)})).sort((a,b)=>b.score-a.score);
    let ranked=rank(options);
    // Estimate the improvement from an entire same-tier reroll pool. A good
    // unseen card alone is insufficient: account for its chance of appearing.
    const legendaryPool=()=>R.eligibleLegendary(ctx.c).map(o=>({...o,kind:'legendary'}));
    const normalEdition=o=>o.rarity || R.upgradeCatalog.option(o.id).rarity;
    const pool = tier==='legendary'?legendaryPool():
      tier==='common'?[...[...new Set(options.filter(o=>o.kind==='normal').map(normalEdition))].flatMap(r=>R.normalRarityPool(ctx.c,r)),...(options.some(o=>o.kind==='legendary')?legendaryPool():[])]:
      subtype==='unlock'?R.buildingUnlockPool(ctx.c):R.buildingUpgradePool(ctx.c);
    const used=new Set(options.map(R.choiceKey)), remaining=pool.filter(o=>!used.has(R.choiceKey(o)));
    if (ctx.c.rerolls>0 && remaining.length && source!=='start') {
      const scores=rank(remaining).map(x=>x.score), n=Math.min(R.choiceCount(ctx.c),scores.length);
      // Exact expected maximum of n uniformly drawn distinct pool entries.
      let expected=0, probability=1;
      for(let i=0;i<=scores.length-n;i++) {
        const bestProbability=probability*n/(scores.length-i);
        expected+=bestProbability*scores[i]; probability-=bestProbability;
      }
      if(tier==='common') {
        // Rerolls keep each slot's edition. Estimate the best offered value
        // from those pools, rather than assuming every reroll can find Rare.
        const distributions=options.map(o=>{
          const candidates=o.kind==='legendary'?legendaryPool():R.normalRarityPool(ctx.c,normalEdition(o));
          const fresh=candidates.filter(x=>!used.has(R.choiceKey(x)));
          return rank(fresh.length?fresh:candidates).map(x=>x.score);
        }).filter(a=>a.length);
        const values=[...new Set(distributions.flat())].sort((a,b)=>a-b);
        let previous=0;expected=0;
        for(const value of values){
          const cumulative=distributions.reduce((p,arr)=>p*arr.filter(s=>s<=value).length/arr.length,1);
          expected+=(cumulative-previous)*value;previous=cumulative;
        }
      }
      const reserveCost=ctx.c.rerolls<=2?5:ctx.c.rerolls<=5?3:1.5;
      if(expected>ranked[0].score+reserveCost) {
        const replacement=R.makeChoiceOptions(ctx.c,source,tier,subtype,[...used],options.map(o=>o.rarity));
        if(replacement.length){ctx.c.rerolls--;options=replacement;ranked=rank(options);}
      }
    }
    if(tier==='common'&&ctx.c.bans>0&&ranked.length>1) {
      const worst=ranked.at(-1), relevance=R.aiCardRelevance(worst.o,ctx.c,ctx.metrics);
      if(worst.o.kind==='normal'&&worst.score<.5&&relevance<.15&&R.activeSpawners(ctx.c).length>=3) {
        ctx.c.banned.add(worst.o.id);ctx.c.bans--;
        const keep=options.filter(o=>R.choiceKey(o)!==R.choiceKey(worst.o));
        const replacements=R.makeChoiceOptions(ctx.c,source,tier,subtype,keep.map(R.choiceKey),[worst.o.rarity]);
        const replacement=replacements.find(o=>!keep.some(k=>R.choiceKey(k)===R.choiceKey(o)));
        options=replacement?[...keep,replacement]:keep;ranked=rank(options);
      }
    }
    return rankAiAlternatives(ctx.c,ranked,x=>R.choiceKey(x.o),Math.max(.6,Math.abs(ranked[0]?.score||0)*.025)).map(x=>x.o);
  },city);

  function savings(c, opp) {
    R.aiSaveForBuild(opp.type,opp.price,R.BUILDINGS[opp.type]?.unit?'military':BUILDING_MECHANICS[opp.type]?.produces?'economy':'support',c);
    if(opp.capacityPrice)c._aiSaveCapacityPrice={...opp.capacityPrice};
    if(c.undeadState)c.undSaveSouls=opp.price.wood||0;
  }
  function clearSavings(c) {
    R.aiClearBuildSavings(c);c.undSaveSouls=0;
  }
  function invest(opp,ctx) {
    const {c}=ctx;
    if(!opp.cell) {
      const plan=R.aiBlockingPlan(c,opp.type,{affordableOnly:false});
      if(plan) {
        const price={...opp.price},capacityPrice={...opp.price};
        for(const [row,col] of plan.ruins){const cost=R.terrainClearPrice(c,R.terrainAt(c,row,col).type);for(const r of R.RES){price[r]+=(cost[r]||0);capacityPrice[r]=Math.max(capacityPrice[r]||0,cost[r]||0);}}
        savings(c,{...opp,price,capacityPrice});
        c._aiLandGoal=opp.type;
        if(R.RES.some(r=>capacityPrice[r]>c.caps[r]&&capacityPrice[r]>c.resources[r])){
          const store=available(c).find(t=>BUILDING_MECHANICS[t]?.storage&&t!==opp.type&&R.findCell(c,t));
          return store?invest(opportunity(store,ctx),ctx):false;
        }
        return R.aiClearBlockingRuin(opp.type,c)||true;
      }
      return R.aiMakeRoomFor(opp.type,c);
    }
    if(R.RES.some(r=>(opp.price[r]||0)>c.caps[r]&&(opp.price[r]||0)>c.resources[r])) {
      const stores=available(c).filter(type=>BUILDING_MECHANICS[type]?.storage).map(type=>opportunity(type,ctx)).filter(x=>x.cell);
      stores.sort((a,b)=>a.wait-b.wait);
      return stores[0]?invest(stores[0],ctx):false;
    }
    if(R.canPay(c,opp.price)&&R.aiBuild(opp.type,c)) {
      clearSavings(c);c._aiSharedLastBuild=R.state.time;return true;
    }
    savings(c,opp);return true;
  }
  R.aiStepCity = (city,dt) => {
    if(R.MP.enabled||R.ROAD.test||R.state.pregame||R.state.ended)return;
    city.aiThink-=Math.max(0,dt||0);
    if(city.aiThink>0)return;
    city.aiThink=.8;
    R.aiGate(city);
    return duringDecision(ctx=>{
      const {c,metrics}=ctx;
      if(metrics.slots>=R.GRID*R.GRID*.92&&!ctx.pressure)c.aiThink=2.4;
      const reserve=R.C();
      for(const r of ctx.resources)if(metrics.gain[r]<ctx.target[r]){
        const sources=ctx.producers.filter(type=>BUILDING_MECHANICS[type]?.produces.includes(r));
        const cheapest=sources.sort((a,b)=>R.RES.reduce((n,k)=>n+(R.buildPrice(c,a)[k]||0)-(R.buildPrice(c,b)[k]||0),0))[0];
        if(cheapest){const price=R.buildPrice(c,cheapest);for(const k of R.RES)reserve[k]=Math.max(reserve[k],price[k]||0);}
      }
      c._aiGrowthPlan={time:R.state.time,growing:ctx.growth.growing,reserve};
      try{
        if(R.state.startChoices>0)return;
        if(!ctx.pressure&&metrics.slots>=R.GRID*R.GRID*.8){
          const surplus=[...R.armyCapacityState(c).buildings].find(([,value])=>value.redundant);
          if(surplus&&R.aiMutate(()=>R.demolish(c,surplus[0])))return;
        }
        if(ctx.pressure&&!R.activeSpawners(c).some(b=>!b.inactive)){
          const emergency=ctx.military.map(type=>{
            const opp=opportunity(type,ctx);if(!opp.cell)return null;
            const b={type,id:'emergency-budget',level:R.levelOf(c,type),row:opp.cell[0],col:opp.cell[1],rotation:opp.cell[2]};
            const key=R.effectiveUnitKey(c,b),cost=R.primarySpawnCost(c,key,b),stats=R.statsFor(c,{key});
            if(R.RES.some(r=>c.resources[r]<(opp.price[r]||0)+(cost[r]||0)))return null;
            const eta=R.trainingTime(c,b)+Math.min(ctx.battle.frontDistance,...ctx.battle.threats.map(e=>e.d))/Math.max(1,stats.speed);
            return {...opp,emergency:militaryScore(type,ctx)-eta*.25};
          }).filter(Boolean).sort((a,b)=>b.emergency-a.emergency);
          if(emergency[0]&&R.aiBuild(emergency[0].type,c)){clearSavings(c);return;}
        }
        // Complete a funded multi-cell replacement before another small
        // building can occupy its freshly cleared cells.
        const redevelopment=c._aiRedevelopPlan;
        if(redevelopment&&(!ctx.pressure||BUILDING_MECHANICS[redevelopment.type]?.produces&&R.aiCanFundRecovery(c,ctx.battle))){
          if(invest(opportunity(redevelopment.type,ctx),ctx))return;
          clearSavings(c);
        }
        // Losing territory is not the same as dying in the next few seconds.
        // Keep financing replacements while a tower/capital can buy that time.
        if(ctx.pressure&&R.aiCanFundRecovery(c,ctx.battle)){
          const repairs=ctx.producers.filter(type=>BUILDING_MECHANICS[type].produces.some(r=>metrics.gain[r]+.01<ctx.target[r]));
          const ranked=repairs.map(type=>opportunity(type,ctx)).filter(o=>!o.cell||o.after&&ctx.resources.some(r=>o.after.gain[r]-o.after.use[r]>metrics.gain[r]-metrics.use[r]+.01)).sort((a,b)=>b.score-a.score);
          if(ranked[0]&&invest(ranked[0],ctx))return;
        }
        if(R.aiExcavateAncient(c._aiSaveType,c)){clearSavings(c);return;}
        const saved=c._aiSaveType;
        if(saved&&c.unlocked.has(saved)&&R.state.time-c._aiSaveSince<60&&(!R.findCell(c,saved)||c._aiLandGoal===saved)) {
          const deficit=ctx.resources.some(r=>metrics.gain[r]<metrics.use[r]);
          if((BUILDING_MECHANICS[saved]?.produces||!deficit&&!ctx.pressure)&&invest(opportunity(saved,ctx),ctx))return;
        }
        // Finance required storage for the planned building or excavation before plots are
        // consumed by other growth. This is a budget prerequisite, not a
        // compulsory warehouse count or faction-specific opening sequence.
        if(!ctx.pressure&&(ctx.growth.landStorageRequired||ctx.growth.storageRequired&&!ctx.growth.growing)){
          const store=available(c).find(t=>{
            if(!BUILDING_MECHANICS[t]?.storage)return false;
            if(R.findCell(c,t))return true;
            const land=R.aiBlockingPlan(c,t,{affordableOnly:false});
            return land&&land.ruins.every(([row,col])=>{const cost=R.terrainClearPrice(c,R.terrainAt(c,row,col).type);return R.RES.every(r=>cost[r]<=c.caps[r]||cost[r]<=c.resources[r]);});
          });
          if(store&&invest(opportunity(store,ctx),ctx))return;
        }
        if(R.aiTryRedevelopment(c,ctx))return;
        if(R.aiTrimUnproductive(c,ctx))return;
        if(!ctx.pressure){
          const plan=R.aiPlanInvestment(c,ctx);
          c._aiInvestment={type:plan.type,at:R.state.time,goals:plan.goals,steps:plan.steps,forecasts:plan.forecasts};
          // Land preparation is a prerequisite of a useful goal, not a reason
          // to wait forever because the paid building cannot fit *yet*.
          const repair=ctx.producers.filter(type=>!R.findCell(c,type)&&ctx.resources.some(r=>
            BUILDING_MECHANICS[type].produces.includes(r)&&metrics.gain[r]+.01<(plan.type?metrics.use[r]:ctx.target[r])));
          const blocked=[...new Set([...repair,...(!plan.type?ctx.growth.goals:[])])].filter(type=>!R.findCell(c,type));
          for(const type of blocked.slice(0,2))if(invest(opportunity(type,ctx),ctx))return;
          if(plan.type){invest(opportunity(plan.type,ctx),ctx);return;}
          clearSavings(c);return;
        }
        const types=available(c);
        // Evaluate all economic/capacity roles, but only the four most promising
        // military and four support investments. No per-frame search or history.
        const military=ctx.military.slice().sort((a,b)=>militaryScore(b,ctx)-militaryScore(a,ctx)).slice(0,4);
        const supports=types.filter(type=>!R.BUILDINGS[type].unit&&!BUILDING_MECHANICS[type]?.produces&&!BUILDING_MECHANICS[type]?.capacity&&!BUILDING_MECHANICS[type]?.storage);
        supports.sort((a,b)=>{
          const affinity=type=>sum((BUILDING_MECHANICS[type]?.features||[]).map(x=>metrics.features[x]||0))+(R.hasBuilding(c,type)?-5:1);
          return affinity(b)-affinity(a);
        });
        const chosen=new Set([...ctx.producers,...military,...supports.slice(0,4),...types.filter(type=>BUILDING_MECHANICS[type]?.capacity||BUILDING_MECHANICS[type]?.storage)]);
        for(const type of ctx.strategy?.primary?.goals||[])if(types.includes(type))chosen.add(type);
        if(c._aiSaveType&&c.unlocked.has(c._aiSaveType)&&R.state.time-c._aiSaveSince<60)chosen.add(c._aiSaveType);
        let ranked=[...chosen].map(type=>opportunity(type,ctx));
        const noPlot=ranked.filter(x=>!x.cell);
        ranked=ranked.filter(x=>x.cell).map(x=>({...x,score:x.score+(x.type===c._aiSaveType?R.canPay(c,x.price)?18:3:0)})).sort((a,b)=>b.score-a.score);
        const best=ranked[0];
        if(best&&best.score>0) {
          // Existing construction savings survive ordinary ticks. A sustained
          // deficit or invasion can supersede them; sunk costs are not a lock.
          invest(best,ctx);return;
        }
        const blocked=noPlot.sort((a,b)=>{
          const urgency=type=>BUILDING_MECHANICS[type]?.produces?ctx.resources.some(r=>ctx.target[r]>metrics.gain[r])?30:5:R.BUILDINGS[type]?.unit?20:0;
          return urgency(b.type)-urgency(a.type);
        });
        if(blocked.length){
          const limit=Math.min(4,blocked.length),index=(c._aiBlockedCursor||0)%limit;
          c._aiBlockedCursor=index+1;
          if(invest(blocked[index],ctx))return;
        }
        clearSavings(c);
      }finally{R.aiUpdateBuildingControls(c,ctx);controlClocks.set(c,{capital:c.buildings.find(b=>b.type==='keep'),at:R.state.time,next:R.state.time+1});}
    },city);
  };
  R.enemyBuildAI=dt=>{if(R.spectator?.active)R.aiStepCity(R.P,dt);R.aiStepCity(R.E,dt);};
  const controlClocks=new WeakMap();
  R.updateEnemyWarModeV45=()=>{
    for(const c of R.spectator?.active?[R.P,R.E]:[R.E])if(R.aiControlsCity(c)){
      const now=R.state.time,capital=c.buildings.find(b=>b.type==='keep'),old=controlClocks.get(c);
      if(old?.capital===capital&&now>=old.at&&now<old.next)continue;
      controlClocks.set(c,{capital,at:now,next:now+1});
      if(!c.buildings.some(b=>!b.inactive&&(b.type==='warcenter'||b.type==='und_otherworld_portal'||b.type==='orc_overseer'&&b.level===4))&&!R.hasLeg(c,'orc_united_huts'))continue;
      // A portal safety/toggle check is not a new construction decision. Reuse
      // the latest growth policy without projecting an entire build again.
      const cache=R.aiDecisionCache;
      R.aiDecisionCache=new Map();
      try{
        const growth=c._aiGrowthPlan;
        R.aiUpdateBuildingControls(c,{battle:R.aiBattleState(c),resources:R.aiResourceKeys(c),
          growth:{growing:growth&&now-growth.time<5?growth.growing:c._aiSaveReason==='economy'}});
      }finally{R.aiDecisionCache=cache;}
    }
  };
  Object.assign(window.__ROADLORDS__,{enemyBuildAI:R.enemyBuildAI,enemyGateAI:R.enemyGateAI,aiBuild:R.aiBuild,aiMilitaryPool:R.aiMilitaryPool,
    scoreAiChoiceV17:R.scoreAiChoiceV17,aiResourceTargets:R.aiResourceTargets,findCell:R.findCell});
}
