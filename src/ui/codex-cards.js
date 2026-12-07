import { cardFrameUrl, frameImage, cardTextBackdrop, constructionPrice, productionFacts, productionFootprint, capitalFacts, buildingUpkeep, uniqueBuildingMark, uniqueUpgradeMark, effectText, escapeText as esc } from './card-presentation.js';
import { symbolizeResourceHtml } from './resource-symbols.js';
import { UNIT_COPY } from './unit-copy.js';
import { upgradeMetricLabel } from './upgrade-copy.js';
import { formatMetres, formatSpeed } from '../world/measurements.js';
import { unitTraitIcons } from './unit-traits.js';
import { upgradeScene } from '../rendering/upgrade-card-art.js';

export function createCodexCards(R) {
  const levels = new Map(), rarities = new Map();
  const { metrics, costText, cityFor } = R.cardBuildingCopy;
  const undead = () => window.__ROADLORDS_UNDEAD__;
  const definitions = (race, type) => race === 'undead' ? undead().buildings[type] : R.BUILDINGS[type];
  const branches = (race, type) => race === 'undead' ? definitions(race, type).branches
    : race === 'orc' && type === 'keep' ? window.__ROADLORDS_ORCS__.keepBranches : R.V4_BRANCHES[type] || [];
  function face({ id, kind, race, name, category, art, body, meta = '', price = '', footprint = '', mark = '', rarity = null, metaInBody = false }) {
    const src = cardFrameUrl(id, kind, race);
    const unitKey=kind==='unit'?id:kind==='normal'?R.PICK_UNIT_IMAGES[id]:null;
    const caption=`<span class="cardFooter">${kind==='legendary'?'LEGENDÁS':kind==='normal'?R.upgradeCatalog.rarities[rarity].label:kind==='unit'?'EGYSÉG':kind==='seal'?'PECSÉT':mark?'EGYEDI ÉPÜLET':'ÉPÜLET'}</span>`;
    return symbolizeResourceHtml(`<div class="cardFace illustratedCard ${src ? 'hasCardFrame' : ''}" data-race="${race}" data-frame="${category || 'support'}"${rarity ? ` data-upgrade-rarity="${rarity}"` : ''}>${frameImage(src,false,race)}${upgradeScene(R,id,kind,race)}${unitKey?unitTraitIcons(R,unitKey,null,'cardPortraitTraits'):''}${cardTextBackdrop}
      <header class="rlCodexCardHead"><span class="rlCodexIcon">${src ? '' : art}${footprint}</span><div class="rlCodexTitle"><h3>${esc(name)}</h3></div></header>
      ${price}${mark}${metaInBody ? '' : `<div class="rlCodexMeta">${meta}</div>`}<div class="rlCodexContent">${body}${metaInBody ? `<div class="productionMeta">${meta}</div>` : ''}</div>${caption}</div>`,R,race);
  }
  function building(type, race, city = null) {
    const d = definitions(race, type), choice=levels.get(`${race}:${type}`)||{level:1,branch:null}, level=city?R.levelOf(city,type):choice.level;
    const bs=branches(race,type),branch=city?R.branchOf(city,type):choice.branch;
    const selected=level===4?bs.find(b=>b.id===branch):null;
    const previewCity=selected&&!city?cityFor(race,type,level,selected.id)[0]:null;
    const reference=city||previewCity||cityFor(race,type,level)[0];
    const {cost,description}=metrics(race,type,level,reference);
    const max=bs.length?3:race==='undead'||R.V4_SIMPLE_L4.has(type)?4:3;
    const text=selected?.description||description,art=R.cardBuildingImageTag(type,'lexBuildingImg',race);
    const body=(d.unit?productionFacts(R,reference,type,level)+(selected?`<p class="codexBranchEffect">${effectText(selected.description)}</p>`:''):type==='keep'?capitalFacts(R,race,level,reference)+(selected?`<p class="codexBranchEffect">${effectText(selected.description)}</p>`:''):`<p>${effectText(text)}</p>`)+(race==='undead'?buildingUpkeep(R,type,reference):'');
    const meta = '';
    const price = type === 'keep' ? '' : constructionPrice(R, cost, race);
    return `<article class="rlCodexCard" data-codex-building="${type}" data-race="${race}">${face({id:type,kind:'building',race,name:race === 'orc' && type === 'keep' ? 'Ork főépület' : d.name,category:d.category,art,body,meta,price,mark:uniqueBuildingMark(R,reference,type),footprint:productionFootprint(R,reference,type),metaInBody:!!d.unit})}
      <nav class="lexLevels" aria-label="${esc(d.name)} szintje">${Array.from({length:max},(_,i)=>`<button type="button" data-codex-level="${i+1}" aria-pressed="${level===i+1}">L${i+1}</button>`).join('')}${bs.map((b,i)=>`<button type="button" data-codex-level="4" data-codex-branch="${esc(b.id)}" title="${bs.length>1?esc(b.name):'L4'}" aria-pressed="${level===4&&branch===b.id}">L4${bs.length>1?'/'+String.fromCharCode(65+i):''}</button>`).join('')}</nav>
      ${selected&&bs.length>1?`<p class="deckBuildingBranch"><b>${esc(selected.name)}</b></p>`:''}</article>`;
  }

  function upgrade(item, kind, race, city = null, summary = null, {owned = !!city} = {}) {
    if(kind==='normal') item=R.upgradeCatalog.option(item.id,item.rarity || rarities.get(item.id));
    const key = R.PICK_UNIT_IMAGES[item.id], src = R.PICK_IMAGES[item.id];
    const art = key && R.UNITS[key] ? R.unitImageTag(key, 'lexUnitImg') : src ? `<img src="${src}" alt="" loading="lazy">` : esc(item.icon || '✦');
    const reference=city || cityFor(race,'keep',1)[0];
    const preview=summary || R.upgradeCopyPreview(reference,{...item,kind});
    const changes=preview?.rows.length ? `<div class="upgradeComparison" aria-label="${owned ? 'Jelenlegi hatás' : 'Felvétel változása'}">${preview.rows.map(row=>`<span class="upgradeRow"><span class="upgradeMetric">${esc(upgradeMetricLabel(row.label))}</span><b class="upgradeValues">${owned ? `<span class="upgradeCurrent" data-effect-tone="value">${esc(row.before)}</span>` : `<span class="upgradeBefore" data-effect-tone="value">${esc(row.before)}</span> → <span class="upgradeAfter effect-positive" data-effect-tone="positive">${esc(row.after)}</span>`}</b></span>`).join('')}</div>` : '';
    return `<article class="rlCodexCard ${kind==='legendary' ? 'rlLegendCard' : ''}" data-codex-upgrade="${item.id}" data-card-type="${kind}">${face({id:item.id,kind,race,name:item.name,category:kind==='legendary' ? 'legendary' : 'common',rarity:item.rarity,art,mark:uniqueUpgradeMark(R,item.id,kind),body:`<p>${effectText(summary?.description || preview?.description || item.description)}</p>${changes}`})}${!city && R.upgradeCatalog.requirements.text({...item,kind}) ? `<p class="upgradeRequirement">${esc(R.upgradeCatalog.requirements.text({...item,kind}))}</p>`:''}${kind==='normal'&&!city ? `<nav class="lexRarities" aria-label="Ritkaság">${Object.keys(R.upgradeCatalog.editions(item.id)).map(r=>`<button type="button" data-codex-rarity="${r}" aria-pressed="${r===item.rarity}" style="--rarity-color:${R.upgradeCatalog.rarities[r].color}">${R.upgradeCatalog.rarities[r].label}</button>`).join('')}</nav>`:''}</article>`;
  }
  function unit(key, u, race) {
    const copy=UNIT_COPY[key] || {role:'Harci egység',ability:u.description || ''};
    const stats = [['Életerő', u.hp], [key==='und_lich'?'Sugár / mp':'Sebzés', u.damage], [key==='und_lich'?'Új sugár':'Támadásköz', `${u.cooldown.toLocaleString('hu-HU')} mp`], ['Hatótáv', formatMetres(u.range)], ['Mozgás', formatSpeed(u.speed)], ...(u.heal ? [['Gyógyítás', u.heal]] : u.buildingDamage ? [['Épületsebzés',u.buildingDamage]] : u.aoe ? [['Területi sugár',formatMetres(u.aoe)]] : [])];
    const body = `<p class="lexUnitAbility">${effectText(copy.ability)}</p><div class="lexUnitStats">${stats.map(([name,value]) => `<div><span>${esc(name)}</span><b>${effectText(value)}</b></div>`).join('')}</div>`;
    return `<article class="rlCodexCard lexUnitCard" data-codex-unit="${key}" data-race="${race}">${face({id:key,kind:'unit',race,name:u.name,category:'common',art:R.unitImageTag(key,'lexUnitImg'),body,meta:`<span class="rlChip">${esc(costText(u.cost, race))}</span>`})}</article>`;
  }
  function selectLevel(article, level, branch=null) {
    levels.set(`${article.dataset.race}:${article.dataset.codexBuilding}`, {level:Number(level),branch});
  }
  return { face, building, unit, upgrade, selectLevel, selectRarity: (id,rarity)=>rarities.set(id,rarity) };
}
