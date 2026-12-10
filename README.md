# Roadlords · V5.2.0

## V5.3 – Külön gazdaság, kisebb szintlépések

A hét épülethely katonai és támogató épületeké. A nyersanyagok külön fejleszthetők a bal alsó Főépület-panelen; a termelési hatás lineáris, az ár szintenként 8%-kal nő. A kezdő katonai választásokból a Mágus is elérhető, a különleges épületek ismét egyediek. A jelenlegi mód útja 1000 méter. [Szabályok és ellenőrzés](docs/economy-and-capital-5.3.md).


## V5.2.0 – Választások és olvashatóság

- Pecsét 15%-os eséllyel kínálatonként, legfeljebb egy, kizárólag megfelelő szabad épülethez. A lerakott pecsét végleges.
- 20% alap legendásesély. Öt sikertelen kínálat vagy három perc legendás nélkül a következő rendes kínálatban garanciát ad; a zárolt lap nem indítja újra a számlálót.
- Kártyánként széles, zöld fejlesztőgomb alul, nyíllal és árakkal. Rendezettebb főépület-kezelők és következetesen skálázott minitérkép.
- 50%-kal nagyobb egységek és úttornyok; javított város-HP felirat. A város belső elrendezése változatlan.

[Részletek](docs/picks-and-readability-5.2.md). Online szabályprotokoll: **7**.

## V5.1.0 – Gazdaság és csatatér

- A régi, tényleges építési árakhoz igazított fizetett termelési és képzési kapacitás; a támogatók kisebb szintlépései külön árazást kapnak.
- Négy kezdő épületválasztás, 10 újrapörgetés, 5 kitiltás; épület is kitiltható. 10% alap legendásesély, legendás dobáskor fele-fele eséllyel épület vagy fejlesztés.
- A felső csataegyenes helyett bal alsó minitérkép. Nincs városrögzítés, bontógomb vagy apró főépület-gomb. Teljes útszélességű, térképi épületgrafikákból összeállított város.
- A város előtti két külön torony megszűnt: a főváros két helyről lő, egy HP-ja van. Visszaállított egységlépték.
- Az AI gazdasági beruházásra is félretesz: a kiképzés nem fogyasztja el az erre szánt nyersanyagot.

[Részletes változások és arányok](docs/slot-economy-and-layout-5.1.md) · [Vizuális referenciák](docs/ui-references-5.1.md). Online szabályprotokoll: **6**.

## V5.0.0 – Hét épülethely, mindhárom néppel

- A gyors játék, kampány, többjátékos és AI–AI ugyanazt az új rendszert használja. Hét átrendezhető épülethely, külön fejleszthető főépület.
- Ingyenes épületválasztás, azonnali elhelyezés; duplikált lapból +1 szint. Nyersanyagos szintezés, összevonás, épületenként egy pecsét.
- Ork és élőhalott épületkészlet, szomszédsági támogatók. Nincs élőhalott épületfenntartás vagy Lélekhorgony. A Sötét Őrtorony növekvő sebzésű sugarakkal működik.
- Közös kártyaadatok a választásokban, lexikonban, pakliban és kampányban. A régi katonai L4-ágak pecsétek, a támogatóké megszűntek.
- Közös, külön-külön futó AI, amely az aktuális gazdaságot, befektetéseket és szomszédságokat értékeli.
- Javított hover, látható árak, termelési akadályok, egységoldal és pecsétjelölés. Saját pakli bal alul, ellenfél paklija jobb felül.

[Részletek, induló balansz és ellenőrzés](docs/new-rules-5.0.md). Az online szabályprotokoll **5**; a régi emberi teszt nem külön játékmód többé.

## V4.99.4 – A pálya és a kezelősáv arányai

- A hét helyes teszt városa a harctér magasságához igazodik; a 300 képpontos felső korlát megszűnt. A város és az út ugyanazokat a függőleges határokat használja.
- 30%-kal nagyobb egységmegjelenítés, közös méretezéssel a lövedékekhez, képességhatásokhoz és életerőcsíkokhoz. A városméret már nem fogja vissza a tornyokat 4K-ban.
- Nagyobb, közvetlenül egymás mellett álló épületlapok. Az alsó sáv mérete a kártyák tényleges szélességéből következik.
- Keskenyebb, fix sormagasságú bal alsó vezérlőblokk; jól olvasható városi és torony-HP.

A frakciók közös balance-a az ork és élőhalott épületkészlet véglegesítése után következik. [Részletek](docs/seven-slot-human-test-4.99.md).

## V4.99.3 – Kompakt kezelősáv és vegyes választások

- A sereg, helyőrség, termelés, raktár és vár sorában közvetlenül ott van a kis fejlesztőnyíl és a mindig látható, tömör nyersanyagár.
- Az épületlap fejlesztése a bal felső sarokba került; nincs külön költségdoboz a lap alatt. A pecsétek kontrasztos, névvel ellátott jelölést kapnak.
- A katonai lap átfordítható az egység portréjára és aktuális statjaira; a fejlesztés, ár és pecsét ezen az oldalon is megmarad.
- Középre rendezett választások; feliratos újrapörgetés, kitiltás, kihagyás és laponkénti zárolás.
- Vegyes kínálat, legfeljebb két épülettel. Az azonos épületlap a meglévő példányra kattintva ingyen +1 szintet ad, vagy üres helyen külön épület lehet belőle.
- A teljes kezelőfelület és a csataáttekintő együtt skálázódik nagy felbontáson, a kattintási területekkel együtt.

[Részletek](docs/seven-slot-human-test-4.99.md). A teszt saját online protokollja **4**.

## V4.99.2 – Olvashatóbb hét helyes teszt

- Fix kezdő Favágó, Kővágó, Farm és Raktár; nincs kezdő Kaszárnya vagy négy nyitó épületválasztás.
- Nagyobb számok és színes fejlesztőikonok, mellettük állandó költségbuborékok. A Főépület termelése egy közös gombbal fejleszthető.
- A teljes keretes épületlapokon tömör, nagy hatásmutatók; a részletes leírás rámutatással vagy kattintással érhető el.
- A választások közvetlenül az épületsáv fölött jelennek meg, háttérelmosás nélkül. Kevesebb üres terepsáv, szélesebb csatatér.
- Egyértelműbb Gyakorlótér-leírás; a zenei elhalkulás nem állíthat érvénytelen hangerőt.

[Részletek](docs/seven-slot-human-test-4.99.md). A teszt saját online protokollja **3**.

## V4.99.1 – Közös kártyák és azonnali lerakás

- A hét helyes teszt a lexikon jelenlegi kereteit, illusztrációit és kártyaszöveg-megjelenítését használja a választásokban, az épületsávban és a pakliban.
- Üres kezdősáv, négy kezdő épületválasztás. A pick ingyen adja az épületet; csak a szintezés fizetős.
- Épületválasztás után rögtön helyet, pecsétnél rögtön célpontot választasz. Nincs külön épület- és pecsétkészlet.
- Letisztított Főépület-panel; a Takarékos építkezés az épület- és főépület-fejlesztést olcsósítja.
- Az új rendszerben értelmüket vesztő méret-, szintkorlát- és egyediségfeloldó lapok kimaradnak a teszt kínálatából.

[Részletek](docs/seven-slot-human-test-4.99.md). A teszt saját online protokollja **2**; a normál játéké változatlan.

## V4.99.0 – Hét épülethelyes emberi tesztmód

- **Tesztek → Hét épülethely · Emberi teszt**: külön kipróbálható mód, gyakorló ellenféllel és ember–ember szobákkal.
- Külön Főépület, hét átrendezhető épülethely, nyersanyagból vásárolt szintek és befektetési érték szerinti összevonás.
- Szomszédsági támogatók, termelőnkénti pecsétek, közös kártyakínálat és egy megtartható lap.
- Bal alsó fővárospanel és kapugombok; felső csataáttekintő; a meglévő emberi harc és grafikák.
- A gyors játék és a kampány továbbra is a korábbi szabályokkal fut.

[Részletek és ideiglenes balanszértékek](docs/seven-slot-human-test-4.99.md). A normál multiplayer szabályverziója **46**; a teszt külön protokollt használ.

## V4.98.0 – Élőhalott egységek és képzési balance

- Minden nép nem egyedi egységeinek dupla képzési ára, lassabb és egész másodperces alapideje.
- Csontváz közelharci ellenállás és végleges Átok; Szellem alap átjárás, teleport és láthatatlanság.
- Zombi Hullabontás: 2 Csontváz; Fertőző hulla: +2 / +3 / +4 méregpont.
- Nekromanta véletlenszerű idézései és ölés utáni feltámasztásai; Vámpír Hipnózis és Harapás.
- Lich 3 másodperces kapcsolás, új L4 képességek, sugárhoz kötött Átok és halálrobbanás; Örök éhség legendásként.

[Részletes patchjegyzet](docs/undead-unit-update-4.98.md). Multiplayer szabályverzió: **46**.

## V4.97.0 – Ork egységek és új képességek

- Warglovas közelharci L4 ág, falkalegendás, ugrás, kritikus kombinációk és háromlépcsős lándzsadobás.
- Sámán Láncvillám, Vakítás, pajzsrombolás és Elporlasztás.
- A kos alapból szállít; új L4 ágak, mozgó lőállás és toronyvédelmet gyengítő találatok.
- Troll Hajítógép, Söprés, Elfogyasztás, új területsebzés és legendássá alakított Földrengető.
- Közös kártyakatalógus, AI-hatásleírások, képességanimációk és multiplayer-továbbítás.

[Részletes patchjegyzet](docs/orc-unit-update-4.97.md). Multiplayer szabályverzió: **45**.

## V4.96.0 – Emberi egységek és új varázslatok

- Lándzsás pajzsátütés és megerősített pajzs; javított ingyenes támadás és másodlagos döfés.
- Íjász távolságtartás, valódi háromnyilas sorozat, új legendások és Mágussal közös tüzes nyilak.
- Lovag áttörő roham, gyalogosokat ellökő támadás és visszafogottabb mozgási bónuszok.
- Területsebző Katapult, változatos Kőzápor és dupla lövedékszám.
- Mágus Lángszóró, Tűzaura és egységes Égés-fejlesztések; Szent robbanás és gyorsabb Pap-gyógyítás.
- Olvasható állapotpanelek a lexikonban, közös kártyakatalógus és multiplayer-effektek.

[Részletes patchjegyzet](docs/human-unit-update-4.96.md). Multiplayer szabályverzió: **44**.

## V4.95.0 – Kardos és Halálőrség

- Új elit és kétkardos Kaszárnya-ág, Összehangolt csapások legendás és rövid Kivégzés-szöveg.
- Nekromanta Halálőrség: közeli szövetségesek helyben feltámasztása, egységes holttestkezeléssel.
- Egész m/s alapmozgás, rendezett ritkasági százalékok és teljes magasságú, névsávos építőmenü.

[Részletes patchjegyzet](docs/patch-4.95.md). Multiplayer szabályverzió: **43**.

## V4.94.0 – Fajok és fejlesztések

- Átfedő épületek és lapok törlése, új ork Búcsúcsapás, átdolgozott Sámán és Pap.
- Újra használható Portál 15 másodperces várakozással, tiszta élőhalott alapfenntartások és javított idézési bónuszok.
- Egyszerűbb L4 jelölések; a kampánymentések követik a törléseket és összevonásokat.
- A három faji keretterv külön látványtervként készült, a játékban még a meglévő keretek vannak.

[Részletes patchjegyzet](docs/patch-4.94.md) · [Egységek fejlesztésszámai](docs/unit-upgrades-4.94.md). Multiplayer szabályverzió: **42**.

## V4.88.0 – Állandó építősáv és élőhalott nyersanyagsáv

- Az építősáv alapból nyitva van, külön helyet kap a város mellett, és építés közben is látható marad. A gombjával elrejthető; ilyenkor a térkép visszakapja a helyét.
- Élőhalott játékosnál csak a Lélek látszik a felső nyersanyagsávban. Emberre vagy orkra váltva a három nyersanyag visszatér.


## V4.87.0 – Toronyvédelem és emberi fejlesztések

- Az úttornyok és kaputornyok hatótávja 50 méter; a nem ostromegységek sebzéséből 90%-ot kivédenek. Az ostromegységek és a főváros sebzésszabályai változatlanok; az AI is az új toronyvédelmet számolja.
- Gyorsított gyártás: +5 / +7,5 / +10%, legfeljebb +50%. Takarékos építkezés és kiképzés: 10 / 15 / 20% kedvezmény, legfeljebb 50%. A kiképzési kedvezmények továbbra is egymás után, szorzással érvényesülnek.
- Kapufegyelem: +10 / +15 / +20 helyőrségi férőhely. Szívós lándzsások: a kedvező sebzéscsökkentés zöld a kártyán és a lexikonban is.
- Visszafogott talajminta az emberi városban, sötétebb élőhalott udvar, olvasható építési mezőkkel.

Multiplayer szabályverzió: **34**.


## V4.86.0 – AI-buildválasztás, Gyülekezőtér és mozgásjavítás

- Az AI egységértékelése figyel a hatótávra, fedezetre, tömörülésekre és az ellenfél seregtípusaira. A ténylegesen választott termelő iránya az első építés után is megmarad; nincs általános lovag-/lándzsáspreferencia.
- Egy hiányzó szerepet egy megfelelő támogató vonallal egészít ki. A még zárolt termelők feloldását és a hasznos kiegészítő termelők szintlépését külön is értékeli.
- Érthetőbb Gyülekezőtér-kártya, lexikon és vezérlés. Megtelt harctér mellett sem vesznek el a kivonulásra váró újoncok.
- Mind a 21 modell átvizsgálva: a vállak a törzskép csatlakozási pontjait követik, rendezettebb kartartások és fegyvermozdulatok, nyúlás nélküli végtagok. Goblin, Dühöngő és Troll: javított lépés; a lovasok túloldali lábát takarja a hátas.

[Részletek és ellenőrzések](docs/ai-composition-and-animation-4.86.md). Multiplayer szabályverzió: **33**.

## V4.85.0 – Nagy csaták és finomabb ritkasági skálázás

- Gyakori / ritka / epikus: **1× / 1,5× / 2×**. Egy +10%-os lap változatai +10 / +15 / +20%-ot adnak; a pakli, lexikon és multiplayer is ezt használja.
- Kevesebb fölösleges célpontkeresés, helyőrségi statisztikaszámítás és portál-előnézet. A taktikai kapcsolóellenőrzés nem tervez újra teljes buildeket.
- A játékciklus terhelés alatt átadja a vezérlést a felületnek a rögzített harci lépések között. Ha a gép nem bírja a kért gyorsítást, lassabban halad a játékóra.
- Fejlesztői mérés és célzott regressziós tesztek nagy seregre, portálokra, célzásra és ritkasági értékekre.

[Részletek és mérési példa](docs/late-battle-and-rarities-4.85.md). Multiplayer szabályverzió: **32**.


## V4.84.0 – Gyorsabb csatakép és gazdasági visszakapaszkodás

- A közel azonos értékű AI-tervek és választások meccsenként eltérő sorrendet kaphatnak; az egyszer kiválasztott irány továbbra is követhető marad.
- Hátrányban az AI a ténylegesen várható védelmi időt is figyelembe veszi. Termelőkre és gazdasági helyfelszabadításra is félretesz, ha van ideje finanszírozni a visszakapaszkodást.
- Ritkább költséges AI-kapcsolóértékelés, újrahasznált háttérkép és az átlátszó figuramargók kihagyása a csatakép másolásából. Minden látható egység megmarad.
- A baráti menetoszlopok erősebben, folyamatosan terülnek szét a szabad helyre, egymás útjának blokkolása nélkül.
- Rövidebb, lejjebb helyezett csataáttekintő, szélére helyezett sereg- és helyőrségértékek. A kapuk rajza 90°-kal fordult; az ajtók függőlegesen nyílnak.

[Részletek és mérések](docs/ai-recovery-and-performance-4.84.md). Multiplayer szabályverzió: **31**.

## V4.83.0 – Egységfinomítás és hosszabb építkezési szakasz

- Lovag: 24 sebzés. Csontváz Íjász: 4 sebzés, változatlan 26 méteres hatótáv.
- A Warglovas az első és minden negyedik támadásával lándzsát dob; a Lándzsamesterek legendással minden támadása dobás.
- A Nekromanta 20 másodpercenként idéz; a Gyorsított rítus legendással 10 másodpercenként. Mindkét új lap saját képet kapott, és a megfelelő L4 termelőhöz kötött.
- A kapu mozgó ajtói a várfallal azonos méretezést használnak.
- Az épületválasztások 50%-os alap esélye a 12. percig tart; utána 25%. A többi esély és a 20. ajánlat legendás garanciája változatlan.

[Részletek](docs/unit-update-4.83.md). Multiplayer szabályverzió: **30**.

## V4.82.0 – Erősebb ritkaságok és összesített pakli

- A szokásos normál fejlesztések 1× / 2× / 4× erősséggel érkeznek. Több gyakori változat és bővebb kezdő választék; a célzott lapok szintkövetelményei és a meglévő maximumok megmaradnak.
- Fixen halmozódó Vérivás és Vérző sebek. Csak epikus életlopásos lapok; két halmozható Lich-epikus és nagyobb Zombi-méregkitörést adó epikus, saját grafikákkal.
- A pakliban egy fejlesztés egy lap: összesített hatás, felvételszám és ritkaságonkénti bontás, mindkét játékosnál.
- Meccsből kilépve közvetlenül a főmenü jelenik meg az indítóképernyő helyett.

[Részletes értékek](docs/upgrade-patch-4.82.md). Multiplayer szabályverzió: **29**.

## V4.81.1 – Kiszámítható grafikai tesztváros

- A teljes várost bemutató grafikai teszt minden épületet rögzített sorrendben, szabályos helyre rak le, az AI részben véletlenszerű helykeresője helyett. A lerakott és ténylegesen megrajzolt épülettípusokat is összeveti, hiba esetén pontos diagnózist ad.

## V4.81.0 – Élőhalott városgrafikák

- Mind a 18 aktív élőhalott épület új, rajzolt városi képet kapott, a Nekropolisszal együtt. Eltérő sziluettek, csontszínű kő, visszafogott lila és zöld részletek.
- A hosszúkás épületeknek két, a Holtak kertjének négy külön megrajzolt nézete van: összesen 25 élőhalott nézet. Ugyanaz a kép jelenik meg az építési előnézetben és a lerakott épületen.
- Az élőhalottak is a közös, függőleges épületnézeteket használják egyjátékosban, AI–AI tesztben és multiplayerben. A készlet a fajválasztáskor előtöltődik.
- A közzétételt megakasztó régi teszt most a tényleges, két- és négyirányú elhelyezést ellenőrzi. Frakcióváltáskor a város képe is biztosan frissül, azonos épületelrendezés esetén is.

[Részletek](docs/undead-city-4.81.md). Multiplayer szabályverzió: **28**.

## V4.80.0 – Külön épületnézetek és ork városgrafikák

- A szimmetrikus helyfoglalású épületek nem forgathatók. A téglalapoknak két, az L alakúaknak négy érdemi irányuk van; a felesleges 180/270 fokos változatok megszűntek.
- Az emberi és ork épületek forgatáskor külön megrajzolt nézetet váltanak, a rajz végig függőlegesen áll. Az építési előnézet ugyanezt a nézetet használja.
- Mind a 18 jelenlegi ork épület új, önálló városi grafikát kapott, főépülettel és raktárral együtt. Az embereknél 36, az orkoknál 26 használható nézet van.
- Az emberi város erősen mintázott kőburkolatát visszafogott, világos földes alap váltja fel.

[Részletek](docs/building-views-and-orc-city-4.80.md). Multiplayer szabályverzió: **28**.

## V4.79.0 – Két védőtorony és új emberi városképek

- Városonként két különálló, támadható végső védőtorony áll a korábbi helyen. A kapu melletti tornyok kizárólag a várfal rajzának részei, saját HP és célpont nélkül.
- A választható játéksebességek: 1×, 2× és 3×. Multiplayerben a gyorsításhoz továbbra is kell az ellenfél beleegyezése.
- Mind a 23 aktív emberi épület új, egyszerűbb, rajzolt térképi grafikát kapott, a főépülettel együtt. A forgatás, helyfoglalás és építési előnézet megmaradt. Az atlaszablakok pontosan levágják a szomszédos rajzokat.

[Részletek](docs/human-city-and-defense-4.79.md). Multiplayer szabályverzió: **27**.

## V4.78.0 – Városvédelem és nagyobb csataáttekintő

- Új, színes ház–kalapács és kártyapakli ikonok. Hat új, rajzolt tereptárgy egységes, átlátszó hátterű képpel és belső margóval illeszkedik az építési mezőkre.
- Mindkét város előtt egy külön előtorony áll a korábbi kaputornyok helyén. A két, falba épített vártorony és a várfal grafikája megmaradt.
- A főváros teljes, útra néző oldala támadható. A támadók a saját vonalukban maradnak; lövéseik és ütéseik oda érkeznek.
- Nagyobb portrék, darabszámok, torony- és fővárosjelölők, HP-csíkok és sereg-/helyőrségértékek az alsó, továbbra is doboz nélküli csataáttekintőn.

[Részletek](docs/city-frontage-4.78.md). Multiplayer szabályverzió: **26**.

## V4.77.1 – Betöltés és olvasható építési mezők

- Sötét nyitóképernyő: Roadlords felirat, tényleges betöltést követő csík, majd kattintásra megjelenő főmenü. A cím mögötti halvány díszítés megszűnt.
- A három nép aktív kártyaképei már induláskor betöltődnek, közös képtárból. A lexikon megnyitása és a fülek váltása nem indít új kártyakép-letöltést.
- Visszatértek a korábbi terepikonok. A város 10×10-es építési mezői kontrasztosabb szegélyt kapnak a mintázott talaj fölött.

[Részletek](docs/loading-and-boundaries-4.77.1.md). Játékszabályok változatlanok, multiplayer szabályverzió: **25**.

## V4.71.0 – Mágus és multiplayer romeltakarítás

- Mágus: 90 HP, 18 sebzés, 2 mp támadásköz, 24 m hatótáv és 4 m területi sugár. Képzési ára és ideje változatlan. A másodlagos találatok továbbra is 45%-ot sebeznek; a meglévő fejlesztések az új alapértékekből számolnak.
- A sikeres vendégoldali terepbontás azonnal elküldi a fizetett módosítást. A már úton lévő korábbi állapotcsomag így nem állítja vissza a romot és a korábbi készletet. Az ismételt/régebbi vendégparancsok nem írhatják felül az újabb állapotot.
- Mindhárom nép rom-, ősirom-, erdő- és kőlelőhely-bontása ellenőrzött; az ősi rom egyszer ad választást. Sikertelen fizetés nem küld módosítást. A host saját bontása is azonnali állapotküldést indít.
- [A 21 egység áttekintése és a további javaslatok](docs/unit-review-4.71.md). A többi egység értékei változatlanok.

Multiplayer szabályverzió: **21**. Mindkét játékos frissítsen a meccs előtt.

## V4.70.0 – Új alapnézet és AI-területfelszabadítás

Az oldalsó építési kártyák, az alsó csatavonal és a nagy felső kapugombok már az alapjátékban, multiplayerben és AI–AI nézetben is működnek. Alapból 1,5× nagyítás; a bal alsó választóban a teljes város is megjeleníthető. A **Beállítások → Játéknézet** alatt visszakapcsolható a régi alsó építési sáv. A választást a böngésző megjegyzi. A Tesztek között csak AI–AI marad. A sereg és helyőrség fix sorokban, állandó típushelyeken és görgetősáv nélkül látszik. A más népektől szerzett egységeket a + jel mutatja külön.

- A közös AI rommal, ősi rommal, erdővel és kőlelőhellyel is tervezhet fizetett helyfelszabadítást. A többmezős épületek teljes helyét végig felszabadítja, majd befejezi az eredetileg tervezett építést.
- A 120 másodperces beruházási előrejelzésben szerepel a bontás ára, ideje, az elvesző termelési bónusz és a szükséges raktárkapacitás. Az előrejelzés nem oszt ki ősirom-jutalmakat.
- Az AI előnyben részesíti a haszontalan tereptárgy eltávolítását a működő erdő-/kőbónusz elvesztése helyett. Nem rontja tovább a gazdaságát egy szükséges termelési bónusz elbontásával.
- Az ősi rom területigényét a még blokkolt mezőkkel együtt értékeli, és szükség esetén raktárat épít a feltárás finanszírozásához.

A játékszabályok és a bontási árak változatlanok; multiplayer szabályverzió: 20. A régi elrendezést ellenőrző regressziók explicit `?layout=classic` nézetben futnak; külön böngészőpróba ellenőrzi az új alapnézetet egyjátékosban, AI–AI módban és multiplayer pillanatképekkel.

## V4.68.0 – Egyszerű állapotjelzések és élőhalott kezdő commonok

- Mérgezett egység: zöld testszínezés; a HP-csík jobb oldali zöld szakasza a jelenlegi méreg hátralévő HP-sebzését jelzi. A fogyó stackekkel és a méregszorzóval számol; a méreg továbbra is meghagy 1 HP-t. A gyorsabb aktiválódás az időzítést változtatja.
- Vérzés: rövid piros sebzésfelvillanás. Égés: rövid narancs felvillanás. Átok: lila körvonal. Lassítás: kék lefelé mutató nyíl. Kábítás: sárga csillag. Elit: arany rangjelvény. A pajzs marad a HP fölötti kék csíkon.
- Síri menet (+10% mozgás a saját térfélen), Lélekpáncél (8% Max HP pajzs megjelenéskor), Lélekörökség (saját harci halálkor a legközelebbi élőhalott 5% Max HP-t gyógyul) és Holtak ostroma (+10% torony- és fővárossebzés) katonai termelő nélkül is választható. Mind halmozható.
- Új legendás nincs. A harci értékek változatlanok; a vendég a host méreg-előrejelzését és sebzésfelvillanásait kapja. Multiplayer szabályverzió: 20.

## V4.67.0 – Becsapódó toronylövések és feltételes lapértékelés

- A tornyok és a Toronyőrség nyilai a harci óra szerinti becsapódáskor sebeznek; a vendég ugyanazokat a repülő nyilakat látja. A kilőtt nyíl a torony pusztulása után is célba érhet.
- A meglévő Vérszomjas vadászat külön belső azonosítót kapott a Vadászháztól, így a kártya és a lexikon nem élelemtermelést ír. Lándzsazápor: lándzsával szerzett ölésből folytatódó sorozat; a legendás közelharci ölésből is indít dobást. Egy ölés egyszer indít extra dobást.
- Az AI tényleges Vérzés-, Méreg-, Átok- és életlopásforrásokat vizsgál a hozzájuk kötött lapoknál. A csupán feloldott lehetőségek kisebb jövőbeli értéket kapnak. A Warg két meglévő útjának közös és eltérő előnyét külön értékeli.
- Új legendás nem került be. A toronysebzés, lövésköz és hatótáv változatlan. Multiplayer szabályverzió: 19.

Részletek: [a három javítás](docs/combat-repairs-4.67.md).

## V4.66.1 – Kétszeres toronyhatótáv

- Úttornyok: 16,5 → 33 m; a két vártorony külön-külön 19 → 38 m hatótávot kapott.
- A kijelölési sáv, az adatlap és a tényleges célzás ugyanazt az értéket használja; a meglévő hatótávbónuszok az új alapra hatnak.
- Sebzés és lövésköz változatlan: úttorony 96 / 1 mp, vártorony 120 / 0,85 mp. Az élőhalott Sötét Őrtorony továbbra is a saját térfélen működik.
- A multiplayer szabályverzió 18.

## V4.66.0 – Letisztult állapotok és egységbalance

- Hat negatív állapot; egységes Átok: +25% kapott és −25% kiosztott sebzés. A képességek ideiglenes bónuszai megmaradnak, külön pozitív állapotjelzők nélkül.
- Kettős átok két célpontot támad; Felerősített átkok kétszeres büntetést ad. A Sötét Őrtorony célpontonként 1 sebzés/mp-ről indul, másodpercenként +1-gyel erősödik; L1–L4: 1–4 célpont.
- Kék pajzscsík a piros HP fölött. Trollregeneráció Max HP alapján; Trolltenyészet 2 hely; Goblin íjászok és az elfogadott egységértékek frissítve.
- Romlott keltető és a megszüntetett állapotokra épülő lapok kikerültek. A multiplayer szabályverzió 17.

Pontos értékek és működés: [patchjegyzet](docs/status-refinement-4.66.md).

## V4.65.0 – Közös beruházási terv és taktikai épülethasználat

- A gazdasági igény a következő konkrét beruházások és képzés teljes nyersanyagköltségéből készül. A rövid előrejelzés fizetett, szabályos építési lépéseket, megtakarítást és köztes termelőket hasonlít össze.
- A hadsereg fő egységtípust és indokolt kiegészítő szerepeket kap. Egy új egységtípus feloldása önmagában nem jár keverési bónusszal; a további gyártósorhoz szükséges utánpótlási ütemet is vizsgálja.
- A portált védhető hátbatámadásra, seregszétválasztási lehetőségre vagy érdemi menetidő-megtakarításra, rövid időszakokra használja. Veszély, üres kivonulás és finanszírozási hiány leállítja.
- A Haditanács módja, az ork összevont kapacitás és az L4 Hajcsártábor beállítása is értékelhető döntés. A már elkezdett képzési ciklus profilja nem változik.
- Az alig hasznos épület bontása önálló lehetőség lett, megfigyelési idővel és a meglévő biztonsági feltételekkel. Az átépítés az egységtervet is figyelembe veszi.
- Az emberek kezdő fája 90 → 110. A Lélekhasadék és az idézési mechanikája kikerült a játékból; a multiplayer szabályverzió 16.

Részletek és ellenőrzés: [AI beruházási tervező](docs/ai-investment-4.65.md).

## V4.64.0 – Átépítő AI

- A zsúfolt városban minden épületszerepnél keres megtérülő cserét: gazdaság, katonai termelés, támogatás, tárolás és kapacitás.
- Több régi épület helyére is tervezhet egy új épületet; rosszul elhelyezett támogatót vagy termelőt kedvezőbb helyre építhet újra.
- A teljes város bevételét, fogyasztását, katonai utánpótlását, tartalékait és támogatási kapcsolatait hasonlítja össze. A tartósan elvesző túltermelés kevesebbet ér, a hasznos piaci átváltás és Lélek-felhalmozás megmarad értéknek.
- Előre finanszírozott, újraellenőrzött tervet hajt végre; közvetlen veszélynél nem bont. Várakozás és rövid típusmemória fékezi a visszaépítési köröket.
- A keresés külön modulokban, korlátozott időközönként működik, mindhárom népnél ugyanazzal a szabályrendszerrel.

Működés, ellenőrzés és korlátok: [átépítési audit](docs/ai-redevelopment-4.64.md).

## V4.63.1 – Termelőhelyek javítása

- A munkatábor a tényleges fa- és kőtermelés alapján keres helyet, mindkét terepbónusszal és forgatással számolva.
- Az emberi termelők az összeadódó lelőhelybónuszokat és a helyi termeléstámogatást is értékelik.
- A helykeresés gyorsítótára terep-, fejlesztés- és stratégiai változás után frissül.
- Biztonságos nyitásnál többet fektet a termelőháttérbe; a teli kezdőkészlet nem helyettesíti a tartós bevételt.
- A kis bevételi hiány sem állíthatja le egyszerre a további termelő- és katonai építkezést.

Ellenőrzés: [termelőelhelyezési audit](docs/ai-placement-4.63.1.md).

## V4.63.0 – Kombinációk köré épülő AI

- A legendás és L4 célok körül több lehetséges tervet értékel; a megszerzett lapokhoz és a tényleges termeléshez igazodva választ.
- Több lépést tekint előre, valódi költséggel, helyfoglalással és bizonytalan lapmegszerzéssel. A tárolás és a termelőháttér szükséges köztes beruházás lehet.
- A terv összekapcsolja a lapválasztást, az építést, a támogatókat és a hullám időzítését. Közvetlen veszély felülírja a kivárást.
- A korlátozott keresés és a gyorsítótárazás mindhárom népnél ugyanazt a közös AI-t szolgálja.

Részletek, ellenőrzések és a tervezés határai: [AI-tervező](docs/ai-planning-4.63.md).

## V4.62.1 – Sereglimit és gazdasági nyitás

- A tényleges úti sereglimit legfeljebb 750. A külön, idézetteket és utasokat is számoló 750-es egységplafon és az egységek eltérő helyfoglalása továbbra is érvényes.
- A Lakóház és Kripta a plafonnál nem építhető tovább; az építési sáv MAX jelzést mutat. A valódi helyőrségi mellékhatást adó épület továbbra is használható erre a célra.
- Fejlesztés után a teljesen fölösleges kapacitásépületeken piros X jelenik meg. A korábbi épületek kapják előbb a rendelkezésre álló keretet; bontás után a jelölés újraszámolódik. A meglévő egységeket a korlát nem törli.
- Az AI a valódi kivonulási igényre épít kapacitást, teli pályasereg mellett nem erőltet új házakat. Zsúfolt, biztonságos városban felszabadítja a fölöslegessé vált kapacitásépületek helyét.
- A korai gazdaság értékelését nem nyomja le a kezdőkészlet, amíg az adott nyersanyag termelőháttere hiányzik. Az L2 főépületből származó bevétel nem helyettesíti automatikusan az első Favágót.

A közös szabály a [kapacitásmodulban](src/economy/army-capacity.js) található; ugyanazt használja a vásárlás, a kirajzolás és az AI. A multiplayer szabályverzió 15: eltérő, korábbi klienssel nem indítható közös meccs.

## V4.62.0 – Helyzetfelismerő AI

- A veszélyt a tényleges útpálya, térfélhatár, életben maradt tornyok, érkező támadók és otthoni védők alapján értékeli. Nem számolja védelemnek az ellenséges sereg mellett már elvonult saját támadóerőt.
- A portált lekapcsolja, ha mögötte védtelen támadás alakul ki; az utánpótlás a kapunál jelenik meg. Üres kivonulásra és teli sereg mellett nem fizet fenntartást. A kapcsolás a valós módosított költséggel és visszakapcsolási várakozással működik.
- A kezdő gazdaság a következő építkezést és a várható képzési fogyasztást is finanszírozza. Közvetlen veszély esetén a kis tartalékot is kiküldi, és előrébb veszi a védelmi termelést.
- A raktár nem kötelező: konkrét beruházás kapacitásigénye vagy ténylegesen hasznos működési tartalék indokolhatja. A túltermelés önmagában nem eredményez korlátlan raktárépítést.
- A nem halmozódó támogatókhoz új, még nem megfelelően támogatott célpontot keres. Haszontalan támogatónak romot sem takarít.
- Az ősi rom nem fogyaszthatja el a gazdasági javítás keretét. A többmezős bontás összköltségét külön kezeli az egyszerre szükséges kapacitástól. Teli városban szükség esetén finanszírozott termelőhelyet szabadíthat fel fölösleges másolatok helyén.

Részletek és mérések: [AI-felülvizsgálat](docs/ai-review-4.62.md).

## V4.61.2 – Új egységgrafikák és városrögzítés

- A Tesztek menüben csak a teljes AI–AI meccs maradt, külön népválasztással. A mód ugyanazt a képzést, gazdaságot, pickeket, harcot és seregkorlátot használja, mint a normál játék.
- Indulás előtt betölti és dekódolja a kiválasztott népek új egységmodelljeit. Letöltési hibánál a menüben marad és újrapróbálható; régi modellekkel nem indul el.
- A saját város külön rögzíthető a felső sávban, az ellenfélváros gombja mellett. Mindkettő bekapcsolható; szűk ablakban a két nézet mérete igazodik, hogy közöttük út is maradjon. Az F a szabad útrészre központosít.
- A normál seregkapacitás mellett oldalanként 750 aktív egység a felső korlát. Az idézések és a szállított egységek is számítanak; az AI–AI módra is érvényes.
- A Pages publikálási lépés várakozási határa 20 perc, az előző kiadás közzétételének időtúllépése miatt.

## V4.61.1 – AI nézői mód javítása

- A bal AI városa követi az építkezést, fejlesztéseket és romeltakarítást; változatlan városnál nincs újrarajzolás.
- A bal AI választott lapjai a látható városából felugranak, majd megfordulva a szokásos bal alsó pakliba repülnek. A jobb AI animációja ettől függetlenül működik.
- Az alsó nézői gombsáv kikerült. A szünet és gyorsítás a felső sávban, a két pakli a normál helyén érhető el; a kamerabillentyűk továbbra is működnek.
- Az elgörgetett város választásai nem jelennek meg utólag.

## V4.61.0 – Közös AI és új pickritmus

- Egy közös építési és fejlesztésválasztási tervező mindhárom frakciónak. A régi ork és élőhalott építési sorrendek és külön pontozók kikerültek.
- A tervező a tényleges árakkal, fenntartással, képzéssel, hatásokkal és helyfoglalással számol. A városmásolaton végzett becslés a meglévő sereget és a lehetséges kombinációkat is figyelembe veszi.
- Gazdasági kezdés, fenntartható beruházások, támogatók működő elhelyezése, többmezős romeltakarítás végigvitele és célzott újrapörgetés.
- Az első 12 percben 50% épület/épületfejlesztés, 45% common, 5% legendás alap esély; utána 25% / 70% / 5%. A Bő választék legendás esélye továbbra is 10%.
- 19 legendás nélküli ajánlat után a 20. garantált legendás. A négy kezdő épületválasztás, az ősi rom közvetlen common jutalma és az újrapörgetés nem növeli a számlálót.
- A Tesztek alatt teljes AI–AI nézői mód indítható, külön választható bal és jobb oldali néppel. A két AI önállóan gazdálkodik és választ; szünet, gyorsítás, új meccs és főmenü elérhető.
- A Lélekpenge kikerült az épületek, kártyák és harci hatások közül.
- Nincs személyiség, döntési előzményfelület vagy automatikus meccsnapló. A mérőprogramok kizárólag fejlesztői ellenőrzések.

Részletek: [közös AI és ellenőrzés](docs/shared-ai-4.61.md).


## V4.60.0 – Paklik és kapuvezérlés

Bal alul 2×2 ikonos építési korongok (Q/W/E/R), alattuk a saját pakli; jobb felül az ellenfél paklija. Mindhárom faj saját hátlapot kapott. A saját választott lap átfordulva a pakliba repül, az ellenfél választása pedig csak látható városnál mutatkozik be, majd a felső pakliba zsugorodik. A kapu három gombja a felső sáv közepére került; játékosi alapállapot: automata.

## V4.59.0 – Élőhalott bővítés

Négy új legendás harci hatás, Sűrített lélekkutak, Lélekpenge, Sírhatárkő, Lélekhasadék és kapcsolható Túlvilági portál. A Lélekkút 2×2-es lett; az új emberi egységképek jobban megkülönböztetik a kardost, lándzsást, papot és mágust.

[Szabályok és kezdeti balanszértékek](docs/undead-convergence-4.59.md) · [Új élőhalott lapok](public/previews/undead-convergence-4.59.png) · [Megkülönböztethető emberi egységlapok](public/previews/human-unit-clarity-4.59.png). Multiplayerhez mindkét játékos frissítse az oldalt.

## V4.58.7 – Egységes emberi és ork egységillusztrációk

- Mind a hét emberi és hét ork egységlap ugyanazokat a festett illusztrációkat használja, amelyek a meglévő fejlesztéslapokon szerepelnek. A felszerelés, a karakterek és a képi világ így közvetlenül egyezik a többi kártyával.
- A fejlesztésképek a kártyák képmezőjét töltik ki. Az ork forrásképek saját kerete, címsávja és alsó szövegdoboza kimarad a kivágásból. Ugyanez az illusztráció jelenik meg az egységinformációs panelen is.
- A jelenlegi élőhalott egységképek és a csatatéri figurák megmaradtak. Új képfájl nem készült; a már használt kártyaképeket és képtáblákat használjuk újra.

[Emberi egységlapok](public/previews/human-unit-illustrations-4.58.7.png) · [Ork egységlapok](public/previews/orc-unit-illustrations-4.58.7.png) · [A három frakció összehasonlítása](public/previews/unit-card-comparison-4.58.7.png)

## V4.58.6 – Élőhalott legendások és emberi egységportrék

- Öt új élőhalott legendás lap, saját képekkel, előfeltételekkel és lexikonrészletekkel:
  - **Sírszigetek:** az ellenséges térfélen, harcban eleső Zombi 8 méter sugarú saját területet hagy hátra 6 másodpercre. Minden saját térfélhez kötött hatás működik rajta. Közeli foltok frissülnek; térben indexelt, korlátozott számú folt kezeli a nagy csatákat.
  - **Elsorvasztott alapok:** saját területen az ellenséges úttornyok 60 HP/mp sebzést kapnak. A várkapu két tornya és a főváros kimarad, több sziget nem többszörözi a sebzést. A Nekropolisz területi L4 ága a szigetek sugarát és a sorvasztást is duplázza.
  - **Repedő rothadás:** a Zombi egyszer, egy túlélt sebzés után 50% HP-ra vagy az alá esve kibocsátja rendes halálkori mérgét. Halálakor továbbra is mérgez; gyógyítás nem tölti újra.
  - **Holtak alkalmazkodása:** minden betaláló ellenséges távolsági támadás a megjelenéskori Max HP 1%-át adja az egység maximális és aktuális HP-jához. A pajzstalálat számít, kitérés, folyamatos méreg/égés és sugársebzés nem. A növekmény megmarad későbbi statfrissítésnél, új életben újrakezdődik.
  - **Heves méreg:** a saját mérgezés 0,5 másodpercenként sebez és veszít egy méregpontot. Ugyanannyi összsebzés, feleannyi idő alatt.
- Animált méregkitörés, textúrázott, csapatszínnel jelölt sírszigetek, sorvadó tornyokon repedések, HP-növekedéskor rövid zöld fény. A gazdagép számolja a sebzést; a vendég a tükrözött állapotot és effekteket kapja.
- Mind a hét emberi egység új, festett kártya- és lexikonportrét kapott. A Lándzsás pajzs nélküli; a Lovag nyeregben ül. Az egységinformációs panel is ugyanazt a portrét használja.
- Új képek: `public/art/human/units-atlas.png`, `public/art/undead/territory-legends-atlas.png`, `public/art/undead/fast-poison.png`. Az eredeti PNG-k megmaradnak; a böngészős, jó minőségű WebP-változatok együtt 1,91 MB-osak.
- Új harci, időzítési, megjelenítési és valós multiplayer-állapotküldési ellenőrzések. A kompatibilis multiplayer-szabályverzió: 11.

[Új emberi portrék](public/previews/human-unit-portraits-4.58.6.png) · [Új élőhalott lapok](public/previews/undead-territory-cards-4.58.6.png) · [Csatatéri effektek](public/previews/undead-territory-battle-4.58.6.png)

## V4.58.5 – Elsöprő roham és Várvédők

- Az Elsöprő roham 100 méterenként ad +25% sebzést a Lovag következő támadására, legfeljebb +200%-ig. Egységek és építmények ellen ugyanaz a távolság számít.
- A Várvédők leírása egyértelműsíti: a három úttorony szükséges, a két vártorony állapota külön számít, nem kapcsolja ki a hatást.
- A megváltozott harci szabály miatt a multiplayer frissített játékszabály-verziót kér mindkét játékostól.

## V4.58.4 – Emberi gyakori és legendás kártyaképek

- Mind a 28 aktív emberi gyakori és 56 legendás fejlesztés saját festett fantasy illusztrációt kapott. A 84 kép a kártya hatását jeleníti meg; az épületek meglévő képei megmaradtak.
- Az új emberi keretcsalád acélszínű gyakori és arany legendás változata a választóképernyőn, lexikonban és aktív fejlesztéseknél is ugyanazt a képet használja. Az egységkártyák kerete a gyakori lapokhoz igazodik, a meglévő portrékkal.
- Az eredeti képek helye: `public/art/human/cards/`. A böngésző a hat képtábla összesen 5,52 MB-os, jó minőségű WebP-változatát tölti; a 21,73 MB-os PNG-eredetik és az ellenőrzőösszegek megmaradnak. A kártyák ugyanazon képtábla külön nézeteit használják.
- Ellenőrzés: teljes 84-es képlefedettség, helyes kártya–kép párosítás, képdekódolás és képminőség, szövegillesztés, közös megjelenítés a valódi választásnál és aktív fejlesztéseknél, valamint a korábbi képbetöltési és kártyatesztek.

[Előnézet az új fejlesztésképekről](public/previews/human-upgrade-art-4.58.4.png).

## V4.58.3 – Új emberi épületkártyakeret

- Új, vékony acél–arany keret mind a 23 aktív emberi épülethez, a hozzájuk tartozó fejlesztés- és L4-kártyákon is.
- A leírás a keret saját, nagyobb alsó paneljére kerül; a külön barna fedőlap és a felesleges második képréteg eltűnt az emberi épületkártyákról.
- Közös illesztés a választóképernyőn, lexikonban, építési sávban és a nagyított előnézeten. Zöld gazdasági, vörös katonai és kék támogató betétek; a költség és területjelölés a képen marad.
- A helyi keret változatlan képpontokat őrző WebP-változata 1,48 MB, a korábbi 1,99 MB helyett. A régi, már nem hivatkozott webes keret kikerült.
- Ellenőrzés: szövegillesztés 800/1366/1920 szélességen; kártyaillesztés 1280×800, 1600×1000, 1920×1080 és 2840×2180 méreten; építési előnézet 75/100/150%-os felületmérettel; kezdeti képletöltés és képdekódolás.

[Képernyőkép az új keretről](public/previews/human-cards-4.58.3.png).

## V4.58.2 – AI-döntések és erősítésküldés

Az ork AI megtakarít a drágább termelőkre és a hasznos támogatókra; a seregarányokat és a Warglovasok prioritását a látható ellenséghez is igazítja. Az emberi és ork gazdasági cél figyeli a készleteket. Az élőhalottak támogatói korábban sorra kerülnek, a kútbontás és újraépítés eltérő küszöbei pedig többé nem indítanak gyors átépítési kört. Korábbi első támadás és külön frontvonali erősítésküldés segíti a folyamatos csatát.

[Pontos viselkedés, összehasonlító szimuláció és korlátok](docs/ai-strategy-4.58.2.md).

## V4.58.1 – AI-romeltakarítás

- Az élőhalott AI romeltakarítással is felszabadítja az új épületek és kutak helyét, mielőtt működő kutat bontana. Kevés Léleknél a teljes szükséges terület eltakarítására és az épületre tesz félre; körönként egy eltakarítást vagy építkezést végez.
- Mindhárom faj aktív AI-ja a tényleges eltakarítási árral számol az ősi romoknál. A feltárás megtartja a gazdasági tartalékot, nem előzi meg az indulást vagy a sürgős védekezést, és pontosan egy gyakori fejlesztést ad.
- A romeltakarítás terve az adott város tényleges épületméretét használja, beleértve a kisebb L4-es Trollvermet és a tömörített Kunyhókat.
- Új böngészős regressziós teszt ellenőrzi mindhárom fajt, az építkezés folytatását, a fizetést, a jutalmat és a multiplayerben letiltott AI-feltárást.

## V4.58.0 – Fajok, elitképzés és területhatár

A megbeszélt emberi, ork és élőhalott épületváltozások, az egységes elit állapot és a két csapatszínű területhatár bekerültek. Az új Nekropolisz két ága a saját térfelet erősíti, illetve dupla épületfenntartásért 50% elitképzést ad. Az önálló, minden egységkeletkezésre ható +20%-os elit legendással a termelők esélye 70%, az idézetteké és feltámasztottaké 20%. A Vámpír alap HP-ja 600.

[Pontos változások és ellenőrzés](docs/faction-redesign-4.58.md). A korábban nyitva hagyott balance-kérdések és az új aktív egységképességek külön folytatásra maradnak.

## V4.57.0 – Ablakkezelés, kártya-előnézet és bontókalapács

- Az épület- és toronyablakok tényleges méretük alapján férnek a képernyőre, átméretezés és felületméret-váltás után is. A hosszú tartalom belül görgethető; a húzható fejléc és a bezárógomb látható marad.
- A fejlécnél kezdett húzás megszakítás nélkül követi a mutatót. Az épületablakokat a felület frissítése megtartja, a tornyok automatikus igazítása pedig nem írja felül a kézzel választott helyet.
- Az építési sáv kártyái 1,5 másodperc folyamatos rámutatás után nagyítódnak ki. Az előnézet a kártyán tartott egér mellett megmarad, elhúzáskor vagy épületválasztáskor bezárul.
- Bal alul, az építési sáv fölött kapcsolható bontókalapács: saját épületre kattintva a meglévő bontási szabályok és 50%-os visszatérítés működnek. A főépület védett. Esc, jobb kattintás vagy épületválasztás leteszi a kalapácsot.
- Az időkorlátos egységek 55%-os fedettséggel látszanak. A tartós idézettek normál megjelenése és a harci értékek megmaradnak; a vendég a megjelenés jelzését a meglévő multiplayer csomagban kapja.

Célzott ellenőrzés: `node scripts/test.cjs tests/window-controls.cjs tests/build-card-deck.cjs`. A játékegyensúly-javaslatok továbbra is a külön felülvizsgálati dokumentumban maradnak.

## V4.56.0 – Egységtempó és célzott balance

A nem lovas egységek 25%-kal gyorsabbak; a két lovas sebessége megmarad. Minden egység képzési ideje és kerekített alapára további 25%-kal nő. A nekromanták 18,75 másodpercenként idéznek. A Goblin íjász legendás sebzés- és hatótávbónusza +20% lett, a mágus másodlagos területi találata 45%. A meglévő előnézetek, fogyasztási kijelzés és AI ugyanazokat az új adatokat használják.

[Pontos, egységenkénti változáslista és ellenőrzés](docs/army-balance-4.56.md). A város/út látványterv a kérés szerint külön folytatásra marad; új grafika nem kerül be.

## V4.55.0 – Tömegharc, célzás és sereglimit

- A távolságiak figyelembe veszik a már célpont felé tartó sebzést. Másik célpontot keresnek, vagy röviden visszatartják a lövést, ha már mindegyikre elegendő támadás tart. Pajzs, fizikai védelem és provokáció is számít; a becslés nem garantál találatot és nem futtatja előre a harcot.
- A már elindult lövedék a lövő halála után is becsapódik, a valódi harcrendszerrel. A közelharci támadás és a lich sugárkapcsolása továbbra is élő támadót igényel. A vendég külön megkapja az elhunyt lövők megmaradt lövedékeit.
- A saját egységek szabadon áthaladnak egymáson. Az enyhe oldalirányú helykeresés tömegtől függetlenül korlátozott; a lich mozgáskor nem ragad a már összekapcsolt célpontjához, miközben újat keres.
- Normál játékban legfeljebb **750 aktív egység lehet oldalanként**, idézettekkel és szállított utasokkal együtt. A megszokott sereghelyszámítás ettől külön működik. Telítettségnél az új képzés nem von le költséget, a kapunál váró egységek megmaradnak; veszteség után újra kiengedhetők. A tesztkörnyezet mérés céljára túllépheti a plafont.
- A közeli egységek keresése csapatonként külön térbeli listát használ. Saját egységek páronkénti ütköztetése megszűnt. Tömegben ritkább járásanimáció, kisebb rajzolási gyorsítótárképek és 64 MiB-os sprite-pixelkeret csökkenti a terhelést.
- Multiplayerben a lejárt támadásanimációk kimaradnak az adatcsomagból, az aktív támadások tömör formában utaznak. A harc időzítése a hoston változatlan pontosságú; a vendég animációja ezredmásodperces időadatokat kap. Játékszabály-verzió: 7, mindkét játékos frissítsen.

Ez a felmért javítási terv első, harcműködést és terhelést kezelő szakasza. Az egységárak/képzési idők következő balance-köre, a távolságiak külön nerfje, az új fejlesztések és a fajonkénti város/út látványtervei külön folytatást kapnak. A hirtelen halál továbbra is 20:00-kor kezdődik.

Mérés: `npm run audit:battle`; részletek és korlátok: [Tömegharc](docs/mass-battle-4.55.md).

## V4.53.0 – Teljes emberi városi grafika

Mind a 27 emberi városi épület új térképi grafikát használ, a Főépület is. A kék palatetők, világos kő és tölgyfa anyagok a kártyaképekhez igazodnak. A hosszúkás és L alakú alaprajzok a valódi helyfoglalásukkal, forgatással és építési előnézettel jelennek meg.

A három atlasz kb. 5,6 MB veszteségmentes webes képként töltődik be, csak az emberi faj kiválasztásakor vagy használatakor. [Teljes város](public/previews/human-city-full.png) · [Épületenkénti áttekintő](public/previews/human-map-building-set.png) · [Megvalósítás és ellenőrzés](docs/human-city-art-4.53.md).


## V4.52.0 – Haditanács és emberi városképminták

A Haditermelési Központ új neve Haditanács. Rövidebb, szinthelyes épületleírások; a kivételek és halmozódási szabályok a lexikon részleteiben maradnak. A Lélekhorgony egyszerűen a hatótávját és a lélekfogyasztás csökkentését mutatja.

Az emberi Favágó, Raktár és Akadémia új, a kártyákhoz illő térképi képet kapott. A három minta a valódi városban és az építési előnézetben is működik, a tényleges helyfoglalással és négy forgatási iránnyal. [Városi mintakép](public/previews/human-city-map-samples.png). [Részletek](docs/city-art-and-copy-4.52.md).


## V4.51.0 – Teljes emberi épületkártyák és gyorsabb képletöltés

Az emberi épületkártyák teljes, 27 lapos készlete új grafikát használ. A 13 korábbi élőhalott legendás fejlesztés is saját jelenetet kapott, így mind a 20 legendás lap illusztrált.

A nagy kártyaképek változatlan képpontú, veszteségmentes WebP-változatot is kapnak. A rejtett kezdőtábla és a régi egységportrék nem indítanak felesleges nagy letöltéseket. A kiválasztott seregek képei már a fajválasztáskor töltődnek; megszakadt letöltés újratölthető az oldal frissítése nélkül. [Fájlok és mérések](docs/art-loading-4.51.md).


## V4.50.0 – Élőhalott ereklyék és új kártyák

Öt halmozható gyakori és hét legendás élőhalott fejlesztés, mindegyik saját illusztrációval. Az első 16 emberi épület új kártyaképet és külön ezüst-arany keretet kapott, a gazdasági, katonai és támogató kategóriák jelölésével.

Színes, közös egységikonok jelzik a típust és képességeket a termelőknél és az egységkártyákon. A Troll közelharci ostromegység: 110 alapsebzést okoz tornyoknak és a fővárosnak. Multiplayerben mindkét fél frissítsen. [Szabályok és ellenőrzések](docs/undead-expansion-4.50.md).


## V4.49.0 – Új egységek élesben

Mind a 21 új egységmodell a normál játékban és multiplayerben is elérhető. A távolsági egységek lőtávja kétszeres; a célpontkeresés, megállás, Pap-gyógyítás és nyitó lándzsadobások ehhez igazodnak. A TESZTEK menüben az Orkok vs emberek és az Élőhalottak vs orkok vegyes 100 vs 100 csaták maradnak.

A frakciók képei indulás előtt betöltődnek. Multiplayerben mindkét játékos frissítsen. [Hatótávok és ellenőrzések](docs/production-figures-4.49.md).


## V4.44.2 – Teljes karok és összeigazított csípő

Mindkét orkfigura hátsó könyöke a testen kívül hajlik. A váll töve takarásban maradhat, az alkar és a fogás a törzs előtt rajzolódik, így a mozdulatokban nem tűnik el a kar. Az ellenőrzés a felkar és alkar látható képpontjait is vizsgálja.

A törzs dereka, az öv, a két comb töve és a lábak állása közös csípőpontot követ. A kapcsolat járás közben is megmarad. Az előnézet immár az alapállást, a távolabbi baltás csapást és a parittya elengedését is mutatja. A harci értékek és a lövés időzítése változatlan.

## V4.44.1 – Emelt balta és természetesebb parittyázás

A Dühöngő távolabbi, a képen bal oldali baltája alapállásban felfelé áll, kifelé fordított éllel. A váltott csapások és a kézenkénti fogások megmaradtak.

A Goblin a lógó parittyát egy összefüggő hátralendítéssel a feje fölé emeli. A csukló, a könyök és a váll követi a mozdulatot, a szabad kar ellensúlyoz. Az elengedett kő pályája az utolsó parittyamozgás irányában kezdődik, és az eredeti találati időpontban ér a célhoz. A nyilas változat, a sebzés és a támadási sebesség változatlan.

## V4.44.0 – Dühöngő és Goblin

A TESZTEK menüben a DÜHÖNGŐ ÉS GOBLIN · 10 vs 10 és a Pap–Mágus próba érhető el. Az új próba 5 Dühöngőt és 5 Goblint indít 5 Kardos és 5 Lándzsás ellen, alapértékekkel, fejlesztések és utánpótlás nélkül. Az Íjászpróba a belső diagnosztikában maradt meg.

A Dühöngő két külön fogott baltát visel, felváltva a közelebbi és távolabbi karral vezetett csapásokkal. Egy támadás az eredeti sebzést egyszer okozza; a vezető balta érintkezési póza a valódi találathoz igazodik. A sebesüléstől gyorsuló támadás és a meglévő képességek nem változtak.

A kisebb Goblin a parittya körbelendítése után engedi el a követ. A megtöltött parittya utolsó helyzete megegyezik a repülő kő kiindulópontjával; az elengedett zsinór külön látszik. A Goblinok íjai fejlesztés íjra és nyílra váltja az új megjelenést, a meglévő sebzés- és hatótávbónusszal. A lövedékek a valódi találati pillanatban érkeznek az eredeti célponthoz. A Goblin kisebb léptékét a kilövési pont és a lövedék is követi.

Mindkét figura járást, támadást, elesést, nyolc csapatszínt és elitjelzést kapott. Az új megjelenés egyelőre a próbában aktív. A Grafika gomb ugyanazt a csatát váltja régi/új figurákra; szünet, újraindítás és főmenübe visszatérés elérhető. A közös képkockatár legfeljebb 768 elemes, a ruhaszíntár legfeljebb 8 színt tart. Eredeti alkatrészlap: `public/art/battle/orc-raiders-heroes-parts.png`; nézetablakok és illesztések: `src/data/orc-raiders-art.json`; játékbeli kép: `public/previews/orc-raiders-in-game.png`.

## V4.43.2 – Természetesebb máguskarok

A Mágus szabad karjának könyöke a test mellett hajlik; az alkar és a tenyér azonos irányba vezet tovább. A felkarok a köpeny alá kerültek, az ingujjon látszó dupla arany szegély kikerült. A javítás az alapállásra és a teljes varázslómozdulatra érvényes; a kézkiosztás és a kilövési pont változatlan. A célzott ellenőrzés minden képkockán vizsgálja, hogy a szabad csukló nem fordul vissza az alkarhoz képest.

## V4.43.1 – Az eredeti kéztartások és illesztések javítása

A Pap a távolabbi kezében tartja a botját, a Mágus az elöl látszó kezében, az elfogadott tervek szerint. A szerepek járás, támadás, gyógyítás és elesés közben is megmaradnak. A szabad tenyér a megfelelő irányba fordul; a könyökök természetesebben hajlanak, a csukló az ingujj tényleges nyílásához csatlakozik.

A botok markolati pontjai és méretei külön igazodnak a figurákhoz. A Pap botja alapállásban a talajig ér, a Mágus rövidebb botot tart. A nyak és gallér, valamint az öv és a hosszabb alsó köpeny közös illesztési pontokra épül; a törzsön maradt rögzített ruhaujjak takarása megszünteti a dupla kar hatását. A lövedékek kiindulópontjai a javított fogáshoz igazodnak.

Összehasonlító kép: `public/previews/human-casters-reference-comparison.png`. Az alapállást és a varázslást együtt mutató előnézet frissült; a próbacsata és a játékértékek változatlanok.

## V4.43.0 – Pap és Mágus

A TESZTEK menüben a PAP ÉS MÁGUS · 10 vs 10 és az Íjászpróba maradt. A közös próba 4 Kardost, 3 Papot és 3 Mágust indít 10 Ork Harcos ellen, alapértékekkel, fejlesztések és utánpótlás nélkül. A gyalogságpróba a belső diagnosztikában továbbra is elérhető.

A Pap a bot napjelképéből lő arany fénylövedéket. Gyógyításkor a szabad tenyerét emeli fel; a ténylegesen gyógyított egységeken arany–zöld részecskék jelennek meg, azonnal a meglévő gyógyítási eseménynél. A külön támadási és gyógyítási időzítés megmaradt, a két mozdulat együtt is látható. A négy célpontot gyógyító specializáció minden érintettet megjelöl. Az új nézetben a korábbi késleltetett gyógyító lövedék helyét a fogadó egységen megjelenő fény veszi át.

A Mágus a szabad kezében gyűjti a varázslatot, majd előrelendítve elengedi. A lövedék ugyanebből a tenyérpozícióból indul, a meglévő sebzés időpontjában csapódik be, területi lángrobbanással. A jégspecializáció jégszínű feltöltést, lövedéket és becsapódást használ.

Mindkét figura járást, varázslást, elesést, nyolc csapatszínt és elitjelzést kapott. Az új figurák és gyógyfények egyelőre a próbában aktívak; a játékbeli értékek és a multiplayer szabályai nem változtak. A képkockatár legfeljebb 768 elemes, a közös ruhaszíntár legfeljebb 8 színt tart. Eredeti alkatrészlap: `public/art/battle/human-casters-heroes-parts.png`; nézetablakok: `src/data/human-casters-art.json`; játékbeli előnézet: `public/previews/human-casters-in-game.png`.

## V4.42.0 – Emberi Íjász

A TESZTEK menüben az ÍJÁSZ vs ORK HARCOS · 10 vs 10 és az emberi gyalogság próbája érhető el. A katapultpróba automatikus ellenőrzése megmaradt, menüpontja kikerült.

Az Íjász külön mozgó bőrpáncélt, csuklyát, végtagokat, tegezt, íjat és nyilat kapott. A két kéz az íj markolatát és az ideget követi; a két íjfél hajlása és az ideg végpontjai összetartoznak. Kilövéskor eltűnik a befogott nyíl, és ugyanabból a helyzetből indul a textúrázott lövedék. A valódi sebzés a becsapódás időpontjában történik. Járás, lövés, elesés, nyolc csapatszín és elitjelzés elérhető.

A próba alapértékeket használ, fejlesztések és utánpótlás nélkül; az új grafika egyelőre itt aktív. A Grafika gomb mindkét sereget együtt váltja, a szünet, újraindítás és főmenübe visszalépés megmaradt. Egységértékek és multiplayer szabályok nem változtak.

Az eredeti alkatrészlap csak a próba indításakor töltődik le. Nézetablakai: `src/data/archer-art.json`. A közös képkockatár legfeljebb 768 elemes, az íjász ruhaszíntára legfeljebb 8 színt tart. Játékbeli előnézet: `public/previews/archer-orc-in-game.png`.

## V4.41.0 – Kardos és pajzs nélküli Lándzsás

A TESZTEK menüben az EMBERI GYALOGSÁG · 10 vs 10 és a Katapultpróba maradt. Az új próba 5 Kardost és 5 Lándzsást indít 10 Ork Harcos ellen, alapértékekkel, fejlesztések és utánpótlás nélkül. A lovagos próba menüpontja kikerült; automatikus ellenőrzése megmaradt.

A két emberi figura az elfogadott grafikai tervhez illeszkedő közös alkatrészlapot és végtagrendszert használ, eltérő fejjel és felszereléssel. A Kardos kardot és címerpajzsot visel. A Lándzsásnak nincs pajzsa, két kézzel tartja a lándzsát; a két fogópont szúrás közben is a nyélen marad. A találati képkockák a valódi sebzéshez igazodnak. Járás, támadás, elesés, nyolc csapatszín és elitjelzés elérhető.

A Grafika gomb ugyanabban a csatában váltja az új és a korábbi megjelenést. A Lándzsás az egyszerű nézetben és a normál játék korábbi figuráján sem visel többé pajzsot, és a másik karja is a nyélre kerül; ez kizárólag megjelenésbeli változás, egységértékek nem módosultak. A teljes új emberi grafika egyelőre csak az új próbában aktív.

Az atlasz csak a próba indításakor töltődik le, eredetije változatlan. Nézetablakai: `src/data/human-infantry-art.json`. A két figura ugyanazt a legfeljebb 8 elemes ruhaszíntárat használja, a közös képkockatár továbbra is legfeljebb 768 elemes. Előnézet: `public/previews/human-infantry-in-game.png`.

## V4.40.0 – Katapultpróba

A TESZTEK menüben a LOVAG vs ORK HARCOS · 10 vs 10 és az új KATAPULT vs ORK HARCOS · 5 vs 5 maradt. Az ork–csontváz menüpont kikerült, automatikus ellenőrzése továbbra is elérhető.

A Katapult külön alvázzal, támaszokkal, forgó kerekekkel, hajítókarral, kővel és csapatszínű lobogóval készült. A kő az utolsó megtöltött kanálpozícióból indul; kilövés után a kanál üres. A lövedék az eredeti kilövési és találati időpont között repül, és a valódi célponton megjelenő becsapódási hatáshoz érkezik. A sebzés, hatótáv, sebesség és képességek nem változtak. Eleséskor a támaszok ledőlnek, a kerekek elgurulnak, a gép alkatrészekre hullik.

A próba alapegységeket használ fejlesztések és utánpótlás nélkül. A kezdőzoom kisebb ablakban távolabbi nézetet választ, hogy mindkét sereg és a hátranyúló kanál is látszódjon. A Grafika gomb mindkét egységet együtt váltja régi/új megjelenésre. Szünet, újraindítás és főmenübe visszatérés elérhető. A normál játék Katapultja még a korábbi grafikát használja.

Az új atlasz csak a próba indításakor töltődik le, eredetije változatlan. Nézetablakai: `src/data/catapult-art.json`. A gép 256 pixeles képkockákat használ a közös, legfeljebb 768 elemes tárban; a lobogószíntár legfeljebb 8 elemes. Játékbeli előnézet: `public/previews/catapult-orc-in-game.png`.

## V4.39.1 – Ülő lovas és javított arányok

A Lovag csípője a nyereghez igazodik, combja előrenyúlik, lábszára külön hajlik. A ló kisebb fej–nyak részt és teltebb törzset kapott; a szügyelő eltakarja az alkatrészillesztést. Az Ork Harcos feje alacsonyabbra került, így a fej és a törzs nyakrésze egybeilleszkedik. A játékbeli előnézetek frissültek.

## V4.39.0 – Lovagpróba és két aktuális teszt

A TESZTEK menüben két próba maradt: LOVAG vs ORK HARCOS · 10 vs 10 és ORK HARCOS vs CSONTVÁZ · 50 vs 50. A korábbi próbák menüpontjai kikerültek; az automatikus ellenőrzések továbbra is lefuttatják a szükséges harci, navigációs és multiplayer forgatókönyveket.

Az új Lovag az elfogadott emberi grafikai terv alapján készült: külön mozgatott lótest, fej, farok, négy láb, páncélos lovas, pajzs és lándzsa. Járáskor az átlós lábpárok váltják egymást, a visszahozott paták emelkednek, a lovas követi a nyereg mozgását. A lándzsa érintkezési képkockája a valódi sebzés időpontjához igazodik. Az elesés aránytartó dőlést használ. A lótakaró, sisakforgó, pajzs és zászló követi a csapatszínt; az elit Lovag pajzsa arany szegélyt kap.

A 10–10 próba alapegységeket használ fejlesztések és utánpótlás nélkül. Kezdőzoomja 125%, hogy a felső sor lovasai is teljesen látszódjanak. A Grafika gomb a Lovagot és az Ork Harcost együtt váltja régi/új megjelenésre. Szünet, újraindítás és főmenübe visszatérés elérhető. A normál játék még a korábbi Lovagot használja.

Az atlasz csak a próba indításakor töltődik le, eredetije változatlan; a nézetablakokat a `src/data/knight-art.json` tárolja. A Lovag 256 pixeles, korlátos közös képkockatárat és legfeljebb 8 ruhaszínváltozatot használ. Játékbeli kép: `public/previews/knight-orc-in-game.png`.

## V4.38.0 – Ork Harcos és Csontváz grafikai próba

A TESZTEK → ORK HARCOS vs CSONTVÁZ · 50 vs 50 próba mindkét egységet az elfogadott, Heroes III ihletésű grafikai tervek alapján jeleníti meg. Az Ork Harcos külön mozgatott fejjel, végtagokkal, baltával, fapajzzsal és csapatszínű ruhával készült. A baltacsapás a valódi találati időpontban ér célba; járás, támadás és elesés külön képkockákat használ. Az elit rangot arany pajzsszegély és válljelzés mutatja.

A próba alapegységeket használ fejlesztések és utánpótlás nélkül; ez grafikai összehasonlítás, nem azonos erejű seregek összeállítása. A Grafika gomb mindkét új modellt a korábbi megjelenésre váltja, a csata újraindítása nélkül. Szünet, újraindítás és főmenübe visszatérés elérhető. A meglévő Csontváz–Kardos próba is megmaradt.

Az új orkmodell egyelőre csak az új próbában aktív. A kép csak a próba indításakor töltődik le; a közös képkockatár továbbra is legfeljebb 768 elemes, az ork ruhaszíntára legfeljebb 8 elemes. A generált atlasz eredetije változatlan, az alkatrészeket a `src/data/orc-warrior-art.json` nézetablakai választják ki. Játékbeli összehasonlító kép: `public/previews/orc-skeleton-in-game.png`.

## V4.37.2 – Csontváz alapállás

Magasabb csípő és egyenesebb térdek nyugalmi helyzetben. Lépéskor a csípő enyhén süllyed, a talpak a talajon maradnak.

## V4.37.1 – Kardmarkolat

A csontváz tenyerének fogópontja a markolat közepére került. A kéz a karddal együtt fordul, a csuklóhoz igazított alkar pedig külön követi a mozdulatot. Az ujjak a markolat elé kerülnek. A harci időzítés és az egységértékek változatlanok.

## V4.37.0 – Az elfogadott világos csontváz animációja

A csontvázpróba az elfogadott Heroes III ihletésű tervből készült új alkatrészkészletet használja: világos koponya, szabadon látható bordák és medence, csupasz csontvégtagok, rövid kard és kerek fapajzs. Az elutasított, sötét páncélos modell helyét ez veszi át a TESZTEK → CSONTVÁZ vs KARDOS · 50 vs 50 próbában. A Kardos megjelenése és a harci adatok változatlanok.

A csontok a rajzolt ízületeik között, aránytartóan mozognak. A talpak külön maradnak a talaj síkjában, miközben a térdek hajlanak. A kardcsapás érintkezési póza a tényleges találati időpontban van kinyújtva; a halál összerogyó oldalra dőlést használ, a modell összelapítása nélkül. A ruha és a pajzs festése mind a nyolc csapatszínt követi, a koponya és a csontok színe állandó. A grafikai kapcsoló a régi egyszerű változattal hasonlítja össze ugyanazt a csatát.

A modell továbbra is a grafikai próbában szerepel, a többi jóváhagyott terv beépítésének első lépéseként. Az atlasz csak a próba megnyitásakor töltődik le. A képkockatár legfeljebb 768 elemet, a kis ruhaszín-tár legfeljebb 8 elemet tart. A tényleges játékbeli megjelenés nagyítva és kis méretben a `public/previews/skeleton-heroes-in-game.png` képen látható.

## V4.36.0 – Csontváz grafikai próba

A TESZTEK menü új „CSONTVÁZ vs KARDOS · 50 vs 50” csatája 50 alap Csontvázat és 50 változatlan Kardost indít, fejlesztések és utánpótlás nélkül, valódi harcrendszerrel. A csontváz kártyájához igazított festett koponya, páncél, végtagok, kard és pajzs külön alkatrészként mozog. A járásnak nyolc, a támadásnak tizenkét, a halálnak hat képkockája van, a meglévő támadási órához igazítva. A csapatszín a pajzson és a rongyos ruhán látszik.

A Grafika gomb ugyanabban a csatában vált a két csontvázmodell között. A Kardos rajzolása és minden harci érték változatlan. Az új modell egyelőre csak ebben a grafikai próbában jelenik meg. Az alkatrészatlasz csak a próba indításakor töltődik le, és ugyanazt a korlátos képkockatárat használja, mint a többi figura. Szünet, újraindítás és főmenübe visszatérés elérhető.

## V4.35.0 – Egységjellemzők és ork fejlesztések

A képzőépületeken az egység neve mellett közös, feliratos súgójú piktogramok jelzik a közelharcot, távolsági támadást, kitérést, mágiát, területsebzést, életlopást, idézést és a további tényleges képességeket. Az egységportrékon ugyanaz a jelrendszer látszik. A Goblin kitérésikonja az ehhez szükséges L4-ágnál jelenik meg. Mindhárom faj egységlapjai a gyakori lapok keretcsaládját használják; az élőhalott gyakori lapok semleges csont- és fémkeretet, a katonai épületek továbbra is vörös keretet kapnak.

Öt új ork gyakori fejlesztés: +6% sebzés megátkozott egységek ellen, +5% mozgás, +15% épületsebzés, +3 százalékpont életlopás, −8 százalékpont élelemköltség legfeljebb −50%-ig. Az átoksebzéshez megépített Sámántábor szükséges. A Megvetett zsákmány felvétele utáni kihagyások +4% életerőt és sebzést adnak, korlátlanul összeadódva. Az Ellenségvér az ősöknek megépített Totemet igényel, és minden ellenséges harci halált további 1 pontként számol. Az alap Totem saját halálokból és áldozatokból gyűjt.

Az új és hiányzó ork fejlesztési képek, valamint az élőhalott gyakori fejlesztések képei helyi atlaszokból jelennek meg. A forrásképek változatlanok; nézetablakok választják ki az illusztrációkat. A lexikon lenyitható részletei pontosítják a kiváltó találatokat és a számlálás szabályait. A multiplayer helló a szabályverziót is egyezteti, így az új lapokat nem ismerő gyorsítótárazott kliens frissítést kér.

## V4.34.0 – Hosszabb út és méteres kijelzések

Az út 4800-ról 9600 belső egységre nőtt. Az egységes kijelzési lépték 10 belső egység = 1 méter: a régi út így 480 m-nek felel meg, az új 960 m. Az egységek sebessége, támadási hatótávja és a harci területek sugara változatlan értékből jelenik meg m/s-ban és méterben. A városrács hatókörei továbbra is mezőszámot használnak. Az út melletti beosztás és a minitérkép a távolságot is mutatja.

A nagyobb tornyok teljes látható testükön kijelölhetők. Kijelöléskor a tényleges, fejlesztett hatótávú útszakasz kap sárga jelzést, méteres értékkel; az adatlap a sáv mellé kerül. A két multiplayer kliens az út hosszát is egyezteti, így eltérő pályaverzióval nem indul hibás koordinátatükrözés.

Az élőhalott városi képeket az ork épületekhez hasonló, tetőt hangsúlyozó felülnézet váltotta. A közel felülnézeti képek a városrács síkjában fordulnak, a többi fajhoz igazodva. Kontár építkezés: felvételenként +12 százalékpont teljesár-visszatérítési esély, legfeljebb 60% (5 felvétel).

## V4.33.0 – Élőhalott városok és önálló leírások

Mind a 20 élőhalott épület saját kártyaképet kapott, kategória szerinti kerettel. A Temető nyitott sírkert, különbözik a tetős Hullaháztól. A gazdasági és támogató épületek medence, kasza, páncélterem, láncolt kristály, üst, műhely, tartályok, gyűrűk és gyökérfészek formájával is megkülönböztethetők.

A városban négy külön irányképből jelennek meg az épületek, döntött felülnézetben, átlátszó háttérrel. Forgatáskor az épület állva marad; a helyfoglalás és az építési előnézet ugyanazt a forgatást követi. A képek atlaszokból töltődnek, az eredeti PNG-k változatlanok.

A leírások az adott épület, egység, fejlesztés vagy állapot saját működését írják le. Kikerültek a más ereklyékkel és L4-ágakkal való kombinációk magyarázatai. A tényleges értékváltozásokat továbbra is a jelenlegi fejlesztésekből számolja az előnézet. Játékszabály és balance nem változott.

## V4.32.0 – Kártyajelzések és élőhalott képek

Az egyedi épületeket a kép jobb felső sarkában korona jelöli; az egyediséget megszüntető fejlesztéseket is követi. Minden halmozható lap külön, dőlt feliratú blokkban mutatja a változást. Az egész seregre ható lapok összesített százalékot mutatnak, a lexikon az első felvételt. A címekben megmaradnak a nyersanyagok nevei.

Az öt további élőhalott képzőépület a szentélyhez illő vörös katonai keretet kapott. Mind a hét élőhalott egységnek saját portréja van, közös helyi atlaszból. Mindhárom faj egységlapjain rövid képességleírás, áttekinthető statisztikák és lenyitható részletszabályok vannak. Harci statisztikák és egyensúlyértékek változatlanok.

A meglévő játék moduláris változata, a kapott harcprototípushoz közelítő, animált harctéri figurákkal. A városépítés, gazdaság és multiplayer alapjai megmaradtak; a jóváhagyott balance-változásokat külön rögzítjük.

Az élőhalott városokban nincs erdő, kő vagy termőtalaj; az újrageneráláskor sem jelennek meg. A romok és az alapozás megmaradnak.

## Játékbarát felület · 4.31.0

Épületkiválasztáskor a nagy lap azonnal bezárul, és építés közben az egérre, fókuszra vagy gyorsgombra sem nyílnak fel kártyák. Az építési sávban a kiválasztott kis lap látható marad. Hideg indításkor a statikus játékfelület rejtve marad a főmenü elkészültéig, így nincs kezdő bevillanás.

A nyersanyagnevek helyén ikonok jelennek meg a kártyákon, lexikonban és épületablakokban. Az ork élelem húsikon, az élőhalott nyersanyag lélekikon; a keresés és a segítő címkék megtartják a neveket. A főépület adatai külön gazdasági és védelmi sorokban látszanak. A lélekfenntartás nagyobb, önálló sorban szerepel. Az ork élelemtermelési fejlesztés megkapta a meglévő Vadászház kártyaképét; a fa- és kőtermelési lap is a hozzá illő gazdasági illusztrációt használja. A Nekromanták szentélyének csontkerete vörös katonai díszítést kapott; a zöld mágia megmaradt. [Kártyaképek közös szabályai](docs/card-art-style.md).

## Kisméretű építési lapok · 4.30.1

Az alsó sávban a kártyák teljes egészükben elférnek. Méretük a rendelkezésre álló magassághoz igazodik; a költség külön olvasható méretű marad. Rámutatásra és gyorsgombra a nagy, teljes leírású lap jelenik meg. A felugró lap mérete követi a választott felületméretet, és a képernyőn belül marad.

## Felugró építési kártyák · 4.30.0

Az építési sávban teljes, 2:3 arányú kártyák látszanak, alsó részük a képernyő alá lóg. Az építési ár mindig a látható képrészen marad. Egérrel, billentyűzettel fókuszálva vagy az 1–9 gyorsgombokkal a teljes lap feljön, a pálya és a minitérkép átrendezése nélkül. A gyorsgomb továbbra is kiválasztja az épületet, az Esc bezárja a lapot és megszakítja az építést; a tiltott egyedi épület leírása is elolvasható.

A területjelzés minden nagy lapon az illusztráció bal alsó sarkában van; a tényleges alakot és az L4-ágak eltéréseit mutatja. A jobb alsó sarokban az építési ár szám–ikon sorokban jelenik meg, élőhalottaknál csak Lélekkel. A nagyobb cím és az új, helyi Alegreya leírásbetű automatikusan kisebbre vált, ha a szöveg hosszabb. A meglévő képeffekt megmarad.

## Olvashatóbb kártyák · 4.29.3

Az építési ár külön, feliratos sávba került a nagy kártyák leírása fölé, a képzési ár továbbra is külön adat. A nagyobb címet helyi Metamorphous fantasy betűtípus rajzolja, magyar ékezetekkel; a nagyobb leírás tágasabb, sötét hátteret kapott. A teljes képes lapok illusztrációjára enyhe festményszerű effekt kerül, a keret változatlan. Az egész seregre ható életerő-, sebzés- és támadásisebesség-lapokon nincs kiragadott egységérték vagy másodperces előnézet. A konkrét egység fejlesztésénél a számpár látható megnevezést kap.

## Képzési adatok és Trollkiengedés · 4.29.2

A katonai épületlapokon a képzési idő, az egységár és a területjelzés a szövegdobozban van, a kisebb építőkártyákon is. Az alap-egységképességek és a Troll négyes férőhely-/áldozatértéke csak a lexikon egységoldalán szerepelnek. A kész Troll elsőbbséget kap; legalább egy szabad férőhelynél legfeljebb hárommal túllépheti a helyőrségi vagy sereglimitet. A betelt keretbe nem érkezik új egység, amíg a létszám ismét a korlát alá nem kerül. Ugyanez érvényes a kapura és a Rohamalagútra; a nyersanyagár és képzési idő változatlan.

Az élőhalott kártyasorozat első képe a Nekromanták szentélyéhez készült. Helyi, felirat nélküli kép; a játék illeszti bele a címet és az aktuális adatokat. A városi épületgrafika és a többi élőhalott lap egyelőre a meglévő készletet használja.

## Egyszerű kártyaszövegek · 4.29.1

Mindhárom faj 66 épületét, 180 gyakori/legendás fejlesztését és L4-ágait átnéztük. A kártyán rövid hatásleírás marad, a kivételek a lexikonban lenyithatók. Az adott szint értékei közösek a lexikonban és a választásnál. Az előnyös értékek zöldek, a hátrányok pirosak; az árcsökkentés is zöld. A Hajcsártábor L1-en 25%-kal gyorsabb képzést és 80% kezdő HP-t ír ki, az eredeti 20%-os időcsökkentés alapján. A harci és gazdasági szabályok változatlanok.

## Egységes kártyák és harci jelzések · 4.29.0

Az ork kártyacsomag 51 érvényes WebP-képe helyben, a játék részeként töltődik. A cím és a rövid hatásleírás a képek saját üres mezőibe kerül; a többi faj ugyanazt az elrendezést használja. A lexikon szintválasztója egyszerre egy szint adatait mutatja. Az L4 ágai külön nyithatók meg, nincs ismétlődő szintmagyarázat. A választólapokról lekerült a külön felvételszám-bekezdés és az ismétlődő előnézeti fejléc; a képzési ár, idő és terület ikonokként marad látható.

A méreg zöld, a tűz narancsvörös, a fagy kék, a vérzés piros, az átok lila. Ugyanezek a színek jelzik az egységek aktív állapotait. A közös veterán/elit rang arany felszerelésjelzést és rangjelvényt kap minden fajnál, az ostromgépeken is. Az állapotanimációk közös, korlátos képkockatárból rajzolódnak. A Mágus tűzgolyója, a fagyváltozat és a becsapódási effekt a valódi találat időzítését követi. A harci értékek és szabályok megmaradnak.

A forráscsomag négy üres fájlja és a képek nélküli lapok a meglévő grafikát és az egységes keretet használják. [Képforrások és technikai korlátok](docs/cards-and-effects-4.29.md).

## Rövidebb leírások · 4.28.2

Mindhárom faj épületei, gyakori és legendás fejlesztései rövidebb leírásokat kaptak. A fontos feltételek, hátrányok és számok megmaradnak. Az élőhalott épületlapok külön mutatják a szerepet, az adott szint hatását és az L4-es ágakat; az épületfejlesztésnél a jelenlegi és következő érték olvasható. A lexikon és az építési sáv ugyanezekből a szövegekből dolgozik.

## Egységbalance · 4.28.0

Az ork és élőhalott utánpótlás az emberi egységekhez, az épületek helyfoglalásához, egyedi korlátaihoz és költségeihez igazodik. Troll: 24 / 19,2 / 14,4 mp; Sámán: 9 / 7,2 / 5,4 mp. A Sámán 2,5 mp-enként támad, 8 alapsebzéssel és 150-es hatótávval. Az élőhalott egyediek L1-en 14 / 16 / 18 mp-enként készülnek a korábbi 25 / 35 / 40 helyett; az alapgyalogság és a fenntartás is módosult.

Az egységbalance után **minden frakció mind a 21 egységváltozatának alap képzési ára +25%**, összár szerint egész nyersanyagokra kerekítve. A kedvezmények és a Trolltenyészet felezése ezután érvényesülnek; az ingyenes idézetekért nem von le pénzt a játék. Az épületárak és helyfoglalások megmaradnak. A végleges árak, szintek, indokok és a mérések korlátai: [Egységbalance](docs/unit-balance-4.28.md). Multiplayerben mindkét játékos frissítsen erre a verzióra.

## Felületméret és választókártyák · 4.27.0

A **BEÁLLÍTÁSOK → MEGJELENÍTÉS** alatt az **Automatikus / 75% / 100% / 125% / 150%** választás ténylegesen méretezi a felső kezelősávot, az építőkártyákat, a választólapokat és a beállításablakot. Az aktuális játékablak mérete képpontban is látható. A böngésző megjegyzi a százalékot; az automatikus mód a nagyobb ablakokhoz legfeljebb 200%-ig igazodik. A régi „Nagy / TV 4K” beállítások automatikus módra váltanak.

Az új épület-, épületfejlesztés-, gyakori és legendás lapok azonos elrendezést használnak. A cím, kép, leírás és lábléc külön sorba kerül. A hosszú leírás a lapon belül görgethető; a választóablak egészének nincs görgetősávja. Ha a lapok több sorban sem férnek el, csak a laplista görgethető, a műveletgombok végig láthatók. A felső nyersanyag- és seregsáv szintén látható marad; szűk helyen több sorba rendeződik. A világ és a minitérkép saját koordinátái megmaradnak.

## Élőhalottak · 4.26.0

A szóló és multiplayer fajválasztóban megjelentek az **Élőhalottak**. A feltöltött frakcióterv alapján 20 épület (a Nekropolisszal együtt), 7 egységváltozat, 24 gyakori és 13 legendás fejlesztés játszható. Csak Lelket használnak, korlátlan tárolással és folyamatos épületfenntartással. Az épületek zöldes, áttetsző nekromanta illusztrációkat kaptak; az egységek a működő figuravázra épülnek. A **TESZTEK → ÉLŐHALOTT PRÓBA · 50 vs 50** külön indítja az új frakciót.

A hiányzó épület- és egységárak, fenntartások és képzési idők első balance-értékek. A terv kifejezett statisztikáit megtartottuk, így a Nekropolisz különösen sérülékeny: 2000 / 4000 / 8000 / 16000 HP. A szabályok, kitöltött értékek és technikai korlátok: [Élőhalott frakció](docs/undead-faction.md). Mindkét multiplayer játékosnak ezt a verziót kell betöltenie az új fajhoz.

## Játék

**https://krisztianmatekiss.github.io/Roadlords/**

A városok négyzetes kerettel és építési ráccsal az út felső és alsó szegélyéig érnek. Magasságuk és szélességük együtt igazodik a pályanézethez; a teljes görgethető világ szélesedik, a harci út távolságai megmaradnak. A felső sávban mindkét csapat helyőrsége és serege folyamatosan látszik, élő számlálókkal és portrékkal. Sorrendjük: saját helyőrség, saját sereg, ellenséges helyőrség, ellenséges sereg. Nincs csapatváltó kapcsoló. Az építési súgó és az értesítések a város alatti zöld sávba kerültek; a súgó szövege nem fogja el a kattintást, a forgatás gomb használható marad. A multiplayer nevek a saját városuk HP-csíkja fölött, középre igazítva jelennek meg; a szólójátékban nincs általános városfelirat. A főváros életerőcsíkja középen, a város fölött marad. A városi ikonok mindig látszanak, a felesleges ikonkapcsoló megszűnt. Épületenként egy összefüggő, enyhén színezett felület és 3 képponttal beljebb húzott külső kategóriakeret jelenik meg, belső cellavonalak nélkül: gazdaság zöld, hadsereg piros, támogatás kék, védelem szürke. A V4.25.1-ben a kategóriakeret külön, az épületkép fölötti réteget kapott, így az átlátszatlan grafika sem takarja el. Az enyhe háttérszínezés a kép alatt marad, és a keret nem fogja el a kattintást. Az L alakú épületek üres sarka szabad marad.

Az építési sáv jobb oldalán, annak teljes magasságában egyszerű, téglalap alakú minitérkép mutatja a két várost, az élő egységeket csapatszínű pontokkal és a még álló tornyokat téglalapokkal. Az egységpontok nagyobbak (4,2 képpontos átmérő), világos körvonalat és sötétebb térképhátteret kaptak. Kattintással vagy húzással mozgatható a nézet; fókuszban a nyílbillentyűk, Home és End is használhatók. A kártyasáv külön helyet hagy a térképnek. A normál játék figurái és animációi megmaradtak.

A főmenüben egyetlen **TESZTEK** gomb nyitja az összes próbát. A külön almenüből a **VISSZA** vagy az **Escape** visz vissza; a szóló és multiplayer menüpontok külön maradnak.

A **TESZTEK → ÚJ GRAFIKAI PRÓBA · Kardos vs Ork** 5 kardost és 5 ork harcost indít a valódi harcrendszerben. Új, részletesebb anyag- és felszerelésrétegek épülnek a bevált figuramozgásra: a kardos acélpáncélt, sisakot és címeres pajzsot, az ork új arcot, agyarakat, szőrme/bőr felszerelést és kidolgozott fejszét kapott. A **Grafika: Új / Jelenlegi** gomb ugyanabban a csatában, újraindítás nélkül váltja a megjelenést. A járás, fordulás, ütés és halál ugyanazt az animációs vázat és időzítést használja; azonos marad a figura léptéke is. A nyolc csapatszín a ruhát és a pajzsot színezi, a bőr és fém anyagszínei megmaradnak. Újraindításkor a választott grafika megmarad.

A korábbi atlaszos kardos–ork próba, annak külön rajzolója és PNG-atlasza eltávolítva. Az új grafika első körben kizárólag e két egység próbájában szerepel; a normál játék és a vegyes 50/500-as csaták a jelenlegi figurákat használják.

A **TESZTEK → PRÓBAHARC · 50 vs 50** indítja a kisebb látványpróbát, a **TERHELÉS · 500 vs 500** a nagy seregek próbáját. Mindkettő két meglévő faj szabályos endgame városát és vegyes seregét használja, a valódi harcrendszerrel. A seregek maguktól megütköznek; újraindításkor ugyanazt a várost és seregösszeállítást kapják, a találatok véletlen kimenetele változhat.

A figura menet közben a tényleges haladás felé fordul, támadás közben az aktuális ütés/lövés célpontja felé. Lejárt támadás vagy korábbi üldözési irány nem tartja hátrafelé fordítva. Ez az egyszerű és részletes figurákra egyaránt érvényes; a multiplayer vendégénél az interpolált haladás adja a menetirányt.

A pályát az **A / D** billentyűvel mozgathatod; nyomva tartva folyamatosan halad. A **dupla A / D** a bal / jobb szélre ugrik. Az **F** a legnagyobb aktív harccsoporthoz vagy az ostromhoz visz, érintkezés előtt a seregek közé. A görgő és a vízszintes trackpad-mozgatás az A/D mellett szintén mozgatja a pályát. Gépelés és nyitott választóablak közben ezek a gyorsgombok nem működnek.

Az időtől balra lévő városikon alapból bekapcsolja az ellenfél városának rögzítését: a teljes méretű, élő város a jobb szélen marad, a kapuja előtti vonaltól balra görgethető a pálya, mint egy rögzített Excel-oszlop. Kattintással feloldható. Nincs másolt város vagy új felbontás; a város szélessége a magasságával együtt nő, kis képernyőn a rögzítés kikapcsolható. A toronyhelyek és a harci szabályok nem változtak.

A lebegő pályapanel eltűnt. A tesztcsaták FPS-, létszám-, szünet-, újraindítás-, grafika- és nagyításvezérlői a meglévő alsó területre kerültek. A **− / +** a tesztcsata nagyítását módosítja (75–200%). Szünet: gomb vagy szóköz. A főmenübe visszalépés új játékállapotot tölt be. A TESZT nem gyárt utánpótlást.

A normál játékban mindkét sereg egységei a saját kapunyílásukból lépnek az útra, majd fokozatosan elfoglalhatják szélesebb menetpozíciójukat. A kapunyílás az út keresztirányában 50%-kal szélesebb. A helyőrség és a gyülekező kijövetele ugyanazt a kapuhelyet használja; a tesztcsaták továbbra is előre felállított sereggel indulnak a pálya közepén. A harctéren keletkező képességegységek (például a lovasból leszálló kardos) a képességük helyén maradnak.

A katonák külön láb-, test- és fegyvermozgást kapnak. A figurák felszerelése és anyagszínei a meglévő egységgrafikákat követik; a kártyák eredeti részletes illusztrációi megmaradtak. Ez stilizált, procedurális 2D/2.5D megjelenítés, nem 3D modell vagy az eredeti képek automatikus csontozása. A támadás felkészülését, elengedését/találatát és visszaállását közös szimulációs óra időzíti.

A közelharcosok foglalt célpontok helyett szabadabb ellenfelet és megközelítési helyet keresnek. A saját egységeken át lehet haladni: az enyhe oldalirányú széthúzás nem akadályozza az előrejutást, ezért sűrű helyzetben baráti átfedés is lehet. Az ellenfelekkel továbbra is ütköznek.

Az első élő ellenséges torony lezárja a teljes útszélesség mögötte lévő szakaszát. Az út szélén, üldözéssel, képességgel vagy ütközési eltolással sem lehet megkerülni. A torony elpusztítása a következő toronyig nyitja meg az utat, végül a fővárosig. A torony mögötti elérhetetlen ellenfél nem vonja el a mozgási célzást. A távolságiak lőtávon belül helyben is támadhatnak; ez rendes működés. A nagy csatában automatikus részletcsökkentés könnyíti a rajzolást, de a figurák mérete a tömegtől függetlenül állandó marad; a 60 FPS-es 500 vs 500 cél további optimalizálást igényel.

## Tervezhető nyersanyagigény · 4.25.0

A piros fogyasztási érték a jelenlegi beállítások teljes működéshez szükséges másodpercenkénti igénye. Nem az utolsó 30 másodperc tényleges költését átlagolja, ezért az üres raktár és a megtelt sereg/helyőrség nem csökkenti. Az összes katonai gyártósor, a párhuzamos laktanyagyártás, a valós képzési idő, költségkedvezmény, ellátóközpont és a Haditermelési lánc gyorsítása is szerepel benne. A beállított piaci útvonalak teljes kivitele és hozzá tartozó importja a pillanatnyi készlettől függetlenül látszik. A számon tartott automata zsoldosbérlés aktuális ajánlatának ára a szerződés ciklusidejére osztva számít.

A piros szám fölött külön bontás olvasható katonagyártásra, automata zsoldosbérlésre és piaci kivitelre. Az egyszeri építkezés és fejlesztésvásárlás nem folyamatos költség. A kijelzés elméleti üzemi igény: leállás vagy elvesző lánc-előrehaladás mellett a tényleges költés kisebb lehet; a készlettől függő képzésgyorsítás valódi sebességváltozáskor módosítja a tervezett igényt. A tényleges nyersanyaglevonás szabályai megmaradtak, és a multiplayer vendég is a saját aktuális városából számolja a kijelzést. A nyersanyagok mellőli egységgyártási sebesség-kijelző és annak frissítő kódja eltávolítva.

## Kártyaleírások

A 44 épület, 58 gyakori fejlesztés és 85 legendás ereklye szövege közös, külön szerkeszthető adatmodulban van: `src/data/upgrade-copy.js`. Az új szövegek a tényleges szabályokat írják le, magyar kifejezésekkel; a Hadkötelezettség tényleges +25% képzési ideje és a Haditermelési lánc +15 százalékpontos előrehaladása is pontosan szerepel.

A fejlesztéskártyák **Jelenleg → Felvétel után** értékeket és felvételszámot mutatnak. Az egységstatisztikákat ugyanaz a `statsFor` számolja, mint a játékban, nem veterán alapegységre, a város jelenlegi fejlesztéseivel. A különleges, egységenkénti és ideiglenes bónuszok nem szerepelnek ebben a példában. A gazdasági és esélybónuszoknál kifejezetten csak az adott lap hozzájárulása látszik. A többször felvehető legendás lapok, a felső korlátok és a Specializáció extra felvételének esélye külön jelölést kapnak. Az előnézet nem módosítja a játékállapotot és nem sorsol.

A választóablak fejlesztéskártyái nagyobb szövegterületet kapnak; a hosszú leírások görgethetők, többé nem vágjuk le őket három sornál. A fő játéknézet és az építési sáv méretezése megmarad. A harci szabályok változatlanok.

A külső ork kártyakészlet a [roadlords-music/cards/orc](https://github.com/krisztianmatekiss/roadlords-music/tree/main/cards/orc) mappában található: **19 épület és 36 fejlesztés, összesen 55 WebP**. A képek üres cím- és leírásmezőket tartalmaznak. Ez a kiadás a meglévő játékbeli illusztrációkat használja; a teljes külső kártyakeretek integrálása és az emberi készlet még nincs benne. `cards/human` mappa jelenleg nincs; a repository gyökerében lévő `human` mappa zenéket tartalmaz.

## AI városépítés és balance-áttekintés

Az AI helyi támogatói most valódi, közös oldalú szomszédságra épülnek; a hatótávnövelő ágak és ereklyék kivételei megmaradnak. A Gyülekezőtér, Páncélkovács, Aréna és más helyi támogatók környékén az AI szabad helyet részesít előnyben a későbbi katonai termelőknek. A globális épülethatások továbbra sem igényelnek szomszédot. Az emberi AI az ork ellenfél szerepeit is felismeri. Az ork helykeresés egyszeri foglaltságszámítást és döntésenkénti gyorsítótárat használ.

A [532 harcmintára és a kód áttekintésére épülő jelentés](docs/balance-audit.md) külön tárgyalja a balance-kockázatokat, az AI korlátait és az első finomhangolás javasolt értékeit. Újrafuttatás: `npm run build && npm run audit:balance`.

## Első balance · 4.24.0

A **4.24.2** kiadásban az Ork Harcos alapéletereje visszaállt **300-ra** (250-ről). Az életerőfejlesztések és a veteránbónusz ismét ebből az alapból számolnak.

A **4.24.1** kiadásban az ork **Kunyhó** indulástól építhető alapépület; külön feloldást nem igényel, az építési ára változatlan.

A három elfogadott változtatás: **Troll másodlagos területsebzése 55→35**, **Ork Harcos alapéletereje 300→250**, **Goblin íjászok sebzésbónusza +100%→+50%**. A Troll elsődleges 110-es találata és 55-ös hatássugara, a Földrengető külön harmadik ütése, valamint a Goblin íjászok +50% hatótávja megmarad. A sebzés- és életerőfejlesztések, veteránbónuszok és Trolltenyészet az új alapértékekből számolnak. A Harci lendület számítása is a csökkentett Goblin íjászok bónuszt használja. Az árak és képzési idők nem változnak.

A közös értékek a `src/data/combat-balance.js` fájlban vannak; a játékbeli leírások frissültek. A régi [balance-jelentés](docs/balance-audit.md) megőrzi a változtatások előtti mérési alapot.

## Közzététel

Minden `main` frissítés után a GitHub Actions buildel, böngészőben tesztel, majd közzéteszi a `dist/` tartalmát. Sikertelen teszt esetén a korábbi oldal marad. Új repository esetén egyszeri beállítás: **Settings → Pages → Source: GitHub Actions**, majd **Actions → Build, test and publish Roadlords → Run workflow**. Ingyenes Pages-hez nyilvános repository szükséges.

## Fejlesztés

Node.js 24 szükséges.

```sh
npm ci
npm run dev
```

A futtatható webes kiadás:

```sh
npm run build
npm run preview
```

A `dist/` teljes tartalma telepíthető statikus tárhelyre, alkönyvtárba is. A több fájlos alkalmazást HTTP-n kell kiszolgálni. A forrás `index.html` nem önálló letölthető játék.

```sh
npm test
```

A tesztek a kész buildet a GitHub Pages útvonalát követő `/Roadlords/` alkönyvtárból indítják. Linuxon alapértelmezett böngésző: `/usr/bin/chromium`; más telepítéshez `CHROMIUM_PATH` állítható. A CI a Playwright saját Chromiumát telepíti. Jelentések és képek: `artifacts/`.

## Mappák

| Hely | Tartalom |
| --- | --- |
| `src/core/` | Állapot, indítás és a modulok regisztrációja |
| `src/data/`, `src/factions/` | Egységek, épületek, fejlesztések és fajok |
| `src/city/`, `src/economy/`, `src/progression/` | Város, termelés, választások |
| `src/combat/`, `src/ai/`, `src/world/` | Harc, döntések, pálya |
| `src/rendering/`, `src/ui/`, `src/styles/` | Kirajzolás, kezelőfelület, stílusok |
| `src/audio/`, `src/multiplayer/` | Zene és hálózati protokoll |
| `src/diagnostics/` | TESZT csata és mérési felület |
| `src/config/app.js` | Verzió, alkalmazásnév és zenei tárhely |
| `public/art/`, `public/styles/` | Külső képfájlok és a megőrzött stílusok |
| `tests/`, `scripts/` | Regressziók, build- és indítási segédek |
| `archive/` | A korábbi önálló HTML, összehasonlításhoz |
| `references/` | A kapott harcprototípus, fejlesztési referencia |

A normál build kizárólag az `index.html`, az ES modulok és a `public/` forrásait használja. Nem olvassa az archivált HTML-t, és nem illeszt bele utólag kódfoltokat. A régi funkciók egy része még kompatibilitási burkolókat használ, közös explicit runtime állapottal; ezek fokozatos egyszerűsítése a következő refaktorálási lépés. Az első átvezetés térképe: `docs/migration-map.json`. Az új mozgás a `src/combat/movement.js`, a toronysorrend a `src/combat/frontiers.js`, a figurák a `src/rendering/battle-figures.js`, az új felszerelés- és anyagrétegek a `src/rendering/refined-figures.js`, a terep a `src/rendering/battle-ground.js` fájlban található.

## Zene és hálózat

A PeerJS csomag helyben kerül a buildbe; a menü és a TESZT nem igényel CDN-t. A zene a `krisztianmatekiss/roadlords-music` tárhelyet használja, a zenelista verziózott helyi katalógusban van. Futás közben nincs szükség GitHub API-lekérésre. A jelenlegi zenei repository egy menüzenét és öt emberi zenét tartalmaz; külön ork zenék még nincsenek. Böngészős hangindításhoz felhasználói kattintás szükséges.

Az internetes multiplayer továbbra is PeerJS/WebRTC kapcsolatot és megfelelő hálózatot igényel. A csomagkompatibilitás ellenőrzött; a felhőkörnyezet nulla ICE jelöltje miatt a tényleges kétgépes kapcsolat itt nem volt igazolható. TLS- és böngészőbiztonsági ellenőrzéseket nem kapcsolunk ki.

Részletes eredmények és korlátok: [docs/validation.md](docs/validation.md).

## V4.54.0 · Gazdaság és hirtelen halál

Drágább építkezés és romeltakarítás minden fajnál; átdolgozott élőhalott gazdaság, 30 perces hirtelen halál pulzáló torony- és városi HP-val, valódi kártyák az aktív ereklyéknél. [Részletes változások](docs/economy-update-4.54.md).

### V4.54.1 · Goblin íjászok

A legendás íjászváltozat +40% sebzést és +40% hatótávot kap, támadási sebessége 40%-kal csökken. Alapértékeken: 4,9 sebzés, 32,2 m hatótáv és 0,9167 mp támadásköz. A sima Goblin változatlan. A Harci lendület az új sebzésbónuszból számol. A kártya, lexikon és tényleges harc közös bónuszokat használ. Multiplayer-szabályverzió: 6.

Az AI gazdaságát fajonként két tízperces, tényleges költségeket és választásokat használó próbában ellenőriztük. A folyamatos utánpótlási igényt a kivonult egységek 45 mp utáni, jutalom nélküli kivételével modelleztük. Az élőhalott AI most finanszírozható katonai épületre cserélheti a telített város fölösleges Lélekkútját; fizetésképtelen helyzetben nem bont. A célzott próbában 13→17, illetve 20→37 katonai épületig jutott az előző 10 perces állapothoz képest. Ez gazdasági ellenőrzés, nem fajgyőzelmi mérés.

A V4.54.1-ben a hirtelen halál a felhasználó kérésére ismét **20:00-nál** kezdődik. A torony → kaputorony → főváros sorrend és a pulzáló HP-jelzések maradnak.
