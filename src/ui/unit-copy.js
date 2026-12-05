// Short roles and abilities for the encyclopedia. Rules and values live in combat data.
import { ARMY_TEMPO } from '../data/unit-balance.js';
import { MAGE_SECONDARY_DAMAGE } from '../data/combat-balance.js';
export const UNIT_COPY = {
  swordsman: {role:'Közelharcos', ability:'Olcsó gyalogság az első sorba.'},
  spearman: {role:'Lovasság elleni gyalogos', ability:'Lovasság és ostromfegyverek ellen +100% sebzés.', details:['A közelharcosok többségénél messzebbre ér el.']},
  archer: {role:'Távolsági gyalogos', ability:'Távolról lő; közelről kevesebbet sebez.', details:['Közelről gyengébben sebez.']},
  knight: {role:'Lovasság', ability:'Gyors, nagy életerejű közelharcos.'},
  priest: {role:'Gyógyító', ability:'A közeli sérült szövetségeseket gyógyítja.'},
  catapult: {role:'Ostromgép', ability:'Sziklái területen sebeznek, épületek ellen különösen erősek.'},
  mage: {role:'Területsebző mágus', ability:'Tűzgolyója a célpont körüli ellenségeket is sebzi.',details:[`A környező célpontok az elsődleges sebzés ${MAGE_SECONDARY_DAMAGE*100}%-át kapják.`]},
  orc_warrior: {role:'Nehéz közelharcos', ability:'Nagy életerejével tartja a frontot.'},
  orc_berserker: {role:'Rohamgyalogos', ability:'Minden 2% hiányzó életerőért +1% támadási sebesség.', details:['Minden 2% hiányzó életerőért +1% támadási sebesség.']},
  orc_goblin: {role:'Távolsági gyalogos', ability:'Gyorsan támad, de kevés az életereje.'},
  orc_warg: {role:'Lovasság', ability:'Az első és minden 4. támadása lándzsadobás, 23 m hatótávval.', details:['A lándzsadobás alapsebzése megegyezik a közelharci támadáséval. Hatótáv: 23 m.','A kritikus esély minden támadásra érvényes.']},
  orc_shaman: {role:'Átokmágus', ability:'Sikeres találatkor 4 mp-re megátkozza az ellenséget.', details:['Átok: +25% kapott és −25% kiosztott sebzés.','Az új Átok frissíti az időtartamot; a büntetés nem halmozódik.']},
  orc_ram: {role:'Ostromgép', ability:'4 egységet szállít. Épületek ellen erős; −50% kapott fizikai sebzés.'},
  orc_troll: {role:'Területsebző ostromegység', ability:'Csapásai 5,5 m-en belül 50% területi sebzést okoznak.', details:['A fő célpont 110, a környező ellenfelek 55 alapsebzést kapnak.','Alapférőhely: 4 a seregben és a helyőrségben.']},
  und_skeleton: {role:'Közelharcos', ability:'−25% kapott sebzés távolsági fegyverekből.'},
  und_skeleton_archer: {role:'Távolsági csontváz', ability:'−25% kapott sebzés távolsági fegyverekből.'},
  und_zombie: {role:'Mérgező közelharcos', ability:'Halálakor 4 méregpontot okoz a közelében.', details:['A halálkori méreg hatótávja: 30.']},
  und_ghost: {role:'Kitérő közelharcos', ability:'25% eséllyel kivédi a támadást.', details:['Területi sebzés elől is kitér. A kivédett támadás állapothatásai sem érik.']},
  und_necromancer: {role:'Idézőmágus', ability:`${ARMY_TEMPO.necroSummonInterval.toLocaleString('hu-HU')} mp-enként 3 Csontvázat idéz 10 mp-re.`, details:['Az idézett egységek nem foglalnak sereghelyet.']},
  und_vampire: {role:'Életlopó közelharcos', ability:'Az okozott sebzés 30%-ából gyógyul.'},
  und_lich: {role:'Életerőszívó mágus', ability:'Sugáronként 5 sebzés/mp; másodpercenként +2. Az okozott sebzésből gyógyul.', details:['5 mp-enként új ellenségre kapcsol sugarat.','Sugáronként 5 sebzés/mp; másodpercenként +2 sebzés/mp.','A sugár a célpont haláláig tart. Az okozott sebzés teljes értékével gyógyul.']},
};
