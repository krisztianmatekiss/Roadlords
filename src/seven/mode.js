import {SEVEN_BUILDINGS as D,mergedLevel,levelScale} from './data.js';
import {installSevenEngine} from './engine.js';
import {installSevenNetwork} from './network.js';
import {createSevenCards} from './cards.js';
import {HQ_ICONS,ACTION_ICONS} from './icons.js';
import {GATE_ICONS,DECK_ICON} from '../ui/command-icons.js';

export const sevenRequested=()=>new URL(location.href).searchParams.get('mode')==='seven';
export function installSevenMode(R){
 if(!sevenRequested())return;
 const S=R.sevenMode={started:false,loading:false,notice:'',selected:null,demolish:false,banMode:false,unitViews:new Set(),offerUnitViews:new Set(),changed:()=>{}};
 installSevenEngine(R,S);
 const cards=createSevenCards(R,S),initialTowers=structuredClone(R.towers),initialCapitalTowers=structuredClone(R.capitalTowers);
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>Number.isFinite(n)?Math.round(n).toLocaleString('hu-HU'):'∞';
 const short=n=>n>=1e6?(n/1e6).toLocaleString('hu-HU',{maximumFractionDigits:1})+'m':n>=10000?(n/1000).toLocaleString('hu-HU',{maximumFractionDigits:1})+'k':fmt(n);
 const price=p=>R.RES.filter(k=>p?.[k]>0).map(k=>`<span>${R.resourceIconTag(k,true)} ${short(p[k])}</span>`).join('');
 const keepArt=()=>R.cardBuildingImageTag('keep','seven-keep-image','human');
 const hqLabels={army:'Sereg',garrison:'Helyőrség',production:'Termelés',storage:'Raktár',walls:'Vár'};
 const hqIcon=key=>HQ_ICONS[key];
 const upgradeControl=(attributes,level,cost,label)=>`<span class="seven-upgrade-action"><button ${attributes} class="seven-upgrade" aria-label="${escape(label)}" title="${escape(label)} · ${level}. szint">${ACTION_ICONS.upgrade}</button><span class="seven-upgrade-cost" aria-label="Fejlesztési költség">${price(cost)}</span></span>`;
 let dockSignature='',choiceSignature='',targetSignature='',panelKind=null;
 const root=document.createElement('div');root.id='sevenRoot';root.innerHTML=`
 <header id="sevenHeader"><button data-ui="menu" title="Főmenü" aria-label="Főmenü">☰</button><div id="sevenResources"></div><span id="sevenClock">00:00</span><button data-ui="pause" aria-label="Szünet">Ⅱ</button><button data-ui="speed" aria-label="Játéksebesség">1×</button><button data-ui="deck" aria-label="Pakli" title="Pakli">${DECK_ICON}</button><button data-ui="help" aria-label="Súgó">?</button></header>
 <section id="sevenDock" aria-label="Épületsáv">
  <article id="sevenCapital"><header class="seven-capital-head"><button data-ui="hq" class="seven-capital-art" aria-label="Főépület">${keepArt()}</button><div><nav id="sevenGates" aria-label="Kapu">${Object.entries(GATE_ICONS).map(([k,v])=>`<button data-gate="${k}" aria-label="${k==='open'?'Nyitott':k==='closed'?'Zárt':'Automata'} kapu" title="${k==='open'?'Nyitott':k==='closed'?'Zárt':'Automata'} kapu">${v}</button>`).join('')}</nav></div><button data-ui="demolish" class="seven-demolition" aria-label="Bontás" title="Bontás">${HQ_ICONS.demolish}</button></header>
   <div id="sevenHqUpgrades">${Object.entries(hqLabels).map(([key,label])=>`<div class="seven-hq-row" data-hq-row="${key}"><span class="seven-hq-icon">${hqIcon(key)}</span><span class="seven-hq-name">${label}</span><b data-hq-value="${key}"></b>${upgradeControl(`data-hq="${key}"`,2,{},label+' fejlesztése')}</div>`).join('')}</div><div class="seven-next-choice">${DECK_ICON}<span>Következő választás</span><b id="sevenWait"></b></div>
  </article><div id="sevenSlots"></div>
 </section>
 <div id="sevenTarget" hidden><div id="sevenTargetCard"></div><div><h2 id="sevenTargetTitle"></h2><p id="sevenTargetHint"></p><button data-action="cancel">Vissza a választáshoz</button></div></div>
 <div id="sevenPreview" hidden></div><div id="sevenNotice" role="status" aria-live="polite"></div>
 <div id="sevenPanel" class="seven-overlay" hidden><section role="dialog" aria-modal="true"><button class="seven-close" data-ui="close" aria-label="Bezárás">×</button><div id="sevenPanelBody"></div></section></div>
 <div id="sevenChoice" class="seven-overlay" hidden><section role="region" aria-label="Kártyaválasztás"><header><h2 id="sevenChoiceTitle"></h2></header><div id="sevenOffers"></div><footer class="seven-choice-actions"><button data-action="reroll" id="sevenReroll">${ACTION_ICONS.reroll}<span>Újrapörgetés</span><b></b></button><button data-ui="ban-mode" id="sevenBan">${ACTION_ICONS.ban}<span>Kitiltás</span><b></b></button><button data-action="skip" id="sevenSkip">${ACTION_ICONS.skip}<span>Kihagyás</span></button></footer><p id="sevenChoiceHint" role="status"></p></section></div>
 <div id="sevenStart" class="seven-overlay"><section class="seven-start"><h1>Hét épülethely</h1><p>Emberi tesztmód</p><button class="seven-primary" data-ui="practice">Gyakorlás</button><button data-ui="host">Online szoba létrehozása</button><div class="seven-join"><input id="sevenRoomInput" placeholder="Szobakód vagy meghívólink" aria-label="Szobakód"><button data-ui="join">Csatlakozás</button></div><div id="sevenRoom" hidden></div><p id="sevenStartStatus" role="status"></p><a href="${escape(new URL(location.pathname,location.origin).href)}">Vissza a főmenübe</a></section></div>`;
 document.body.append(root);document.body.classList.add('seven-mode');
 const $=s=>root.querySelector(s);
 function resizeInterface(){
  const scale=Math.max(1,Math.min(innerWidth/1600,innerHeight/900)),width=innerWidth/scale,height=innerHeight/scale;
  const capital=300,gap=6,card=Math.max(148,(width-capital-24-10-gap*6)/7);
  const header=width<=850?108:64,overview=width<=850?80:88,dock=Math.max(248,Math.round(card*1.5+16));
  S.uiScale=scale;
  document.body.style.setProperty('--seven-ui-scale',scale);
  for(const [key,value]of Object.entries({header,overview,dock})){
   document.body.style.setProperty('--seven-'+key,value*scale+'px');root.style.setProperty('--seven-'+key,value+'px');
  }
  root.style.width=width+'px';root.style.height=height+'px';root.style.transform=`scale(${scale})`;
  root.style.setProperty('--seven-ui-height',height+'px');
  root.style.setProperty('--seven-capital',capital+'px');
  root.style.setProperty('--seven-pick-width',Math.max(166,Math.min(width*.2,(height-dock-header-160)/1.5,280))+'px');
  hidePreview();requestAnimationFrame(()=>{R.roadResize();R.battleLayout.line.resize();});
 }
 window.addEventListener('resize',resizeInterface);

 R.battleLayout.setMode('modern',false);R.battleLayout.setCollapsed(true);
 const layoutCities=R.roadLayoutCities;
 R.roadLayoutCities=()=>{
  const previous=R.ROAD.city,scroll=R.roadWar.scrollLeft,oldEnd=R.roadWorld.offsetWidth-R.roadWar.clientWidth;
  layoutCities();if(!S.started)return;
  const size=Math.round(Math.min(R.ROAD.h*.96,R.ROAD.w*.42,Math.max(1,R.ROAD.w-160)/2));
  R.ROAD.city=size;R.ROAD.cityTop=(R.ROAD.h-size)/2;
  R.roadWorld.style.setProperty('--road-city-size',size+'px');R.roadWorld.style.setProperty('--road-city-top',R.ROAD.cityTop+'px');
  R.roadWorld.style.width=R.PATH_LENGTH+size*2+'px';
  if(scroll>1&&size!==previous)R.roadWar.scrollLeft=oldEnd>0&&scroll>=oldEnd-2?R.roadWorld.offsetWidth:scroll+size-previous;
  R.roadPositionPinnedCity?.();R.ROAD.gateExits=null;
 };
 const clearLegacy=()=>{R.MP.lobby.style.display='none';R.MP.status.style.display='none';document.body.classList.remove('roadlords-menu-open','spectator-mode','road-test','pregame-active');for(const id of ['choiceOverlay','pickReminder','endOverlay','relicOverlay'])R.$('#'+id)?.classList.add('hidden');R.state.modal=false;R.state.choiceContext=null;};
 S.start=async(role='practice')=>{
  if(S.loading)return false;S.loading=true;S.notice='Egységképek betöltése…';S.changed();
  try{if(!await R.loadProductionBattleArt(['human'])){S.notice='Az egységképek nem töltődtek be. Próbáld újra.';return false;}
   S.net.role=role;S.started=true;R.campaign.active=false;R.spectator.active=false;if(R.roadEffects){R.roadEffects.impacts=[];R.roadEffects.seen?.clear();}
   Object.assign(R.MP,{enabled:role!=='practice',role:role==='practice'?'solo':role,started:true,peer:role!=='practice',guestChoicePending:false,pendingStrategy:null,lastGuestSeq:0});
   Object.assign(R.state,{running:true,time:0,ended:false,modal:false,pregame:false,startChoices:0,pendingChoices:[],choiceContext:null,units:[],unitSerial:1,speed:1,nextPick:35,timedPickCount:0,selectedBuild:null,selectedBuilding:null,roadTest:false});
   Object.assign(R.ROAD,{test:false,paused:false,clock:0,pending:[],dead:[],result:'',camera:0,zoom:1,figureStyle:'painted'});R.ROAD.sprites.clear();R.acc=0;R.uiAcc=0;R.battleSearch=null;R.aiDecisionCache=null;
   for(const c of [R.P,R.E]){delete c.seven;S.reset(c);}R.E.seven.primary=['archery','spearhall','stable'][Math.floor(Math.random()*3)];
   R.towers.splice(0,R.towers.length,...structuredClone(initialTowers));R.capitalTowers.splice(0,R.capitalTowers.length,...structuredClone(initialCapitalTowers));
   for(const key of ['projectiles','particles','casterHeals'])if(Array.isArray(R[key]))R[key].length=0;
   R.roadReindex();R.roadRefreshFrontiers();clearLegacy();$('#sevenStart').hidden=true;closePanel();hidePreview();S.notice='';S.selected=null;S.demolish=false;dockSignature=choiceSignature=targetSignature='';S.banMode=false;S.unitViews.clear();S.offerUnitViews.clear();
   for(const [side,id]of [['own','ownCityPin'],['enemy','enemyCityPin']])if(!R.ROAD[side+'Pinned'])R.$('#'+id)?.click();
   R.$('#pauseBtn').classList.remove('on');R.$('#pauseBtn').textContent='Ⅱ';R.renderStatic();R.roadResize();R.battleLayout.line.resize();S.changed();return true;
  }finally{S.loading=false;S.changed();}
 };
 installSevenNetwork(R,S);
 const act=a=>{const ok=S.sendAction(a);if(!ok&&S.net.role!=='guest'){S.notice='Nincs megfelelő célpont vagy elegendő nyersanyag.';renderNotice();}return ok;};S.act=act;
 const renderNotice=()=>{$('#sevenNotice').textContent=S.notice||'';$('#sevenStartStatus').textContent=S.notice||'';};
 function renderDock(){
  const c=R.P,x=c.seven;if(!x)return;
  const signature=JSON.stringify(x.slots.map(id=>{const b=c.buildings.find(b=>b.id===id);return b?[b.id,b.type,b.level,b.seal?.id]:null;}))+S.demolish+':'+x.pending?.uid+':'+JSON.stringify([c.normal,[...c.legends],[...S.unitViews]]);
  if(signature!==dockSignature){dockSignature=signature;$('#sevenSlots').innerHTML=x.slots.map((id,i)=>{
   const b=c.buildings.find(b=>b.id===id),pending=x.pending,eligible=pending?.kind==='building'||pending?.kind==='seal'&&b&&S.sealAllowed(c,b,pending);
   if(!b)return `<button class="seven-slot seven-empty ${eligible?'targetable':''}" data-empty="${i}" ${pending?.kind==='seal'?'disabled':''} aria-label="${i+1}. üres épülethely"><span>＋</span><small>${i+1}</small></button>`;
   return `<article class="seven-slot ${S.demolish?'demolition':''} ${eligible?'targetable':''}" data-slot="${i}" data-id="${escape(id)}" draggable="${!pending}"><button class="seven-slot-face" data-inspect="${escape(id)}" ${pending&&!eligible?'disabled':''} aria-label="${escape(D[b.type].name)}">${S.unitViews.has(b.id)?cards.unit(c,b,true):cards.building(c,b,true,true)}<span class="seven-level">${b.level}</span>${b.seal?`<span class="seven-seal" title="${escape(b.seal.description)}"><span class="seven-seal-symbol">${ACTION_ICONS.seal}</span><b>${escape(b.seal.name||'Pecsét')}</b></span>`:''}</button>${D[b.type].unit?`<button class="seven-flip" data-flip="${escape(id)}" aria-label="${S.unitViews.has(id)?'Épület mutatása':'Egység és statok'}" title="${S.unitViews.has(id)?'Épület mutatása':'Egység és statok'}">⇄</button>`:''}<div class="seven-progress"><i></i></div>${upgradeControl(`data-upgrade="${escape(id)}"`,b.level+1,S.price(c,b),'Fejlesztés: '+D[b.type].name)}${pending?.kind==='building'&&pending.id===b.type?'<span class="seven-level-target">+1 szint</span>':''}</article>`;
  }).join('');cards.refresh($('#sevenSlots'));}
  for(const node of root.querySelectorAll('[data-upgrade]')){const b=c.buildings.find(b=>b.id===node.dataset.upgrade);node.disabled=!!x.pending||!b||!R.canPay(c,S.price(c,b));}
  for(const node of root.querySelectorAll('[data-slot]')){const b=c.buildings.find(b=>b.id===node.dataset.id);const t=D[b.type].unit?S.profile(c,b).time:b.type==='seven_gym'?S.gymProfile(c,b).time:b.type==='library'?60/(1+.08*(b.level-1)):b.type==='mastersguild'?180/(1+.08*(b.level-1)):0;node.querySelector('.seven-progress i').style.width=t?Math.min(100,(b.progress||0)/t*100)+'%':'0%';}
  for(const button of root.querySelectorAll('[data-gate]'))button.classList.toggle('active',button.dataset.gate===c.gateMode);
 }
 function renderChoices(){
  const c=R.P,x=c.seven;$('#sevenChoice').hidden=!!x.pending||!x.offers.length||!!R.state.ended;
  const signature=JSON.stringify([x.offerSerial,x.offers.map(o=>o.uid),x.locked?.uid,Math.floor(x.rerolls),c.bans,S.banMode,[...S.offerUnitViews]]);
  if(signature===choiceSignature)return;choiceSignature=signature;
  $('#sevenChoiceTitle').textContent='Válassz egy lapot';$('#sevenReroll').disabled=x.rerolls<1;$('#sevenReroll b').textContent=Math.floor(x.rerolls);$('#sevenBan b').textContent=c.bans;$('#sevenBan').disabled=c.bans<1||!x.offers.some(o=>o.kind==='normal');$('#sevenBan').classList.toggle('active',S.banMode);$('#sevenBan').setAttribute('aria-pressed',String(S.banMode));$('#sevenChoiceHint').textContent=S.banMode?'Válaszd ki a kitiltandó fejlesztést.':'';
  $('#sevenOffers').innerHTML=x.offers.map(o=>`<article class="seven-offer ${S.banMode&&o.kind==='normal'?'seven-ban-target':''}"><button class="seven-pick" data-pick="${escape(o.uid)}" data-serial="${x.offerSerial}" ${S.banMode&&o.kind!=='normal'?'disabled':''}>${cards.choice(c,o,S.offerUnitViews.has(o.uid))}</button>${o.kind==='building'&&D[o.id].unit?`<button class="seven-offer-flip" data-offer-flip="${escape(o.uid)}" aria-label="Épület vagy egység mutatása" title="Épület / egység">⇄</button>`:''}<button class="seven-lock ${x.locked?.uid===o.uid?'active':''}" data-lock="${escape(o.uid)}" data-serial="${x.offerSerial}" aria-pressed="${x.locked?.uid===o.uid}" aria-label="${x.locked?.uid===o.uid?'Zárolás feloldása':'Lap zárolása'}" title="Lap megtartása a következő választásra">${x.locked?.uid===o.uid?ACTION_ICONS.lock:ACTION_ICONS.unlock}<span>${x.locked?.uid===o.uid?'Zárolva':'Zárolás'}</span></button></article>`).join('');cards.refresh($('#sevenOffers'));

 }
 function renderTarget(){
  const o=R.P.seven.pending;$('#sevenTarget').hidden=!o||R.state.ended;document.body.classList.toggle('seven-targeting',!!o&&!R.state.ended);
  const signature=o?.uid||'';if(signature===targetSignature)return;targetSignature=signature;hidePreview();if(!o)return;
  closePanel();$('#sevenTargetCard').innerHTML=cards.choice(R.P,o);$('#sevenTargetTitle').textContent=o.kind==='building'?'Válassz épülethelyet':'Válassz épületet';
  $('#sevenTargetHint').textContent=o.kind==='building'?'Üres hely: új épület. Azonos épület: +1 szint.':'Kattints egy kiemelt kártyára a pecséthez.';cards.refresh($('#sevenTargetCard'));
 }
 function openPanel(kind,body){hidePreview();panelKind=kind;$('#sevenPanelBody').innerHTML=body;$('#sevenPanel').hidden=false;$('#sevenPanel .seven-close').focus();cards.refresh($('#sevenPanelBody'));}
 function closePanel(){$('#sevenPanel').hidden=true;panelKind=null;}
 function inspect(id){
  const c=R.P,b=c.buildings.find(b=>b.id===id);if(!b)return;S.selected=id;
  openPanel('building',`<div class="seven-detail-heading"><div class="seven-detail-card">${cards.building(c,b,true)}</div><div><h2>${escape(D[b.type].name)} · ${b.level}</h2>${b.seal?`<p>✦ ${escape(b.seal.name)}</p><p>${escape(b.seal.description)}</p>`:''}<button class="seven-primary" data-upgrade="${escape(id)}">↑ ${price(S.price(c,b))}</button><div class="seven-row"><button data-shift="-1" data-id="${escape(id)}" aria-label="Balra">←</button><button data-shift="1" data-id="${escape(id)}" aria-label="Jobbra">→</button><button data-remove="${escape(id)}">⚒ Bontás · ${price(Object.fromEntries(R.RES.map(k=>[k,Math.floor((b.paid?.[k]||0)*.65)])))||'0'}</button></div>${c.buildings.filter(a=>a.type===b.type&&a.id!==b.id).map(a=>`<button data-merge="${escape(a.id)}" data-target="${escape(b.id)}">Összevonás: ${a.level} + ${b.level} → ${mergedLevel(b.type,(a.credit||0)+(b.credit||0))}</button>`).join('')}</div></div>`);
 }
 function hq(){openPanel('hq',`<h2>Főépület</h2><div class="seven-list">${Object.entries(hqLabels).map(([key,label])=>`<button data-hq="${key}"><b>${hqIcon(key)} ${label} · ${R.P.seven.hq[key]||1}</b><span>↑ ${price(S.hqPrice(R.P,key))}</span></button>`).join('')}</div>`);}
 function deck(){const c=R.P;openPanel('deck',`<h2>Pakli</h2><div class="seven-deck-cards">${R.upgradeCatalog.grouped(c).map(g=>`<article>${cards.upgrade(c,g.option,R.upgradeCatalog.summary(c,g.option))}<b>×${g.count}</b></article>`).join('')}${[...c.legends].map(id=>R.LEGENDARY.find(o=>o.id===id)).filter(Boolean).map(o=>`<article>${cards.upgrade(c,{...o,kind:'legendary'},{description:o.description,rows:R.upgradeCopyPreview(c,{...o,kind:'legendary'}).rows})}<b>×${c.legendaryStacks?.[o.id]||1}</b></article>`).join('')}</div>`);}
 S.changed=()=>{
  renderNotice();if(!S.started){if(S.room){$('#sevenRoom').hidden=false;$('#sevenRoom').innerHTML=`<p>Szobakód</p><input readonly value="${escape(S.room)}"><button data-ui="copy-room">Meghívó másolása</button>`;}return;}
  const c=R.P,f=S.flow(c);
  $('#sevenResources').innerHTML=R.RES.map(k=>`<div><span>${R.resourceIconTag(k,true)}</span><div class="seven-stock"><b>${fmt(c.resources[k])}</b><small>/${fmt(c.caps[k])}</small></div><div class="seven-rates" title="Termelés és teljes képzési fogyasztás másodpercenként"><i>+${f.gain[k].toLocaleString('hu-HU',{maximumFractionDigits:1})}</i><em>−${f.use[k].toLocaleString('hu-HU',{maximumFractionDigits:1})}</em></div></div>`).join('');
  $('#sevenClock').textContent=R.fmt(R.state.time);root.querySelector('[data-ui="speed"]').textContent=R.state.speed+'×';root.querySelector('[data-ui="pause"]').textContent=R.state.running?'Ⅱ':'▶';
  const values={army:`${R.fieldUnitCount(c)}/${c.armyCap}`,garrison:`${R.reserveCount(c)}/${c.garrisonCap}`,production:Math.round(levelScale(c.seven.hq.production)*100)+'%',storage:short(c.caps.wood),walls:`${short(c.hp)}/${short(c.maxHp)}`};
  for(const [key,label]of Object.entries(hqLabels)){
   const row=root.querySelector(`[data-hq-row="${key}"]`),button=row.querySelector('button'),cost=S.hqPrice(c,key),value=row.querySelector('[data-hq-value]');
   value.textContent=values[key];value.style.fontSize=values[key].length>6?'16px':'';button.disabled=!!c.seven.pending||!R.canPay(c,cost);button.title=label+' fejlesztése · '+(c.seven.hq[key]+1)+'. szint';
   const costNode=row.querySelector('.seven-upgrade-cost'),costKey=JSON.stringify(cost);if(costNode.dataset.price!==costKey){costNode.dataset.price=costKey;costNode.innerHTML=price(cost);}
   if(key==='walls')row.style.setProperty('--seven-hp',100*Math.max(0,c.hp)/c.maxHp+'%');
  }
  $('#sevenWait').textContent=c.seven.pending?'':R.E.seven?.offers.length?'…':`${Math.ceil(c.seven.nextPick)}s`;
  R.roadUpdateCityHud?.();renderDock();renderChoices();renderTarget();
  if(R.state.ended){$('#sevenChoice').hidden=true;if(panelKind!=='end')openPanel('end',`<h2>${R.P.hp>0?'Győzelem!':'A főváros elesett'}</h2><p>${R.fmt(R.state.time)} · ${c.seven.picks} választás</p><button data-ui="restart">Új meccs</button><button data-ui="menu">Főmenü</button>`);}
 };
 function chooseTarget(index){
  const c=R.P,o=c.seven.pending;if(!o){S.notice='Új épületet a választásokból kapsz.';renderNotice();return;}
  const id=c.seven.slots[index],b=c.buildings.find(b=>b.id===id);
  if(o.kind==='building'){
   if(!b){act({type:'place',id:o.uid,index});return;}
   if(b.type===o.id){act({type:'level-pick',uid:o.uid,id:b.id});return;}
   openPanel('replace',`<h2>Épület cseréje</h2><p>${escape(D[b.type].name)} → ${escape(o.name)}</p>${b.seal?'<p>A régi épület pecsétje elvész.</p>':''}<button data-replace="${index}" class="seven-primary">Csere</button>`);
  }else if(o.kind==='seal'&&b&&S.sealAllowed(c,b,o)){
   if(b.seal)openPanel('replace-seal',`<h2>Pecsét cseréje</h2><p>${escape(b.seal.name)} → ${escape(o.name)}</p><button data-apply-seal="${escape(id)}" class="seven-primary">Csere</button>`);
   else act({type:'seal',id,token:o.uid});
  }
 }
 root.addEventListener('click',async e=>{
  const button=e.target.closest('button');if(!button)return;const d=button.dataset;
  if(d.ui){switch(d.ui){
   case'practice':await S.start();break;case'host':S.host();break;case'join':S.join($('#sevenRoomInput').value);break;
   case'copy-room':await navigator.clipboard.writeText(location.origin+location.pathname+'?mode=seven&room='+S.room);S.notice='Meghívó másolva.';renderNotice();break;
   case'menu':sessionStorage.setItem('roadlords:return-to-menu','1');location.href=new URL(location.pathname,location.origin).href;break;
   case'restart':if(S.net.role==='practice')S.start();else location.reload();break;case'pause':act({type:'pause'});break;
   case'speed':act({type:'speed',value:[1,2,3,4][([1,2,3,4].indexOf(R.state.speed)+1)%4]});break;
   case'hq':if(!R.P.seven.pending)hq();break;case'deck':if(!R.P.seven.pending)deck();break;
   case'demolish':if(!R.P.seven.pending){S.demolish=!S.demolish;S.changed();}break;case'close':closePanel();break;
   case'ban-mode':S.banMode=!S.banMode;S.changed();break;
   case'help':openPanel('help','<h2>Hét épülethely</h2><p>Az épületpick ingyen ad egy épületet. Rögtön válassz neki helyet. A pecsétet is azonnal helyezd egy megfelelő épületre.</p><p>A ↑ nyíllal szintezel; mellette mindig látszik az ár. Azonos épületlapot a meglévő épületre kattintva +1 szintként használhatsz fel. Húzással helyet cserélsz, két egyforma épület összevonható. A támogatók a szomszédokra hatnak.</p><p>A / D: pályamozgatás · F: front · Szóköz: szünet</p>');break;
  }return;}
  if(d.gate){act({type:'gate',mode:d.gate});return;}
  if(d.action){S.banMode=false;act({type:d.action,serial:R.P.seven.offerSerial});return;}
  if(d.flip||d.offerFlip){hidePreview();const views=d.flip?S.unitViews:S.offerUnitViews,key=d.flip||d.offerFlip;if(views.has(key))views.delete(key);else views.add(key);S.changed();return;}
  if(d.pick){hidePreview();const type=S.banMode?'ban':'pick';S.banMode=false;act({type,uid:d.pick,serial:+d.serial});return;}
  if(d.lock){act({type:'lock',uid:d.lock,serial:+d.serial});return;}
  if(d.empty!=null){chooseTarget(+d.empty);return;}
  if(d.inspect){if(R.P.seven.pending)chooseTarget(R.P.seven.slots.indexOf(d.inspect));else if(S.demolish){requestRemove(d.inspect);}else inspect(d.inspect);return;}
  if(d.upgrade){if(act({type:'upgrade',id:d.upgrade})&&panelKind==='building')inspect(d.upgrade);return;}
  if(d.hq){act({type:'hq',key:d.hq});if(panelKind==='hq')hq();return;}
  if(d.remove){requestRemove(d.remove);return;}
  if(d.removeConfirm){act({type:'remove',id:d.removeConfirm});closePanel();S.demolish=false;S.changed();return;}
  if(d.replace!=null){const o=R.P.seven.pending;if(o)act({type:'place',id:o.uid,index:+d.replace,replace:true});closePanel();return;}
  if(d.applySeal){const o=R.P.seven.pending;if(o)act({type:'seal',id:d.applySeal,token:o.uid});closePanel();return;}
  if(d.merge){act({type:'merge',id:d.merge,target:d.target});inspect(d.target);return;}
  if(d.shift){const at=R.P.seven.slots.indexOf(d.id);act({type:'move',id:d.id,index:at+Number(d.shift)});inspect(d.id);return;}
  if(d.swap!=null){act({type:'move',id:S.dragged,index:+d.swap});closePanel();}
 });
 function requestRemove(id){const b=R.P.buildings.find(b=>b.id===id);if(!b)return;if(b.seal)openPanel('remove',`<h2>Bontás</h2><p>Az épülettel a pecsétje is elvész.</p><button data-remove-confirm="${escape(id)}">Bontás</button>`);else{act({type:'remove',id});closePanel();S.demolish=false;S.changed();}}
 root.addEventListener('dragstart',e=>{if(R.P.seven.pending)return e.preventDefault();const node=e.target.closest('[data-slot]');if(!node)return;hidePreview();e.dataTransfer.setData('text/plain',node.dataset.id);});
 root.addEventListener('dragover',e=>{if(!R.P.seven.pending&&e.target.closest('[data-slot],[data-empty]'))e.preventDefault();});
 root.addEventListener('drop',e=>{const node=e.target.closest('[data-slot],[data-empty]');if(!node||R.P.seven.pending)return;e.preventDefault();const id=e.dataTransfer.getData('text/plain'),index=+(node.dataset.slot??node.dataset.empty),target=R.P.buildings.find(b=>b.id===node.dataset.id),from=R.P.buildings.find(b=>b.id===id);if(!from||from===target)return;if(target?.type===from.type){S.dragged=from.id;openPanel('merge',`<h2>Összevonás vagy helycsere</h2><p>${escape(D[from.type].name)} · ${from.level} + ${target.level} → ${mergedLevel(from.type,(from.credit||0)+(target.credit||0))}</p>${from.seal&&target.seal?'<p>A cél épület pecsétje marad meg.</p>':''}<button data-merge="${escape(from.id)}" data-target="${escape(target.id)}" class="seven-primary">Összevonás</button><button data-swap="${index}">Helycsere</button>`);}else act({type:'move',id,index});});
 let previewTimer=0,previewSource=null;resizeInterface();
 function hidePreview(){clearTimeout(previewTimer);previewSource=null;$('#sevenPreview').hidden=true;}
 root.addEventListener('pointerover',e=>{const button=e.target.closest('.seven-slot-face');if(!button||button===previewSource||R.P.seven.pending)return;hidePreview();previewSource=button;previewTimer=setTimeout(()=>{if(!button.isConnected||!button.matches(':hover'))return;const preview=$('#sevenPreview'),rect=button.getBoundingClientRect();const b=R.P.buildings.find(b=>b.id===button.dataset.inspect);if(!b)return;preview.innerHTML=S.unitViews.has(b.id)?cards.unit(R.P,b,false):cards.building(R.P,b,true);preview.hidden=false;preview.style.left=Math.max(8,Math.min(innerWidth/S.uiScale-preview.offsetWidth-8,rect.left/S.uiScale))+'px';preview.style.bottom=(innerHeight-rect.top)/S.uiScale+8+'px';cards.refresh(preview);},1500);});
 root.addEventListener('pointerout',e=>{if(e.relatedTarget?.closest?.('#sevenPreview')||previewSource?.contains(e.relatedTarget))return;if(e.target.closest('.seven-slot-face,#sevenPreview'))hidePreview();});
 new ResizeObserver(()=>{cards.refresh($('#sevenSlots'));cards.refresh($('#sevenOffers'));hidePreview();}).observe($('#sevenSlots'));
 document.addEventListener('keydown',e=>{if(!S.started||e.target.closest('input,textarea,select'))return;if(e.key==='Escape'){closePanel();hidePreview();S.demolish=false;S.changed();}if(e.code==='Space'){e.preventDefault();e.stopImmediatePropagation();act({type:'pause'});}if(/^Digit|^Numpad/.test(e.code)||['KeyQ','KeyW','KeyE','KeyR','Delete','Backspace','KeyG'].includes(e.code))e.stopImmediatePropagation();},true);
 function bot(){
  const c=R.E,x=c.seven;if(!x)return;let guard=0;
  while((x.offers.length||x.pending)&&guard++<12){
   if(x.pending){const o=x.pending;if(o.kind==='building'){const order=D[o.id].unit?[1,5,3,0,2,4,6]:[2,4,0,6,1,5,3];let index=order.find(i=>x.slots[i]===null);if(index==null)index=c.buildings.filter(b=>b.type!=='keep').sort((a,b)=>a.level-b.level)[0].col;if(!S.place(c,o.uid,index,true))break;}else{const b=c.buildings.filter(b=>S.sealAllowed(c,b,o)).sort((a,b)=>Number(!!a.seal)-Number(!!b.seal))[0];if(!b||!S.applySeal(c,b.id,o.uid))break;}continue;}
   const score=o=>o.kind==='building'?(D[o.id].unit?(o.id===x.primary?30:14)-c.buildings.filter(b=>D[b.type]?.unit).length*4:({armorsmith:19,tavern:18,house:c.armyCap<100?15:2,guildhouse:12,seven_gym:20,lumber:9,farm:9})[o.id]||7):o.kind==='seal'?17:o.kind==='legendary'?25:15;
   const o=[...x.offers].sort((a,b)=>score(b)-score(a))[0];if(!S.take(c,o.uid,x.offerSerial))break;
  }
  if((x.botDue||0)>R.state.time)return;x.botDue=R.state.time+2;
  const flow=S.flow(c);for(const key of R.RES)if(flow.use[key]>flow.gain[key]*.8||c.resources[key]<70)if(S.upgradeHq(c,'production'))return;
  for(const b of c.buildings.filter(b=>b.type!=='keep').sort((a,b)=>a.level-b.level))if(S.upgrade(c,b.id))return;
 }
 R.tick=dt=>{if(!S.started||S.net.role==='guest'||!R.state.running||R.state.ended)return;if(S.net.role==='practice')bot();if([R.P,R.E].some(c=>c.seven.offers.length||c.seven.pending))return;R.state.time+=dt;for(const c of [R.P,R.E])S.stepCity(c,dt);R.releaseQueues(dt);R.garrisonFire(dt);R.updateBattle(dt);R.updateSuddenDeath(dt);R.state.nextPick=R.P.seven.nextPick;};
 const hud=R.updateHud;R.updateHud=(...a)=>S.started?S.changed():hud(...a);
 const render=R.renderCity;R.renderCity=(container,c,interactive)=>{if(!c.seven)return render(container,c,interactive);if(container.dataset.sevenCity===String(c.isEnemy))return;container.dataset.sevenCity=String(c.isEnemy);container.innerHTML=`<div class="seven-world-capital">${keepArt()}<span>${c.isEnemy?'◆':'♜'}</span></div>`;};
 const renderStatic=R.renderStatic;R.renderStatic=(...a)=>{if(!S.started)return renderStatic(...a);R.renderCity(R.$('#playerGrid'),R.P,true);R.renderCity(R.$('#enemyGrid'),R.E,false);S.changed();};
 const finish=R.finish;R.finish=win=>{if(!S.started)return finish(win);R.state.ended=true;R.state.running=false;R.state.modal=false;S.changed();};
 const showEnd=R.mpShowEnd;R.mpShowEnd=(...a)=>S.started?S.changed():showEnd(...a);
 S.changed();const room=new URL(location.href).searchParams.get('room');if(room)$('#sevenRoomInput').value=room;
 return S;
}
