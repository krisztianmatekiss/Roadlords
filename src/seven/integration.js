import {SEVEN_BUILDINGS as D,buildingsForRace,defaultSevenCity,BASE_ECONOMY} from './data.js';
import {HQ_ICONS} from './icons.js';
import {deckBack} from '../ui/deck-back.js';
import {installSlotCodex} from './codex.js';
import {installSlotCampaign} from './campaign.js';

export function installSlotIntegration(R,S){
 const root=S.root,escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const symbols={human:HQ_ICONS.walls,orc:HQ_ICONS.army,undead:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 22a15 15 0 0 1 30 0c0 8-7 12-9 12v8H18v-8c-3 0-9-5-9-12Z" fill="#cfc8a5" stroke="#25362d" stroke-width="3"/><path d="M23 34h3m-8 5h12" stroke="#526a55" stroke-width="3"/><circle cx="18" cy="23" r="4" fill="#5a7860"/><circle cx="30" cy="23" r="4" fill="#5a7860"/></svg>'};
 S.setup.playerName=R.MP.playerName||'Játékos';
 function raceButtons(which){return `<div class="slot-race-choices" role="group" aria-label="${which==='left'?'Saját nép':'Ellenfél népe'}">${Object.entries(R.FACTIONS).map(([race,d])=>`<button data-setup-side="${which}" data-setup-race="${race}" aria-pressed="${S.setup[which]===race}"><span class="slot-race-symbol">${symbols[race]}</span><b>${escape(d.name)}</b></button>`).join('')}</div>`;}
 S.renderSetup=(kind=S.setup.kind||'quick')=>{
  S.setup.kind=kind;
  root.querySelector('#sevenStart').innerHTML=`<section class="seven-start"><h1>${kind==='multiplayer'?'Többjátékos':'Gyors játék'}</h1><p>${kind==='multiplayer'?'Válassz népet, majd hozz létre szobát vagy csatlakozz.':'Hét épülethely. Építsd fel a seregedet.'}</p><h2>Saját nép</h2>${raceButtons('left')}${kind==='quick'?`<h2>Ellenfél</h2>${raceButtons('right')}<button class="seven-primary" data-ui="practice">Meccs indítása</button>`:`<label class="slot-name">Játékosnév<input id="sevenPlayerName" maxlength="18" value="${escape(S.setup.playerName)}" autocomplete="nickname"></label><button class="seven-primary" data-ui="host">Szoba létrehozása</button><div class="seven-join"><input id="sevenRoomInput" placeholder="Szobakód vagy meghívólink" aria-label="Szobakód"><button data-ui="join">Csatlakozás</button></div>`}<div id="sevenRoom" hidden></div><p id="sevenStartStatus" role="status">${escape(S.notice)}</p><button data-setup-back>Vissza</button></section>`;
  if(kind==='quick')root.querySelector('#sevenStart').insertAdjacentHTML('beforeend','<input id="sevenRoomInput" hidden>');
 };
 S.configure=(kind='quick')=>{S.notice='';S.room=null;S.renderSetup(kind);S.closePanel();root.hidden=false;root.querySelector('#sevenStart').hidden=false;document.body.classList.add('seven-setup');};
 root.addEventListener('click',e=>{
  const race=e.target.closest('[data-setup-race]');
  if(race&&!S.loading&&!S.room){S.setup[race.dataset.setupSide]=race.dataset.setupRace;const name=root.querySelector('#sevenPlayerName');if(name)S.setup.playerName=name.value;S.renderSetup();return;}
  if(e.target.closest('[data-setup-back]')){S.net.peer?.destroy();S.room=null;S.notice='';if(S.direct){location.href=new URL(location.pathname,location.origin).href;return;}root.hidden=true;document.body.classList.remove('seven-setup');}
 });
 root.addEventListener('input',e=>{if(e.target.id==='sevenPlayerName')S.setup.playerName=e.target.value.replace(/[<>]/g,'').trim().slice(0,18)||'Játékos';});
 root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='sevenRoomInput'){e.preventDefault();S.join(e.target.value);}});
 R.$('#mpSolo').onclick=()=>S.configure('quick');R.mpStartSolo=()=>S.configure('quick');
 R.$('#mpOpenMulti').onclick=()=>S.configure('multiplayer');
 R.mpCreateRoom=()=>{S.configure('multiplayer');S.host();};R.mpJoinRoom=room=>{S.configure('multiplayer');S.join(room);};
 R.startSpectator=({left='human',right='orc'}={})=>S.start('practice',{left,right,spectator:true});
 R.stopSpectator=()=>{if(!R.spectator.active)return;R.spectator.active=false;R.state.running=false;R.$('#pauseBtn').classList.add('on');S.started=false;root.hidden=true;document.body.classList.remove('seven-mode','spectator-mode');};
 R.$('#roadSevenModeMenu')?.remove();
 const layout=R.$('#battleLayoutMode');if(layout)layout.closest('.rlSection').hidden=true;
 S.integrateCampaign=C=>installSlotCampaign(R,S,C);
 S.previewCity=race=>({...R.P,race,isEnemy:false,normal:{},normalRarities:{},legends:new Set(),legendaryStacks:{},banned:new Set(),buildings:[{id:'preview-keep',type:'keep',level:1}],levels:{keep:1},l4Branches:{},unlocked:new Set(buildingsForRace(race)),seven:defaultSevenCity(),garrison:[],releaseQueue:[],rallyReserve:[],resources:R.C(0,0,0),caps:race==='undead'?R.C(BASE_ECONOMY[race].storage):R.C(...R.RES.map(()=>BASE_ECONOMY[race].storage)),armyCap:BASE_ECONOMY[race].army,garrisonCap:BASE_ECONOMY[race].garrison,orcKillDamageBonus:0,orcSkippedUpgrades:0,overflowStacks:0,undeadState:{freeQueue:[]},hp:20000,maxHp:20000});
 installSlotCodex(R,S);
 const flight=[{queue:[],busy:false},{queue:[],busy:false}];
 function visible(c){
  const city=R.$(c===R.P?'#playerGrid':'#enemyGrid').closest('.cityzone'),r=city.getBoundingClientRect(),war=R.roadWar.getBoundingClientRect();
  return r.width>0&&Math.min(r.right,war.right)-Math.max(r.left,war.left)>60&&Math.min(r.bottom,war.bottom)-Math.max(r.top,war.top)>60;
 }
 function play(c){
  const channel=flight[c===R.P?0:1];if(channel.busy||!channel.queue.length)return;
  if(!visible(c)){channel.queue=[];return;}channel.busy=true;
  const o=channel.queue.shift(),element=document.createElement('div');element.className='slot-pick-reveal';element.setAttribute('aria-hidden','true');
  element.innerHTML=`<div class="slot-pick-turn"><div class="slot-pick-front">${S.cards.choice(c,o)}</div><div class="slot-pick-back">${deckBack(c.race)}</div></div>`;
  const city=R.$(c===R.P?'#playerGrid':'#enemyGrid').closest('.cityzone').getBoundingClientRect(),war=R.roadWar.getBoundingClientRect(),width=Math.min(250*S.uiScale,war.height*.55),height=width*1.5;
  Object.assign(element.style,{width:width+'px',height:height+'px',left:Math.max(8,Math.min(innerWidth-width-8,city.left+(city.width-width)/2))+'px',top:Math.max(war.top+8,war.top+(war.height-height)/2)+'px'});document.body.append(element);S.cards.refresh(element);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced)element.animate([{transform:'translateY(25px) scale(.5)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1}],{duration:280,easing:'ease-out'});
  setTimeout(()=>{
   const target=root.querySelector(`[data-ui="${c===R.P?'deck':'enemy-deck'}"]`).getBoundingClientRect(),box=element.getBoundingClientRect();
   const finish=()=>{element.remove();channel.busy=false;play(c);};
   if(reduced||!S.started||!visible(c)){finish();return;}
   element.querySelector('.slot-pick-turn').animate([{transform:'rotateY(0)'},{transform:'rotateY(180deg)'}],{duration:520,fill:'forwards'});
   element.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${target.x+target.width/2-box.x-box.width/2}px,${target.y+target.height/2-box.y-box.height/2}px) scale(.08)`,opacity:.25}],{duration:520,easing:'ease-in',fill:'forwards'}).finished.then(finish,finish);
  },c===R.P&&!R.spectator.active?750:2300);
 }
 S.onChoice=(c,o)=>{if(!S.started||R.campaign?.applyingPermanent)return;const channel=flight[c===R.P?0:1];if(channel.queue.length<4)channel.queue.push({...o});play(c);};
 S.renderSetup('quick');if(S.direct)root.querySelector('.seven-start').insertAdjacentHTML('beforeend','<button data-ui=\"host\">Online szoba létrehozása</button>');if(!S.direct)root.hidden=true;
 if(new URL(location.href).searchParams.has('room')){S.configure('multiplayer');root.querySelector('#sevenRoomInput').value=new URL(location.href).searchParams.get('room');}
}
