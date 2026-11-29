import { factionCardFrame, cardRarityPanels } from './faction-card-frame.js';
import { cardImageSource, cardArtReady } from '../assets/card-loading.js';
import upgradeArt from '../data/upgrade-art-manifest.json';
import manifest from '../data/orc-card-manifest.json';
import undeadManifest from '../data/undead-card-manifest.json';
import { assetUrl } from '../assets/urls.js';
import { createBuildingCardCopy } from './building-card-copy.js';
import { fitCardText } from './card-text-fit.js';
import { resourceIcon, symbolizeResources } from './resource-symbols.js';
import { metricDescription } from '../world/measurements.js';
import { unitTraitIcons } from './unit-traits.js';
import { commonFrameUrl, upgradeScene, hasUpgradeScene } from '../rendering/upgrade-card-art.js';
import { ORC_PATCH_ART } from '../data/orc-patch.js';

export const escapeText = (s) => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function cardFrameUrl(id, kind, race) {
  const humanBuilding=['building','building_upgrade','building_branch'].includes(kind);
  if(race==='human'&&(kind==='unit'||hasUpgradeScene(`human-${humanBuilding?'building':kind}:${id}`)))return assetUrl(upgradeArt.sources['human-frame'].file);
  if(race==='undead'&&kind==='legendary'&&hasUpgradeScene(id))return assetUrl(upgradeArt.sources['undead-legend-frame'].file);
  if (kind==='unit' || race==='undead' && kind==='normal') return commonFrameUrl(race);
  if (race==='orc' && hasUpgradeScene(id)) return assetUrl(kind==='legendary' ? 'cards/orc/upgrades/orc_transfusion.webp' : 'cards/orc/upgrades/orc_as.webp');
  if(race==='undead'&&humanBuilding&&hasUpgradeScene(`undead-building:${id}`)) {
    const reference='und_soul_anchor';
    return assetUrl('cards/undead/'+undeadManifest.cards[`building:${reference}`]);
  }
  if (race === 'undead') {
    const building = ['building','building_upgrade','building_branch'].includes(kind);
    const file = undeadManifest.cards[`${building ? 'building' : 'upgrade'}:${id}`];
    return file ? assetUrl('cards/undead/' + file) : '';
  }
  if (race !== 'orc') return '';
  const building = ['building', 'building_upgrade', 'building_branch'].includes(kind);
  let key = ORC_PATCH_ART[id] || id;
  if (!building) {
    const family = id.match(/^(orc_(?:berserker|goblin|warg|shaman|ram|troll))_(?:hp|dmg)$/)?.[1];
    if (family) key = family + '_common';
    else key = ({ orc_warrior_hp: 'orc_hp', orc_warrior_dmg: 'orc_hp', orc_bleed: 'orc_hp',
      orc_leech: 'orc_berserker_common', orc_double: 'orc_goblin_common',
      orc_spear_crit: 'orc_warg_common', orc_curse_duration: 'orc_shaman_common',
      orc_troll_regen: 'orc_troll_common' })[id] || key;
  }
  const file = manifest.cards[`${building ? 'building' : 'upgrade'}:${key}`];
  return file ? assetUrl('cards/orc/' + file) : '';
}
export function frameImage(src, eager = false, race = null) {
  if (!src) return '';
  const human=src.endsWith('/cards/human/frame.png'), loading=eager||cardArtReady()?'eager':'lazy';
  const accent=human?'<svg class="humanFrameAccent" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true"><path d="M2.9 17V86M97.1 17V86M2.9 95V139M97.1 95V139"/></svg>':'';
  const frame=`<img class="cardFrameImage" ${cardImageSource(src)} alt="" loading="${loading}" decoding="${cardArtReady()?'sync':'async'}" draggable="false">`;
  // Human cards have their own empty aperture and integrated writing panel.
  // Only older full-card illustrations need a second clipped image layer.
  const illustration=human?'':`<img class="cardIllustration" ${cardImageSource(src)} alt="" loading="${loading}" decoding="${cardArtReady()?'sync':'async'}" draggable="false">`;
  if (race === 'orc' || race === 'undead') return frame + `<span class="factionArtwork">${illustration}</span>` + factionCardFrame(race,eager);
  return accent+frame+(human?cardRarityPanels:'')+illustration;
}

export const cardTextBackdrop = '<span class="cardTextBackdrop" aria-hidden="true"></span>';

export function uniqueBuildingMark(R,c,type) {
  if (!R.isUniqueBuilding(c,type)) return '';
  return '<span class="uniqueBuildingMark" role="img" aria-label="Egyedi épület" title="Egyedi épület · egyszerre egy építhető"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="m5 10 5 5 6-9 6 9 5-5-3 14H8Z" fill="currentColor"/><path d="M8 27h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span>';
}

export function uniqueUpgradeMark(R,id,kind){
  if(!R.upgradeCatalog?.isUnique(id,kind))return '';
  return '<span class="uniqueBuildingMark uniqueUpgradeMark" role="img" aria-label="Egyedi fejlesztés" title="Egyszer választható fejlesztés"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="m5 10 5 5 6-9 6 9 5-5-3 14H8Z" fill="currentColor"/><path d="M8 27h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span>';
}

export function constructionPrice(R, cost, race) {
  const resources = race === 'undead' ? ['wood'] : ['wood', 'stone'];
  const rows = resources.map(key => {
    const amount = Math.ceil(cost[key] || 0);
    const icon = resourceIcon(R,key,race);
    return `<span class="costRow" data-cost-resource="${key}" data-cost-amount="${amount}"><b>${amount.toLocaleString('hu-HU')}</b>${icon}</span>`;
  }).join('');
  return `<span class="constructionPrice" aria-label="Építési költség: ${escapeText(R.cardBuildingCopy.costText(cost, race))}">${rows}</span>`;
}

export function productionFacts(R, c, type, level, {before = null, compact = false} = {}) {
  const d = R.buildingDefinition(c, type), key = d.unit;
  if (!key) return '';
  const fmt = n => Number.isFinite(n) ? n.toLocaleString('hu-HU', {maximumFractionDigits: 2}) : '—';
  const time = R.previewTrainingTime(c, type, level);
  const previous = before === null ? '' : `${fmt(R.previewTrainingTime(c, type, before))} → `;
  const cost = R.cardBuildingCopy.costText(R.unitCost(c, key), c.race).replace(/, /g, ' · ');
  return `<div class="productionFacts${compact ? ' compact' : ''}"><div><span class="producerUnitName">${compact ? 'Képzés' : escapeText(R.UNITS[key].name)}${unitTraitIcons(R,key,c,'inlineTraits')}</span> <b>◷ ${escapeText(previous + fmt(time))} mp</b></div><div><span>Egységár</span> <b>${escapeText(cost)}</b></div></div>`;
}

export function buildingUpkeep(R,type,c=R.P) {
  const amount=R.buildingDefinition(c,type)?.upkeep;
  return type==='keep' || amount === undefined ? '' : `<div class="pickUpkeep inText upkeepFact"><span>Fenntartás</span><b class="effect-negative">−${amount.toLocaleString('hu-HU')} ${resourceIcon(R,'soul','undead')}/mp</b></div>`;
}

export function capitalFacts(R,race,level,city=null) {
  const values=new Map(R.cardBuildingCopy.metrics(race,'keep',level,city).rows);
  const row=(label,value)=>`<div class="capitalFact"><span>${label}</span><b>${value}</b></div>`;
  const resources=race==='undead'?['wood']:['wood','stone','food'];
  const rate=values.get('Termelés').match(/[+−-]?\d+(?:[,.]\d+)?/u)?.[0]||'0';
  const production=`${rate} ${resources.map(key=>resourceIcon(R,key,race)).join(' ')}`;
  const storage=race==='undead'?'':row('Tároló',`${values.get('Tároló').split(' /')[0]} ${resources.map(key=>resourceIcon(R,key,race)).join(' ')}`);
  return `<div class="capitalFacts"><div class="capitalGroup">${row('Életerő',values.get('Életerő'))}${row('Sereghely',values.get('Sereghely'))}${row('Kapu',values.get('Kapu'))}</div><div class="capitalGroup">${row('Termelés /mp',production)}${storage}</div></div>`;
}

export function productionFootprint(R, c, type) {
  const cells=R.cityBuildingCells(c,{type,row:0,col:0,rotation:0});
  const rows=Math.max(...cells.map(([r])=>r))+1,cols=Math.max(...cells.map(([,col])=>col))+1;
  const occupied=new Set(cells.map(([r,col])=>`${r}:${col}`));
  const icons=Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,col)=>`<i class="${occupied.has(`${r}:${col}`)?'on':'off'}"></i>`).join('')).join('');
  return `<span class="pickFootprint" role="img" aria-label="${cells.length} mező" style="--fp-cols:${cols};--fp-rows:${rows}">${icons}</span>`;
}

const mechanics = /mérg\w*|méreg\w*|tűz\w*|égés\w*|égési\w*|fagy\w*|lassít\w*|vérz\w*|átok\w*|átk\w*|pajzs\w*|gyógy\w*|regener\w*/giu;
const theme = (word) => /mérg|méreg/i.test(word) ? 'poison' : /tűz|égés|égési/i.test(word) ? 'fire'
  : /fagy|lassít/i.test(word) ? 'frost' : /vérz/i.test(word) ? 'bleed'
  : /átok|átk/i.test(word) ? 'curse' : /pajzs/i.test(word) ? 'shield' : 'heal';

// A reduction in price is a benefit; a reduction in our units' health is a penalty.
// Unmodified quantities (costs, ranges, thresholds) remain neutral.
function numberTone(input, match) {
  const before = input.slice(0, match.index), after = input.slice(match.index + match[0].length);
  const clauseBefore = before.split(/[;.!?\n]|\bde\b/iu).at(-1);
  const clauseAfter = after.split(/[;.!?\n]|\bde\b/iu)[0].split(/[+−-]?\d/u)[0];
  const context = clauseBefore + match[0] + clauseAfter;
  const n = Number(match[0].replace(/[+%×\s]/g, '').replace('−', '-').replace(',', '.'));
  if (/HP-val indul|kezdőéleterő|induló életerő/iu.test(clauseAfter) && n < 100) return 'negative';
  if (/(?:épséget|életerőt) veszít|lassabban mozog|tovább tart/iu.test(clauseAfter)) return 'negative';
  if (n === 0 && /sebzése\s*$/iu.test(clauseBefore)) return 'negative';
  const expense = /(?:költség|egységár|képzési ár|fenntartás|lélekfogyasztás|képzési idő|idézési idő|gyártási idő|várakozás|idő két gyógyítás|kapott (?:fizikai )?sebzés)/iu;
  const enemy = /ellenség|ellenfél|célpont|megjelölt|átok|átkai|átkok|fagyasztás/iu.test(clauseBefore);
  const saving = /olcsóbb|rövidebb|kevesebb/iu.test(clauseAfter);
  if (saving && /%|^[+−-]/u.test(match[0])) return 'positive';
  if (expense.test(context) && /[+−-]|×/u.test(match[0])) return enemy ? (n < 0 ? 'negative' : 'positive') : (n < 0 ? 'positive' : 'negative');
  if (/^[−-]/u.test(match[0])) return enemy ? 'positive' : 'negative';
  if (/^\+/u.test(match[0])) return 'positive';
  if (/×$/u.test(match[0])) return 'positive';
  if (/%$/u.test(match[0]) && !/életerő alatt|eséllyel elhibázza|hiányzó életerő/iu.test(clauseAfter)) return 'positive';
  return 'value';
}

export function effectText(text) {
  const input = metricDescription(text);
  const terms = [...input.matchAll(mechanics)];
  const tokens = /[+−-]?\d+(?:[,.]\d+)?(?:\s?[%×])?|mérg\p{L}*|méreg\p{L}*|tűz\p{L}*|égés\p{L}*|égési\p{L}*|fagy\p{L}*|lassít\p{L}*|vérz\p{L}*|átok\p{L}*|átk\p{L}*|pajzs\p{L}*|gyógy\p{L}*|regener\p{L}*/giu;
  let out = '', end = 0;
  for (const m of input.matchAll(tokens)) {
    out += escapeText(input.slice(end, m.index));
    let color = /\d/u.test(m[0]) ? numberTone(input, m) : theme(m[0]);
    if (color === 'value') {
      const near = terms.filter(t => Math.abs(t.index - m.index) < 45 &&
        !/[.;\n]/u.test(input.slice(Math.min(t.index, m.index), Math.max(t.index, m.index))));
      near.sort((a, b) => Math.abs(a.index - m.index) - Math.abs(b.index - m.index));
      if (near[0]) color = theme(near[0][0]);
    }
    out += `<span class="effectValue effect-${color}">${escapeText(m[0])}</span>`;
    end = m.index + m[0].length;
  }
  return out + escapeText(input.slice(end));
}

// Decorate text nodes only: generated resource icons and attributes remain intact.
export function decorateEffects(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('.effectValue, h3, .ctype, .cardname')) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (!/\d|méreg|mérg|tűz|égés|fagy|pajzs|vérz|átok|gyógy/i.test(node.textContent)) continue;
    const template = document.createElement('template');
    const tone = node.parentElement.closest('[data-effect-tone]')?.dataset.effectTone;
    template.innerHTML = tone ? `<span class="effectValue effect-${tone}">${escapeText(node.textContent)}</span>` : effectText(node.textContent);
    node.replaceWith(template.content);
  }
}

export function installCardPresentation(R) {
  R.cardBuildingCopy = createBuildingCardCopy(R);
  // The filter affects a clipped copy of the illustration, preserving the original frame.
  const treatment = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  treatment.setAttribute('aria-hidden', 'true');
  treatment.setAttribute('width', '0'); treatment.setAttribute('height', '0');
  treatment.style.position = 'absolute';
  treatment.innerHTML = `<defs><filter id="card-painterly" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".45"/><feColorMatrix type="saturate" values=".82"/><feComponentTransfer>${['R','G','B'].map(c=>`<feFunc${c} type="discrete" tableValues="${Array.from({length:20},(_,i)=>(.025+i*.95/19).toFixed(3)).join(' ')}"/>`).join('')}</feComponentTransfer></filter></defs>`;
  document.body.append(treatment);
  const choices = R.renderChoice;
  R.renderChoice = (options, ...args) => {
    R.hideTerrainTooltip();
    const out = choices(options, ...args);
    R.$$('#choiceList .choice').forEach((card, i) => {
      const o = options[i], src = cardFrameUrl(o.id, o.kind, R.P.race);
      const body = card.querySelector('.choiceBody');
      const producer = ['building','building_upgrade','building_branch'].includes(o.kind) && R.BUILDINGS[o.id]?.unit;
      let producerCity=R.P;
      if (['building', 'building_upgrade'].includes(o.kind)) {
        const level = o.kind === 'building_upgrade' ? R.upgradeTargetLevel(R.P, o.id) : R.levelOf(R.P, o.id);
        const model = R.cardBuildingCopy.metrics(R.P.race, o.id, level, R.P);
        body.innerHTML = producer ? productionFacts(R, R.P, o.id, level, {before: o.kind === 'building_upgrade' ? R.levelOf(R.P,o.id) : null}) : o.id==='keep' ? capitalFacts(R,R.P.race,level) : `<p>${effectText(model.description)}</p>`;
      }
      if (o.kind === 'building_branch') {
        const branches = R.P.race === 'undead' ? window.__ROADLORDS_UNDEAD__.buildings[o.id]?.branches
          : R.P.race === 'orc' && o.id === 'keep' ? window.__ROADLORDS_ORCS__.keepBranches : R.V4_BRANCHES[o.id];
        body.innerHTML = `<p>${effectText(branches?.find(b => b.id === o.branch)?.description || o.description)}</p>`;
        if (producer) {
          const preview = {...R.P, levels:{...R.P.levels,[o.id]:4}, l4Branches:{...R.P.l4Branches,[o.id]:o.branch}};
          producerCity=preview;
          body.insertAdjacentHTML('beforeend', productionFacts(R, preview, o.id, 4, {compact:true}));
        }
      }
      if (R.P.race === 'undead' && ['building','building_upgrade','building_branch'].includes(o.kind) && o.id !== 'keep') {
        body.insertAdjacentHTML('beforeend', buildingUpkeep(R,o.id));
      }
      if (['building','building_upgrade','building_branch'].includes(o.kind)) {
        card.dataset.frame=R.buildingDefinition(producerCity,o.id).category || 'support';
        const art = card.querySelector('.choiceArt');
        art.querySelectorAll('.pickCD,.pickUnitCost,.pickFootprint').forEach(el => el.remove());
        art.insertAdjacentHTML('beforeend', productionFootprint(R,producerCity,o.id));
        card.insertAdjacentHTML('beforeend', uniqueBuildingMark(R,producerCity,o.id));
      }
      else if(o.kind==='normal'||o.kind==='legendary'){card.dataset.frame=o.kind==='normal'?'common':'legendary';card.insertAdjacentHTML('beforeend',uniqueUpgradeMark(R,o.id,o.kind));}
      card.classList.add('illustratedCard');
      card.dataset.race=R.P.race;
      card.insertAdjacentHTML('afterbegin', cardTextBackdrop);
      if (o.kind === 'building') {
        card.insertAdjacentHTML('beforeend', constructionPrice(R, R.buildPrice(R.P, o.id), R.P.race));
        card.querySelector('.choiceFooter').textContent = R.isUniqueBuilding(producerCity,o.id) ? 'EGYEDI ÉPÜLET' : 'ÉPÜLET';
      }
      card.querySelector('.ctype')?.remove();
      const tag=card.querySelector('.picktag');
      if(o.kind==='normal') {
        const model=R.upgradeCatalog.option(o.id,o.rarity), label=R.upgradeCatalog.rarities[model.rarity].label;
        card.dataset.upgradeRarity=model.rarity;
        const count=R.upgradeCatalog.count(R.P,o.id);
        if(tag)tag.textContent=count ? `${label} · ×${count}` : label;
        const footer=card.querySelector('.choiceFooter');if(footer)footer.textContent=label;
      }
      const branchTag=card.querySelector('.branchTag');
      if(branchTag)branchTag.textContent='L3 → L4';
      if (src) {
        card.classList.add('hasCardFrame');
        card.insertAdjacentHTML('afterbegin', frameImage(src, true, R.P.race));
        card.querySelector('.choiceArt')?.querySelectorAll(':scope > img, :scope > .undeadBuildingArt').forEach(el => el.remove());
      }
      card.insertAdjacentHTML('beforeend',upgradeScene(R,o.id,o.kind,R.P.race));
      if(o.kind==='normal'&&R.PICK_UNIT_IMAGES[o.id]) card.insertAdjacentHTML('beforeend',unitTraitIcons(R,R.PICK_UNIT_IMAGES[o.id],R.P,'cardPortraitTraits'));
      decorateEffects(body);
      symbolizeResources(card,R,R.P.race);
      fitCardText(card);
    });
    return out;
  };
  const builds = R.renderBuildList;
  R.renderBuildList = (...args) => {
    const out = builds(...args);
    R.$$('#buildList .buildcard').forEach(card => {
      const type = card.dataset.k, src = cardFrameUrl(type, 'building', R.P.race);
      const d = R.BUILDINGS[type], level = R.levelOf(R.P, type);
      const model = R.cardBuildingCopy.metrics(R.P.race, type, level, R.P);
      card.classList.add('illustratedBuildCard', 'illustratedCard');
      card.dataset.race=R.P.race;card.dataset.frame=d.category||'support';
      if (src) card.classList.add('hasCardFrame');
      const upkeep = R.P.race === 'undead' ? buildingUpkeep(R,type) : '';
      card.innerHTML = `${frameImage(src, false, R.P.race)}${upgradeScene(R,type,'building',R.P.race)}${cardTextBackdrop}${uniqueBuildingMark(R,R.P,type)}<h3 class="cardname">${escapeText(d.name)}</h3><span class="cardart card-media">${src ? '' : R.cardBuildingImageTag(type, 'cardBuildingImage')}${productionFootprint(R,R.P,type)}</span>${constructionPrice(R,R.buildPrice(R.P,type),R.P.race)}<span class="cardinfo">${d.unit ? productionFacts(R,R.P,type,level) : `<p>${effectText(model.description)}</p>`}${upkeep}</span><span class="cardFooter">${R.isUniqueBuilding(R.P,type) ? 'EGYEDI ÉPÜLET' : 'ÉPÜLET'} · L${level}</span>`;
      card.setAttribute('aria-label', d.name);
      card.removeAttribute('title');
      decorateEffects(card.querySelector('.cardinfo'));
      symbolizeResources(card,R,R.P.race);
      fitCardText(card);
    });
    R.updateBuildAffordabilityV497();
    return out;
  };
  Object.assign(window.__ROADLORDS__, { renderChoice: R.renderChoice, renderBuildList: R.renderBuildList });
  R.renderBuildList();
}
