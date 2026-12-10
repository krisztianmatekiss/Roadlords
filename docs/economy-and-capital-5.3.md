# V5.3 – Kisebb szintlépések és külön fejleszthető gazdaság

## Végleges szabályok

- Hét szabad hely katonai és támogató épületeknek. A Favágó, Kővágó, Farm, Raktár, Lakóház, Őrház és faji megfelelőik kikerülnek a kínálatból és a lerakásból. Gazdasági/képességmetaadataik a történeti árreferenciák miatt a forrásban még szerepelhetnek, de nem játszható épületek.
- Négy kezdő katonai épületválasztás, 10 újrapörgetés és 5 kitiltás. Új épületpick ingyen helyezhető le; azonos normál épület lapja továbbra is egy szintté tehető.
- A Mágustorony, Trollverem, Nekromanták szentélye, Vámpírkastély és Lichtorony egyedi katonai épület. Kezdéskor is felkínálhatók, nem várnak legendás dobásra. A legendás támogatók szintén egyediek. A már birtokolt egyedi épület kikerül a kínálatból; a host és a lerakási parancs sem engedi a második példányt.
- A kezdő kínálatok a még nem látott érvényes katonai lapokat helyezik előre. Az első két képernyő együttesen lefedi a jelenlegi faji katonai készletet, ha az még nincs kitiltva vagy egyedi példányként birtokolva. Ez nem ad ingyen újrasorsolást.
- A későbbi legendás esély és garancia a V5.2 szerint marad: 20% alap; öt kihagyott rendes kínálat után a következő garantált, illetve 180 játék-másodperc legendás nélkül a következő kínálat garantált. Legendás dobásnál a támogatóépületek és legendás fejlesztések 50–50 aránya megmarad. Pecsét legfeljebb egy, 15% kínálatonként; csak valóban lerakható, végleges pecsét jöhet.

## Termelés és árak

A kezdő épületek termelése és kapacitása a Főépületbe kerül:

| Nép | Kezdő termelés / mp | Raktár | Sereg / helyőrség |
|---|---|---|---|
| Ember | 3 fa, 3 kő, 3 élelem | 500 nyersanyagonként | 60 / 25 |
| Ork | 3 fa, 3 kő, 2,5 élelem | 500 nyersanyagonként | 85 / 50 |
| Élőhalott | 5 Lélek | 800 Lélek | 80 / 25 |

- A fa, kő és élelem külön szintezhető. Egy szint a kezdő termelés 10%-át adja hozzá: például `3 → 3,3 → 3,6`; orkok élelménél `2,5 → 2,75 → 3`; Léleknél `5 → 5,5 → 6`. Egyik vásárlás sem módosítja a másik két nyersanyagot.
- Az ember/ork első nyersanyagtermelési fejlesztése nyersanyagonként 15 fa. A Lélektermelés első fejlesztése 55 Lélek. A következő ár az adott fejlesztés saját szintje alapján nő.
- Raktár: +50 férőhely nyersanyagonként, első ár 25 fa és 14 kő. Sereg: +3 hely, 35 fa és 20 kő. Helyőrség: +2 hely, 35 fa és 50 kő. Vár: +1000 maximális HP, 150 fa és 150 kő. Élőhalottaknál a nem termelési fa+kő ár egyetlen Lélek-árrá adódik össze.
- Árnövekedés: szintenként ×1,08, felfelé kerekítve. Az ár exponenciális, a hatás lineáris. Az induló készlet változatlan: ember 110 fa/20 kő/10 élelem; ork 90/20/10; élőhalott 280 Lélek.
- Katonai termelők: a képzési kapacitás további szintenként +10% az alaphoz képest. L1/L2/L3 kapacitása 1/1,1/1,2. A képzési idő ennek fordított arányában csökken, nem duplázódó ütemben. Az első szintlépés ára a történeti építési ár tizede, felfelé kerekítve; utána az ár ×1,08.
- Példa: a Kaszárnya első fejlesztése 12 fa és 8 kő; a 18 mp-es képzés 18/1,1 mp-re javul. A csapat HP-ja és sebzése ettől nem változik.
- A képzési idő biztonsági alsó határa 0,5 mp. Ha egy további szintnek már nincs hatása, a fejlesztés tiltott és nem terhel pénzt. Ugyanez vonatkozik a 750-es sereg-/helyőrségi plafonra, valamint a támogatók ténylegesen elért határértékeire.
- Az összevonás a kerekített szintárak pontos kumulált értékét használja. Az összegből meg nem vásárolható szint nem jár; a maradék fejlesztési érték megmarad.

## Támogatók

- Kocsma: L1 +30% sebzés; további szintenként +3 százalékpont. A támadásisebesség-büntetés fix 10%, több Kocsma sem halmozza ezt a büntetést. Így a Kocsma és a Városháza szintezése nem csökkenti a támogatott egységek tényleges sebzését.
- Aréna: a szintenkénti elit-esélygörbe finomabb (`arenaScale: 20 → 40`).
- Sírhatárkő: a kezdeti +5 m után szintenként +0,5 m; a kezdeti +5% térfélnövelési erősítés után +0,5 százalékpont.
- Lélekbank hitelkerete: a kezdeti +200 Lélek után szintenként +20, a korábbi +40 helyett. A kamatplafon továbbra is 10%.

## Kínálat tisztítása

Törölt kártyacsaládok az új rendszerben: Fokozott termelés; Fa/Kő/Élelem · Termelés; Lélekbőség; Gyorsított gyártás; Sírgyorsítás; Sírontás. Ezek szerepét a vásárolható szintek veszik át. A Gyorsított képzés általános pecsét is kikerül a kínálatból.

A Felfegyverzett polgárság a kivett gazdasági épületekre támaszkodott, ezért szintén kikerül. A HP-/sebzéslapok, a képzési és fejlesztési árkedvezmények megmaradnak. Új, még csak ötletként megbeszélt harci pecsét nem került automatikusan be.

## Felület és távolság

- A készlet, a termelés, a teljes elméleti képzési fogyasztás és a külön termelési fejlesztés bal alul, három egységes nyersanyagmezőben van. Élőhalottaknál csak a Lélek látszik.
- Alattuk a sereg, helyőrség, raktár és vár fejlesztése; minden ár állandóan látható. Legalul a minitérkép, ráírt úthossz nélkül.
- A felső nyersanyagsáv megszűnik, középen kompakt játékmenet-vezérlés marad.
- A hét épület rövid csempével jelenik meg, látható szinttel, pecséttel és alsó fejlesztőgombbal. A nagy kártya a megvizsgálás és a választás nézete. A támogatók szövege mindenhol ugyanabból a leírásból származik; a lerakott állapot tényleges értékeket mutat.
- A nyitott kínálat átmenetileg elfedi a normál épületcsempéket, nem halmoz egy második teljes kártyasort föléjük. Az áthelyezéshez/pecséthez történő célpontválasztás ismét megmutatja a helyeket.
- Az új rendszer útja ténylegesen 10 000 belső egység, azaz 1000 m. A tornyok arányos helyei, a kamera, a lövedékek, a térfél és a hálózati tükrözés ugyanazt a hosszt használják. A történeti `rules=legacy` ellenőrzőnézet saját 960 m-es pályája változatlan; ez nem a jelenlegi játszható mód.

## AI, kampány és ellenőrzés

Az AI ugyanazzal a szabálykészlettel, nyersanyagonként hasonlítja össze a befektetéseket és megtérülésüket. Nem vásárolhat hatástalan szintet. A hálózati parancsok host oldalon ellenőrzik a költséget, az egyediséget, a külön termelési szinteket és a plafonokat. Szabályprotokoll: **8**.

A kampányba továbbvitt régi gazdasági kezdőépületek további szintjei megfelelő Főépület-szintekként maradnak meg, épülethely fogyasztása nélkül. Az egyszerű L1 gazdasági kezdők hatását a faji alapérték már tartalmazza. A migráció ismételt mentés/betöltéskor nem ad újabb bónuszt. A kivett kártyák kiesnek a mentett fejlesztésekből is.

A korábbi hét, kötelező gazdasági kezdőket és exponenciális hatást leíró aktív teszt történeti archívumba került. Az új gazdasági, UI-, migrációs és parancsteszt a V5.3 specifikációt ellenőrzi; a harci, rajzolási és történeti regressziós tesztek megmaradtak. A hat faji AI-párosítást egyenként húsz játékpercig futtatjuk, de ez nem helyettesít többmeccses játékosi balansztesztet.
