import {LEGACY_BUILD_PRICES,NEW_BUILD_PRICES} from './economy-reference.js';
import {SLOT_FACTION_BUILDINGS,SLOT_STARTERS} from './faction-data.js';
export {SLOT_STARTERS,SLOT_BALANCE,SLOT_REMOVED_UPGRADES} from './faction-data.js';
// The shared seven-slot rules used by all production game modes.
export const SLOT_COUNT=7;
export const STARTING_BUILDINGS=Object.freeze(['lumber','stonecutter','farm','warehouse']);
export const PRICE_GROWTH=1.32;
export const PICK_RULES=Object.freeze({legendaryChance:.2,legendaryMisses:5,legendaryWait:180,sealChance:.15});
const b=(name,icon,wood,stone,extra={})=>({race:'human',name,icon,cost:{wood,stone,food:0},...extra});
export const SEVEN_BUILDINGS={
 lumber:b('Favágó','🪓',35,10,{economy:'wood'}),stonecutter:b('Kővágó','⛏',30,20,{economy:'stone'}),farm:b('Farm','🌾',30,10,{economy:'food'}),
 warehouse:b('Raktár','▣',40,25,{shared:true}),house:b('Lakóház','⌂',30,20),guardhouse:b('Őrház','⛨',30,25),
 barracks:b('Kaszárnya','⚔',40,25,{unit:'swordsman'}),spearhall:b('Lándzsás őrség','♆',45,35,{unit:'spearman'}),archery:b('Íjásztelep','➶',50,30,{unit:'archer'}),
 stable:b('Istálló','♞',70,60,{unit:'knight'}),temple:b('Templom','✚',65,60,{unit:'priest'}),siegeworks:b('Ostromműhely','⚙',85,90,{unit:'catapult'}),
 magetower:b('Mágustorony','✦',85,100,{unit:'mage',legendary:true}),armorsmith:b('Páncélkovács','⛨',70,65,{legendary:true}),tavern:b('Kocsma','🍺',55,35),
 townhall:b('Városháza','♜',90,100,{legendary:true}),mastersguild:b('Mesterek Céhe','⚒',75,75,{legendary:true}),
 seven_brothel:b('Bordélyház','♥',60,50,{legendary:true,art:'tavern'}),library:b('Könyvtár','▤',60,55,{legendary:true}),
 seven_gym:b('Gyakorlótér','⚑',65,50,{art:'rally'}),seven_chancery:b('Kancellária','✒',70,65,{legendary:true,art:'townhall'}),
 guildhouse:b('Céhház','⚖',65,55,{legendary:true}),seven_merchant:b('Kereskedőház','◈',70,55,{legendary:true,art:'market'}),
 builders:b('Építőműhely','⚒',60,50,{legendary:true,art:'mastersguild'}),
};
for(const id of ['armorsmith','tavern','townhall','builders','seven_gym'])SEVEN_BUILDINGS[id].neighbors=true;
Object.assign(SEVEN_BUILDINGS,SLOT_FACTION_BUILDINGS);
for(const [id,d]of Object.entries(SEVEN_BUILDINGS)){
 const reference=LEGACY_BUILD_PRICES[id]||NEW_BUILD_PRICES[id]||d.cost;
 // Economy, spawners and capacity buy an additional building-equivalent.
 // Support levels make small improvements to an existing effect instead.
 const fraction=d.unit||d.economy||['warehouse','house','guardhouse','hut','crypt','mirror'].includes(d.effect||id)?1:.1;
 d.upgrade=Object.fromEntries(Object.entries(reference).map(([k,n])=>[k,n?Math.ceil(n*fraction):0]));
}
export const buildingsForRace=race=>Object.keys(SEVEN_BUILDINGS).filter(id=>SEVEN_BUILDINGS[id].race===(race||'human')||SEVEN_BUILDINGS[id].shared&&race!=='undead');
export const starterBuildings=race=>SLOT_STARTERS[race]||SLOT_STARTERS.human;
export const GENERAL_SEALS=[
 {id:'haste',name:'Gyorsított képzés',icon:'◷',description:'Az épület képzési ideje feleződik.',military:true},
 {id:'elite',name:'Elitképzés',icon:'★',description:'Az épület eliteket képez. Képzési ideje megduplázódik.',military:true},
 {id:'batch',name:'Tömeges képzés',icon:'♟',description:'Képzésenként +2 egység; legendás termelőnél +1.',military:true},
 {id:'global',name:'Kiterjesztett hatás',icon:'↔',description:'A szomszédsági támogatás minden megfelelő épületre hat.',neighborSupport:true},
 {id:'double',name:'Kettős hatás',icon:'×2',description:'Az épület támogatói hatása megduplázódik.',support:true},
];
export const coins=p=>['wood','stone','food'].reduce((n,k)=>n+(p[k]||0),0);
export function upgradePrice(type,level){const d=type==='keep'?{wood:30,stone:25,food:0}:SEVEN_BUILDINGS[type]?.upgrade;if(!d)return null;return Object.fromEntries(Object.entries(d).map(([k,v])=>[k,v?Math.ceil(v*PRICE_GROWTH**Math.max(0,level-1)):0]));}
export function levelValue(type,level){const base=coins(upgradePrice(type,1));return base*(PRICE_GROWTH**Math.max(0,level-1)-1)/(PRICE_GROWTH-1);}
export function mergedLevel(type,credit){const base=coins(upgradePrice(type,1));return Math.max(1,1+Math.floor(Math.log1p(Math.max(0,credit)*(PRICE_GROWTH-1)/base)/Math.log(PRICE_GROWTH)+1e-8));}
// Capacity follows cumulative investment; support percentages retain their own level curves.
export const capacityScale=level=>1+(PRICE_GROWTH**Math.min(256,Math.max(0,level-1))-1)/(PRICE_GROWTH-1);
export const levelScale=level=>1+.1*Math.max(0,level-1);
export const defaultSevenCity=()=>({slots:Array(SLOT_COUNT).fill(null),pending:null,hq:{production:1,storage:1,army:1,garrison:1,walls:1},offers:[],offerSerial:0,locked:null,picksDue:0,nextPick:35,timedPicks:0,starters:0,serial:1,produced:0,rewardQueue:[],pickLog:[],portalUntil:0,portalReady:0,bankClock:0,merchantProgress:0,guildProgress:0,libraryProgress:0,legendaryDrought:0,lastLegendaryAt:0,rerolls:10,picks:0});
