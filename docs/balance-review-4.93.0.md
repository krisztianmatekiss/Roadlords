# Épületek és fejlesztések felülvizsgálata – V4.93.0

Tervezési egyeztetéshez készült jelöltlista. A játékon nem változtat.

Az aktuális böngészős katalógus 59 épülettípusát és 215 fejlesztését vetettem össze. A gyanús eseteknél a működést megvalósító kódot is ellenőriztem. A ritkaságváltozatok nem külön fejlesztésként szerepelnek ebben a darabszámban. Ez hatás-, költség- és helyigény-alapú értékelés, nem mért győzelmi arányokból készült ranglista.

Az általános HP- és sebzésfejlesztések közös alapot adnak a buildeknek: önmagában az ismétlődésük miatt nem törölném őket. Az erős, több L4 épületet igénylő kombinációkat sem tekintem automatikusan hibának. A „gyenge indulás” nem jelenti azt, hogy a magas szintű változat is haszontalan.

## Emberek: gyenge vagy szűk szerepű jelöltek

| Név és hatás | Konkrét probléma | Megfontolandó irány |
| --- | --- | --- |
| **Mesterek Céhe:** 3 mező; 210 fa + 210 kő; L1-en 300, L2-en 240, L3-on 180 mp-enként ingyenes épülettípus-fejlesztés, legfeljebb L3-ig. | Az első jutalom L1-en öt perc múlva érkezik. Későn megépítve könnyen nem ad semmit. Ha már minden megépített típus elérte az L3-at, elfogynak a célpontjai. | Rövidebb első várakozás vagy egyszeri induló jutalom; későbbi hasznosítás tisztázása. |
| **Mesterek Céhe – Tervtanács:** L4-en 180 mp-enként választható fejlesztés, legfeljebb L3-ig. | A másik L4 ág 90 mp-enként ad véletlen fejlesztést. Kevés fejleszthető épülettípusnál a választás értéke kicsi, miközben a jutalom fele olyan gyakori. | Az ágak késői szerepét jobban elválasztani. Nem automatikusan gyenge, ha sok rossz célpont van a készletben. |
| **Felhalmozott készletek:** legendás; 500 tárolt össznyersanyagonként +3% képzési sebesség. | 1500 összkészletnél +9%, 3000-nél +18%. Legendásként lassú indulású, a költés pedig azonnal csökkenti az előnyt. | A készlettartásnak erősebb induló jutalom vagy eltérő gazdasági szerep. |
| **Közelharci lövészet:** legendás; az Íjász 3,5 méteren belül is teljes sebzést okoz a szokásos 25% helyett. | Ha az Íjász biztonságosan a hátsó sorból lő, nincs hatása. Veszélyes közelharci helyzetben viszont négyszeresre növeli az ottani sebzését, tehát nem nulla értékű. | Inkább célzott védekező lapként kezelni; megvizsgálni, indokolt-e a legendás hely. |

## Orkok: gyenge vagy szűk szerepű jelöltek

| Név és hatás | Konkrét probléma | Megfontolandó irány |
| --- | --- | --- |
| **Rabszolgatábor:** 2×2; 340 fa + 340 kő; L1-en minden 10 megölt ellenség után +0,1 fa és +0,1 kő/mp. | A legutóbbi buff után is 200 ölés kell +2 fa és +2 kő/mp-hez. Két L1 Munkatábor ugyanekkora helyen ezt azonnal tudja, összesen 300 fa + 80 kő áron, terepbónusz nélkül. Csak aktív Rabszolgatábor mellett gyűlnek az ölések. L3-on már négyszeres az egy ölésre jutó hozam. | Az L1 indulását vagy a késői lerakás megtérülését javítani, nem az egész épületet törölni. |
| **Fosztogatók tábora:** 2×2; 365 fa + 280 kő; nyitott kapu bónusza mellett minden katonai termelő képzése 5/8/12/20% eséllyel ingyenes erősítést hív. | L1-en átlagosan húsz képzésből egy erősítés, miközben négy mezőt és jelentős kezdő beruházást kér. Több gyors termelővel és L4-en már használható. Nincs szomszédsági feltétel; a kapubónuszt a Hadúr parancsa zárt kapunál is engedélyezi. | Az alacsony szintek értékét vagy az építési árat átgondolni. |
| **Tartós rontás:** a Sámán új átkai +1 / +1,5 / +2 mp-ig tartanak. | Az alapátok 4 mp, a folyamatos találatok pedig újra kiosztják. Tartósan lőtt célponton a hosszabb idő nem erősíti az átkot. Célváltásnál és Átokterjesztéssel van értéke. | Jobban jutalmazni a hosszabb ideig fenntartott rontást, vagy átgondolni a külön lap szerepét. |
| **Kritikus csapások:** minden egységnek +1 / +1,5 / +2 százalékpont kritikus esély. | Alap, kétszeres kritikus sebzésnél ez körülbelül +1 / +1,5 / +2% átlagos támadássebzés, amíg nincs más kritikus bónusz. Az Ork harci tempó +3 / +4,5 / +6% támadási sebessége általában többet ér. A külön lándzsakritikus bónusszal javul a helyzete. | Az alapértéket vagy a kritikus buildekhez adott külön szerepet vizsgálni. |
| **Vérrel szerzett erő:** legendás; ellenség halálakor 1% eséllyel tartós +1% sebzés az egész seregnek. Több felvétel az esélyt növeli. | Egy példánnyal 100 ölés átlagosan +1% sebzést jelent; körülbelül 37% eséllyel még egyetlen aktiválódás sincs. Hosszú, sok áldozatos csatában és több példánnyal jobb, de az első felvétel lassan érezhető. | A kezdő értéket és a hosszú távú korlátlan növekedést együtt egyensúlyozni. |
| **Utolsó lehelet:** legendás; 1% HP alatt dupla sebzés. | Egy 300 HP-s Harcosnak ez 3 HP alatti ablak. A legtöbb egység találatonként átugorja ezt a tartományt. A negatív HP-val is élő Dühöngővel viszont kifejezetten erős lehet. | Kombinációs lapként megtartani, de a kínálat és az értékelés ismerje fel, hogy általános sereghez gyakran alig használható. |

## Élőhalottak: gyenge, költséges vagy alultámogatott jelöltek

| Név és hatás | Konkrét probléma | Megfontolandó irány |
| --- | --- | --- |
| **Lélekhatalom:** legendás; 1000 tárolt Lélek után +1% sebzés. Halmozható. | 5000 Lélek lekötése is csak +5% egy példánnyal; költéskor csökken. Nagy bankos készletnél működik, szokásos gazdaságnál gyenge legendás indulás. | Erősebb vagy más természetű készletjutalom; a korábbi bankos elszállás visszahozása nélkül. |
| **Csontkohó:** 2 mező; 140 Lélek, 0,91 Lélek/mp fenntartás; 10/8/6/4 saját Csontváz harci halálából egy ingyenes Zombi. | L1-en tíz halál kell egy Zombihoz. Egyetlen L1 Temető legfeljebb kb. 6,4 Csontvázat képez percenként: ha mind meghal, abból 0,64 Zombi/perc lesz. Ez kb. 21 Léleknyi képzési költséget vált ki, miközben a kohó alapfenntartása 54,6 Lélek/perc. Tömeges vagy idézett Csontvázakkal más a helyzet. | A kis sereg melletti fenntartást és a belépő küszöböt javítani. |
| **Túlvilági portál:** 2×2; a kapuból kivonulók a saját térfélhatárra érkeznek; L1 alapfenntartás 3 Lélek/mp, aktív másodpercenként ×1,10. | Kedvezmény nélkül 30 aktív mp után kb. 52,35, 60 mp után 913,44 Lélek/mp. A kikapcsolás szüneteltet, de nem nulláz: több rövid használat is végleg drágít. Az ötlet jó, a visszatérő taktikai használatot a költséggörbe bünteti. | Dönteni a rövid, újra használható manőver és az egyre drágább egyszeri hadművelet között. |
| **Sírhatárkő:** 1 mező; 140 Lélek, 0,7 Lélek/mp; L1-en +5 m saját térfél és +5% térfélnövelés. | Más területhatás nélkül mindössze 5,25 m előnyt ad. A terület önmagában nem sebez és nem termel. Holtak kertje, Portál és más térfélhatások mellett értékesebb. | Több tényleges területhasznosítás kellhet; nem feltétlenül a határkövet kell törölni. |
| **Nekromanták szentélye – Csontvázraj:** L4-en 3 helyett 5 idézett egység, továbbra is 10 mp élettartammal. | Az alap idézési idő 20 mp, tehát ez rövid erősítés marad. A másik L4 ág három állandó egységet ad idézésenként. Rövid, gyorsan elhulló rohamhoz a raj jobb lehet, hosszú csatában az Örök sereg sokkal nagyobbra nőhet. | A két ág közötti rövid távú és hosszú távú különbséget erősebb, tudatosabb döntéssé tenni. |
| **Holtak ligete:** legendás; a Holtak kertje nem egyedi, de fenntartása 10×; az esélyek összeadódnak. | Már a meglévő kert fenntartása is 1,95-ről 19,5 Lélek/mp-re ugrik, miközben egyetlen kerttel még nincs plusz feltámasztási esély. Azonnali gazdasági csapda lehet, ha még nincs hely és pénz további kertekre. A többkertes build ettől még értékes cél. | A belépési büntetést és a több kertet terhelő költséget elválasztani. |

### Két további eset, amelyet nem neveznék egyszerűen haszontalannak

- **Lélekbank:** 300 Lélek, 4 mező, alapfenntartás 72 Lélek/perc. L1-en 5% kamatnál kb. 1440 Lélek kamatszámításkori készlet kell csak a fenntartás kitermeléséhez; a beruházás és a helyigény ezen felül van. Hitelt is ad, nagy készlettel erősödik. Nem általános korai termelőként kell értékelni, és nem javaslom automatikusan visszabuffolni a kamatot.
- **Nekropolisz – Elit légió:** +50% elit esély a kiképzett egységeknek, kétszeres épületfenntartás. Más kedvezmény nélkül egy L1 Lélekkút 4 bevétel / 2 fenntartás helyett 4 / 4 lesz: a nettó termelése elfogy. Ez valódi gazdasági felkészülést kérő L4 választás; nem önmagában hibás, de veszélyes felkészületlenül vagy rossz AI-időzítéssel.

## Közeli rokonok és egymás szerepét másoló hatások

| Lapok vagy épületek, hatásukkal | Átfedés és jelentősége |
| --- | --- |
| **Ember Egységes hadsereg:** egyetlen képzett egységtípusnál elit; **Harctéri kiképzés:** 20 mp tartalék után elit; **Várvédők:** három álló úttorony mellett elitként vonulnak ki. | Ugyanazt az elitállapotot adják, nem három egymásra rakódó elitbónuszt. Más feltétellel, de ugyanazt oldják fel. Az egyik működése alatt a másik gyakran csak biztosíték. Ezt a hármast különösen érdemes ritkítani vagy eltérő szerepekre bontani. |
| **Ember Bástyaőrség:** átjárhatatlan, el nem lökhető Lándzsás +100% HP-val; **Falanksz:** három Lándzsás átjárhatatlan, el nem lökhető alakzatot alkot, kétszeres ellenbónusszal. | A fizikai útzár és a hátralökés elleni védelem ismétlődik. A HP és a lovasság/nehéz egység elleni többlet eltér, tehát együtt sem teljesen üresek. |
| **Ember Nyársalók:** két mögöttes célpont 50% sebzéssel; **Átdöfés:** a célpont mögötti vonalban több ellenség teljes sebzéssel. | Ugyanaz az áthatoló döfés eltérő erősséggel és geometriai feltétellel. Egy L4 ág és egy legendás túl hasonló harci szerepben. |
| **Ork Vérszomjas vadászat:** Warglovas öléskor lándzsát dob; **Wargkarám L4 Lándzsazápor:** dupla dobássebzés és ölés utáni dobáslánc. | Az ölésből új dobás alapötlete ismétlődik. A kettő együtt is módosíthatja a működést, ezért nem egyszerűen hatástalan kombináció, de a külön választásuk kevésbé egyedi. |
| **Ork Vérivás:** Dühöngő +4/6/8 százalékpont életlopás; **Vérszomjas horda:** minden ork +3 százalékpont életlopás; **élőhalott Vérszomj:** Vámpír +5 százalékpont életlopás; **Életszüret:** minden élőhalott +20 százalékpont életlopás. | Több faj, több lap ugyanazt az életlopási csavart használja. A Vámpírnál alapidentitás, az ork vérző/sebesült harcosnál is lehet indokolt, de a két egész seregre ható változat kevésbé különül el. |
| **Ork Erődrombolók:** +15/22,5/30% sebzés tornyoknak és fővárosnak; **élőhalott Holtak ostroma:** +10/15/20% ugyanerre; **ember Rögtönzött ostrom:** nem ostromegységek +100% épületsebzése. | Az első két lap lényegében ugyanaz, más számmal. Az ember legendás eltérő ritkaságú és célcsoportú, de ugyanabba a szerepbe nyúl. Ezeknél lenne értelme eltérő ostrommódszert adni a fajoknak. |
| **Ork Hordamenet:** általános mozgási sebesség; **élőhalott Síri menet:** mozgási sebesség saját térfélen; **ember Rohamút:** +75% mozgás saját térfélen. | Az ember és élőhalott saját térfeles változat különösen közeli. Az élőhalott térfélbővítésből adódik saját különbség, de az alapjutalom ugyanaz. |
| **Ork Átokterjesztés:** halálkor a megmaradt Átok átkerül közeli ellenségre; **élőhalott Vándorló pestis:** halálkor a megmaradt Méreg átkerül 10 m-en belül. | Eltérő állapot, azonos halálkori átadási mechanika. Ha kevésbé hasonló fajokat akarunk, az egyik átadását más eseményhez vagy terjedési módhoz kötném. |
| **Ork Rohamalagút:** a támogatott termelők egységei az előretolt saját toronynál indulnak; **élőhalott Túlvilági portál:** a kapuból kivonulók a saját térfélhatárra érkeznek. | Mindkettő a menetidőt kerüli meg. Nem teljes másolat: az egyik városi elhelyezéshez és toronyhoz kötődik, a másik változó területhez és növekvő fenntartáshoz. Ezt a különbséget érdemes megtartani. |
| **Ember Láncreakció:** képzéskor 25% eséllyel másik termelő ingyen egységet ad; **élőhalott Kettős ébredés:** képzéskor 30% eséllyel azonos ingyen egység; **ork Fosztogatók tábora:** nyitott kapus képzésből véletlen ingyen erősítés. | Mindhárom fajnak van „elkészül egy egység, néha kapsz még egyet” megoldása. Az eltérő forrás és feltétel megmaradhat, de jelenleg erős a közös alapminta. |
| **Ember Páncélkovács:** támogatott termelők egységei pajzzsal indulnak; **élőhalott Lélekpáncél:** minden saját egység pajzzsal jelenik meg. | Ugyanaz a születési pajzs. Az egyik helyigényes támogatói hálózat, a másik globális, halmozható fejlesztés, ezért játék közben eltérő döntést kér. Másodlagos átfedés, nem első törlési jelölt. |
| **Ork Sámán:** találattal Átkot oszt; **élőhalott Átokrobbanás:** Nekromanta területi támadása Átkot oszt; **Átkozott hús:** a Zombit eltalálókat Átok sújtja. | Az Átok már nem csak az ork támogató különlegessége. Az alkalmazás különbözik, mégis gyengíti a Sámán kizárólagos szerepét. Dönteni kell, közös állapotról vagy elsősorban ork mechanikáról beszélünk-e. |
| **Ork Falánk óriások:** Troll ölésenként +5% HP és sebzés; **Harcedzett gyilkosok:** Veterán ölésenként +10% sebzés; **élőhalott Vérőrület:** Vámpír ölésenként +10% támadási sebesség. | Mind életben maradó, ölésből hízó egységet jutalmaz. A hordozójuk és a növelt érték különbözik, ezért ez inkább ismétlődő minta, nem teljes másolat. |

## Élőhalott feltámasztások: sok egymás melletti változat

| Név | Hatás |
| --- | --- |
| Újjászületés sírja | Saját halálkor 25–50% eséllyel ugyanaz az egység visszatér a helyőrségbe, 50% HP-val; ugyanannál az egységnél egyszer. |
| Csontok ébredése | Saját élőhalott halálakor 25% eséllyel Csontváz jelenik meg. |
| Síron túli íjászok | Ugyanez 25% eséllyel Csontváz Íjásszal. |
| A sír visszahív | Saját térfélen eleső Vámpír 50% eséllyel újraéled 50% HP-val. |
| Halhatatlanság | Az eleső Lich +2/3/4 százalékpont eséllyel tér vissza teljes HP-val a kapuhoz. |
| Hullaház – Hullabontás | Harcban elesett Zombi helyén Csontváz jelenik meg. |
| Holtak kertje | Saját térfélen meghaló ellenségből alapesetben 10% eséllyel szinttől/ágtól függő élőhalott lesz. |
| Lélekbitorlás | Elesett ellenség 20% eséllyel eredeti típusában, 50% HP-val a te oldaladon tér vissza. |
| Vérfertőzés | Vámpír által megölt ellenség helyén Vámpír jelenik meg 25% HP-val. |

A feltámasztás maradjon a faj alapja, de ennyi változat között több csak a visszatérő típust, helyet vagy esélyt cseréli. A **Csontok ébredése / Síron túli íjászok** páros a legtisztább ismétlődés. A **Holtak kertje / Lélekbitorlás / Vérfertőzés** egyaránt az ellenség halálából épít saját sereget; itt a területhez kötött, általános és célzott változatnak kell világos szerep.

A működés sem mindenütt azonos elvet követ: a Vérfertőzés és a vámpír saját térfeles visszatérése lefoglalja a holttestet, több általános feltámasztó hatás viszont külön dobást végez. Egyes kombinációk így kizárnak másokat, mások több új egységet is létrehozhatnak. Ez külön mechanikai ellenőrzést igényel; pusztán az esélyek összehasonlítása félrevezető.

## Külön talált működési eltérés

**Csontostrom + Kísértetidézés:** mindkét Nekromanta-legendás külön +1 idézett egységet ígér. A jelenlegi idézőkód azonban `(spirits || siege ? 1 : 0)` értéket ad hozzá: a kettő együtt is csak +1. A célpont mellé idézés és a Szellemekre váltás együtt működik, de a két ígért létszámbónusz nem adódik össze. Ezt a kártyaszöveggel és a szándékolt szabállyal össze kell egyeztetni.

## Mivel kezdeném az egyeztetést?

1. **Ismétlődések:** emberi elitlegendások; Nyársalók/Átdöfés; a két általános ostromsebzéses fejlesztés; a két csontvázas halálkori feltámasztás.
2. **Rossz induló érték:** Mesterek Céhe, Rabszolgatábor L1, Fosztogatók tábora L1, Csontkohó L1.
3. **Költségcsapdák:** Portál tartós drágulása, Holtak ligete az első kertnél.
4. **Gyenge legendás belépő:** Lélekhatalom, Felhalmozott készletek, Vérrel szerzett erő első példánya.
5. **Csak kombinációban igazán jó:** Utolsó lehelet; Csontvázraj szerepe az Örök sereg mellett.

## Ellenőrzött fő források

- Aktuális futó katalógus: `upgradeCatalog`, `cardBuildingCopy`, frakcióépületek és L4-ágak, V4.93.0.
- Emberi támogató épületek: `src/city/library-and-guild.js`, `src/city/human-redesign.js`, `src/city/systems.js`.
- Emberi legendások: `src/city/advanced-support.js`, `src/core/utilities.js`, `src/economy/stockpile.js`, `src/data/archer-balance.js`.
- Ork gazdaság és feltételek: `src/factions/orc-support.js`, `src/factions/orc-gate-support.js`, `src/factions/orc-roster.js`, `src/factions/orc-relics.js`, `src/factions/orc-patch.js`.
- Élőhalott mechanikák: `src/factions/undead/combat.js`, `expansion.js`, `convergence.js`, `faction-patch.js`, `economy.js`.
- Tényleges ritkaságértékek és előfeltételek: `src/progression/upgrade-rarities.js`, `upgrade-requirements.js`.
