import {createCodexCards} from '../ui/codex-cards.js';
import {constructionPrice,effectText,escapeText} from '../ui/card-presentation.js';
import {hydrateCardImages} from '../assets/card-loading.js';
import {fitCardText} from '../ui/card-text-fit.js';
import {unitTraitIcons} from '../ui/unit-traits.js';
import {SEVEN_BUILDINGS as D} from './data.js';

// The prototype uses the codex's actual frame, scene atlas, typography and text
// panels. Only its new rules supply the live values inside those panels.
export function createSevenCards(R,S){
 const codex=createCodexCards(R);
 const faceOf=html=>{const template=document.createElement('template');template.innerHTML=html;return template.content.querySelector('.cardFace').outerHTML;};
 function building(c,b,placed=false){
  const d=D[b.type],art=d.art||b.type,definition=R.BUILDINGS[b.type];
  let body=`<p>${effectText(S.description(c,b))}</p>`;
  if(d.unit){
   const p=S.profile(c,b),cost=R.cardBuildingCopy.costText(p.cost,'human'),time=p.time.toLocaleString('hu-HU',{maximumFractionDigits:1});
   body=`<div class="productionFacts"><div><span class="producerUnitName">${escapeText(R.UNITS[p.unit].name)}${unitTraitIcons(R,p.unit,c,'inlineTraits')}</span><b>◷ ${time} mp</b></div><div><span>Egységár</span><b>${escapeText(cost)}</b></div></div>`;
  }
  let html=codex.face({id:art,kind:'building',race:'human',name:d.name,category:definition?.category||'support',art:R.cardBuildingImageTag(art,'lexBuildingImg','human'),body,price:placed?constructionPrice(R,S.price(c,b),'human'):''});
  if(d.legendary)html=html.replace('>ÉPÜLET</span>','>LEGENDÁS ÉPÜLET</span>');
  return html;
 }
 function upgrade(c,o,summary=null){return faceOf(codex.upgrade(o,o.kind,'human',c,summary,{owned:!!summary}));}
 function seal(c,o){
  const art=o.target?(D[o.target]?.art||o.target):'production',kind=o.target?'building':'normal';
  return codex.face({id:art,kind,race:'human',name:o.name,category:'common',rarity:kind==='normal'?'common':null,art:'',body:`<p>${effectText(o.description)}</p>`}).replace(/<span class="cardFooter">.*?<\/span>/,'<span class="cardFooter">PECSÉT</span>');
 }
 const choice=(c,o)=>o.kind==='building'?building(c,{type:o.id,level:1,id:'preview'}):o.kind==='seal'?seal(c,o):upgrade(c,o);
 const refresh=root=>{hydrateCardImages(root);requestAnimationFrame(()=>root.querySelectorAll('.cardFace').forEach(fitCardText));};
 return {building,upgrade,seal,choice,refresh};
}
