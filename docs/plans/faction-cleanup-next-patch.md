# Következő fajpatch – döntések és további jelöltek

Állapot: a V4.94.0-ban megvalósítva. Az alábbi egyeztetési jegyzet történeti feljegyzés; a végleges döntéseket a dokumentum utolsó szakasza és a `docs/patch-4.94.md` tartalmazza. Kiinduló verzió: 4.93.0.

## Elfogadott törlések

- Mesterek Céhe: a Tervtanács ág törlendő; egyetlen L4 fejlesztés marad, a jelenlegi 90 másodperces véletlen fejlesztéssel.
- Ember: Felhalmozott készletek, Közelharci lövészet, Harctéri kiképzés, Várvédők.
- Ork: Fosztogatók tábora épület.
- Élőhalott: Csontkohó épület, Holtak ligete legendás.
- A Falanksz és Átdöfés L4-ekkel való átfedését a felhasználó kifogásolta; a pontos törlés/átalakítás még nincs kimondva.

## Elfogadott működés- és számmódosítások

- Tartós rontás helyére Sámán-átokerősítés: gyakori +4 százalékpont, tehát alap 25% → 29%; ritka és epikus a meglévő 1/1,5/2 skálázással +6 és +8 százalékpont. Az átok végső erősségének maximuma 60%.
- Kritikus csapások: gyakori +2 százalékpont kritikus esély; ritka +3, epikus +4 a meglévő skálázással.
- Vérrel szerzett erő: az induló aktiválódási esély 5% az eddigi 1% helyett; siker esetén továbbra is +1% tartós seregsebzés.
- Túlvilági portál: kikapcsoláskor a felhalmozott drágulás nullázódik, utána 15 másodpercig nem kapcsolható vissza. A szint szerinti alapfenntartás marad a kiindulópont. Az AI és a multiplayer is ugyanazt az állapotot használja majd.
- Élőhalott épületek alapfenntartásait tiszta értékekre rendezni; a 0,98 például 1 legyen. Nem pusztán a kijelzést kell kerekíteni.
- Sötét Őrtorony: minden további saját torony +10%-kal növeli a fenntartását a jelenlegi +25% helyett. A leírásban is szerepeljen.
- Nekromanták szentélye eddigi Csontvázraj ága: kétszeres idézett létszám és kétszeres élettartam; az alap 3 darab / 10 mp helyett 6 darab / 20 mp. A teljes létszámra adott egyéb bónuszok sorrendjét következetesen rendezni kell.
- Sírontás: gyakori +2 százalékpont feltámasztási esély; ritka +3, epikus +4, a meglévő végső esélyplafonnal.
- Wargkarám L4 Lándzsazápor: csak a lándzsadobás sebzését duplázza; a saját ölés utáni dobáslánca megszűnik. A Vérszomjas vadászat külön legendás marad.
- Átokterjesztés: legközelebbi ellenség legfeljebb 10 méteren belül; átvételkor 0,5 másodperc kábítás.
- Csontok ébredése és Síron túli íjászok összevonása: saját élőhalott halálakor összesen 25% eséllyel Csontváz vagy Csontváz Íjász. A két típus közötti eloszlás nincs meghatározva; alapjavaslat 50–50% a sikeres feltámadásokon belül.
- Csontostrom és Kísértetidézés: a külön-külön ígért +1 létszámbónusz adódjon össze; együtt +2 legyen.

## Lexikon és grafika

- Egyetlen L4 fejlesztésnél csak „L4” szerepeljen, „L4/A” és külön ágnév nélkül; például ne kelljen „Kényszermunka” név a Rabszolgatábornál. Valódi választásnál marad L4/A és L4/B.
- Az ork és élőhalott lexikonból a tartalmi darabszámok kiírása kerüljön ki.
- A felhasználó az ork és élőhalott kereteket, különösen a legendásakat kifogásolta. Új keretjavaslat szükséges. A cím, kép, leírás és alsó ritkaságjelölés helye maradjon következetes; külön faji anyaghasználat és visszafogott díszítés. Grafikagenerálás még nem történt ebben az egyeztetésben.

## Még pontosítandó végrehajtási részletek

- Sámán L4 Felerősített átkok jelenleg 25% helyett 50%-os büntetést ad. Javaslat: az új fejlesztés ehhez is százalékpontot adjon, tehát 50 → 54%, végül maximum 60%; ne szorozza meg még egyszer a fejlesztés értékét.
- Vérrel szerzett erő ismételt felvételének esélynövekedése: az új 5%-os alaphoz tartozó példányonkénti lépést még egyeztetni kell. A korábbi döntés +1 százalékpont/példány volt.
- A tiszta fenntartási alapértékek pontos sora nincs jóváhagyva. Egészre kerekítés helyett 0,5-ös lépcsők is megfontolandók, hogy például a 0,46-os Temető ne dráguljon több mint kétszeresére. Kedvezmények és szorzók után ettől még lehet tört a tényleges fogyasztás.
- Törléseknél a pickpool, lexikon, előfeltételek, AI, kampányjutalmak és régi mentésazonosítók együtt tisztítandók.

## További, még el nem fogadott átfedések

| Jelölt | Hatás és probléma |
| --- | --- |
| Ork Zsúfolt kunyhók ↔ élőhalott Sűrített lélekkutak | Mindkét legendás 2×2-ről 1×1-re zsugorít egy gazdasági/kapacitásépületet, és felezi a hozamát. A kútnál a fenntartás is feleződik. Nagyon hasonló helytakarékossági döntés. |
| Ember Leszáll a nyeregből ↔ Hullaház L4 Hullabontás | Elesett Lovagból teljes HP-s Kardos, elesett Zombiból Csontváz: nagyobb egység halálából kisebb közelharcos. Az ember változat történetileg indokolható túlélő lovasként, de mechanikailag ugyanaz a halál utáni második test. |
| Ember Vérszomj ↔ Vámpírkastély L4 Vérvadászat | Kardos ölés után újratámad és 15% Max HP-t gyógyul; Vámpír ölés után közeli célpontra ugrik és ingyen támad, közben alapból életet lop. Mindkettő ölésekből láncoló, öngyógyító közelharcost hoz létre. |
| Ork Harcedzett gyilkosok / Falánk óriások ↔ élőhalott Vérőrület | Elit ork ölésenként +10% sebzés; Troll +5% HP és sebzés; Vámpír +10% támadási sebesség. Több, az egység haláláig növekvő ölésjutalom, külön döntési elem nélkül. |
| Ork Utolsó vérig / Utolsó tombolás ↔ Zombi halálkori méregkitörés | Harcos halálakor 2× saját sebzés, Troll halálakor 25% Max HP körsebzés; Zombi halálakor területi méreg. A méreg eltér a közvetlen sebzéstől, de az összes a saját egység halálát teszi támadó robbanássá; az orkokon belüli két változat különösen közeli. |
| Ember Szent fogadalom ↔ Szent pajzs | Mindkettő a Pap gyógyításához ad 5 másodperces pajzsot: az egyik fix 10-et, a másik 25% Max HP-t. A Szent fogadalomnak más, valóban eltérő hatása is van, ezért nem teljes lapmásolat, de a pajzsos mellékhatása ismétlődik. |

A korábbi listából változatlanul nyitott, de most nem új jelölt: Erődrombolók/Holtak ostroma; Rohamút/Síri menet; globális életlopásos lapok; a Sámán átka és az élőhalott átokosztó legendások; Láncreakció/Kettős ébredés; Rohamalagút/Portál. A felhasználó jelezte, hogy egyes kihagyások szándékosak, ezért ezeket nem szabad automatikusan törlendőnek tekinteni.

## Tervezési különbségtétel

Az elit, a pajzs, a kritikus találat vagy a gyógyítás közös harci eszköz lehet. Nem szükséges minden közös elemet eltüntetni. Az a lényeges átfedés, amikor ugyanaz az esemény lényegében ugyanazt a jutalmat adja két fajnál, és ugyanarra az építkezésre ösztönöz. Az ork ostrompajzs szövetségesre, a Lich élő pajzsa ellenségre továbbít sebzést: hasonló technikai megoldás, de eltérő taktikai működés, ezért önmagában nem első törlési jelölt.

## Végső döntések és megvalósítás – V4.94.0

A felhasználó a patchet engedélyezte. Az előző egyeztetési bejegyzések történeti feljegyzések; eltérésnél ez a szakasz az irányadó.

- Sűrített lélekkutak, ember Vérszomj, Erődrombolók, Vérszomjas horda és Életszüret törölve.
- Falanksz és Átdöfés törölve; a Lándzsás L4 ágai maradnak.
- A **Harcedzett gyilkosok és Falánk óriások** összevonása **Búcsúcsapás** néven: minden saját ork egység harci halálakor egy ingyenes normál támadás, hatótávon belüli célpontra. Nem az Utolsó vérig és Utolsó tombolás összevonásáról van szó; ezek maradnak. A Vámpír Vérőrület is marad.
- Szent fogadalom: a Pap nem támad, kétszeres gyógyítás; saját pajzs és külön gyógyítási gyorsítás nélkül. Szent pajzs: 10% Max HP, továbbra is 5 mp-re.
- Az Átok közös állapot marad. A Sámán L4/B **Bénító átok**: az Átok sebzésbüntetésével megegyező mozgási és támadásisebesség-büntetés, alapból 25%. Az előző kétszeres átokágat váltja fel. A gyakori fejlesztés 25 → 29%-ra emel, minden érintett büntetés legfeljebb 60%.
- Vérrel szerzett erő: első példány 5% aktiválódási esély, minden további példány +1 százalékpont, a korábban jóváhagyott halmozási szabályt megőrizve.
- Alapfenntartások 0,5-ös lépcsőkön; kedvezmény és szorzó után a tényleges érték lehet tört.
- Csontok ébredése: egyetlen 25%-os feltámasztási dobás; siker esetén 50–50% a két Csontváz-típus között. Egy holttestből ezen a hatáson keresztül egy egység jön létre.
- A Szentély rajága a teljes idézett létszámot és élettartamot duplázza; a két +1 legendás létszámbónusza összeadódik a duplázás előtt.
- Három, egyenként hét keretváltozatot mutató látványterv készült: `design/card-frame-plans-4.94/`. **Ezek nincsenek beépítve a játékba.**
- Egységenkénti célzott fejlesztéslista: `docs/unit-upgrades-4.94.md`, géppel újragyűjthető az aktuális futó katalógusból.
