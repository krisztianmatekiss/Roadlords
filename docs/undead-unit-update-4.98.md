# Roadlords 4.98.0 – Élőhalott egységek

Gyors játék, kampány és AI–AI ugyanazt a közös szimulációt használja. Multiplayer szabályverzió: **46**.

## Képzés és árak, mindhárom nép

A nem egyedi egységek alap képzési költsége a korábbi ár pontos kétszerese. A képzési alapidők a korábbi idő kétszeresére, egész másodpercre rendezve változnak. Az egyedi egységek (Mágus, Troll, Nekromanta, Vámpír, Lich) ára nem duplázódik; képzési alapidejük egész másodpercre kerekedik. A gyorsító hatások továbbra is pontosan módosítják az időt.

Az élőhalott termelők végleges alapadatai:

| Egység | Képzési ár | L1 / L2 / L3 / L4 képzés |
|---|---|---|
| Csontváz és Csontváz Íjász | 32 Lélek | 20 / 16 / 12 / 12 mp |
| Zombi | 66 Lélek | 30 / 24 / 18 / 18 mp |
| Szellem | 46 Lélek | 24 / 18 / 14 / 14 mp |
| Nekromanta | 88 Lélek | 26 / 21 / 16 / 16 mp |
| Vámpír | 94 Lélek | 28 / 22 / 17 / 17 mp |
| Lich | 125 Lélek | 33 / 26 / 20 / 20 mp |

## Csontváz

- Csontvért legendás: az aktuális, legfeljebb 90%-os fizikai távolsági ellenállás felét közelharci ellenállásként kapja.
- A holtak átka legendás: a 3 saját Csontvázat megölő ellenséges egység élete végéig az alap Átkot kapja (+25% elszenvedett, −25% okozott sebzés).
- A Csontváz Íjász nem kap külön újratervezést. Az általános ár- és időváltozás rá is vonatkozik.

## Szellem

- Alapból átjár az ellenséges egységeken, a 25% kitérés mellett. A tornyokat továbbra sem kerüli meg.
- Alapsebzés 7, támadásköz 1 mp; 70 HP marad.
- L4/A: távolsági ellenséghez teleportál látótávolságon belül, 12 mp újratöltéssel.
- Új legendás: kitérés után 1,5 mp láthatatlanság. Új célzott támadás nem választhatja; a meglévő lövedékek, területi és időbeli sebzések továbbra is érhetik. Saját oldalon halványan látszik, az ellenfél nézetében eltűnik.
- A meglévő három legendás és az L4/B megmarad.

## Zombi

- Hullabontás L4/B: halálhelyén 2 saját Csontváz keletkezik.
- Fertőző hulla: +2 / +3 / +4 méregpont gyakori / ritka / epikus változatban.
- A méreg meglévő, önmagában nem halálos működése változatlan.

## Nekromanta

- A halál szeszélye legendás: a Nekromanta által megölt egység 50% eséllyel saját véletlenszerű élőhalottként támad fel.
- Túlvilági kavalkád legendás: az alapidézés meglévő élőhalott típusokból véletlenszerűen választ; az egyedi típusokat is tartalmazza.
- Az idézés darabszáma, 20 mp-es alap-CD-je, élettartama és sereghely-mentessége megmarad. A Kísértetidézés +1 darabja megmarad, de a véletlen típusválasztás felülírja a Szellemre cserélést. A külön Zombikat adó Rothadó kíséret megmarad.
- A feltámasztás közös holttest-elsőbbséget használ, így ugyanaz a halál nem ad két ütköző feltámasztást. Ideiglenes forrás nem alakítja az utódját korlátlan élettartamú egységgé.

## Vámpír

- L4/A Hipnózis: automatikusan átállít egy ellenséges egységet. Amikor az adott Vámpír meghal vagy eltűnik, az irányított egységei visszatérnek eredeti oldalukra. Nincs külön egycélpontos korlát; újratöltés 14 mp.
- A kölcsönzött oldal az azonos egység feltámadásakor is megmarad, és a vezér halálával megszűnik. Az új oldal nem okoz baráti tüzet a korábban indított támadásokból.
- Harapás legendás: automatikus közelharci képesség, dupla sebzés és az okozott tényleges HP-sebzéssel egyező gyógyulás, 7 mp újratöltés. Nem számolja rá másodszor az alap életlopást; a túlgyógyítást a Vérpajzs kezeli.
- Vérszagra: csak a tényleges támadási/képességvégrehajtás kapcsolja le a sebességet, a közeli célpont puszta megléte és a beérkező lövések nem.
- A visszavont +1 Vámpír-képzés és a felezett képzés/fél HP lap nem kerül be.

## Lich

- 3 mp-enként kapcsol új sugarat. A Mohó kötelék továbbra is kapcsolásonként +1 különböző célpontot ad.
- A sebzésfejlesztés egyformán növeli a kezdő sugársebzést és a másodpercenkénti növekedést. A külön Erősödő sorvasztás lap megszűnik.
- Falánk lélek, sima fejlesztés: +10 / +15 / +20% kapott gyógyulás minden forrásból, a saját sugárgyógyulást is beleértve.
- Lélekroppantás törölve; a tíz másodperces kivégzés nem aktiválható régi mentésből sem.
- Örök éhség az L4/A helyett saját legendás: halott célpontról új ellenségre ugrik a sugár, megmaradó sebzésnövekedéssel.
- L4/A Lélekháló: minden 10 m-en belüli ellenségre sugarat kapcsol, 20 mp újratöltés.
- L4/B Bénító kötelék: az új sugár első 2,5 másodpercében kábítja a célpontot.
- Átkozott kötelék legendás: a kapcsolt ellenség az alap Átkot kapja, amíg tart a kapcsolat.
- Lélekszakadás legendás: kapcsolt ellenség halálakor 3 m sugárban a sugár aktuális másodpercenkénti sebzésével sebez. Láncreakciók is működnek; feldolgozásuk sorba rendezett.
- A meglévő sugár a kapcsolási hatótáv elhagyása után is megmarad: erről nem született új változtatási döntés.

## Kezdeti megvalósítási értékek

A korábban nem számszerűsített Szellem-látótáv 34 m, a Hipnózis hatótávja 10 m. A véletlen típusválasztás egyenletes a hét meglévő élőhalott között; az ölés utáni új egység teljes HP-val jelenik meg. A véletlenül idézett Nekromanták használhatják meglévő idézésüket; rájuk is érvényes az élettartam és a közös technikai idézetkorlát. Ezek később külön balanszolhatók.

## Megjelenítés és ellenőrzés

Az új lapok a közös, játékban és lexikonban használt katalógusba kerülnek, termelőszint-előfeltételekkel és a meglévő frakciókeretekkel. Illusztrációik meglévő jóváhagyott élőhalott festményeket használnak. A teleport, Hipnózis, Harapás és Lélekháló vizuális jelzést kap; a képességvégrehajtás a meglévő egységpózokat használja.

A célzott tesztek a képességeket, feltámadási elsőbbségeket, ideiglenes irányítást és vegyes csatát ellenőrzik. Valódi kétoldalas böngészős pillanatképteszt ellenőrzi a tükrözött multiplayer-állapotot és a Hipnózis megszűnését. A teljes korábbi tesztsor a kiadás része.
