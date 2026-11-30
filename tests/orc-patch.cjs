const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']}),report={errors:[],checks:[]};
 try{
  const p=await browser.newPage();await p.route('https://**/*',r=>r.abort());p.on('pageerror',e=>report.errors.push(e.message));
  await p.goto(process.env.ROADLORDS_TEST_URL||'http://127.0.0.1:4173/Roadlords/');await p.waitForFunction(()=>window.__ROADLORDS_RUNTIME__?.upgradeCatalog);
  report.checks=await p.evaluate(()=>{
   const R=__ROADLORDS_RUNTIME__,C=R.upgradeCatalog,checks=[],random=Math.random,near=(a,b)=>Math.abs(a-b)<1e-6;
   const check=(name,ok,data)=>checks.push({name,ok:!!ok,data});
   function reset(race='orc',enemy='human'){
    R.MP.enabled=false;R.spectator.active=false;Object.assign(R.state,{running:false,units:[],modal:false,pregame:false,ended:false,time:240,startChoices:0});
    Object.assign(R.ROAD,{test:false,paused:true,clock:20,pending:[],dead:[]});R.state.combatStep++;
    for(const [c,r]of [[R.P,race],[R.E,enemy]]){R.roadResetCity(c,r);c.terrain.fill(null);c.resources=R.C(1e6,1e6,1e6);c.armyCap=c.garrisonCap=1000;c.unlocked=new Set(R.aiFactionBuildings(c));}
    for(const t of [...R.towers,...R.capitalTowers])t.alive=false;R.roadRefreshFrontiers();R.roadReindex();return R.P;
   }
   const unit=(c,key,lane=4000)=>{const u=R.releaseUnit(c,{key});u.lane=lane;u.offset=0;u.cooldown=99;R.roadReindex();return u;};
   const legend=id=>R.applyChoice(R.P,{...C.definition(id,'legendary'),kind:'legendary'});
   const impact=()=>{R.ROAD.clock=Math.max(...R.ROAD.pending.map(p=>p.a.hit))+.001;R.roadImpacts();};
   try{
    Math.random=()=>.99;let c=reset();
    const editions=id=>['common','uncommon','rare'].map(r=>C.option(id,r).description);
    check('Kontár and Vérivás have 12/18/24 and 4/6/8 editions',editions('orc_refund').every((s,i)=>s.includes(String([12,18,24][i])))&&editions('orc_leech').every((s,i)=>s.includes(String([4,6,8][i]))),{refund:editions('orc_refund'),leech:editions('orc_leech')});
    check('Lich immortality editions are 2/3/4 percent',editions('lich_common_respawn').every((s,i)=>s.includes(String(i+2)))),
    check('Current Orc legends are registered; retired transfusion cannot be picked',R.LEGENDARY.filter(d=>d.race==='orc').length===28&&!R.LEGENDARY.some(d=>d.id==='orc_transfusion'));
    c.levels.orc_war=4;c.l4Branches.orc_war='blood_brothers';let s=R.statsFor(c,{key:'orc_warrior'});check('Harci tábor tank branch adds 200 base HP without damage penalty',s.hp===500&&s.dmg===20,s);
    legend('orc_warrior_vitality');s=R.statsFor(c,{key:'orc_warrior'});check('Warrior vitality converts 500 Max HP into five flat damage',s.hp===500&&s.dmg===25,s);
    c.normal.orc_warrior_hp=1;s=R.statsFor(c,{key:'orc_warrior'});check('Vitality follows upgraded Max HP',near(s.dmg,20+s.hp*.01),s);
    c=reset();const base=R.statsFor(c,{key:'orc_warrior'});c.levels.orc_war=4;c.l4Branches.orc_war='meat_shield';s=R.statsFor(c,{key:'orc_warrior'});check('Assault branch gives 50 percent damage and movement, unchanged HP',s.hp===base.hp&&near(s.dmg,base.dmg*1.5)&&near(s.speed,base.speed*1.5),s);
    c=reset();legend('orc_bers_abyss');let b=unit(c,'orc_berserker');const hp=b.maxHp;R.damageUnit(b,hp*1.25,'magic');
    check('Berserker survives negative HP and counts 125 percent missing HP',b.alive&&near(b.hp,-hp*.25)&&R.unitDeathFloor(b)===-hp*.5,{hp:b.hp,floor:R.unitDeathFloor(b)});
    R.refreshExistingUnitsForCity(c);check('Refreshing stats preserves negative HP',near(b.hp,-hp*.25));R.healUnit(b,hp*.1);check('Healing starts from actual negative HP',near(b.hp,-hp*.15));
    legend('orc_bers_abyss');check('Second copy extends floor to minus 100 percent',R.unitDeathFloor(b)===-b.maxHp&&c.legendaryStacks.orc_bers_abyss===2);
    R.damageUnit(b,b.hp+b.maxHp-.1,'magic');check('Berserker remains alive above the new floor',b.alive&&near(b.hp,-b.maxHp+.1));R.damageUnit(b,1,'magic');check('Berserker dies at its negative threshold',!b.alive&&b.hp===-b.maxHp);
    c=reset();legend('orc_bers_abyss');c.levels.orc_bers=4;c.l4Branches.orc_bers='defiance';b=unit(c,'orc_berserker');R.damageUnit(b,b.maxHp*1.1,'magic');check('Defiance waits for negative death threshold',b.alive&&!b.orcDeathDefiance);R.damageUnit(b,b.maxHp,'magic');check('Defiance still grants its final three seconds',b.alive&&b.orcDeathDefiance&&b.orcDefianceTime===3&&b.hp===R.unitDeathFloor(b));
    c=reset();legend('orc_kill_glory');legend('orc_kill_glory');let w=unit(c,'orc_warrior'),victim=unit(R.E,'swordsman',4010);Math.random=()=>.015;R.killUnit(victim,true);Math.random=()=>.99;
    check('Two glory copies give two percent chance but one percent permanent damage per proc',c.orcKillDamageBonus===1&&near(w.damage,20*1.01)&&near(R.statsFor(c,{key:'orc_warrior'}).dmg,20*1.01),{counter:c.orcKillDamageBonus,damage:w.damage});
    Math.random=()=>0;R.killUnit(victim,true);const expired=unit(R.E,'swordsman');R.killUnit(expired,false);Math.random=()=>.99;check('Repeated death and expiry cannot grant extra glory',c.orcKillDamageBonus===1);
    const snapshot=R.mpRevive(R.mpCitySnapshot(c));check('City snapshots carry glory and legendary copy counts',snapshot.orcKillDamageBonus===1&&snapshot.legendaryStacks.orc_kill_glory===2);
    c.legendaryStacks.orc_kill_glory=150;victim=unit(R.E,'swordsman');R.killUnit(victim,true);check('A successful death roll always gives exactly one damage point, even beyond full chance',c.orcKillDamageBonus===2&&!C.definition('orc_kill_glory','legendary').eligible(c));
    c=reset();legend('orc_kill_glory');w=unit(c,'orc_warg');victim=unit(R.E,'swordsman',4010);victim.hp=1;Math.random=()=>0;R.attackUnit(w,victim);impact();Math.random=()=>.99;check('Permanent kill growth survives temporary attack damage restoration',c.orcKillDamageBonus===1&&near(w.damage,30.3),{counter:c.orcKillDamageBonus,damage:w.damage});
    c=reset();legend('orc_opening_bleed');w=unit(c,'orc_warrior');victim=unit(R.E,'swordsman',4010);victim.hp=victim.maxHp=10000;victim.shield=100;R.roadRealAttack(w,victim);R.roadRealAttack(w,victim);check('First successful attack adds ten bleed once, including shield absorption',victim.orcBleed===10&&w.orcOpeningBloodSpent,{bleed:victim.orcBleed});
    c=reset('orc','undead');legend('orc_opening_bleed');R.E.legends.add('und_first_guard');w=unit(c,'orc_warrior');victim=unit(R.E,'und_skeleton',4010);R.roadRealAttack(w,victim);check('Complete ward does not consume opening bleed',!w.orcOpeningBloodSpent&&!victim.orcBleed);R.roadRealAttack(w,victim);check('Next successful hit consumes opening bleed',w.orcOpeningBloodSpent&&victim.orcBleed===10);
    c=reset();legend('orc_last_stand');w=unit(c,'orc_warrior');victim=unit(R.E,'swordsman',4010);w.hp=w.maxHp*.01;const edge=R.attackBaseDamage(w,victim);w.hp-=.01;check('Last stand activates strictly below one percent',near(R.attackBaseDamage(w,victim),edge*2));
    const wargHit=(spear,crit,rain=false,instinct=false)=>{
     c=reset();if(crit)c.normal.orc_spear_crit=10;if(rain){c.levels.orc_warg=4;c.l4Branches.orc_warg='spear_rain';}if(instinct)c.legends.add('orc_warg_instinct');
     const u=unit(c,'orc_warg'),v=unit(R.E,'swordsman',4010);u.orcWargAttackCount=1;u.orcSpearReady=spear;v.hp=v.maxHp=10000;R.attackUnit(u,v);impact();return 10000-v.hp;
    };
    const hits=[wargHit(false,false),wargHit(true,false),wargHit(false,true),wargHit(true,true),wargHit(false,true,false,true),wargHit(true,true,false,true),wargHit(true,true,true,true)];
    check('Warg normal/spear damage, all-attack crits, spear crit bonus and L4 combine exactly',hits.join()==='30,30,60,60,60,120,240',hits);
    c=reset();legend('orc_warg_hunt');w=unit(c,'orc_warg');victim=unit(R.E,'swordsman',4010);victim.hp=1;const next=unit(R.E,'swordsman',4020);next.hp=next.maxHp=10000;R.attackUnit(w,victim);impact();const queued=w.roadPending&&w.roadAttack?.orcHunt||R.orcTryHuntThrow(w),early=next.hp===10000;if(queued)impact();check('Kill reward queues one real spear without advancing normal cadence',queued&&early&&next.hp===9970&&w.orcWargAttackCount===1&&w.orcHuntCharges===0,{queued,early,hp:next.hp,count:w.orcWargAttackCount});
    c=reset();legend('orc_predator');w=unit(c,'orc_warg');victim=unit(R.E,'swordsman',4010);const archer=unit(R.E,'archer',4300);R.orcBeforeCombat13(w,[victim,archer],.1);check('Predator seeks visible ranged target over nearest melee without teleporting',w.orcPredatorTarget===archer.id&&w.roadSeek===archer&&w.lane===4000,{target:w.orcPredatorTarget,ranged:archer.id,lane:w.lane});
    const incoming=unit(R.E,'archer',4500);R.orcAfterSuccessfulHit(incoming,w,{attack:true,ranged:true});R.orcBeforeCombat13(w,[victim,archer,incoming],.1);check('Predator remembers a ranged attacker outside normal vision',w.orcPredatorTarget===incoming.id);
    check('Unique markers distinguish one-time upgrades from repeatable legends',C.isUnique('orc_last_stand','legendary')&&!C.isUnique('orc_kill_glory','legendary')&&!C.isUnique('orc_bers_abyss','legendary'));
    c=reset();R.renderChoice(['orc_last_stand','orc_kill_glory','orc_bers_abyss'].map(id=>({...C.definition(id,'legendary'),kind:'legendary'})),'PRÓBA','','',false);check('Rendered choices show crown only for the one-time card',R.$$('#choiceList .uniqueUpgradeMark').length===1);
    check('New legendary choices retain illustrated faction frames',R.$$('#choiceList .choice').length===3&&R.$$('#choiceList .choice').every(card=>card.querySelector('.cardFrameImage')&&card.querySelector('.factionCardFrame')));
    c=reset();legend('orc_revenge');const t=R.towers.find(t=>t.side==='player');t.alive=true;const producer={type:'orc_war',level:1};const before=R.trainingTime(c,producer);t.alive=false;const after=R.trainingTime(c,producer);check('Lost towers add twenty percent training speed',before>after&&near(before/after,(1+.2*R.towers.filter(t=>t.side==='player'&&!t.alive).length)/(1+.2*(R.towers.filter(t=>t.side==='player'&&!t.alive).length-1))));
    reset();check('New match resets glory accumulation',R.P.orcKillDamageBonus===0);
    c=reset();c.unlocked.add('orc_slave');const slave=R.placeBuilding(c,'orc_slave',0,0,0);const income=R.productionRates(c);c.orcSupport||={};c.orcSupport.slaveKills=10;const grown=R.productionRates(c);check('Slave camp income activates at ten enemy kills',slave.ok&&near(grown.wood-income.wood,.1)&&near(grown.stone-income.stone,.1),{income,grown});
    c=reset();legend('orc_siege_loot');for(const t of R.towers)delete t.orcKillerSide;R.towers.find(t=>t.side==='enemy').orcKillerSide='player';const queue=R.queueChoice,earned=[];R.queueChoice=source=>earned.push(source);R.state.pendingChoices=[];R.state.choiceContext=null;R.state.running=true;
    try{for(let n=0;n<3;n++){R.state.modal=false;R.tick(.001);}}finally{R.queueChoice=queue;R.state.running=false;}
    check('One destroyed tower pays exactly two separate level choices',earned.filter(s=>s==='orc_siege_reward').length===2&&c.orcSiegeRewards===2,{earned,rewards:c.orcSiegeRewards});
    c=reset();legend('orc_bers_abyss');b=unit(c,'orc_berserker');R.damageUnit(b,b.maxHp*1.25,'magic');b.orcPoison=10;const negativeHp=b.hp;R.updateUnitStatuses(b,1);check('Poison damages negative HP without healing it back to positive',b.hp<negativeHp&&b.hp>R.unitDeathFloor(b),{before:negativeHp,after:b.hp});
    let packet;R.MP.enabled=true;R.MP.role='host';R.MP.peer=true;R.MP.conn={open:true,send:data=>{if(data.type==='snapshot')packet=data;}};R.mpSendSnapshot(true);R.MP.enabled=false;window.__orcPatchPacket=packet;check('Host serializes live negative HP and its health floor',!!packet);
   }finally{Math.random=random;R.state.running=false;}
   return checks;
  });
  for(const c of report.checks)console.log(c.ok?'PASS':'FAIL',c.name,c.ok?'':JSON.stringify(c.data));assert(report.checks.every(c=>c.ok),'Orc patch mechanics');assert(!report.errors.length,JSON.stringify(report.errors));
  const packet=await p.evaluate(()=>__orcPatchPacket),guest=await browser.newPage();await guest.route('https://**/*',r=>r.abort());await guest.goto(process.env.ROADLORDS_TEST_URL||'http://127.0.0.1:4173/Roadlords/');await guest.waitForFunction(()=>window.__ROADLORDS_RUNTIME__);
  const mirrored=await guest.evaluate(packet=>{const R=__ROADLORDS_RUNTIME__;R.state.running=false;R.MP.enabled=true;R.MP.role='guest';R.MP.started=true;R.mpHandle(packet);const b=R.state.units.find(u=>u.key==='orc_berserker');return {alive:b?.alive,hp:b?.hp,floor:b?.orcHpFloor,side:b?.side};},packet);report.guest=mirrored;assert(mirrored.alive&&mirrored.hp<0&&mirrored.floor<mirrored.hp&&mirrored.side==='enemy','Guest renders live negative HP and matching floor');console.log('PASS Guest renders live negative HP and matching floor');await guest.close();
 }finally{fs.mkdirSync('artifacts',{recursive:true});fs.writeFileSync('artifacts/orc-patch.json',JSON.stringify(report,null,2));await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
