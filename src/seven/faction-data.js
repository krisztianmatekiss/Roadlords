// The production slot catalog. Rules are shared; faction differences are data.
const cost=(wood=0,stone=0,food=0)=>({wood,stone,food});
const building=(race,name,icon,price,extra={})=>({race,name,icon,cost:price,...extra});
const orc=(name,icon,wood,stone,extra={})=>building('orc',name,icon,cost(wood,stone),extra);
const dead=(name,icon,souls,extra={})=>building('undead',name,icon,cost(souls),extra);
export const SLOT_FACTION_BUILDINGS={
 orc_work:orc('Munkatábor','🪓',60,25,{effect:'work',economy:true}),
 orc_hunt:orc('Vadászház','🏹',40,20,{effect:'hunt',economy:true}),
 orc_hut:orc('Kunyhó','⌂',65,40,{effect:'hut'}),
 orc_war:orc('Harci tábor','⚔',60,40,{unit:'orc_warrior'}),
 orc_bers:orc('Dühöngők tábora','⚔',75,55,{unit:'orc_berserker'}),
 orc_gob:orc('Goblin-tábor','➶',50,30,{unit:'orc_goblin'}),
 orc_warg:orc('Wargkarám','♞',95,75,{unit:'orc_warg'}),
 orc_shaman:orc('Sámántábor','ϟ',85,80,{unit:'orc_shaman'}),
 orc_ram:orc('Faltörő műhely','⚒',110,130,{unit:'orc_ram'}),
 orc_troll:orc('Trollverem','♟',160,170,{unit:'orc_troll',legendary:true}),
 orc_overseer:orc('Hajcsárok tábora','⛓',80,60,{effect:'overseer',neighbors:true}),
 orc_arena:orc('Aréna','★',110,100,{effect:'arena',neighbors:true,legendary:true}),
 orc_blood_fort:orc('Vérbástya','⛨',85,80,{effect:'fortitude',neighbors:true,art:'orc_arena'}),
 orc_blood_armor:orc('Vérpáncélműhely','◈',100,95,{effect:'blood_armor',neighbors:true,legendary:true,art:'orc_overseer'}),
 orc_war_drums:orc('Hadidobok','◉',85,60,{effect:'war_drums',neighbors:true,art:'orc_arena'}),
 orc_training_bond:orc('Vértestvérek csarnoka','⇄',110,95,{effect:'relay',neighbors:true,legendary:true,art:'orc_arena'}),
 und_well:dead('Lélekkút','✧',100,{effect:'well',economy:true}),
 und_crypt:dead('Kripta','⌂',80,{effect:'crypt'}),
 und_graveyard:dead('Temető','☠',70,{unit:'und_skeleton'}),
 und_morgue:dead('Hullaház','☣',100,{unit:'und_zombie'}),
 und_ghost_spawner:dead('Fantomkapu','♧',95,{unit:'und_ghost'}),
 und_necro_spawner:dead('Nekromanták szentélye','✦',200,{unit:'und_necromancer',legendary:true}),
 und_vampire_castle:dead('Vámpírkastély','♜',230,{unit:'und_vampire',legendary:true}),
 und_lich_spawner:dead('Lichtorony','☠',250,{unit:'und_lich',legendary:true}),
 und_plague_chamber:dead('Pestiskamra','☣',140,{effect:'plague',neighbors:true}),
 und_rebirth_tomb:dead('Újjászületés sírja','↻',190,{effect:'rebirth',neighbors:true,legendary:true}),
 und_garden_of_dead:dead('Holtak kertje','⚰',210,{effect:'garden',neighbors:true,legendary:true}),
 und_soul_bank:dead('Lélekbank','◈',190,{effect:'bank',legendary:true}),
 und_dark_tower:dead('Sötét Őrtorony','ϟ',170,{effect:'dark_tower'}),
 und_border_obelisk:dead('Sírhatárkő','↔',130,{effect:'territory'}),
 und_otherworld_portal:dead('Túlvilági portál','◎',220,{effect:'portal',legendary:true}),
 und_mirror:dead('Visszhangok sírja','⇥',200,{effect:'mirror',legendary:true,art:'und_rebirth_tomb'}),
};
export const SLOT_STARTERS={human:[],orc:[],undead:[]};
export const SLOT_BALANCE=Object.freeze({
 arenaBase:.2,arenaGrowth:.8,arenaScale:40,
 overseerBase:.25,overseerGrowth:.025,birthHp:.8,
 fortitudeHp:.25,fortitudeDamage:.25,
 bloodArmorBase:.5,bloodArmorGrowth:.05,
 drumSpeed:.4,drumGrowth:.04,selfDamage:.005,
 relayBase:.2,relayGrowth:.01,relayMaximum:.9,
 plagueBase:1,plagueGrowth:.2,
 rebirthBase:.25,rebirthGrowth:.015,rebirthMaximum:.8,
 gardenBase:.1,gardenGrowth:.01,gardenMaximum:.8,
 portalDuration:8,portalCooldown:30,portalMinimum:15,
 towerBase:5,towerRamp:2,towerExtraEvery:4,towerBeamLimit:12,
 territoryBase:5,territoryGrowth:.5,territoryAmplification:.05,territoryAmplificationGrowth:.005,bankCredit:200,bankCreditGrowth:20,
});
export const SLOT_REMOVED_UPGRADES=new Set([
 'gen_soul_frugal','und_compact_wells','und_garden_colony','gen_graveyard_capacity',
 'orc_ancient_deposits','orc_enemy_ancestors','orc_crowded_huts','orc_united_huts',
 'mage_proliferation','double_choice','wide_choice','instant_l3','high_keep','royal_district',
 'capital_studies','campaign_feast','supply_hub','armor_extended_range','house_militia',
 'tavern_chain','factory_network','chain_spawn','mobilization','no_food','magic_order',
 'production_army','rally_cavalry_rush',
 'production','spawn_speed','orc_wood','orc_stone','orc_food','gen_soul_abundance','gen_military_speed','garden_chance','arm_the_people',
]);
