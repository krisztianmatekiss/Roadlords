import {createCodexCards} from '../ui/codex-cards.js';
import {effectText,escapeText} from '../ui/card-presentation.js';
import {hydrateCardImages} from '../assets/card-loading.js';
import {fitCardText} from '../ui/card-text-fit.js';
import {unitTraitIcons} from '../ui/unit-traits.js';
import {HQ_ICONS,ACTION_ICONS} from './icons.js';
import {formatMetres,formatSpeed} from '../world/measurements.js';
import {SEVEN_BUILDINGS as D,levelScale} from './data.js';

// The prototype uses the codex's actual frame, scene atlas, typography and text
// panels. Only its new rules supply the live values inside those panels.
export function createSevenCards(R,S){
 const codex=createCodexCards(R);
 const faceOf=html=>{const template=document.createElement('template');template.innerHTML=html;return template.content.querySelector('.cardFace').outerHTML;};
 function compactBody(c,b){
  const d=D[b.type],n=b.level-1,power=S.power(c,b),number=v=>v.toLocaleString('hu-HU',{maximumFractionDigits:1});
  const stat=(icon,value,label='')=>`<div class="seven-card-stat" title="${escapeText(label)}"><span>${icon}</span><b>${effectText(value)}</b></div>`;
  if(d.economy)return stat(R.resourceIconTag(d.economy,true),'+'+number(levelScale(b.level))+'/mp');
  switch(b.type){
   case'warehouse':return stat(HQ_ICONS.storage,'+'+number((150+30*n)*power),'Tárolókapacitás mindhárom nyersanyaghoz');
   case'house':return stat(HQ_ICONS.army,'+'+number((10+3*n)*power),'Sereghely');
   case'guardhouse':return stat(HQ_ICONS.garrison,'+'+number((10+3*n)*power),'Helyőrségi férőhely');
   case'armorsmith':return stat(HQ_ICONS.garrison,'+'+number((30+3*n)*power)+'%','Kezdőpajzs a szomszédos termelők egységeinek');
   case'tavern':return `<p>${effectText('+'+number((30+3*n)*power)+'% sebzés')}</p><p>${effectText('Támadásköz +'+number((10+n)*power)+'%')}</p>`;
   case'townhall':return stat('◀ ⚙ ▶','+'+number(100+10*n)+'%','Szomszédos támogatók hatása');
   case'seven_brothel':return stat('★','+'+number((100+5*n)*power)+'%','Legendásesély relatív bónusza');
   case'library':return stat('↻','+'+number(power)+' / '+Math.ceil(60/(1+.08*n))+' mp');
   case'mastersguild':return stat('↑','+'+Math.floor(power)+' / '+Math.ceil(180/(1+.08*n))+' mp');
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
  if(!compact&&b.type==='seven_gym')body=`<p>Katonai szomszédjából 1 ingyenes egység / ${(40/levelScale(b.level)).toLocaleString('hu-HU',{maximumFractionDigits:1})} mp.</p><p>Két azonos szomszéddal: ${(20/levelScale(b.level)).toLocaleString('hu-HU',{maximumFractionDigits:1})} mp.</p>`;
  if(d.unit){
   const p=S.profile(c,b),cost=R.cardBuildingCopy.costText(p.cost,'human'),time=p.time.toLocaleString('hu-HU',{maximumFractionDigits:1});
   body=`<div class="seven-producer-pick"><div><strong>${escapeText(R.UNITS[p.unit].name)}${p.batch>1?' ×'+p.batch:''}</strong>${unitTraitIcons(R,p.unit,c,'inlineTraits')}</div><div><b>◷ ${time} mp</b></div><div>${escapeText(cost)}</div></div>`;
   if(compact)body=`<div class="seven-producer-summary"><div><strong>${escapeText(R.UNITS[p.unit].name)}</strong><b>◷ ${time} mp</b></div><div>${escapeText(cost)}${p.batch>1?` <b>×${p.batch}</b>`:''}</div></div>`;
  }
  let html=codex.face({id:art,kind:'building',race:'human',name:d.name,category:definition?.category||'support',art:R.cardBuildingImageTag(art,'lexBuildingImg','human'),body,price:''});
  if(d.legendary)html=html.replace('>ÉPÜLET</span>','>LEGENDÁS ÉPÜLET</span>');
  return compact?html.replace('cardFace illustratedCard','cardFace illustratedCard seven-compact-card'):html;
 }
 function unit(c,b,compact=true){
  const key=D[b.type].unit,entry=S.entry(c,b),st=R.statsFor(c,entry),base=R.UNITS[key];
  if(!compact)return faceOf(codex.unit(key,{...base,hp:st.hp,damage:key==='priest'&&R.hasLeg(c,'sacred_vow')?0:st.dmg,heal:st.heal??base.heal,cooldown:st.cooldown,range:st.range,speed:st.speed},'human'));
  const number=v=>Number(v).toLocaleString('hu-HU',{maximumFractionDigits:1});
  const extra=st.heal>0?['✚',number(st.heal),'Gyógyítás']:st.aoe>0?['◎',formatMetres(st.aoe),'Területi sugár']:entry.shieldPct>0?['◈',Math.round(entry.shieldPct*100)+'%','Kezdőpajzs']:['⧖',number(S.profile(c,b).time)+'s','Képzési idő'];
  const stats=[['♥',number(st.hp),'Életerő'],['⚔',number(key==='priest'&&R.hasLeg(c,'sacred_vow')?0:st.dmg),'Sebzés'],['◷',number(st.cooldown)+'s','Támadásköz'],['↔',formatMetres(st.range),'Hatótáv'],['➜',formatSpeed(st.speed),'Mozgás'],extra];
  const body=`<div class="seven-unit-stats">${stats.map(([icon,value,label])=>`<span title="${label}"><i aria-label="${label}">${icon}</i><b>${value}</b></span>`).join('')}</div>`;
  return codex.face({id:key,kind:'unit',race:'human',name:base.name,category:'common',art:R.unitImageTag(key,'lexUnitImg'),body}).replace('cardFace illustratedCard','cardFace illustratedCard seven-unit-card');
 }
 function upgrade(c,o,summary=null){return faceOf(codex.upgrade(o,o.kind,'human',c,summary,{owned:!!summary}));}
 function seal(c,o){
  const art=o.target?(D[o.target]?.art||o.target):'production',kind=o.target?'building':'normal';
  return codex.face({id:art,kind,race:'human',name:o.name,category:'common',rarity:kind==='normal'?'common':null,art:'',mark:`<span class="seven-seal-tag">${ACTION_ICONS.seal}<b>PECSÉT</b></span>`,body:`<p>${effectText(o.description)}</p>`}).replace(/<span class="cardFooter">.*?<\/span>/,'<span class="cardFooter">PECSÉT</span>');
 }
 const choice=(c,o,unitView=false)=>o.kind==='building'?(unitView&&D[o.id].unit?unit(c,{type:o.id,level:1,id:'preview'},true):building(c,{type:o.id,level:1,id:'preview'})):o.kind==='seal'?seal(c,o):upgrade(c,o);
 const refresh=root=>{hydrateCardImages(root);requestAnimationFrame(()=>root.querySelectorAll('.cardFace').forEach(fitCardText));};
 return {building,unit,upgrade,seal,choice,refresh};
}
