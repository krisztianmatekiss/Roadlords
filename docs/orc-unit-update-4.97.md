# Roadlords 4.97.0 – Ork egységek

A patch a közös harci szabályokat módosítja: gyors játék, kampány és AI–AI teszt ugyanazt használja. Multiplayer szabályverzió: **45**.

## Harcos és általános bónuszok

- Vérző sebek: **2 / 3 / 4 Vérzés** a gyakori / ritka / epikus változatban.
- Hordaszív: valódi **8 méteres körben** számolja a Harcosokat, az út szélességét is figyelembe véve.
- Utolsó lehelet: a korábbi 1% helyett **10% HP alatt dupla sebzés**.
- Dühöngő és Goblin: az elfogadott alapértékek, fejlesztések és Goblin össztűz megmaradnak. A Halálmegvetés rövid szövege a konkrét három másodperces utolsó harcot írja le.

## Warglovas

- L4/A: dupla lándzsadobás-sebzés.
- L4/B: dupla közelharci sebzés, felezett dobási hatótáv.
- Hosszú lándzsák: **+10 / 15 / 20%** közelharci és dobási hatótáv.
- Falkaszellem: közeli Warglovasonként **+3% mozgási és támadási sebesség**, valódi 8 m körben.
- Ragadozóugrás: dobás után a célpontra ugrik, és egy ingyenes közelharci támadást végez. Az ingyenütés saját közelharci animációval és tényleges találati időponttal működik, nem lépteti a dobásszámlálót.
- Biztos zsákmány: dobás után az első közelharci támadás **+100 százalékpont kritikus esélyt** kap, az ugrás utáni ingyenütésre is.
- Véres ösztön: **+50 százalékpont kritikus esély és +50% kritikus sebzés**, halmozható. A meglévő kritikus rendszer megmarad: minden teljes 100% esély egy garantált kritikus fokozat, a maradék a következő fokozat esélye.
- Lándzsamesterek: legfeljebb három felvétel, **minden 3. → minden 2. → minden támadás dobás**. Az első támadás mindig dobás marad.

## Sámán

- Vakító rontás: találatonként **25% esély 4 mp Vakításra**.
- Vakítás: **90% esély az alaptámadás elhibázására**. Nem kitérés: nem indít kitéréshez kötött képességet. Nem tilt gyógyítást, idézést vagy a már felrakott sebző hatásokat.
- Pajzsromboló villámok: a pajzsot **háromszoros sebzéssel** bontja; a pajzs elfogyásakor maradó alapütés nem kap háromszoros HP-sebzést.
- Láncvillám: az alaptámadás legfeljebb öt célpontot érint, **100 / 50 / 25 / 12,5 / 6,25% sebzéssel**. Az ugrások legfeljebb 10 m-esek. Az L4 két célpontja két láncot indít, de egy támadáson belül ugyanazt az egységet nem éri többször. A sikeres találatok átkoznak és használhatják a találati legendásokat.
- Elporlasztás: sikeres találatkor **1% azonnali megölési esély**, kizárólag egységre.
- Átokterjesztés: változatlan 10 m-es átvitel és 0,5 mp kábítás; a rövid szöveg is közli ezeket.
- A visszavont Warg- és hollóidézések, kapacitáslapok és Idézőmester nem kerülnek be.

## Faltörő kos

- Alapból **4 egységet szállít**, nincs szükség Trójai kos legendásra. A külön lap megszűnik.
- Tágasabb ostromgépek: **+2 / +3 / +4 szállítóhely**; kezdettől elérhető a kos termelőjével.
- L4/A: **háromszoros mozgás és egységsebzés**. Az épületsebzés változatlan.
- L4/B: **dupla HP és dupla teljes kapacitás**: `(4 + fejlesztések) × 2`.
- Mozgó lőállás: a bent ülő távolsági egységek saját sebzéssel, hatótávval és támadásközzel tüzelnek. Az utasok nem új, külön pályán álló testek, de továbbra is foglalnak sereghelyet és technikai férőhelyet.
- Rés a falon: a megütött torony nem ostromegységekkel szembeni sebzéscsökkentése **5 mp-re 90% → 75%**. Nem erősíti tovább az ostromegységek sebzését, nem terjed át a fővárosra.
- Élő ostrompajzs: **8 m-en belül a szövetségesekre érkező sebzés felét átveszi**. A korábbi +100% HP/−50% sebzés járulék megszűnik.
- A kos gyalogosokat és mágikus gyalogosokat is szállíthat. Toronynál vagy pusztulásakor kiszállnak. A kilőtt lövedékek a normál halott lövész szabályával működnek.

## Troll

- Alap másodlagos sebzés **50%**, tehát **55** a 110 elsődleges mellett.
- L4/A: a Trolltenyészet megmarad.
- L4/B: a területi találatok is **100%-ot sebeznek**.
- Utolsó tombolás: **10% HP alatt háromszoros támadási sebesség**, a régi halálrobbanás helyett.
- Földrengető: legendásként minden harmadik normál ütés **háromszoros sugarú és 1 mp-re kábít**. A teljes másodlagos sebzést továbbra is az L4/B adja.
- Hajítógép: saját vagy ellenséges gyalogost hajít legfeljebb **30 méterre** a hátsó sorok felé. Becsapódás: **60 skálázódó sebzés, 3 m sugár, 1 mp kábítás**. Az eldobott saját egységre is hat. **10 mp CD**.
- Söprés: **75 fokos**, teljes sebzésű csapás, **3 m hátralökés**, **8 mp CD**.
- Elfogyasztás: **20 mp-enként** megeszik egy ellenséges egységet. Az áldozat maximális HP-ja tartósan növeli az adott Troll maximális HP-ját, és ugyanennyit gyógyít rajta. Felemeli az áldozatot a szájához, ahol az eltűnik. Az elfogyasztott testből nem keletkezik több feltámasztott egység.

A még meg nem adott részletek első megvalósítási értékei: Söprés 5,5 m hatótáv; Elfogyasztás közeli ellenséges egységekre hat; Hajítógép először ellenséges gyalogost választ, sajátból túlélőképes közelharcost. Hátsó célpont nélküli menetelés közben nem dobálja el a saját sereget. Ezek tesztelés után módosítható beállítások.

## Megjelenítés és közös adatok

- Új legendások és a hatótávfejlesztés ugyanabban a kártyakatalógusban szerepelnek a játékban és a lexikonban, megfelelő termelőszint-előfeltételekkel.
- A lapok meglévő ork festményekből kivágott illusztrációt és a meglévő fajkeretet használják; a patch nem cseréli le az elfogadott kártyakereteket.
- Új Vakítás-jelölő, villámok, ugrás és levegőbe dobott testek, Troll emelő/evő és söprő pózok.
- A multiplayer pillanatképek tükrözve is továbbítják a képességpózokat, repülést, ugrást, Vakítást és a kos utasainak lövedékeit.

## Ellenőrzés

- Produkciós build és a teljes, 101 fájlos automatikus tesztsor; a korábbi szabályértékeket ellenőrző tesztadatok az elfogadott változásokhoz igazítva.
- Célzott ork képességtesztek és 100–100 fős vegyes csata az új legendások kombinációival.
- Két valódi böngészőoldal között továbbított host–guest pillanatképek: emelés, repülés, ugrás, Vakítás, Földrengető, láncvillám és a kosból kilőtt lövedékek.
- A helyi valódi WebRTC-kapcsolatteszt ICE-jelöltek hiánya miatt kihagyta a hálózati kapcsolódást; ez nem helyettesíti a két gépes multiplayer-próbát.
