import {HQ_ICONS} from './icons.js';

// One stable capital dashboard: stocks, full demand, resource-specific growth,
// capacity controls and a bottom-aligned map. No duplicated resource display.
export function createCapitalHud(R,S,{escape,fmt,short,price,upgradeControl}){
 const labels={army:'Sereg',garrison:'Helyőrség',storage:'Raktár',walls:'Vár'};
 const markup=()=>`<div id="sevenResources" aria-label="Gazdaság"></div><div id="sevenHqUpgrades">${Object.entries(labels).map(([key,label])=>`<div class="seven-hq-row" data-hq-row="${key}"><span class="seven-hq-name">${HQ_ICONS[key]}${label}</span><b data-hq-value="${key}"></b>${upgradeControl(`data-hq="${key}"`,2,{},label+' fejlesztése')}</div>`).join('')}</div>`;
 function buttonState(button,c,key,label){
  const cost=S.hqPrice(c,key),node=button.querySelector('.seven-upgrade-cost'),signature=JSON.stringify(cost);
  if(node.dataset.price!==signature){node.dataset.price=signature;node.innerHTML=price(cost);}
  const useful=S.canUpgradeHq(c,key);button.disabled=R.state.ended||!!c.seven.pending||!useful||!S.canPay(c,cost,true);
  button.title=useful?label+' · '+(c.seven.hq[key]+1)+'. szint':'Elért kapacitásplafon';
 }
 function render(root,c){
  const resources=root.querySelector('#sevenResources'),flow=S.flow(c),keys=c.race==='undead'?['wood']:R.RES;
  if(resources.dataset.kind!==c.race){resources.dataset.kind=c.race;resources.innerHTML=keys.map(k=>`<div class="seven-resource" data-stock-resource="${k}"><div class="seven-stock">${R.resourceIconTag(k,true)}<b></b></div><small class="seven-resource-cap"></small><div class="seven-rates" title="Termelés / teljes képzési fogyasztás másodpercenként"><i></i><em></em></div>${upgradeControl(`data-hq="${k}"`,2,{},(c.race==='undead'?'Lélek':R.RESOURCE_NAMES[k])+'termelés fejlesztése')}</div>`).join('');}
  resources.classList.toggle('seven-souls-only',c.race==='undead');
  for(const key of keys){
   const row=resources.querySelector(`[data-stock-resource="${key}"]`),texts={'.seven-stock b':short(c.resources[key]),'.seven-resource-cap':'/ '+short(c.caps[key]),'.seven-rates i':'+'+flow.gain[key].toLocaleString('hu-HU',{maximumFractionDigits:1}),'.seven-rates em':'−'+flow.use[key].toLocaleString('hu-HU',{maximumFractionDigits:1})};
   for(const [selector,text]of Object.entries(texts)){const node=row.querySelector(selector);if(node.textContent!==text)node.textContent=text;}
   buttonState(row.querySelector('[data-hq]'),c,key,'Termelés +10% alapérték');
  }
  const values={army:`${R.fieldUnitCount(c)}/${c.armyCap}`,garrison:`${R.reserveCount(c)}/${c.garrisonCap}`,storage:short(c.caps.wood),walls:`${short(c.hp)}/${short(c.maxHp)}`};
  for(const [key,label]of Object.entries(labels)){const row=root.querySelector(`[data-hq-row="${key}"]`);row.querySelector('b').textContent=values[key];buttonState(row.querySelector('button'),c,key,label+' fejlesztése');if(key==='walls')row.style.setProperty('--seven-hp',100*Math.max(0,c.hp)/c.maxHp+'%');}
 }
 return {markup,render};
}
