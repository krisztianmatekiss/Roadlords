// Approved Ork unit review. Distances use world coordinates: 10 = 1 metre.
export const ORC_REVIEW = Object.freeze({blindDuration:4,blindMiss:.9,chainRange:100,packRadius:80,packBonus:.03,ramBreachDuration:5,ramBreachMultiplier:2.5,trollThrowCooldown:10,trollThrowRange:300,trollThrowDamage:60,trollThrowRadius:30,trollSweepCooldown:8,trollSweepRange:55,trollSweepAngle:75,trollSweepPush:30,trollConsumeCooldown:20});
export const ORC_REVIEW_LEGENDS = [
 ['orc_warg_pack','Falkaszellem','8 méteren belüli Warglovasonként +3% mozgási és támadási sebesség.','orc_warg'],
 ['orc_warg_leap','Ragadozóugrás','Lándzsadobás után a célpontra ugrik, és ingyen megtámadja.','orc_warg'],
 ['orc_warg_spear_crit','Biztos zsákmány','Lándzsadobás után az első közelharci támadás +100% kritikus esélyt kap.','orc_warg'],
 ['orc_warg_critical','Véres ösztön','+50% kritikus esély és +50% kritikus sebzés.','orc_warg',true],
 ['orc_shaman_blind','Vakító rontás','A Sámán találatai 25% eséllyel 4 mp Vakítást okoznak.','orc_shaman'],
 ['orc_shaman_shield','Pajzsromboló villámok','A Sámán támadásai háromszoros sebzést okoznak Pajzs ellen.','orc_shaman'],
 ['orc_shaman_chain','Láncvillám','Támadása további 4 célpontra ugrik. A sebzés ugrásonként feleződik.','orc_shaman'],
 ['orc_shaman_disintegrate','Elporlasztás','A Sámán támadásai 1% eséllyel elporlasztják a célpontot.','orc_shaman'],
 ['orc_ram_firing','Mozgó lőállás','A kosban utazó távolsági egységek tüzelhetnek.','orc_ram'],
 ['orc_ram_breach','Rés a falon','Találatai 5 mp-re 90%-ról 75%-ra csökkentik a torony védelmét a nem ostromegységekkel szemben.','orc_ram'],
 ['orc_troll_throw','Hajítógép','Gyalogost hajít az ellenfél hátsó sorába. Becsapódás: 60 sebzés, 3 m sugár, 1 mp kábítás. Újratöltés: 10 mp.','orc_troll'],
 ['orc_troll_quake','Földrengető','Minden harmadik ütése háromszoros sugarú és 1 mp-re kábít.','orc_troll'],
 ['orc_troll_sweep','Söprés','75 fokban teljes sebzéssel söpör, és 3 métert hátralök. Újratöltés: 8 mp.','orc_troll'],
 ['orc_troll_consume','Elfogyasztás','Megeszi az ellenfelet. Az áldozat maximális HP-jával nő a maximális HP-ja, és ugyanennyit gyógyul. Újratöltés: 20 mp.','orc_troll'],
].map(([id,name,description,unit,repeatable=false])=>({id,name,description,unit,repeatable,race:'orc',kind:'legendary',icon:'✦'}));
export const ORC_REVIEW_BRANCHES = {
 orc_warg:[['spear_rain','Lándzsazápor','A lándzsadobás sebzése megduplázódik.'],['pack','Marcangoló lovasok','Dupla közelharci sebzés, felezett lándzsadobási hatótáv.']],
 orc_ram:[['crusher','Rohamkos','Háromszoros mozgási sebesség és sebzés egységek ellen.'],['rush','Páncélozott szállító','Dupla életerő és dupla szállítókapacitás.']],
};
