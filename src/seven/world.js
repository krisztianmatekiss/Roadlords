import {SEVEN_BUILDINGS as D} from './data.js';
import human from '../data/human-map-art.json';
import orc from '../data/orc-map-art.json';
import undead from '../data/undead-map-art.json';
import {cityAtlasView} from '../rendering/city-atlas-views.js';

// Slot cities are scenery and one damageable capital. Wall towers have no HP.
export function installSlotWorld(R,S){
 const towerFractions=new Map(R.towers.map(t=>[t.id,t.lane/R.PATH_LENGTH]));
 R.PATH_LENGTH=10000;R.ROAD.width=10000;
 const layouts={human,orc,undead},prefix={human:'humanMap',orc:'orcMap',undead:'undMap'};
 S.cityMarkup=c=>{
  const manifest=layouts[c.race],places=[[30,28],[62,29],[30,63],[64,65],[46,77],[46,18],[69,47]];
  const image=type=>manifest.sprites[type]?cityAtlasView(R,manifest,type,0,prefix[c.race]):'';
  return `<div class="seven-world-capital" aria-label="${R.factionName(c.race)} főváros"><div class="seven-town-keep">${image('keep')}</div>${c.seven.slots.map((id,i)=>{
   const b=S.raw(c,id);if(!b)return '';const type=D[b.type]?.art||b.type,[x,y]=places[i];
   return `<div class="seven-town-building" style="left:${x}%;top:${y}%">${image(type)}</div>`;
  }).join('')}<b class="slot-player-name" hidden></b></div>`;
 };
 const layout=R.roadLayoutCities;
 R.roadLayoutCities=()=>{
  const previous=R.ROAD.city,scroll=R.roadWar.scrollLeft,oldEnd=R.roadWorld.offsetWidth-R.roadWar.clientWidth;
  layout();if(!S.started)return;
  // Scenery, lateral movement and city edges share exactly the same road bounds.
  const size=Math.round(R.ROAD.h*.90);R.ROAD.city=size;R.ROAD.cityTop=(R.ROAD.h-size)/2;
  R.roadWorld.style.setProperty('--road-city-size',size+'px');R.roadWorld.style.setProperty('--road-city-top',R.ROAD.cityTop+'px');
  R.roadWorld.style.width=R.PATH_LENGTH+size*2+'px';
  if(scroll>1&&size!==previous)R.roadWar.scrollLeft=oldEnd>0&&scroll>=oldEnd-2?R.roadWorld.offsetWidth:scroll+size-previous;
  R.roadPositionPinnedCity?.();R.ROAD.gateExits=null;R.chronicle.syncCities();
 };
 // Keep the illustrated terrain, without building the obsolete battle-line UI.
 R.battleLayout.line.draw=()=>{};R.battleLayout.line.resize=()=>{};
 R.roadDrawMinimap=R.minimap.draw;R.roadLayoutMinimap=R.minimap.resize;
 const sudden=R.showSuddenOverlay;
 R.showSuddenOverlay=(text='',...args)=>sudden(S.started&&text.includes('kapu és a főváros')?'Először a tornyok, aztán a főváros életereje fogy.':text,...args);
 S.resetWorld=()=>{
  for(const t of R.towers)if(towerFractions.has(t.id))t.lane=towerFractions.get(t.id)*R.PATH_LENGTH;
  const map=R.minimap.element;map.title='Kattints vagy húzd a nézet mozgatásához · Nyilak / Home / End';map.setAttribute('aria-description','Az út hossza 1000 méter.');
  R.towers.splice(0,R.towers.length,...R.towers.filter(t=>!t.forecourtTower));
  R.capitalTowers.splice(0,R.capitalTowers.length,...['player','enemy'].flatMap(side=>[-1,1].map((sign,i)=>{
   const {hp,maxHp,baseHp,regen,...gun}=R.gateTower(side+'-capital-'+i,side,side==='player'?0:1,sign*(R.ROAD.half+24)*.32);
   return {...gun,capital:true};
  })));
  for(const [which,id]of [['own','ownCityPin'],['enemy','enemyCityPin']])if(R.ROAD[which+'Pinned'])R.$('#'+id)?.click();
  R.roadWar.scrollLeft=0;
 };
 const update=R.updateTowers;
 R.updateTowers=dt=>{
  update(dt);if(!S.started||R.MP.enabled&&R.MP.role==='guest')return;
  for(const gun of R.capitalTowers){
   const c=R.cityForSide(gun.side);gun.alive=c.hp>0;if(!gun.alive)continue;
   gun.cooldown=Math.max(-dt,(gun.cooldown||0)-dt);if(gun.cooldown>0)continue;
   const st=R.towerStatsV496(gun),targets=R.towerProjectileTargets(gun,st.range,1+st.extraProjectiles);
   if(!targets.length)continue;
   for(let i=0;i<1+st.extraProjectiles;i++)R.queueTowerProjectile(gun,targets[Math.min(i,targets.length-1)],st.damage);
   gun.cooldown=st.cooldown;
  }
 };
 R.figureDrawScale=()=>R.ROAD.h/600*(R.ROAD.zoom||1)*1.5;
 R.towerVisualScale=()=>R.ROAD.h/600*(R.ROAD.zoom||1)*1.5;
 S.updateWorld=()=>{
  for(const c of [R.P,R.E]){
   const grid=R.$(c===R.P?'#playerGrid':'#enemyGrid');R.renderCity(grid,c,c===R.P);
   const frame=grid.closest('.cityframe');frame.dataset.gateOpen=String(R.gateActuallyOpen(c));frame.dataset.gateMode=c.gateMode;
  }
  R.chronicle.syncCities();
 };
}
