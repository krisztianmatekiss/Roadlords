# V5.1 – Gazdaság és áttekinthetőbb csatatér

## Ár és teljesítmény

A referencia a hét helyes rendszer előtti, ténylegesen fizetett építési ár, az akkori ármódosítókkal együtt. A régi nyers épületdefiníciók 25 fája például a futó játékban már 100 fát jelentett. A rögzített referenciaadatok: `src/seven/economy-reference.js`.

- Az épületpick továbbra is ingyen adja az L1-es példányt. A fizetett kapacitásbővítést hasonlítjuk az újabb régi épület megépítéséhez; az ingyenes kezdőépületek természetesen külön előnyt jelentenek.
- Az egymást követő szintek ára továbbra is ×1,32. A termelők, katonai termelők és férőhelyépületek többletkapacitása ugyanezzel a befektetési súllyal nő.
- A támogatók megtartják a megbeszélt kisebb, szintenkénti hatásnövekedést. Ezek első fejlesztési ára ezért a referenciaépület árának 10%-a, nem egy teljes új termelő ára. A másoló épület teljes referenciaárat használ.
- A főépület külön fejlesztései külön árazásúak. A külön termelő, lakóház és raktár jobb erőforrás-hatékonyságot ad, cserébe épülethelyet foglal.

| Termelő | L1 termelés/mp | L1 → L2 ára | L2 termelés/mp |
| --- | --- | --- | --- |
| Favágó | 2 fa | 100 fa | 4 fa |
| Kővágó | 2 kő | 100 fa | 4 kő |
| Farm | 2 élelem | 100 fa | 4 élelem |
| Munkatábor | 2 fa + 2 kő | 150 fa + 40 kő | 4 fa + 4 kő |
| Vadászház | 1,5 élelem | 100 fa | 3 élelem |
| Lélekkút | 2 Lélek | 220 Lélek | 4 Lélek |

Az emberi termelők és a Munkatábor referenciahozama kedvező régi terepelhelyezést feltételez; a Vadászházé a régi fali/kapubónuszos elhelyezéshez közelít. A Lélekkút a korábbi 4 bevétel − 2 fenntartás = 2 nettó Lélek/mp alapján számol, mivel az új rendszerben nincs épületfenntartás.

Példa: a Favágó első fizetett szintje 100 fáért +2 fa/mp; a következő 132 fáért +2,64 fa/mp. Az ár/kapacitás arány így követhető, nem dráguló árért járó állandó +0,1. A katonai termelők gyorsulása továbbra is növeli a teljes egységköltségből számolt fogyasztást; az egységek egyedi ára és harci statjai ebben a patchben nem változnak.

A főépület induló emberi/ork bevétele mindhárom nyersanyagból 1/mp; élőhalottnál 3 Lélek/mp. Induló készlet: ember 110 fa, 20 kő, 10 élelem; ork 90/20/10; élőhalott 280 Lélek. A korábban elfogadott ingyenes gazdasági kezdőépületek megmaradnak.

## Választások

- Négy külön kezdő épületválasztás. Ezek és az újrapörgetéseik nem számítanak bele a legendás számlálóba. Nincs kötelező Kaszárnya.
- 10 újrapörgetés, 5 kitiltás. Épületlap is kitiltható; a már lerakott példányt a kitiltás nem bontja le. Az épület zárolása a kezdőválasztások között is működik.
- Alap legendásesély 10% kínálatonként; 19 legendás nélküli rendes kínálat után a következő garantált. Újrapörgetés nem növeli a számlálót.
- Legendás dobáskor 50% eséllyel legendás épület, 50% eséllyel legendás fejlesztés kap helyet a vegyes kínálatban. Ha az egyik kategória elfogyott, a másik helyettesíti. Ez kategóriaválasztás, nem négy garantált legendás lap.
- A normál kínálatban legfeljebb két épület szerepel, a többi fejlesztés/pecsét. A normál ritkaságok súlyai továbbra is 70% / 25% / 5%, az elérhető ritkaságok és előfeltételek szűrésével.
- A Bordélyház a 10%-os alapra ad relatív bónuszt; L1-en 20% az esély. Összesített technikai plafon 50%.

## Elrendezés és védelem

- A felső csataegyenes megszűnt. Bal alul kattintható, húzható és billentyűvel kezelhető minitérkép van.
- Nincs városrögzítés, bontógomb, apró főépület-gomb vagy „Következő választás” felirat.
- A főváros a teljes útszélességet lefedi. A felnagyított egyetlen főépületkép helyét a meglévő faji várfal és a rendes térképi épületgrafikákból kirajzolt város veszi át. A belső épületek dekorációk; a sávban kezelt szomszédságokat nem módosítják.
- Mindkét város előtt megszűnt a két külön kaputorony. A város két lövési pontja a korábbi kaputornyok sebzését, 50 m-es hatótávját és 0,85 mp-es alap támadásközét használja. Egyetlen város-HP van; a lövési pontoknak nincs saját életerejük. A három-három úttorony megmarad.
- Az egységek extra 30%-os nagyítása megszűnt, a tornyok mérete ismét a harctér magasságát követi. A világ és a kezelők felbontásfüggő méretezése megmarad.
- A régi fenntartási, városrácsos és támogató-L4 fejlesztések szűrése megmaradt. Az Ostromzsákmány leírásából kikerült az értelmetlen L4-korlát; a Sortűz a város lövési pontjait is egyértelműen jelöli. A megszűnt Gyülekezőtérre épülő Lovasroham kikerült az új készletből. A harci és termelési, ténylegesen működő fejlesztéseket nem töröltük pusztán általánosságuk miatt.

## AI és együttműködés

Az AI ugyanazokat az új árakat és mért termelési különbségeket értékeli mindhárom népnél. Gazdasági szűk keresztmetszetnél félreteszi a kiválasztott termelésfejlesztés árát: a kiképzés nem költheti el újra és újra az erre szánt pénzt. Ha a következő beruházás nem fér a raktárba, először a tárolást bővíti. Megtelt sereg és helyőrség mellett, illetve az elérhető minimum képzési időnél nem vesz további haszontalan kiképzési gyorsítást.

Az online szabályprotokoll 6. A gazdaság, kezdőválasztások, kitiltások, egységhatások és a város lövései továbbra is a host által vezérelt közös állapotból származnak.

A célzott ellenőrzések valódi böngészőben fedik le a kezdést, ár/hozam arányokat, legendás dobási határokat, épületkitiltást, AI-megtakarítást, közös város-HP-t és lövéseket, minitérképet, felbontásokat, kampányt és multiplayer állapotcserét. A balansz játékosmeccsekből tovább finomítható.
