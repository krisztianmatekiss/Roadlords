const {spawn}=require('node:child_process');
const fs=require('node:fs');
const baseURL=process.env.ROADLORDS_TEST_URL||'http://127.0.0.1:4173/Roadlords/';
let server;
async function reachable(){try{const r=await fetch(baseURL);await r.body.cancel();return r.ok&&r.headers.get('X-Roadlords-Fixture')==='production-subpath';}catch{return false;}}
(async()=>{
 if(!fs.existsSync('dist/index.html'))throw Error('Run npm run build before testing the production site.');
 if(!await reachable()){
  server=spawn(process.execPath,['scripts/serve-dist.cjs'],{stdio:'ignore'});
  for(let i=0;i<30&&!await reachable();i++)await new Promise(r=>setTimeout(r,100));
  if(!await reachable())throw Error('Production test server did not start; port 4173 may already be occupied.');
 }
 const tests=process.argv.slice(2);if(!tests.length)tests.push('tests/slot-economy-rework.cjs','tests/slot-network.cjs','tests/slot-seal-combat.cjs','tests/slot-campaign-and-ai.cjs','tests/undead-unit-review.cjs','tests/undead-unit-review-multiplayer.cjs','tests/orc-unit-review.cjs','tests/orc-unit-review-multiplayer.cjs','tests/human-unit-review.cjs','tests/human-unit-review-multiplayer.cjs','tests/swordsman-review.cjs','tests/faction-cleanup.cjs','tests/codex-screen.cjs','tests/orc-patch.cjs','tests/tower-contact-and-plague.cjs','tests/faction-patch.cjs','scripts/audit-card-availability.cjs','tests/campaign-factions.cjs','tests/campaign.cjs','tests/campaign-checkpoints.cjs','tests/human-upgrade-and-tower-balance.cjs','tests/battle-layout-late-performance.cjs','tests/battle-layout-recovery.cjs','tests/battle-layout-unit-update.cjs','tests/upgrade-patch.cjs','tests/upgrade-rarities.cjs','tests/battle-layout.cjs','tests/battle-layout-world.cjs','tests/battle-layout-frontage.cjs','tests/battle-layout-city-art.cjs','tests/battle-layout-opening.cjs','tests/battle-layout-performance.cjs','tests/battle-layout-multiplayer.cjs','tests/terrain-multiplayer.cjs','tests/simple-statuses.cjs','tests/combat-repairs.cjs','tests/status-refinement.cjs','tests/ai-composition-and-rally.cjs','tests/ai-investment-policy.cjs','tests/ai-redevelopment.cjs','tests/ai-producer-placement.cjs','tests/ai-planning.cjs','tests/army-capacity.cjs','tests/ai-map-awareness.cjs','tests/ai-spectator.cjs','tests/pick-progression.cjs','tests/shared-ai.cjs','tests/command-dock.cjs','tests/undead-convergence.cjs','tests/undead-convergence-city.cjs','tests/faction-redesign.cjs','tests/faction-redesign-ui.cjs','tests/window-controls.cjs','tests/mass-battle.cjs','tests/movement-balance.cjs','tests/economy-update.cjs','tests/city-art-and-copy.cjs','tests/art-loading.cjs','tests/undead-expansion.cjs','tests/undead-territory-legends.cjs','tests/expansion-card-art.cjs','tests/human-card-art.cjs','tests/production-figures-and-range.cjs','tests/mixed-figure-trials.cjs','tests/undead-figures.cjs','tests/orc-siege-figures.cjs','tests/unit-anatomy.cjs','tests/orc-grounded-stride.cjs','tests/orc-mystics-figures.cjs','tests/orc-raiders-figures.cjs','tests/human-casters-figures.cjs','tests/archer-figure.cjs','tests/human-infantry-figures.cjs','tests/catapult-figure.cjs','tests/knight-figure.cjs','tests/orc-warrior-figure.cjs','tests/skeleton-figure.cjs','tests/orc-expansion-and-traits.cjs','tests/road-measurements.cjs','tests/undead-art-and-copy.cjs','tests/card-identity.cjs','tests/game-usability.cjs','tests/build-card-deck.cjs','tests/troll-capacity.cjs','tests/card-copy-clarity.cjs','tests/cards-and-effects.cjs','tests/unit-balance.cjs','tests/interface-layout.cjs','tests/undead-faction.cjs','tests/undead-interface.cjs','tests/undead-multiplayer.cjs','tests/resource-budget.cjs','tests/balance-changes.cjs','tests/ai-city-planning.cjs','tests/ai-strategy.cjs','tests/ai-ruin-clearing.cjs','tests/upgrade-copy.cjs','tests/minimap-and-footprints.cjs','tests/city-layout.cjs','tests/gate-and-scale.cjs','tests/road-navigation.cjs','tests/passage-and-art.cjs','tests/refactor-parity.cjs','tests/battle-flow.cjs','tests/browser.cjs','tests/multiplayer.cjs','tests/multiplayer-rtc.cjs');
 const from=process.env.ROADLORDS_TEST_FROM;if(from){const index=tests.indexOf(from);if(index<0)throw Error('Unknown resume test: '+from);tests.splice(0,index);}
 for(const file of tests){
  let tail='';
  const code=await new Promise((resolve,reject)=>{
   const testURL=new URL(baseURL);if(!file.includes('seven-mode')&&!file.includes('slot-'))testURL.searchParams.set('rules','legacy');if(file==='tests/codex-screen.cjs'||file==='tests/faction-patch.cjs'||file.startsWith('tests/campaign')||file.startsWith('tests/battle-layout')||file==='tests/terrain-multiplayer.cjs'||file==='tests/upgrade-rarities.cjs'||file==='tests/upgrade-patch.cjs'||file==='tests/human-upgrade-and-tower-balance.cjs')testURL.searchParams.delete('layout');else testURL.searchParams.set('layout','classic');
   const p=spawn(process.execPath,[file],{stdio:['inherit','pipe','pipe'],env:{...process.env,ROADLORDS_TEST_URL:testURL.href}});
   for(const [stream,destination] of [[p.stdout,process.stdout],[p.stderr,process.stderr]])stream.on('data',chunk=>{destination.write(chunk);tail=(tail+chunk.toString()).slice(-6000);});
   p.on('error',reject);p.on('close',resolve);
  });
  if(code!==0){
   if(process.env.GITHUB_ACTIONS){const escape=s=>s.replaceAll('%','%25').replaceAll('\r','%0D').replaceAll('\n','%0A');console.error(`::error title=Roadlords test failure::${escape(file+' exited '+code+'\n'+tail)}`);}
   process.exitCode=code||1;break;
  }
 }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server?.kill());
