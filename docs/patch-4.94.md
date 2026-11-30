# Roadlords V4.94.0 – fajok és fejlesztések

A kerettervek külön látványtervek, a játék jelenlegi kártyakereteit ez a patch nem cseréli le.

## Emberek

- Törölve: Felhalmozott készletek, Közelharci lövészet, Harctéri kiképzés, Várvédők, Falanksz, Átdöfés, Vérszomj.
- Mesterek Céhe L4: egyetlen fejlesztés, 90 másodpercenként véletlen épülettípus-fejlesztés, legfeljebb L3-ig. A Tervtanács megszűnt.
- Szent fogadalom: a Pap nem támad; gyógyítása kétszeres. Nem ad pajzsot és nem gyorsítja a gyógyítás újratöltését.
- Szent pajzs: gyógyításkor 10% Max HP-nyi pajzs, 5 másodpercre.

## Orkok

- Fosztogatók tábora törölve.
- Erődrombolók és Vérszomjas horda törölve.
- Harcedzett gyilkosok és Falánk óriások helyett **Búcsúcsapás**: saját egység harci halálakor egy ingyenes normál támadás a közelben lévő, elérhető célpontra. Nem támaszt fel, nem aktiválódik lejáratkor, ismételt haláleseményből nem ad új támadást. Az Utolsó vérig és Utolsó tombolás megmaradt.
- Mélyülő átok a korábbi Tartós rontás helyén: gyakori/ritka/epikus +4/+6/+8 százalékpont a Sámán átkának büntetéseihez. Alap 25%, végső maximum 60%.
- Sámántábor L4/B **Bénító átok**: az Átok azonos mértékben csökkenti a mozgási és támadási sebességet is. Az alap büntetés itt is 25%, az új fejlesztés ezt is erősíti.
- Kritikus csapások: gyakori/ritka/epikus +2/+3/+4 százalékpont kritikus esély.
- Vérrel szerzett erő: első példány 5% esély ölésenként; minden további példány +1 százalékpont. Siker esetén továbbra is +1% tartós seregsebzés.
- Wargkarám L4 Lándzsazápor: dupla lándzsasebzés; az ölés utáni új dobás a külön Vérszomjas vadászat legendásé.
- Átokterjesztés: a legközelebbi ellenségre ugrik, legfeljebb 10 méterre; az új célpont 0,5 másodpercre elkábul. A megmaradt erősség és időtartam megőrződik.

## Élőhalottak

- Csontkohó, Holtak ligete, Sűrített lélekkutak és Életszüret törölve.
- A Vámpír Vérőrület változatlanul megmaradt.
- Túlvilági portál kikapcsoláskor visszaáll a szintjének megfelelő alapfenntartásra. Visszakapcsolás előtt 15 másodperc újratöltés; az AI-ra és multiplayerre is érvényes.
- Sötét Őrtorony alapfenntartása 1 Lélek/mp. Minden további saját Sötét Őrtorony +10%-kal emeli az összes saját Sötét Őrtorony alapfenntartását.
- Épület-alapfenntartások 0,5-ös lépcsőkön. A kedvezmények és szorzók után a tényleges fogyasztás lehet tört.
- Szentély rajága: kétszeres teljes idézett létszám és kétszeres élettartam; alapesetben 6 egység, 20 másodpercre.
- Csontostrom és Kísértetidézés +1/+1 létszámbónusza összeadódik, a rajág duplázása előtt.
- Sírontás: gyakori/ritka/epikus +2/+3/+4 százalékpont feltámasztási esély.
- Csontok ébredése: saját élőhalott harci halálakor egyetlen 25%-os feltámasztási esély; siker esetén egy Csontváz vagy Csontváz Íjász, egyenlő valószínűséggel. A külön Síron túli íjászok megszűnt.

## Lexikon, kompatibilitás és AI

- Egyetlen L4 fejlesztésnél L4 szerepel, külön ágbetű és ágnév nélkül.
- A lexikon faji darabszám-feliratai megszűntek.
- A törlések a pickpoolra, lexikonra, kampányra és AI-ra is vonatkoznak. A korábbi kampányok összevont kártyái az új megfelelőjükre kerülnek; a törölt tartalmak kikerülnek.
- A közös AI előbb kiépíti a tervezett beruházáshoz szükséges tárolókapacitást, ha enélkül a cél nem megfizethető. Ez nem kötelező raktárépítési sorrend.
- Multiplayer szabályverzió: 42; mindkét játékosnak ugyanaz a friss változat szükséges.

## Külön mellékletek

- [Egységenkénti fejlesztésszám és névlista](unit-upgrades-4.94.md).
- [Ember keretterv](../design/card-frame-plans-4.94/human.png).
- [Ork keretterv](../design/card-frame-plans-4.94/orc.png).
- [Élőhalott keretterv](../design/card-frame-plans-4.94/undead.png).

## Ellenőrzés

- A teljes, 96 tesztfájlos regressziós kör lefutott; a megváltozott tartalomhoz igazított ellenőrzések és az AI-próbák újrafuttatva, hiba nélkül.
- Mind a 201 aktív fejlesztés elérhető a megfelelő pickpoolból.
- Külön ellenőrizve: halálkori támadás és láncolódás, Pap-gyógyítás, átok és terjesztési határ, idézési bónuszok, feltámasztások, portál újratöltése és multiplayer-vezérlése.
