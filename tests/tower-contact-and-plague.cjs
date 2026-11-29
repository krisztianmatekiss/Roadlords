const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const report={checks:[],errors:[]};try{
 const p=await browser.newPage({viewport:{width:1920,height:1080}});await p.route('https://**/*',r=>r.abort());p.on('pageerror',e=>report.errors.push(e.message));await p.goto(process.env.ROADLORDS_TEST_URL||'http://127.0.0.1:4173/Roadlords/');await p.waitForFunction(()=>window.__ROADLORDS_RUNTIME__);
 report.checks=await p.evaluate(()=>{const R=__ROADLORDS_RUNTIME__,out=[],check=(name,ok,data)=>out.push({name,ok:!!ok,data});
 function reset(race='undead',side='player'){R.MP.enabled=false;R.campaign.active=false;R.ROAD.test=false;R.state.running=false;R.state.pregame=false;R.state.modal=false;R.state.ended=false;R.state.units=[];R.ROAD.pending=[];R.ROAD.dead=[];R.ROAD.clock=R.state.time=100;R.roadResetCity(R.P,side==='player'?race:'human');R.roadResetCity(R.E,side==='enemy'?race:'human');for(const t of R.towers){t.alive=false;t.cooldown=1e6;}R.roadRefreshFrontiers();R.roadReindex();return R.cityForSide(side);}
 function unit(c,key,lane,offset=0){const u=R.releaseUnit(c,{key});u.lane=lane;u.offset=u.roadHomeOffset=offset;u.cooldown=0;u.hp=u.maxHp=1e6;u.shield=u.tempShield=0;return u;}
 for(const side of ['player','enemy']){
  for(const [dx,dy,want]of [[100,0,true],[60,80,true],[100.01,0,false],[60.01,80,false],[400,0,false]]){
   const c=reset('undead',side),enemy=R.cityForSide(side==='player'?'enemy':'player');c.legends.add('und_wandering_plague');const a=unit(enemy,'swordsman',4800),b=unit(enemy,'spearman',4800+dx,dy);a.orcPoison=17;a.orcPoisonClock=.3;R.roadReindex();R.killUnit(a,true);check(`${side}: plague ${dx}/${dy} respects the inclusive 10m circle`,want?b.orcPoison===17&&Math.abs(b.orcPoisonClock-.3)<1e-8:!(b.orcPoison>0),b.orcPoison||0);
  }
 }
 let c=reset();c.legends.add('und_wandering_plague');let a=unit(R.E,'swordsman',4800),b=unit(R.E,'spearman',4890),third=unit(R.E,'priest',4980);a.orcPoison=17;a.orcPoisonClock=.3;b.orcPoison=3;R.roadReindex();R.killUnit(a,true);R.killUnit(b,true);check('Plague merges existing poison and chains using a fresh 10m circle per corpse',third.orcPoison===20);
 c=reset();c.legends.add('und_wandering_plague');a=unit(R.E,'swordsman',4800);b=unit(R.E,'spearman',4810);a.orcPoison=17;R.killUnit(a,false);check('Expiry is not a combat death and cannot transfer poison',!(b.orcPoison>0));
 c=reset();const priorityId='und_tower_ranged_priority',option=R.upgradeCatalog.option(priorityId,'rare');
 check('Tower priority is absent without the building and has only an Epic edition',!R.normalRarityPool(c,'rare').some(o=>o.id===priorityId)&&Object.keys(R.upgradeCatalog.editions(priorityId)).join()==='rare');
 c.terrain.fill(null);c.resources=R.C(100000,0,0);c.unlocked.add('und_dark_tower');const dark=R.placeBuilding(c,'und_dark_tower',0,0).building;R.setBuildingLevel(c,'und_dark_tower',2);
 check('The priority Epic is locked below Dark Tower L3',!R.normalRarityPool(c,'rare').some(o=>o.id===priorityId));R.setBuildingLevel(c,'und_dark_tower',3);
 check('Dark Tower L3 unlocks the actual Epic offer',R.normalRarityPool(c,'rare').some(o=>o.id===priorityId));
 const melee=unit(R.E,'swordsman',1000),ranged=[1100,1200,1300].map(x=>unit(R.E,'archer',x));R.undUpdateDarkTowers(1);
 check('Without the Epic a Dark Tower keeps its original frontline target priority',dark.undTowerBeams.some(b=>b.id===melee.id));R.applyChoice(c,option);R.undUpdateDarkTowers(1);
 check('The Epic replaces melee beams with available ranged enemies',dark.undTowerBeams.length===3&&dark.undTowerBeams.every(b=>ranged.some(u=>u.id===b.id)));
 check('Existing ranged beams retain their charge; replacement beams start at base damage',dark.undTowerBeams.filter(b=>b.age===2).length===2&&dark.undTowerBeams.filter(b=>b.age===1).length===1);
 check('Priority is a once-only Epic, not a repeatedly offered empty upgrade',R.countNormal(c,priorityId)===1&&!R.normalRarityPool(c,'rare').some(o=>o.id===priorityId)&&R.upgradeCopyPreview(c,option).stacking==='Egyszer választható.');
 const snapshot=R.mpRevive(R.mpCitySnapshot(c));check('Tower priority and persistent beam charge share the multiplayer city snapshot',snapshot.normal[priorityId]===1&&JSON.stringify(snapshot.buildings.find(b=>b.id===dark.id).undTowerBeams)===JSON.stringify(dark.undTowerBeams));
 for(const u of ranged)R.killUnit(u,false);const outside=unit(R.E,'archer',6000);R.undUpdateDarkTowers(1);check('Without a valid ranged target the tower attacks melee and cannot select outside its territory',dark.undTowerBeams.some(b=>b.id===melee.id)&&!dark.undTowerBeams.some(b=>b.id===outside.id));
 for(const side of ['player','enemy'])for(const lateral of [0,-57,40]){
  c=reset('orc',side);const dir=side==='player'?1:-1,tower=R.towers.find(t=>t.side!==side);Object.assign(tower,{alive:true,lane:4800,lateral,hp:1e8,maxHp:1e8,cooldown:1e6});R.roadRefreshFrontiers();const actors=[];
  for(let i=0;i<60;i++)actors.push(unit(c,i<20?'orc_troll':i<40?'orc_warrior':'orc_goblin',4800-dir*260,(i%15-7)*25));
  for(let step=0;step<360;step++)R.updateBattle(1/30);
  const trolls=actors.filter(u=>u.key==='orc_troll'),close=actors.filter(u=>!u.tags.includes('ranged')),points=new Set(close.map(u=>Math.round(u.offset/8))),attacks=trolls.map(u=>u.roadAttacks||0),distance=close.map(u=>Math.hypot(u.lane-tower.lane,u.offset-lateral));
  check(`${side}/${lateral}: all Trolls reach and damage a tower without sitting inside its base`,attacks.every(n=>n>0)&&tower.hp<1e8&&Math.min(...distance)>32,{attacks,minCenter:Math.min(...distance),damage:1e8-tower.hp});
  check(`${side}/${lateral}: mixed troops occupy multiple contact positions and stay in front of a live tower`,points.size>=8&&actors.every(u=>(tower.lane-u.lane)*dir>=18-1e-6),{positions:points.size});
  check(`${side}/${lateral}: active attacks face the structure despite settling movement`,actors.filter(u=>u.roadAttack&&R.ROAD.clock<u.roadAttack.end).every(u=>u.roadFace===dir));
  tower.alive=false;R.roadRefreshFrontiers();const before=trolls[0].lane;for(let step=0;step<60;step++)R.updateBattle(1/30);check(`${side}/${lateral}: destroying the tower releases its attackers toward the next stage`,(trolls[0].lane-before)*dir>20);
 }
 for(const side of ['player','enemy']){
  c=reset('orc',side);const enemy=R.cityForSide(side==='player'?'enemy':'player');R.roadResetCity(enemy,'undead');const dir=side==='player'?1:-1,t=R.towers.find(t=>t.side!==side);Object.assign(t,{alive:true,lane:4800,lateral:0,hp:1e8,maxHp:1e8,cooldown:1e6});R.roadRefreshFrontiers();
  const trolls=[];for(let i=0;i<10;i++)trolls.push(unit(c,'orc_troll',4800-dir*170,(i-4.5)*22));for(let i=0;i<70;i++){const u=unit(enemy,i%3?'und_skeleton':'und_zombie',4800-dir*(20+i%5*12),(i%14-6.5)*22);u.hp=u.maxHp=100;}
  const real=R.roadRealStructure,hits=new Set();R.roadRealStructure=(u,s)=>{if(u.key==='orc_troll')hits.add(u.id);return real(u,s);};let minimum=Infinity;
  try{for(let step=0;step<900;step++){R.updateBattle(1/30);for(const u of trolls)minimum=Math.min(minimum,Math.hypot(u.lane-t.lane,u.offset));}}finally{R.roadRealStructure=real;}
  check(`${side}: Trolls fight through Undead defenders, remain outside the tower base and then strike the tower`,hits.size===trolls.length&&minimum>=32-1e-6,{towerAttackers:hits.size,minimum});
 }
 for(const side of ['player','enemy']){
  c=reset('orc',side);const dir=side==='player'?1:-1,t=R.towers.find(t=>t.side===side);Object.assign(t,{alive:true,lane:4800,lateral:0,hp:1e8,maxHp:1e8,cooldown:1e6});R.roadRefreshFrontiers();const troll=unit(c,'orc_troll',4800-dir*130,0),before=troll.lane;let minimum=Infinity;
  for(let step=0;step<300;step++){R.updateBattle(1/30);minimum=Math.min(minimum,Math.hypot(troll.lane-t.lane,troll.offset));}
  check(`${side}: Trolls walk around a friendly tower rather than getting trapped underneath`,(troll.lane-before)*dir>260&&minimum>=32-1e-6,{advance:(troll.lane-before)*dir,minimum});
 }
 return out;});
 for(const row of report.checks){console.log(row.ok?'PASS':'FAIL',row.name,row.ok?'':JSON.stringify(row.data));}assert(report.checks.every(r=>r.ok),'Tower contact or plague regression');assert.deepEqual(report.errors,[]);
 }finally{fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/tower-contact-and-plague.json',JSON.stringify(report,null,2));await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
