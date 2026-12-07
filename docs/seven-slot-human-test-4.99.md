# V4.99.4 – Hét épülethely · emberi teszt

Belépés: **Főmenü → Tesztek → Hét épülethely · Emberi teszt**. Közvetlenül: `?mode=seven`.

Külön kipróbálható emberi prototípus. A régi gyors játék, kampány és AI–AI teszt nem vált át erre a gazdaságra. A termelők és egységek jelenlegi grafikáit használja; a végleges új képi stílus még nincs beépítve.

## Használat

- A gyakorló meccsben egy egyszerű, ehhez a módhoz írt emberi bot az ellenfél. Ez még nem a végleges hét helyes stratégiai AI.
- Ember–ember játékhoz az egyik fél szobát hoz létre, a másik a kóddal vagy meghívólinkkel csatlakozik. A két mód szobái különállók.
- Bal alul a Főépület és hét külön épülethely. Az épületpick ingyen adja az épületet; rögtön kattints egy üres helyre, vagy erősíts meg egy cserét. Nincs külön készlet.
- Az épületlap bal felső sarkában lévő kis ↑ megveszi a következő szintet; mellette mindig látszik a tömör ikon + szám nyersanyagár. Nincs külön gomb- és árdoboz a lap alatt. A katonai lap a jobb oldali ⇄ gombbal átfordítható az egység portréjára és hat aktuális harci statjára. A fejlesztés és a pecsét mindkét oldalon megmarad. A teljes jelenlegi lexikonkeret és illusztráció megmarad, a szövegmezőben nagy, tömör hatásmutatók látszanak. A részletes kártya 1,5 másodperces rámutatás után jelenik meg; kattintással a részletek, átrendezés és bontás nyílik meg.
- Húzással helycsere; két azonos épületnél választható összevonás is. A bontás a ténylegesen befizetett erőforrások 65%-át adja vissza.
- Egy épület egy pecsétet használ. A felszerelt pecsét az illusztráción kontrasztos névsávval és nagy jelképpel látszik; az ajánlott pecsétlapok külön PECSÉT jelölést kapnak. A kiválasztott pecsétet rögtön helyezd egy kiemelt épületre; addig nem folytatódik a választás vagy a meccs. Nincs pecsétkészlet. Pecsétcserénél a régi elvész, bontáskor az épülettel együtt tűnik el. Összevonásnál a célépület pecsétje marad; ha az üres, átveszi a másikét. Az ilyen veszteségeket a megerősítés jelzi.
- A Főépület öt közvetlen fejlesztőgombja: közös nyersanyagtermelés, tárolás, sereg, helyőrség és fővárosi életerő. A termelésgomb egyszerre növeli a Főépület fa-, kő- és élelemtermelését. L1-en 3/2/3 nyersanyag/mp, szintenként az alap 10%-ával nő. A külön gazdasági épületek saját fejlesztése megmarad.
- A Főépületnél minden mutató saját sorba került: a cím, az aktuális érték, a ↑ és az ár egy helyen látszik. A három kapugomb a Főépület mellett van; kezdőállapot Automata. A felső vonal a valós harci állapotot mutatja és pályamozgatásra is használható.

## Kínálat és fejlődés

Induláskor a Főépület mellett az első négy helyen Favágó, Kővágó, Farm és Raktár áll L1-en. Ezek ingyenes kezdőépületek, nem számítanak picknek; nincs négy nyitó választás, és nincs kezdő katonai épület. Az első időzített kínálat 35 másodpercnél jön, benne legalább egy nem legendás katonai épülettel. A Favágó, Kővágó, Farm, Raktár, Lakóház és a katonai termelők is részei a kínálatnak. Vegyes kínálatból választasz, legfeljebb két épületlappal; a többi helyet elérhető fejlesztések és pecsétek töltik ki. Ha nincs elég különböző felvehető lap, kevesebb ajánlat jelenhet meg. A kártyatípusok: épületpéldány, egységfejlesztés, legendás vagy pecsét. A legendásokhoz nem kell L4 épület; a megfelelő termelő megléte továbbra is feltétel. Egy lakat tart meg egy lapot a következő kínálatokra, az újrasorsolás sem cseréli. Kezdéskor három újrapörgetés és öt kitiltás jár. A választások alatt nagy, feliratos Újrapörgetés, Kitiltás és Kihagyás gomb található; a lapok alatti Zárolás a következő kínálatra is megtartja az adott lapot. Az újrapörgetés lehetőség szerint új ajánlatokat hoz a zárolt lap mellé. A kitiltás az adott normál fejlesztés minden ritkaságát kiveszi a meccs kínálatából, és a lapot lecseréli. A kihagyás befejezi az aktuális választást.

A Takarékos építkezés az épületek és a Főépület fejlesztési árait csökkenti, legfeljebb 50%-kal. A lerakás minden esetben ingyenes; a bontási visszatérítés kizárólag a fizetős szintekből számolódik.

A szintek ára szintenként **1,32-szeresére** nő, egész nyersanyagokra kerekítve. A termelők képzési gyorsasága szintenként az alap 10%-ával nő. Nem az egész épülettípus lép szintet: minden példány önálló.

Az újonnan felvett épületlapot egy azonos épületre kattintva ingyenes **+1 szintként** használhatod fel. Ez megtartja a példány pecsétjét, korábbi befektetését és elhelyezését, és nem költ nyersanyagot. Üres helyre kattintva ehelyett új L1 példány kerül le. Ez külön művelet a már megépített két példány összevonásától.

Összevonáskor a fejlesztési értékek összeadódnak, ebből számolódik az elért szint; a maradék érték megmarad későbbi összevonásra. A próba kedvezményes és ingyenes szinteknél is a szint teljes értékét őrzi meg, hogy ezek ne vesszenek el. Ez ideiglenes balanszkonvenció; a bontási visszatérítés továbbra is a tényleges befizetésből számolódik. Két fejlesztetlen L1 épület összevonása nem ajándékoz L2-t.

Alapesetben 35 másodperc a következő kínálat, később fokozatosan lassul. A legendás megjelenés alapja kínálatonként 5%, 20-as szárazsággaranciával; a kezdőválasztások nem számítanak. A Bordélyház a relatív esélyt növeli, 35%-os végső plafonnal. A kínálat az épületsáv fölött látszik, a harctér elmosása és elsötétítése nélkül. A normál erősségek sorsolása 70/25/5%, a meglévő 1×/1,5×/2× hatásokkal. Ezek prototípusértékek.

## Emberi épületek

A hét termelő megmarad: Kaszárnya, Lándzsás őrség, Íjásztelep, Istálló, Templom, Ostromműhely, Mágustorony. Az utóbbi legendás épület. Több azonos, legendás épület is használható.

| Épület | L1 hatás | További szint |
| --- | --- | --- |
| Favágó / Kővágó / Farm | +1 megfelelő nyersanyag/mp | +0,1/mp |
| Raktár | +150 minden tárolóhoz | +30 |
| Lakóház / Őrház | +10 sereg- / helyőrségi hely | +3 |
| Páncélkovács | Szomszédos termelőknek 30% HP-nyi kezdőpajzs | +3 százalékpont |
| Kocsma | Szomszédos termelőknek +30% sebzés, +10% támadásköz | +3/+1 százalékpont |
| Városháza | Szomszédos támogatók hatása +100% | +10 százalékpont |
| Bordélyház | +100% relatív legendásesély | +5 százalékpont |
| Mesterek Céhe | 180 mp-enként egy másik épület ingyen fejlődik | Gyorsuló időzítés |
| Könyvtár | 60 mp-enként +1 újrasorsolás | Gyorsuló időzítés |
| Gyakorlótér | 40 mp-enként 1 ingyenes egység egy katonai szomszédjából | Gyorsuló időzítés |
| Kancellária | 10% esély két lap elvitelére | +1 százalékpont, max. 80% |
| Céhház | +50% nyersanyagtermelés | +5 százalékpont |
| Kereskedőház | 10 000 megtermelt nyersanyag után egy választás | Csökkenő küszöb |
| Építőműhely | Szomszédos épületek szintezése 20%-kal olcsóbb | Erősödő kedvezmény |

A Kocsma lassítása támadásközként van megadva: korlátlan szintezés mellett is javul az egység DPS-e. A Városházák egymást nem erősítik; a többi épületre adott bónuszaik összeadódnak. Két azonos szomszéd mellett a Gyakorlótér ideje feleződik. A másolat ingyenes, a forrástermelő pecsétjét és támogatását örökli. A Könyvtár itt újrasorsolást termel; a Lock egy megtartható lap, külön töltet nélkül.

## Pecsétek

A termelők jelenlegi két L4-specializációja külön-külön választható épületpecsét. A támogatók régi L4-ágai nem kerülnek át. Az egységfejlesztések továbbra is az egész egységtípusra hatnak.

Általános pecsétek:

- **Gyorsított képzés:** fele képzési idő.
- **Elitképzés:** elit egységek, dupla képzési idő.
- **Tömeges képzés:** +2 egység ciklusonként, legendás termelőnél +1; a többletegységek is teljes árat fizetnek.
- **Kiterjesztett hatás:** a szomszédsági támogatás minden megfelelő épületre hat.
- **Kettős hatás:** a megfelelő támogató hatása megduplázódik.

## Ellenőrzés

Böngészős teszt: valódi gombos választás, elhelyezés, fejlesztés, húzás; hét hely, szomszédság, pecsétek, összevonás, gazdaság, Lock, garancia, háromszáz másodperc harc és mindkét ág pecsétjeivel vegyes csata. Külön képi ellenőrzés 800×900, 1280×720, 1600×1000, 2048×1152, 2840×2180 és 3840×2160 méreten. A kezelőfelület 1600×900-as alaphoz igazodva egységesen nagyul: kártyák, szövegek, árak, gombok és a csataáttekintő. 4K-ban a nagyítás 2,4×, valódi böngészős kattintás ellenőrzi a célterületeket. Kis szélességen a kártyasor oldalra görgethető, a számok és gombok nem zsugorodnak olvashatatlan méretre. A város legfeljebb a harctér magasságának 96%-át tölti ki, és ugyaneddig ér az út is. A két rögzített város mellett a szélességi korlát megtart egy látható útszakaszt. Nincs 300 képpontos városméretkorlát. A szereplők megjelenítése 30%-kal nagyobb, ugyanazzal a szorzóval a lövedékeknél és a képességhatásoknál; a harci számértékek változatlanok. A normál emberi harc, multiplayer, AI-néző mód, kampány, ritkaságok és terep regressziós ellenőrzései is futnak.

Két böngésző ellenőrzi a host által számolt állapot átvitelét, a vendég saját épületfejlesztését és az összevont termelésfejlesztést, az egységpecséteket, az ismételt/elavult üzenetek elutasítását. Ez a tényleges állapotkódolást és parancsprotokollt vizsgálja, szimulált szállítással; a nyilvános PeerJS-kapcsolat két külön hálózatról külön kipróbálást igényel. A tesztprotokoll verziója 4; a régi multiplayer szabályverziója marad 46.


## Kártyák és kompatibilitás

A kártyák fizikai kerete és szövegmezői ugyanabból a `createCodexCards` megjelenítőből jönnek, mint a lexikonban. A jelenlegi jelenetatlaszokat használják; a teszt saját régi képfájlos kártyahelyettesítője megszűnt. Az új épületnevekhez átmenetileg meglévő, jelenlegi jelenet rendelhető. A mód új szabályaihoz tartozó számok továbbra is az adott épületpéldányból származnak.

A tesztben nem kapható Mágikus sokszorosítás (több Mágustorony már alapból engedett), L3-ig szintező vagy méretet változtató lap, a régi rácshoz/kivett támogatókhoz kötött hatás, illetve a Kancelláriával felváltott Kettős választás. A harcban működő egységfejlesztések és általános hadsereghatások maradnak. A Teljes helyőrséghez kötött termelés, a Nagy helyőrség kapacitása és kapusebessége, valamint a Túltermelés számlálása az új gazdasággal is működik. A normál gyors játék és kampány katalógusa ettől nem módosul.

Szent fogadalom mellett a Pap – Sebzés normál fejlesztés sem kerül a kínálatba: a Pap ilyenkor nem támad, a gyógyítása pedig nem ebből a lapból skálázódik. Az életerő- és gyógyításfejlesztései továbbra is elérhetők.

## Következő tervezési sorrend

Előbb az ork, utána az élőhalott épületek véglegesítése következik. A három faj gazdaságának, árainak, szintjeinek, pecsétjeinek, kínálatának és AI-jának közös balansza ezután jön. A mostani módosítás megjelenítési és elrendezési javítás.
