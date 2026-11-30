// Counts card families once, regardless of their Common/Rare/Epic editions.
const {chromium}=require('playwright'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const p=await browser.newPage();await p.route('https://**/*',r=>r.abort());await p.goto(process.env.ROADLORDS_TEST_URL||'http://127.0.0.1:4173/Roadlords/');await p.waitForFunction(()=>window.__ROADLORDS_RUNTIME__?.upgradeCatalog);
 const report=await p.evaluate(()=>{const R=__ROADLORDS_RUNTIME__,C=R.upgradeCatalog;R.state.running=false;const rows=[];
 for(const [key,u]of Object.entries(R.UNITS)){
  const pick=defs=>defs.filter(d=>{
   const targets=C.requirements.targets(d.id);
   return targets.units.includes(key)||key==='und_skeleton_archer'&&R.NORMAL.includes(d)&&d.id.startsWith('skeleton_common_');
  }).map(d=>({id:d.id,name:d.name,description:R.NORMAL.includes(d)?C.option(d.id).description:d.description}));
  rows.push({race:u.race||'human',key,name:u.name,normal:pick(R.NORMAL),legendary:pick(R.LEGENDARY)});
 }
 return {version:__ROADLORDS_VERSION__,units:rows};});
 fs.mkdirSync('artifacts',{recursive:true});fs.mkdirSync('docs/audits',{recursive:true});fs.writeFileSync('docs/audits/unit-upgrades-4.95.json',JSON.stringify(report,null,2));
 const labels={human:'Emberek',orc:'Orkok',undead:'Élőhalottak'};let md='# Egységek célzott fejlesztései – V4.95.0\n\nA számok különböző lapokat jelentenek. Egy gyakori–ritka–epikus kártyacsalád egy fejlesztésnek számít. A minden egységre ható általános lapok, épületszintek és L4 ágak nincsenek beleszámítva. A Csontváz Íjász örökli a Csontváz normál fejlesztéseit.\n';
 for(const race of Object.keys(labels)){
  md+='\n## '+labels[race]+'\n\n| Egység | Sima | Legendás |\n| --- | ---: | ---: |\n';
  for(const u of report.units.filter(u=>u.race===race))md+=`| ${u.name} | ${u.normal.length} | ${u.legendary.length} |\n`;
  for(const u of report.units.filter(u=>u.race===race)){
   md+='\n### '+u.name+'\n\n';for(const [kind,list]of [['Sima',u.normal],['Legendás',u.legendary]])md+='**'+kind+':** '+(list.length?list.map(c=>c.name).join('; '):'nincs célzott lap')+'.\n\n';
  }
 }
 fs.writeFileSync('docs/unit-upgrades-4.95.md',md.trimEnd()+'\n');console.log(JSON.stringify(report.units.map(u=>({race:u.race,name:u.name,normal:u.normal.length,legendary:u.legendary.length})),null,2));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
