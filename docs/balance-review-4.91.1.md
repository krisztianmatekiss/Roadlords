# Átnézendő épületek és fejlesztések – V4.91.1

Az aktuális, futó játék definíciói és tényleges működése alapján. Ez javaslatlista: az itt felsorolt hatások számait nem változtattam meg. A 10 méteres Vándorló pestis, a torony körüli mozgás javítása és az új Távolsági célzás epikus külön, jóváhagyott változtatás.

A gyengeséget a helyfoglalás, az építési és fenntartási költség, az aktiválódás gyakorisága, a ritkaság és az alternatív választások együtt adják. A százalékos alapfejlesztések önmagukban nem fölöslegesek. Egy L4-es hatásnál számít a kombináció végső ereje is, nem csak a felépítés nehézsége.

## Elsőként ezeket beszélném át

### 1. Halálos ösztön – ork legendás

**Hatás:** a Warglovas közelharci támadása is használja a lándzsa kritikus esélyét.

**Konkrét probléma:** a Lándzsamesterek legendás minden támadást lándzsadobássá tesz. Ebben a kombinációban nincs közelharci támadás, amit a Halálos ösztön javíthatna. A kínálat jelenleg nem zárja ki a két lapot egymás mellett.

**Javaslat:** elsőként a két lap viszonyát rendezném. A közelharci ágat kapjon más, önálló előnyt, vagy a megszűnt támadást javító lapot cseréljük/tiltsuk megfelelően. A puszta kínálati tiltás csak az egyik felvételi sorrendet oldaná meg: a már felvett lapot sem szabad utólag értéktelenné tenni.

Kód: [ork harci hatások](../src/factions/orc-support.js), [Lándzsamesterek](../src/data/orc-expansion.js).

### 2. Halhatatlanság – élőhalott epikus

**Hatás:** felvételenként +3 százalékpont esély arra, hogy az elesett Lich teljes HP-val visszatérjen a saját kapuhoz.

**Probléma:** kizárólag epikus, mégis egyetlen példánnyal 100 halálból átlagosan csak 3 visszatérést ad. A visszatért Lich újra végigmegy az úton, és az előző sugár felhalmozott sebzését is elveszíti. Sok felvétellel használható, de egy ritka felbukkanású lap induló értéke gyenge.

**Javaslat:** az epikus alapérték vagy az újjáéledés minősége igényel javítást. Nem törölném automatikusan, mert a Lich túlélésének ez különleges útja.

Kód: [ritkaságok](../src/progression/upgrade-rarities.js), [visszatérés](../src/factions/undead/combat.js).

### 3. Rabszolgatábor – ork épület

**Hatás:** L1-en minden 20 megölt ellenség után tartósan +0,1 fa és +0,1 kő/mp. L2: +0,2; L3: +0,4; L4-en élelem is jár.

**Ár és hely:** 340 fa + 340 kő, 2×2 mező.

**Probléma:** L1-en 100 ölés után még csak +0,5 fa és kő/mp. Két alap Munkatábor ugyanekkora helyen, összesen 300 fáért és 80 kőért már +2 fát és +2 követ ad másodpercenként, szomszédsági bónusz nélkül. A Rabszolgatábor ezt L1-en 400 ölésnél éri utol. Ráadásul a számláló csak álló, aktív tábor mellett gyűlik: elsőként későn lerakva nem kapja meg a korábbi csaták öléseit.

**Javaslat:** az L1-es indulást és a felzárkózást javítanám. Lehetséges irány egy kis alaptermelés, gyorsabb korai skálázódás vagy a korábbi ölések hasznosítása. L3–L4-en, elhúzódó harcban már erős lehet; nem általános törlésre jelölném.

Kód: [ölésszámláló és termelés](../src/factions/orc-support.js).

### 4. Lélekhatalom – élőhalott legendás

**Hatás:** minden teljes 1000 tárolt Lélek után +1% sebzés minden élőhalottnak; halmozható.

**Probléma:** 1000 készletnél +1%, 5000-nél +5%, 10 000-nél +10%. Kis és közepes gazdaságnál nagyon kevés egy legendás választásért, miközben a költekezés azonnal le is veheti a bónuszt. Bankos, nagy készletű végjátékban viszont működhet.

**Javaslat:** a ritkaságát és a készletépítéshez adott tényleges jutalmát gondolnám újra. Nem egyszerűen visszaemelném a régi, túlerős értéket. Fontos: az élőhalottak Lélek-készlete nincs a többi faj raktárkorlátjához kötve, ezért a nagy bankos készletet is számolni kell.

Kód: [készletből számolt sebzés](../src/factions/undead/expansion.js), [gazdasági értékek](../src/data/economy-balance.js).

## További ork jelöltek

### Fosztogatók tábora – főleg L1–L2

**Hatás:** nyitott kapunál a támogatott táborok képzése 5/8/12/20% eséllyel ingyenes erősítést ad; az épület szomszédsági támogatást használ. L4-en az erősítés 8% eséllyel Troll.

**Ár és hely:** 365 fa + 280 kő, 2×2 mező.

L1-en átlagosan 20 képzés ad egy erősítést, ami kevés lehet ekkora beruházásért. Sok gyors szomszédos spawnerrel és L4-en viszont már hasznos. Az alacsony szinteket vizsgálnám, nem a teljes épület létjogosultságát.

### Tartós rontás – gyakori/ritka/epikus

**Hatás:** a Sámán új átkai +1 / +1,5 / +2 másodpercig tartanak.

Az alapátok 4 másodperces, és a Sámán találatai újra alkalmazzák. Ha ugyanazt a célpontot folyamatosan lövi, az extra idő nagy része nem ad további hasznot. Célváltásnál és az Átokterjesztés mellett jobb. Másodlagos előnyt adnék neki, vagy a tartósan megátkozott célpontokkal kapcsolnám össze.

### Goblin íjászok – nem nulla hatású, de félrevezetően kicsi a sebzéselőnye

**Hatás:** +20% sebzés, +40% hatótáv, −15% támadási sebesség.

A közvetlen folyamatos sebzés szorzója 1,20 × 0,85 = 1,02: mindössze +2%. A lap fő értéke a hatótáv, ami valóban hasznos. Újabb sebzésnerfet nem javasolnék; előbb azt döntsük el, hogy ez tisztán biztonságosabb távolsági átalakulás legyen, vagy érdemi támadó előnyt is várunk tőle.

## További élőhalott jelöltek

### Csontkohó – alacsony szinteken

**Hatás:** L1/L2/L3/L4-en minden 10/8/6/4 saját, harcban elesett Csontváz után egy ingyenes Zombi. A harcban megölt idézettek számítanak; az idővel eltűnők nem.

**Ár és hely:** 140 Lélek, 2 mező, 0,91 Lélek/mp alapfenntartás.

L1-en 100 halál csak 10 Zombit ad. Kis csontvázforgalomnál a fenntartás és a lassú aktiválódás együtt gyenge, és a Zombik is visszautaznak a helyőrségből. Nekromanta-idézésekkel és sok Csontvázzal viszont van benne kombináció. Elsősorban az L1–L2-t buffolnám; L4-et nem ítélném meg a kezdeti hozamból.

### Túlvilági portál – a mostani drágulás miatt külön vizsgálatra szorul

**Hatás:** a kapuból indulók a saját térfélhatárra érkeznek. L1-en 3 Lélek/mp, minden aktív másodperc után ×1,10.

10 aktív másodperc: 7,78 Lélek/mp; 30 másodperc: 52,35; 60 másodperc: 913,44. A kikapcsolás szüneteltet, de nem nullázza a korábbi drágulást. L4-en ezek az árak feleződnek.

A képesség erős és egyedi. A gond az, hogy néhány használat után az egész meccsre gazdaságtalanná válhat. Dönteni kell: rövid, újratölthető taktikai kitörést akarunk, vagy egyre drágább tartós utánpótlási útvonalat. Most a kettő között van. Ezt a jóváhagyott költségszabályt a mostani javításban nem változtattam meg.

### Sírhatárkő – kevés önálló haszon, fontos kombinációs alap

**Hatás:** L1-en +5 méter saját térfél és +5% térfélnövelés; 140 Lélek, 1 mező, 0,7 Lélek/mp.

Önmagában mindössze 5,25 méterrel viszi előre a határt. Több térfélnöveléssel, Sírszigetekkel, Holtak kertjével és Portállal már sokkal jobb. Nem törölném: inkább több olyan térfélhatás hiányzik, amely miatt a megszerzett területet érdemes birtokolni. Az új toronycélzás ezen a védelmi irányon is segít, de nem növeli a térfélnövelés jutalmát önmagában.

## Emberi jelöltek

### Mesterek Céhe – különösen L1-en

**Hatás:** L1-en 300 másodpercenként egy véletlen épülettípus-fejlesztés, legfeljebb L3-ig; L2: 240 mp, L3: 180 mp. L4: választható fejlesztés 180 mp-enként, vagy véletlen 90 mp-enként.

**Ár és hely:** 210 fa + 210 kő, 3 mező.

Az első szint 5 percig nem ad semmit. Egy 10–12 perces meccsen a későn felépített céh gyakran egyetlen fejlesztést sem termel ki. Rövidebb első várakozással vagy korai egyszeri jutalommal javítanám. A teljes típusra ható fejlesztés értékes lehet, ezért nem önmagában a véletlenszerűség a baj.

### Felhalmozott készletek – legendás

**Hatás:** 500 tárolt össznyersanyagonként +3% képzési sebesség.

1500 összkészletnél +9%, 3000-nél +18%. Korai, raktár nélküli gazdaságnál alig ad valamit, miközben legendás helyet foglal. Nagy raktáras gazdaságnál működhet. A készlettartás jutalmát úgy alakítanám át, hogy a kiadás ne büntesse azonnal a hatását, vagy legyen erősebb induló előnye.

### Közelharci lövészet – legendás, nagyon helyzetfüggő

**Hatás:** az Íjász közvetlen közelről is teljes sebzést okoz a szokásos 25% helyett. A büntetés 3,5 méteren belül számít.

Jól védett hátsó sorban a lap semmit nem változtat. Ha viszont áttörik a frontot vagy a lovasság rájuk ugrik, nagy előny. Nem általános sebzésbuffként kínálnám/értékelném; megfontolható epikus védekező átalakításként, vagy egy kis, közelharcon kívül is használható kiegészítő hatással.

## Amit nem vennék ki csak azért, mert elsőre kicsinek látszik

- **HP- és sebzésfejlesztések:** a build megbízható alapjai; az ismétlődésük nem teszi őket haszontalanná.
- **Lélekbank:** L1-en 1000 Lélek 50 Lélek/perc kamatot ad, miközben az alapfenntartás 72 Lélek/perc. Kamatból így nem tartja el magát, de hitelt is ad, nagy készlettel pedig erősödik. A feladatát kell tisztázni, nem automatikusan buffolni.
- **Piac:** az automataváltás és a +50–200% tároló valós gazdasági szerep. Gyenge, ha nincs túltermelés; erős, ha erre építed a gazdaságot.
- **Aréna, Hajcsárok tábora, Kocsma, Városháza:** elhelyezési és építkezési kombinációkat jutalmaznak. A nagy L4-es kombinációt nem indokolt pusztán a felépítés nehézsége miatt nerfelni.
- **Fertőző hulla (+1 méregpont):** a méreg sebzése a megmaradt méregpontokkal arányos, ezért az extra pont a későbbi tickeket is erősíti; nem pusztán egyetlen extra sebzéspont.

## Mit javaslok sorrendben?

1. A Halálos ösztön / Lándzsamesterek valóban kiürülő kombinációja.
2. A Halhatatlanság epikus induló értéke.
3. A Rabszolgatábor alacsony szintje és késői felzárkózása.
4. A Portál több használat utáni költséglejtője.
5. A többi, helyzettől függő jelölt az adott build céljával együtt.
