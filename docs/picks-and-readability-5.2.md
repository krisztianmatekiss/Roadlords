# V5.2 – Választások és olvashatóság

## Pecsét

- 15% esély **kínálatonként**, legfeljebb egy pecsét. A korábbi 18% laponkénti esély egy négylapos kínálatban túl sok pecsétet jelentett.
- Pecsét kizárólag akkor jelenhet meg, ha van megfelelő, pecsét nélküli épület.
- Az épület saját pecsétje végleges: nem cserélhető és nem írható felül. Ezt a host is ellenőrzi, nem csak a felület.
- Az érvénytelenné vált zárolt pecsét feloldódik. Ha például összevonás után eltűnik az utolsó szabad célpont, a már látható, lerakhatatlan pecsét helyére normál fejlesztés vagy nem legendás épület kerül; ettől nem indul új legendás dobás.
- Az AI is csak pecsét nélküli épületre helyezhet pecsétet. Az épületek meglévő összevonási szabálya megmarad: a cél pecsétje marad, üres cél a beolvasztott épület pecsétjét örökli.

## Legendás

- Alapesély: **20%** kínálatonként. A Bordélyház relatív bónusza erre hat; az összesített plafon továbbra is 50%.
- Öt legendás nélküli rendes kínálat után a következő garantált legendást tartalmaz, ha van elérhető lap.
- Ha 180 játék-másodperce nem jelent meg új legendás, a következő rendes kínálat garantált. A kínálatok közötti várakozás miatt ez nem jelent pontosan hárompercenként automatikus új választást.
- A négy nyitó épületválasztás nem növeli a számlálót. Az újrapörgetés nem növeli a kihagyott kínálatok számát; az újonnan felkínált legendás megszünteti a szárazságot.
- A zárolva továbbvitt legendás nem számít új legendásnak, nem indítja újra a számlálót, és nem foglalja el a következő friss legendás helyét.
- Legendás dobáskor továbbra is 50–50% eséllyel épület vagy fejlesztés érkezik; elfogyott kategória helyett a másik használható. A kínálat vegyes marad, a legendás lap és a fejléc arany kiemelést kap.

A korábbi 10%-os alapesélynél 13 rendes kínálat után körülbelül 25% volt az esélye, hogy egyetlen legendás sem jelenik meg. A 20. kínálatos garancia a fokozatosan lassuló választási ritmussal már jóval tíz perc után érvényesült. Az új időbeli és darabszám szerinti védelem ezt szünteti meg.

## Kezelőfelület és méretek

- Épületkártyánként egy széles, zöld fejlesztőgomb a kártya alján, felfelé mutató nyíllal és a mindig látható árakkal. Az árra kattintás is a fejlesztést indítja.
- A még nem megfizethető fejlesztés semleges színű, a hiányzó nyersanyag ára piros. A kép felső részét nem takarja fejlesztőgomb.
- A főépület értékei és árai rendezett oszlopokba kerülnek; a kétféle nyersanyagköltség egymás alatt látszik.
- A felső nyersanyagsáv a meglévő mezők szövegét frissíti, nem építi újra az egész sort minden HUD-frissítéskor.
- Az épületsáv egységes, visszafogottabb háttérrel jelenik meg. A kártyák megtartják teljes arányukat; a termelési állapot a kép felső részére kerül, a tartalmat vízszintes görgő nem takarja.
- Az egységek és úttornyok rajza a V5.1-eshez képest 50%-kal nagyobb, a megfelelő hatásokkal és kattintási területekkel együtt. A harci statok, méterben mért hatótávok és sebességek nem változnak.
- A minitérkép rajza a felület nagyításához igazodik; a pontok és feliratok nagy felbontáson is megfelelően skálázódnak. A mutatókoordináták ehhez igazodnak.
- A térképen látható város-HP az aktuális értéket mutatja felszintezés és sebzés után is. Korábban a szám a régi értéken maradhatott, miközben a csík és a bal alsó kijelzés már frissült.
- A város belső épületelrendezése változatlan.

Online szabályprotokoll: **7**. A célzott böngészős ellenőrzés 5000 előre meghatározott véletlenszám-sorozattal készülő kínálatot, a két legendás garanciát, a zárolást, a végleges pecséteket, a költségre kattintást, a HP-frissítést és négy felbontást fed le. A teljes meglévő tesztsor a közzététel előfeltétele.
