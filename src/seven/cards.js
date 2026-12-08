import {createCodexCards} from '../ui/codex-cards.js';
import {effectText,escapeText} from '../ui/card-presentation.js';
import {hydrateCardImages} from '../assets/card-loading.js';
import {fitCardText} from '../ui/card-text-fit.js';
import {unitTraitIcons} from '../ui/unit-traits.js';
import {resourceIcon} from '../ui/resource-symbols.js';
import {HQ_ICONS,ACTION_ICONS} from './icons.js';
import {formatMetres,formatSpeed} from '../world/measurements.js';
import {SEVEN_BUILDINGS as D,levelScale,SLOT_BALANCE as B} from './data.js';

// The prototype uses the codex's actual frame, scene atlas, typography and text
// panels. Only its new rules supply the live values inside those panels.
export function createSevenCards(R,S){
 const codex=createCodexCards(R);
 const faceOf=html=>{const template=document.createElement('template');template.innerHTML=html;return template.content.querySelector('.cardFace').outerHTML;};
 function compactBody(c,b){
  const d=D[b.type],n=b.level-1,power=S.power(c,b),number=v=>v.toLocaleString('hu-HU',{maximumFractionDigits:1});
  const stat=(icon,value,label='')=>`<div class="seven-card-stat" title="${escapeText(label)}"><span>${icon}</span><b>${effectText(value)}</b></div>`;
  if(typeof d.economy==='string')return stat(resourceIcon(R,d.economy,c.race,true),'+'+number(S.producerOutput(b)[d.economy])+'/mp');
  switch(S.effect(b)){
   case'warehouse':return stat(HQ_ICONS.storage,'+'+number(S.capacityBonus(c,b)),'Tárolókapacitás mindhárom nyersanyaghoz');
   case'house':case'crypt':return stat(HQ_ICONS.army,'+'+number(S.capacityBonus(c,b)),'Sereghely');
   case'hut':return stat(HQ_ICONS.army,'+'+number(S.capacityBonus(c,b))+' / +'+number(S.capacityBonus(c,b)),'Sereg és helyőrség');
   case'work':return stat(resourceIcon(R,'wood',c.race,true),'+'+number(S.producerOutput(b).wood)+'/mp')+stat(resourceIcon(R,'stone',c.race,true),'+'+number(S.producerOutput(b).stone)+'/mp');
   case'hunt':return stat(resourceIcon(R,'food',c.race,true),'+'+number(S.producerOutput(b).food)+'/mp');
   case'well':return stat(resourceIcon(R,'wood',c.race,true),'+'+number(S.producerOutput(b).wood)+'/mp');
   case'overseer':return `<p>${effectText('+'+number((B.overseerBase+B.overseerGrowth*n)*power*100)+'% képzés')}</p><p>80% HP-val indul</p>`;
   case'arena':return stat('★',number(Math.min(1,(B.arenaBase+B.arenaGrowth*n/(n+B.arenaScale))*power)*100)+'% elit');
   case'fortitude':return `<p>${effectText('+'+number(B.fortitudeHp*levelScale(b.level)*power*100)+'% HP')}</p><p>${effectText('−'+number(Math.min(.9,B.fortitudeDamage*power)*100)+'% sebzés')}</p>`;
   case'blood_armor':return `<p>${effectText(number((B.bloodArmorBase+B.bloodArmorGrowth*n)*power*100)+'% HP → Pajzs')}</p>`;
   case'war_drums':return `<p>${effectText('+'+number((B.drumSpeed+B.drumGrowth*n)*power*100)+'% támadási sebesség')}</p><p>${effectText('−0,5% HP / támadás')}</p>`;
   case'relay':return `<p>${number(Math.min(B.relayMaximum,(B.relayBase+B.relayGrowth*n)*power)*100)}% → +1 szint</p><p>Katonai pár: dupla esély</p>`;
   case'plague':return `<p>${effectText('+'+number((B.plagueBase+B.plagueGrowth*n)*power)+' Méreg / találat')}</p>`;
   case'rebirth':return `<p>${number(Math.min(B.rebirthMaximum,(B.rebirthBase+B.rebirthGrowth*n)*power)*100)}% visszatérés</p><p>50% HP-val</p>`;
   case'garden':return `<p>${number(Math.min(B.gardenMaximum,(B.gardenBase+B.gardenGrowth*n+.02*R.countNormal(c,'garden_chance'))*power)*100)}% feltámasztás</p><p>Katonai szomszéd típusa</p>`;
   case'bank':return `<p>+${number(Math.min(.1,(.05+.005*n)*power)*100)}% / perc</p><p>+${number((200+40*n)*power)} hitel</p><p>+${number((1+.1*n)*power*100)}% tároló</p>`;
   case'territory':return `<p>+${number((5+2*n)*power)} m térfél</p><p>+${number((.05+.01*n)*power*100)}% terjeszkedés</p>`;
   case'dark_tower':{const t=S.towerProfile(c,b);return `<p>${t.targets} sugár</p><p>${number(t.damage)}/mp · +${number(t.ramp)}/mp</p>`;}
   case'portal':return `<p>${number(S.portalProfile(c).duration)} mp aktív</p><p>◷ ${number(S.portalProfile(c).cooldown)} mp</p>`;
   case'mirror':{const e=S.resolve(c,b);return e?.copySource?`<p>${escapeText(D[e.type].name)}</p><p>Másolt szint: ${e.level}</p>`:'<p>Bal szomszédját másolja</p>';}
   case'guardhouse':return stat(HQ_ICONS.garrison,'+'+number(S.capacityBonus(c,b)),'Helyőrségi férőhely');
   case'armorsmith':return stat(HQ_ICONS.garrison,'+'+number((30+3*n)*power)+'%','Kezdőpajzs a szomszédos termelők egységeinek');
   case'tavern':return `<p>${effectText('+'+number((30+3*n)*power)+'% sebzés')}</p><p>${effectText('−'+number(Math.min(90,(10+n)*power))+'% támadási sebesség')}</p>`;
   case'townhall':return stat('◀ ⚙ ▶','+'+number((100+10*n)*power)+'%','Szomszédos támogatók hatása');
   case'seven_brothel':return stat('★','+'+number((100+5*n)*power)+'%','Legendásesély relatív bónusza');
   case'library':return stat('↻','+'+number(power)+' / '+number(S.supportPeriod(b))+' mp');
   case'mastersguild':return stat('↑','+'+Math.floor(power)+' / '+number(S.supportPeriod(b))+' mp');
   case'seven_gym':{const profile=S.gymProfile(c,b);return profile.neighbors.length?`<p>+1 ingyenes egység</p>${stat('◷',number(profile.time)+' mp','Az egyik katonai szomszéd egységét képezi')}`:'<p class="seven-inactive">Katonai szomszéd kell</p>';}
   case'seven_chancery':return stat('▱▱',number(Math.min(80,(10+n)*power))+'%','Két lap elvitele');
   case'guildhouse':return stat(HQ_ICONS.production,'+'+number((50+5*n)*power)+'%');
   case'seven_merchant':return stat('◈',number(10000/(levelScale(b.level)*power)),'Ennyi megtermelt nyersanyag után egy választás');
   case'builders':return stat('↑','−'+number(Math.min(80,(20+.8*n)*power))+'%','Szomszédok fejlesztési költsége');
   default:return `<p>${effectText(S.description(c,b))}</p>`;
  }
 }
 function building(c,b,placed=false,compact=false){
  const d=D[b.type],art=d.art||b.type,definition=R.BUILDINGS[b.type];
  let body=compact?compactBody(c,b):`<p>${effectText(S.description(c,b))}</p>`;
  if(d.unit){
   const p=S.profile(c,b),cost=R.cardBuildingCopy.costText(Object.fromEntries(R.RES.map(k=>[k,(p.cost[k]||0)*p.paid])),c.race),time=p.time.toLocaleString('hu-HU',{maximumFractionDigits:1});
   body=`<div class="seven-producer-pick"><div><strong>${escapeText(R.UNITS[p.unit].name)}${p.batch>1?' ×'+p.batch:''}</strong>${unitTraitIcons(R,p.unit,c,'inlineTraits')}</div><div><b>◷ ${time} mp</b></div><div>${escapeText(cost)}</div></div>`;
   if(compact)body=`<div class="seven-producer-summary"><div><strong>${escapeText(R.UNITS[p.unit].name)}${p.batch>1?' ×'+p.batch:''}</strong><b>◷ ${time} mp</b></div><div title="Egy teljes képzés költsége">${escapeText(cost)}</div></div>`;
  }
  let html=codex.face({id:art,kind:'building',race:c.race,name:d.name,category:definition?.category||'support',art:R.cardBuildingImageTag(art,'lexBuildingImg',c.race),body,price:''});
  if(d.legendary)html=html.replace('cardFace illustratedCard','cardFace illustratedCard seven-legendary-building').replace('>ÉPÜLET</span>','>LEGENDÁS ÉPÜLET</span>').replace('<header class="rlCodexCardHead">','<span class="slot-legendary-mark" title="Legendás épület" aria-label="Legendás épület">✦</span><header class="rlCodexCardHead">');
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
 function upgrade(c,o,summary=null){o={...o,description:S.optionCopy(c,o)};if(summary)summary={...summary,description:S.optionCopy(c,{...o,description:summary.description})};return faceOf(codex.upgrade(o,o.kind,c.race,c,summary,{owned:!!summary}));}
 function seal(c,o){
  const art=o.target?(D[o.target]?.art||o.target):c.race==='orc'?'orc_as':c.race==='undead'?'gen_soul_abundance':'production',kind=o.target?'building':'normal';
  return codex.face({id:art,kind,race:c.race,name:o.name,category:'common',rarity:kind==='normal'?'common':null,art:'',mark:`<span class="seven-seal-tag">${ACTION_ICONS.seal}<b>PECSÉT</b></span>`,body:`<p>${effectText(o.description)}</p>`}).replace(/<span class="cardFooter">.*?<\/span>/,'<span class="cardFooter">PECSÉT</span>');
 }
 const capital=c=>codex.face({id:'keep',kind:'building',race:c.race,name:R.FACTIONS[c.race]?.capital||R.BUILDINGS.keep.name,category:'support',art:R.cardBuildingImageTag('keep','lexBuildingImg',c.race),body:`<div class=\"slot-capital-facts\"><p>♥ ${Math.round(c.maxHp).toLocaleString('hu-HU')} HP</p><p>⚔ ${c.armyCap||60} · ⛨ ${c.garrisonCap||25}</p><p>Termelés, tároló, sereg, helyőrség és fal külön fejleszthető.</p></div>`,price:''});
 const choice=(c,o,unitView=false)=>['building','level'].includes(o.kind)?(unitView&&D[o.id].unit?unit(c,{type:o.id,level:1,id:'preview'},true):building(c,{type:o.id,level:1,id:'preview'})):o.kind==='seal'?seal(c,o):upgrade(c,o);
 const refresh=root=>{hydrateCardImages(root);requestAnimationFrame(()=>root.querySelectorAll('.cardFace').forEach(fitCardText));};
 return {building,unit,upgrade,seal,capital,choice,refresh};
}
