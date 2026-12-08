import {SEVEN_BUILDINGS as D,GENERAL_SEALS,buildingsForRace} from './data.js';
import {CODEX_RACES} from '../ui/codex-screen.js';

export function installSlotCodex(R,S){
 let race='human',tab='buildings',search='',rarities={},level=1;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function render(){
  const c=S.previewCity(race),ids=buildingsForRace(race),matches=(name,description)=>!search||(name+' '+description).toLocaleLowerCase('hu').includes(search.toLocaleLowerCase('hu'));
  const tiles=[];
  if(tab==='buildings'){
   if(matches('Főépület','termelés tároló sereg helyőrség'))tiles.push(S.cards.capital(c));
   for(const id of ids){const b={id:'preview',type:id,level};if(matches(D[id].name,S.description(c,b)))tiles.push(S.cards.building(c,b));}
  }else if(tab==='units'){
   for(const id of ids)if(D[id].unit){const b={id:'preview',type:id,level:1};if(matches(R.UNITS[D[id].unit].name,R.UNITS[D[id].unit].description||''))tiles.push(S.cards.unit(c,b,false));}
  }else if(tab==='seals'){
   for(const seal of GENERAL_SEALS)if(matches(seal.name,seal.description))tiles.push(S.cards.seal(c,seal));
   for(const id of ids)if(D[id].unit)for(const branch of R.V4_BRANCHES[id]||[]){if(branch.id==='elite_swordsmen')continue;if(matches(branch.name,branch.description))tiles.push(S.cards.seal(c,{...branch,id:id+':'+branch.id,target:id}));}
  }else{
   const list=tab==='legendary'?R.LEGENDARY:R.NORMAL;
   for(const d of list)if((d.race||'human')===race){
    const kind=tab==='legendary'?'legendary':'normal',editions=Object.keys(R.upgradeCatalog.editions(d.id)),rarity=rarities[d.id]||editions[0],o=kind==='normal'?R.upgradeCatalog.option(d.id,rarity):{...d,kind};
    if(!matches(d.name,o.description))continue;
    tiles.push(`<article class="slot-codex-upgrade">${S.cards.upgrade(c,o)}${kind==='normal'?`<nav aria-label="Ritkaság">${editions.map(r=>`<button data-slot-edition="${r}" data-slot-upgrade="${d.id}" aria-pressed="${r===rarity}" style="color:${R.upgradeCatalog.rarities[r].color}">${R.upgradeCatalog.rarities[r].label}</button>`).join('')}</nav>`:''}</article>`);
   }
  }
  S.openPanel('codex',`<header class="slot-codex-heading"><h2>Lexikon</h2><nav class="slot-codex-races">${CODEX_RACES.map(([id,name,icon])=>`<button data-slot-race="${id}" aria-pressed="${id===race}" aria-label="${name}">${icon}<span>${name}</span></button>`).join('')}</nav><input id="slotCodexSearch" aria-label="Keresés a lexikonban" placeholder="Keresés…" value="${esc(search)}"></header><nav class="slot-codex-tabs">${[['buildings','Épületek'],['units','Egységek'],['normal','Fejlesztések'],['legendary','Legendásak'],['seals','Pecsétek']].map(([id,name])=>`<button data-slot-tab="${id}" aria-pressed="${tab===id}">${name}</button>`).join('')}${tab==='buildings'?`<label>Szint <input id="slotCodexLevel" type="number" min="1" max="100" value="${level}" aria-label="Épületszint"></label>`:''}</nav><div class="slot-codex-grid">${tiles.join('')||'<p>Nincs találat.</p>'}</div>`);
 }
 S.openCodex=()=>{S.catalogOpen=true;S.root.hidden=false;document.body.classList.add('seven-codex');render();};
 const after=S.afterClose;S.afterClose=()=>{after?.();if(!S.catalogOpen)return;S.catalogOpen=false;document.body.classList.remove('seven-codex');if(!S.started)S.root.hidden=true;};
 R.$('#rlOpenCodex').onclick=S.openCodex;
 const menu=R.$('#rlIngameMenu [data-action="codex"]');if(menu)menu.onclick=()=>{R.$('#rlIngameMenu').classList.remove('show');S.openCodex();};
 S.root.addEventListener('click',e=>{
  const b=e.target.closest('[data-slot-race],[data-slot-tab],[data-slot-edition]');if(!b)return;
  if(b.dataset.slotRace){race=b.dataset.slotRace;level=1;}
  if(b.dataset.slotTab)tab=b.dataset.slotTab;
  if(b.dataset.slotEdition)rarities[b.dataset.slotUpgrade]=b.dataset.slotEdition;
  render();
 });
 S.root.addEventListener('input',e=>{if(e.target.id!=='slotCodexSearch')return;search=e.target.value;const position=e.target.selectionStart;render();const input=S.root.querySelector('#slotCodexSearch');input.focus();input.setSelectionRange(position,position);});
 S.root.addEventListener('change',e=>{if(e.target.id==='slotCodexLevel'){level=Math.max(1,Math.min(100,Math.trunc(Number(e.target.value)||1)));render();}});
 document.addEventListener('keydown',e=>{if(S.catalogOpen&&e.key==='Escape'){e.preventDefault();S.closePanel();}},true);
}
