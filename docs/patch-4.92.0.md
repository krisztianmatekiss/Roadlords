# V4.92.0 – Ork fejlesztések és harci hatások

## Alapértékek és ritkaságok

| Fejlesztés | Gyakori | Ritka | Epikus |
| --- | ---: | ---: | ---: |
| Kontár építkezés: építési ár visszatérítésének esélye | +12 százalékpont | +18 százalékpont | +24 százalékpont |
| Vérivás: Dühöngő életlopása | +4 százalékpont | +6 százalékpont | +8 százalékpont |
| Kritikus támadások: Warglovas kritikus esélye | +10 százalékpont | +15 százalékpont | +20 százalékpont |
| Halhatatlanság: Lich feltámadási esélye | +2 százalékpont | +3 százalékpont | +4 százalékpont |

A Kontár építkezés maximuma továbbra is 60%. Az általános ork életlopás epikus marad. Az épületszinthez kötött feloldások és a ritkaságok sorsolási esélyei változatlanok.

## Új ork legendások

| Név | Hatás | Halmozás |
| --- | --- | --- |
| Határtalan düh | A Dühöngők −50% Max HP-ig életben maradnak. | Minden példány újabb −50%: −50%, −100%, −150%… |
| Vérrel szerzett erő | Ellenség harci halálakor 1% eséllyel minden saját egység tartósan +1% sebzést kap. | Példányonként +1 százalékpont esély, legfeljebb 100%; halálesetenként legfeljebb +1% sebzés. |
| Véres nyitány | Minden egység első sikeres támadási találata 10 Vérzést okoz. | Egyszer választható. |
| Utolsó lehelet | Az 1% HP alatti saját egységek dupla sebzést okoznak. | Egyszer választható. |
| Életerőből erő | A Harcos sebzéséhez Max HP-jának 1%-a adódik. | Egyszer választható. 500 Max HP → +5 sebzés. |

A negatív HP hiányzó életerőnek számít. A gyógyítás a tényleges értékről indul. A Fájdalomból erő és a sebesülten gyorsuló támadás is számol vele. A Halálmegvetés a negatív halálküszöb elérésekor indul. A kivégzések továbbra is ölnek. A HP-csíkon a negatív szakasz külön, bordó tartalékként látszik. A célzás, a méreg, az AI és a multiplayer is kezeli.

A Vérrel szerzett erő a jelenlegi és későbbi egységekre hat, a csata végéig. Az idővel eltűnő idézet és ugyanannak az egységnek az ismételt halálfeldolgozása nem ad új dobást. A pakliban a szerzett sebzés és az aktuális aktiválási esély is látszik.

## Átdolgozott lapok és épületek

- **Goblin íjászok:** +100% sebzés, +40% hatótáv, −25% támadási sebesség.
- **Bosszúhadjárat:** elvesztett tornyonként +20% katonai képzési sebesség.
- **Ostromzsákmány:** lerombolt ellenséges tornyonként két külön +1 épületszint-választás, maximum L4-ig.
- **Vérátömlesztés:** törölve. A régi kampánymentésekben Utolsó leheletre cseréljük, a futam megmarad.
- **Harci tábor L4/1 – Harcedzett harcosok:** +200 alapéleterő a Harcosoknak. A korábbi dupla képzés, dupla ár és HP-büntetés megszűnik.
- **Harci tábor L4/2 – Rohamosztag:** +50% sebzés és +50% mozgási sebesség. A korábbi kényszerített célzás megszűnik.
- **Rabszolgatábor:** 20 helyett 10 legyőzött ellenség után nő a termelés.

## Warglovas

- A lándzsadobás és a közelharc alapsebzése azonos: 30.
- A kritikus esély minden támadásra hat, épületek ellen is.
- **Ragadozóösztön:** a 40 m-en belüli távolsági egységeket, illetve az őt eltaláló távolsági támadót célozza először. Utóbbira 6 mp-ig emlékszik. Normál mozgást használ, nem jut át Falanxon vagy élő úttorony vonalán.
- **Vérszomjas vadászat:** minden ölés után egy ingyenes, animált lándzsadobás, ha van hatótávon belüli célpont. Nem lépteti a normál támadások számlálóját.
- **Halálos ösztön:** +100% kritikus sebzés lándzsadobásból: ×2 helyett ×4. A közelharci kritikus szorzó marad ×2.
- **Lándzsazápor L4:** a lándzsadobás kétszeres alapsebzést okoz, és megmarad az ölés utáni dobássorozat. A kártya a változó alapsebzésre hivatkozik.

## Megjelenítés és kompatibilitás

Az egyszer választható fejlesztéskártyák a picknél, a lexikonban és a pakliban is jól látható koronát kapnak. A halmozható lapokon nincs korona. Az öt új legendás meglévő ork illusztrációkat használ; új eredeti képek nem készültek ehhez a patchhez.

A multiplayer szabályverziója 40; mindkét kliensnek frissítenie kell. Az AI ugyanazokat az új szabályokat és értékeket használja.
