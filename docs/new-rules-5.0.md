# Roadlords 5.0 – közös hét épülethelyes rendszer

Felhasználói jóváhagyás: 2026-12-08. A hét épülethelyes mód lesz a gyors játék, kampány, multiplayer és AI-néző mód közös alapja. Nincs külön játszható régi rácsos város a menüben. A régi belső útvonal csak a harci regressziós ellenőrzésekhez marad elérhető.

## Elfogadott szabályok

- Hét épülethely és külön fejleszthető Főépület. Ingyenes, azonnal elhelyezendő épületpick; azonos lap +1 szintként használható. Nyersanyagos, exponenciálisan dráguló egyedi szintezés és befektetés szerinti összevonás.
- Vegyes kínálat épületekből, pecsétekből, egységfejlesztésekből és legendásokból; lock, reroll, ban, skip. Egy épületen egy pecsét. A régi katonai L4-ágak pecsétek, a támogatók régi L4-ágai megszűnnek.
- A megbeszélt emberi készlet marad. Orkok: Hajcsárok, Aréna, +HP/−sebzés, HP-ból pajzs, támadási sebességért önsebzés, szomszédos fejlesztés továbbadása. Ősök Toteme, Rabszolgatábor, Rohamalagút, extra egységet adó támogató nem kerül át. Vérkút nem kerül be.
- Élőhalottaknál nincs épületfenntartás; Lélekhorgony és a fenntartáscsökkentő lapok kikerülnek. Pestiskamra, Újjászületés sírja, Holtak kertje, Lélekbank, Sötét Őrtorony, Sírhatárkő, Túlvilági portál és a bal szomszédot másoló épület kerül át.
- Az egységfejlesztések egységtípusra hatnak. A termelők helyi támogatása és pecsétje a belőlük érkező egységeket követi. A pajzsátalakítás nem csökkenti a maximális HP-t; legalább 1 induló HP marad.

## Beállítandó működési részletek

A még nem meghatározott árakat, ütemezést, skálázást a felhasználó az asszisztensre bízta. Ezek kipróbálandó balanszértékek:

- A portál fenntartás helyett időzített használatot és újratöltést kap, hogy kikapcsolása után se legyen büntetlenül korlátlanul újraindítható.
- A másoló L1-en a bal szomszéd típusát, szintjét és pecsétjét másolja. Saját további szintje a másolt szintet növeli. Nincs bal szomszéd: inaktív. A másolási lánc csak balra halad, így nem képezhet kört.
- A Holtak kertje a katonai szomszédjai által képzett típusokból támaszt fel; katonai szomszéd nélkül Csontvázat. Ezzel az egységtípus a régi támogatói L4-ág nélkül is tervezhető.
- Az ork továbbadott ingyenes szintek nem indítanak újabb továbbadást.
- Egy halálhoz egy feltámasztási tulajdonos tartozik. A saját idézések, feltámasztások és gyártott egységek eltéréseit a meglévő legendásoknál megőrizzük.

## Megvalósítás és ellenőrzés

1. Közös faji épületkatalógus és hatások, megmaradt tegnapi használhatósági javítások.
2. Közös belépés: gyors játék, saját multiplayer-szoba, két külön AI és kampány.
3. Az új feltételekhez igazított lexikon, kártyák, starterek és kampányjutalmak.
4. Árak, termelés, képzés, kapacitások és a közös AI mérése mindhárom fajnál.
5. Különböző felbontások, valódi böngészős kezelési folyamatok, host–guest szinkron, boss és kampányfolytatás. Kiadás csak sikeres ellenőrzés után.

## Első kiadás mérhető alapértékei

- Főépület: termelés, tároló, sereg, helyőrség és fal külön növelhető. Szintenként 1,32-szeres alapár; termelőknél szintenként +10% alaptermelés/képzési sebesség.
- Kocsma: +30% sebzés/−10% támadási sebesség; szintenként +3/−1 százalékpont. A lassítás technikai felső határa 90%.
- Élőhalott portál: 8 másodperc aktív használat, 30 másodperc újratöltés, szintezve legalább 15 másodperc. Nincs lélekfenntartás.
- Sötét Őrtorony: L1-en két sugár, sugaranként 5 sebzés/mp; célponton maradva másodpercenként +2 sebzés/mp. Minden negyedik további szint +1 sugár, legfeljebb 12. A sebzés és növekedés szintenként +10%-kal skálázódik.
- Hat 20 perces, eltérő népű AI-szimuláció futtatva. Ezek induló működési és teljesítményellenőrzések; a végleges versenyegyensúlyt játékosmeccsekből kell finomítani.

## Ellenőrzési eredmény

- A valódi nyitóképernyő teljes új kártyakatalógusa betölt, majd a menüből indul az új gyors játék. Mindhárom nép lexikonjának minden lapfüle ellenőrizve.
- 1366×768, 1920×1080, 3840×2160 és 2840×2180 méreten ellenőrzött kezelősáv; a 125%-os beállítás az új felületre is hat.
- Kampány starterek, jutalmak, korlátlan kezdőszint és ötödik boss mindhárom játékosnépnél ellenőrizve. Hat, 20 perces valódi AI–AI szimuláció, véges állapotokkal és betartott sereglimitekkel.
- Ork–élőhalott, ember–ork és élőhalott–ember host–guest szinkron: népek, nevek, parancsjogosultságok, visszajátszásvédelem, pecsétek, mérgezés/égés és támadásanimációk. A teljes közös csomagoló a végső transport előtt lefut.
- Külön vizsgálat igazolja a Zombi-, Lich- és Kos-pecsétek termelőnkénti hatását, illetve a feltámasztások kizárólagosságát.
- A korábbi harci regressziós sor belső örökölt szabályú útvonalon futott végig. Ez nem külön választható játékmód.
- A felhős Chromium nem adott helyi ICE-jelölteket: a fizikai WebRTC-adatcsatorna próbája kimaradt. A helyi host–guest protokoll ellenőrzött; nyilvános PeerJS-jelzés és két külön hálózat közötti meccs nincs ezzel igazolva.
