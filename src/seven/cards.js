import {createCodexCards} from '../ui/codex-cards.js';
import {effectText,escapeText} from '../ui/card-presentation.js';
import {hydrateCardImages} from '../assets/card-loading.js';
import {fitCardText} from '../ui/card-text-fit.js';
import {symbolizeResourceHtml} from '../ui/resource-symbols.js';
import {unitTraitIcons} from '../ui/unit-traits.js';
import {ACTION_ICONS} from './icons.js';
import {formatMetres,formatSpeed} from '../world/measurements.js';
import {SEVEN_BUILDINGS as D} from './data.js';

// The prototype uses the codex's actual frame, scene atlas, typography and text
// panels. Only its new rules supply the live values inside those panels.
export function createSevenCards(R,S){
 const codex=createCodexCards(R);
 const faceOf=html=>{const template=document.createElement('template');template.innerHTML=html;return template.content.querySelector('.cardFace').outerHTML;};
 function building(c,b,placed=false,compact=false){
  const d=D[b.type],art=d.art||b.type,definition=R.BUILDINGS[b.type];
  let body=`<p>${effectText(S.description(c,b))}</p>`;
  if(d.unit){
   const p=S.profile(c,b),cost=R.cardBuildingCopy.costText(Object.fromEntries(R.RES.map(k=>[k,(p.cost[k]||0)*p.paid])),c.race),time=p.time.toLocaleString('hu-HU',{maximumFractionDigits:1});
   body=`<div class="seven-producer-pick"><div><strong>${escapeText(R.UNITS[p.unit].name)}${p.batch>1?' ×'+p.batch:''}</strong>${unitTraitIcons(R,p.unit,c,'inlineTraits')}</div><div><b>◷ ${time} mp</b></div><div>${escapeText(cost)}</div></div>`;

  }
  let html=codex.face({id:art,kind:'building',race:c.race,name:d.name,category:definition?.category||'support',art:R.cardBuildingImageTag(art,'lexBuildingImg',c.race),body,price:''});
  if(d.legendary)html=html.replace('cardFace illustratedCard','cardFace illustratedCard seven-legendary-building').replace('>ÉPÜLET</span>','>LEGENDÁS ÉPÜLET</span>').replace('<header class="rlCodexCardHead">','<span class="slot-legendary-mark" title="Legendás épület" aria-label="Legendás épület">✦</span><header class="rlCodexCardHead">');
  if(d.unique)html=html.replace('<header class="rlCodexCardHead">','<span class="slot-unique-mark" title="Egyedi épület" aria-label="Egyedi épület">◆</span><header class="rlCodexCardHead">');
  return compact?html.replace('cardFace illustratedCard','cardFace illustratedCard seven-compact-card'):html;
 }
 function unit(c,b,compact=true){
  const key=S.profile(c,b).unit,entry=S.entry(c,b,key,{produced:false}),st=R.statsFor(c,entry),base=R.UNITS[key];
  if(!compact)return faceOf(codex.unit(key,{...base,hp:st.hp,damage:key==='priest'&&R.hasLeg(c,'sacred_vow')?0:st.dmg,heal:st.heal??base.heal,cooldown:st.cooldown,range:st.range,speed:st.speed},c.race));
  const number=v=>Number(v).toLocaleString('hu-HU',{maximumFractionDigits:1});
  const extra=st.heal>0?['✚',number(st.heal),'Gyógyítás']:st.aoe>0?['◎',formatMetres(st.aoe),'Területi sugár']:entry.shieldPct>0?['◈',Math.round(entry.shieldPct*100)+'%','Kezdőpajzs']:['⧖',number(S.profile(c,b).time)+'s','Képzési idő'];
  const stats=[['♥',number(st.hp),'Életerő'],['⚔',number(key==='priest'&&R.hasLeg(c,'sacred_vow')?0:st.dmg),'Sebzés'],['◷',number(st.cooldown)+'s','Támadásköz'],['↔',formatMetres(st.range),'Hatótáv'],['➜',formatSpeed(st.speed),'Mozgás'],extra];
  const body=`<div class="seven-unit-stats">${stats.map(([icon,value,label])=>`<span title="${label}"><i aria-label="${label}">${icon}</i><b>${value}</b></span>`).join('')}</div>`;
  return codex.face({id:key,kind:'unit',race:c.race,name:base.name,category:'common',art:R.unitImageTag(key,'lexUnitImg'),body}).replace('cardFace illustratedCard','cardFace illustratedCard seven-unit-card');
 }
 function tile(c,b,unitView=false){
  const d=D[b.type],effective=S.resolve(c,b),key=D[effective.type]?.unit&&S.profile(c,effective).unit;
  let body=`<p>${effectText(S.description(c,b))}</p>`;
  if(unitView){const template=document.createElement('template');template.innerHTML=unit(c,effective,true);body=template.content.querySelector('.rlCodexContent').innerHTML;}
  const art=unitView?R.unitImageTag(key,'lexUnitImg'):R.cardBuildingImageTag(d.art||b.type,'lexBuildingImg',c.race);
  const military=d.unit&&!unitView?S.profile(c,b):null;
  if(military)body=`<p>${escapeText(R.UNITS[military.unit].name)}${military.batch>1?' ×'+military.batch:''} · ◷ ${military.time.toLocaleString('hu-HU',{maximumFractionDigits:1})} mp</p><p>${escapeText(R.cardBuildingCopy.costText(Object.fromEntries(R.RES.map(k=>[k,(military.cost[k]||0)*military.paid])),c.race))}</p>`;
  return `<div class="seven-building-tile"><header>${escapeText(unitView?R.UNITS[key].name:d.name)}${d.unique?'<span title="Egyedi épület">◆</span>':''}</header><div class="seven-tile-art">${art}</div><div class="seven-tile-copy">${symbolizeResourceHtml(body,R,c.race)}</div></div>`;
 }
 function upgrade(c,o,summary=null){o={...o,description:S.optionCopy(c,o)};if(summary)summary={...summary,description:S.optionCopy(c,{...o,description:summary.description})};return faceOf(codex.upgrade(o,o.kind,c.race,c,summary,{owned:!!summary}));}
 function seal(c,o){
  const art=o.target?(D[o.target]?.art||o.target):c.race==='orc'?'orc_as':c.race==='undead'?'gen_soul_abundance':'production',kind=o.target?'building':'normal';
  return codex.face({id:art,kind,race:c.race,name:o.name,category:'common',rarity:kind==='normal'?'common':null,art:'',mark:`<span class="seven-seal-tag">${ACTION_ICONS.seal}<b>PECSÉT</b></span>`,body:`<p>${effectText(o.description)}</p>`}).replace(/<span class="cardFooter">.*?<\/span>/,'<span class="cardFooter">PECSÉT</span>');
 }
 const capital=c=>codex.face({id:'keep',kind:'building',race:c.race,name:R.FACTIONS[c.race]?.capital||R.BUILDINGS.keep.name,category:'support',art:R.cardBuildingImageTag('keep','lexBuildingImg',c.race),body:`<div class=\"slot-capital-facts\"><p>♥ ${Math.round(c.maxHp).toLocaleString('hu-HU')} HP</p><p>⚔ ${c.armyCap||60} · ⛨ ${c.garrisonCap||25}</p><p>Termelés, tároló, sereg, helyőrség és fal külön fejleszthető.</p></div>`,price:''});
 const choice=(c,o,unitView=false)=>['building','level'].includes(o.kind)?(unitView&&D[o.id].unit?unit(c,{type:o.id,level:1,id:'preview'},true):building(c,{type:o.id,level:1,id:'preview'})):o.kind==='seal'?seal(c,o):upgrade(c,o);
 const refresh=root=>{hydrateCardImages(root);requestAnimationFrame(()=>{root.querySelectorAll('.cardFace').forEach(fitCardText);for(const node of root.querySelectorAll('.seven-tile-copy')){node.style.fontSize='';let size=parseFloat(getComputedStyle(node).fontSize);while(node.scrollHeight>node.clientHeight+1&&size>12){size--;node.style.fontSize=size+'px';}}});};
 return {building,unit,tile,upgrade,seal,capital,choice,refresh};
}
