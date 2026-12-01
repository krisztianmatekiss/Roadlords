# V4.96.0 – Emberi egységek

Az elfogadott egységtervek beépítése. A normál játék, a kampány és az AI–AI teszt ugyanazt a harci rendszert használja. A Kardos előző frissítésben elfogadott működése megmarad.

## Lándzsás

- Résszúrás: a támadás és a másodlagos döfések megkerülik a pajzsot.
- Acélfegyelem: +40% Max HP induló pajzs; minden pajzsát fele sebzés éri.
- A Kitámasztott lándzsa csak a ténylegesen sorba állított ingyenes támadás célpontját jegyzi meg. Kábítva nem támad.
- A közelharci ellenállás a közelharci másodlagos sebzésre is hat.
- A Nyársalók másodlagos találatai megtartják a nyitó támadás sebzésszorzóját.

## Íjász

- Erősebb íj: +8/12/16% hatótáv.
- Hosszúíjászok: megszűnik a távolsági és mágikus célpontok előnyben részesítése.
- Nyílzápor: három külön célpont, három tényleges lövedék, egyenként 60% sebzés. A célpontfoglalás és a rajz ugyanazokat a célpontokat követi; egy sorozat egy nyitó támadást használ el.
- Hátráló íjászok: mozgási bónusz nélkül, fél sebességgel hátrál, lövés közben megáll.
- Szabad lővonal: +30% támadási sebesség saját közelharcos fedezet nélkül. A lőtávon belüli, előrefelé eső 10 m széles sávban vizsgálja a saját közelharcosokat.
- Közeli halál: 25% helyett 200% közeli sebzés. A közelség valódi térbeli távolságot használ.
- Tűzzel edzett nyilak: 10 méteren belüli Mágus mellett a kilőtt nyíl 3 Égést ad. Az Íjász vagy Mágus termelőjének L4 szintje feloldja.

## Lovag

- Vértes lovagok: −50% mozgási sebesség.
- Harci mén: +10/15/20% mozgási sebesség.
- Lendület: a pozitív mozgásisebesség-bónusz felét adja sebzésként.
- Elsöprő roham: az első ellenséges épületig áthalad az egységeken, és az útjába kerülő ellenségeket egyszer sebzi. Az épületnél rendes harcra vált. Továbbra is támadható.
- Áttörés: 10 m támadás nélküli mozgás után a támadás a gyalogosokat 1 mp-re kábítja és 4 m-rel hátralöki. Roham alatt minden elért gyalogosra hat. Lovasságra, mágikus és ostromkategóriára nem.
- A roham ütközései nem fogyasztják a Kocsma és a Rohamlovasság rendes nyitó támadását.

## Pap

- Gyors gyógyítás: +4/6/8% gyógyítási sebesség, a külön gyógyítási időközre.
- Szent visszacsapás helyett Szent robbanás: rövid, önmagában érthető szöveg; névleges gyógyítóerejével sebez.

## Katapult

- Alapból 3 m sugarú területi találat.
- Nagyobb lövedékek: +10/15/20% kőméret és becsapódási sugár, a korábbi épületsebzés-bónusz helyett.
- Trebuchet: −40% mozgási sebesség; a többi elfogadott módosító marad.
- Kőzápor: 3–5 eltérő méretű kő; méretükhöz igazodó sebzés és terület. A kövek lövésenként egy normál lövés összsebzését osztják el.
- Mozgó ostrom: +100% mozgási sebesség, a Távolsági ostrom helyett.
- Kettős hajítás: dupla lövedékszám és két lövésnyi összsebzés.
- Ostromlökés marad. Tüzérségi bemérés törölve.

## Mágus

- Szélesebb tűzgolyó: +10/15/20% sugár.
- Tűzmágusok: dupla sugár, a találattal azonos értékű Égés; rövid leírás.
- Lángszóró a fagyos ág helyén: −50% hatótáv, 5 mp-es lángcsóva, 12 mp-es újratöltés az indítástól. Másodpercenként a Mágus sebzésével azonos Égést ad. Rendes támadása közben is működik, kábítás megszakítja.
- Lángcsóva a botból, rendes tűzgolyó a szabad kézből.
- Mágikus sokszorosítás: több torony építhető, ötszörös építési áron.
- Háromszoros varázslat: három valódi tűzgolyó, fele sebzéssel és fele területen. A sugár √2-vel osztódik.
- Táplált lángok: +2/3/4 Égés minden saját Égést okozó hatásra, beleértve a nyilakat és az aurát.
- Heves lángok: +50% teljes égési sebzés, −1 mp égési idő. Két felvétel maximum: +100%, 2 mp.
- Tűzaura: 10 méteren belüli szövetségesre, 10 mp időtartam, 10 mp újratöltés. Támadói 4 Égést kapnak. Az aurák nem adódnak össze egy célponton.
- Mágikus oltalom törölve.

## Felület és kompatibilitás

- Az állapotok a lexikonban saját, színes jelölésű pergamenpanelt és kontrasztos szöveget kapnak.
- A kártyák és a lexikon a közös élő katalógusból kapják az új hatásokat és ritkaságokat.
- A roham, a tűzaura, a lángszóró és a változatos kövek multiplayer-adatként is továbbítódnak; a sebzés a hoston számolódik.
- Multiplayer szabályverzió: 44. A régi és az új kliens nem kerülhet eltérő szabályokkal ugyanabba a meccsbe.
- A 10 pontos meccs előtti bónuszrendszer továbbra is tervezés alatt marad.
