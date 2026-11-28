# V4.91.0 – frakciópatch

## Egységek és Temető

- Ember Íjász: 4 alapsebzés; Csontváz Íjász: 3; Goblin parittyás: 2.
- Szellem és a tükörmásolata: 25% alapkitérés. A kitérésfejlesztések meglévő hatása és plafonja megmarad.
- A Temető korábbi szomszédsági L4 ága helyén épületenként választható közelharci Csontváz vagy Csontváz Íjász képzés. A másik, két Csontvázat képző ág változatlan.
- A kapcsoló a Temető épületablakában található. A már kifizetett/kiképzett egység nem változik át; a következő képzés típusát választod.
- A véletlenszerű íjászképzést adó skeleton_leg_archer kikerül a választásokból és a lexikonból. A régi kampányban megtartott ilyen lap a meglévő Csontíjász-feltámasztás legendására alakul.
- Az AI nem keresi többé a megszűnt Temető-szomszédsági bónuszt. Az íjászos ágnál más közelharci termelő jelenlétében íjászt képezhet.

## Új legendások

| Név | Hatás |
| --- | --- |
| A sír visszahív | A saját térfélen harcban eleső Vámpír 50% eséllyel, 50% Max HP-val visszatér a halál helyén. |
| Vérszagra | A Vámpír mozgása +100%, amíg nem támad. A bejövő találatok nem szüntetik meg. |
| Lélekroppantás | A Lich 10 mp folyamatos sugártámadás után megöli a célpontot. A közvetlenül előtte megmaradt HP-ját sebzi a környező ellenségekbe, 3 m sugárban. A pajzs nem növeli a robbanást. |
| Távoli sorvasztás | Lich: +50% hatótáv. |
| Rothadó kíséret | A Nekromanta minden idézéskor +1 Zombit is idéz. Ismételhető. Az extra Zombik idézetek: nem foglalnak sereghelyet, és az idézések meglévő élettartamát használják. |
| Harci nekromancia | Nekromanta: +200% sebzés, +100% támadási sebesség, +100% idézési idő. |
| Átokrobbanás | A Nekromanta 3 m sugarú területen sebez, és az eltaláltakat 5 mp-re megátkozza. |
| Átkozott hús | A Zombit eltaláló ellenségek 5 mp-re Átkozottak lesznek. A távolsági találatok is kiváltják. |
| Holtak ligete | A Holtak kertje nem egyedi, fenntartása 10×. A kertek esélye összeadódik, egy közös dobással, legfeljebb 100%-ig; egy holttestből legfeljebb egy kerti egység támad fel. |

Az új lapok a meglévő közös definíciókból mennek a pickrendszerbe, lexikonba, AI-tervezésbe és kampányjutalomba. Az egység-/épületlegendások L4-es termelőt/épületet igényelnek. Az ismételhető Zombi-idézés saját összehasonlító sort kapott.

A Lich robbanásának számlálója célváltáskor és kábításkor újraindul; a meglévő sugár sebzésének életkora külön adat. A saját térfeles Vámpír-visszatérés siker esetén lefoglalja a holttestet, így nem dupláz más feltámasztást. Az időleges egység fennmaradó élettartama megmarad.

## Épületek, szöveg és toronysebzés

- Túlvilági portál: L1-en 3 Lélek/mp; minden teljes aktív másodperc után ×1,10. A meglévő szintenkénti alapárak 3 / 2,5 / 2 / 1,5 Lélek/mp. Kikapcsolva nincs fogyasztás, az aktív idő megáll, a korábbi drágulás nem nullázódik. Az AI és a HUD ugyanazt az aktuális fenntartást kapja.
- Holtak kertje: 2×2 mező.
- Kettős harapás: „A vámpír mostantól 2 célpontot támad”. Vérfertőzésből törölve a magától értetődő mondat az utódok fertőzéséről.
- Az idézési idő növelése költségként piros jelölést kap.
- A Lich már korábban is sebzett tornyot. Az alap 5 sebzésre a nem ostromegységekre vonatkozó 90%-os csökkentés hat, így módosítatlanul 0,5 HP-t sebez találatonként. Ezért a toronysebzést feloldó epikus lap nem kerül be.

## Ellenőrzések

A scripts/audit-card-availability.cjs valódi épületekkel, szintekkel, ágakkal és szükséges előzményekkel a játék tényleges pickpooljait vizsgálja. Eredmény: emberek 81/81, orkok 59/59, élőhalottak 70/70 elérhető fejlesztés. Feltételes példák: Újjáépítés – ledőlt torony; Tágasabb ostromgépek – Trójai kos; Elsorvasztott alapok – megfelelő saját terület vagy Sírszigetek.

A frakcióteszt a tényleges harci, kiképzési, feltámasztási és gazdasági függvényeket futtatja, valamint a valós épületablak módválasztóját használja. A korábbi frakció-/multiplayer-/kártyatesztek az új alapértékekkel futnak. Hálózati szabályverzió: 38.
