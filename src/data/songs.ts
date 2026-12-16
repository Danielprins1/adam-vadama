/**
 * Zangboek (Shiron). Alleen liederen die vrij te gebruiken zijn: traditionele en liturgische
 * teksten, . Overige titels staan als naam in OTHER.
 * Strofen worden gescheiden door een lege regel.
 */
export type Song = { id: string; title: string; he?: string; ph?: string; nl?: string; nlLabel?: string; en?: string; note?: string };

export const SONGS: Song[] = [
  {
    id: 'adon-olam', title: 'Adon Olam',
    he: `אדון עולם אשר מלך
בטרם כל יציר נברא

לעת נעשה בחפצו כל
אזי מלך שמו נקרא

ואחרי ככלות הכל
לבדו ימלוך נורא

והוא היה והוא הווה
והוא יהיה בתפארה

והוא אחד ואין שני
להמשיל לו להחבירה

בלי ראשית בלי תכלית
ולו העוז והמשרה

והוא אלי וחי גואלי
וצור חבלי בעת צרה

והוא נסי ומנוס לי
מנת כוסי ביום אקרא

בידו אפקיד רוחי
בעת אישן ואעירה

ועם רוחי גויתי
יי לי ולא אירא`,
    ph: `Adon olam asjeer malach
beterem kol jetsier nivra
le’eet na’asa becheftzo
kol azai melech sjemo nikra.

Ve’acharee kichlot hakol
levado jimloch nora
vehoe haja vehoe hove
vehoe jijee betif’ara.

Vehoe echad ve’een sjeni
lehamsjil lo lehachbira
beli resjiet, beli tachlit
velo ha’oz vehamisra.

Vehoe eli, vechai ĝo’ali
vetsoer chevli be’et tzara
vehoe nisi oemanos li
menat kosi bejom ekra.

Bejado afkied roechi
be’et iesjan va’ira
ve’iem roechi ĝeviejati
adonai li velo ira.`,
    nl: `De Heer van tijd en ruimte, die Koning
was voor enig schepsel was geschapen
toen door zijn wil alles ontstond
toen reeds heette Hij Koning.

Als alles zal ophouden te bestaan,
zal Hij toch in eenzaamheid
de Ontzagwekkende Koning blijven.
Hij was, Hij is, en Hij zal zijn in luister.

Hij is een, er is geen tweede
die aan Hem gelijk is
Hij is zonder begin en zonder einde
aan Hem is de macht en de heerschappij.

Hij is mijn God, waarlijk mijn Redder
Een rots bij verriet in moeilijke tijden
Hij wijst mij de weg, Hij is mijn schuilplaats
Hij troost mij, als ik Hem roep.

Aan Zijn hand vertrouw ik mijn ziel toe
als ik ga slapen, en als ik ontwaak
en met mijn ziel mijn lichaam ook.
mijn God is bij mij, ik heb geen vrees.`,
  },
  {
    id: 'david-melech-jisrael', title: 'David, melech Jisrael',
    he: `דוד מלך ישראל
חי חי וקים

דוד מלך ישראל
חי חי וקים

דוד מלך ישראל
חי חי וקים`,
    ph: `David, melech Jisrael
chai, chai, vekajam.

David, melech Jisrael
chai, chai, vekajam.

David, melech Jisrael
chai, chai, vekajam.`,
    nl: `David, koning van Israël
levend, levend en wel.

David, koning van Israël
levend, levend en wel.

David, koning van Israël
levend, levend en wel.`,
  },
  {
    id: 'eliahoe-hanavi', title: 'Eliahoe Hanavi',
    ph: `Eliahoe hanavi
elijahoe hatisbi
elijahoe hagiladi
bimhera javo eleenoe
iem masjiach, ben david
biemhera javo eleenoe
iem masjiach, ben david.`,
    nl: `Elijahoe de profeet
Elijahoe de Tisjbiet
Elijahoe de Gilead
moge hij snel komen
met de Messias, de zoon van David
moge hij snel komen
met de Messias, de zoon van David.`,
  },
  {
    id: 'hava-nagila', title: 'Hava nagila',
    he: `הבה נגילה, הבה נגילה
הבה נגילה ונשמחה

הבה נגילה, הבה נגילה
הבה נגילה ונשמחה

הבה נרננה, הבה נרננה
הבה, הבה נרננה

עורו, עורו אחים
עורו אחים בלב שמח`,
    ph: `Hava
naĝila hava
naĝila hava
naĝila veniesmecha.

Hava
naĝila hava
naĝila hava
naĝila veniesmecha

Hava neranena
hava neranena
hava, neranena, veniesmecha

Hava neranena
hava neranena
hava, neranena, veniesmecha

Oeroe
oeroe achiem
oeroe achiem belev sameach
oeroe achiem belev sameach

Oeroe achiem belev sameach
oeroe achiem belev sameach
oeroe achiem, oeroe achiem
belev sameach.`,
    nl: `Kom
laten wij vrolijk
laten wij vrolijk
vrolijk en blij zijn

Kom
laten wij vrolijk
laten wij vrolijk
vrolijk en blij zijn

Kom, laten wij zingen
kom, laten wij zingen
kom, kom, laten wij zingen

Kom, laten wij zingen
kom, laten wij zingen
kom, kom, laten wij zingen

Word wakker
word wakker, broers
word wakker, broers en wees opgewekt
word wakker, broers en wees opgewekt

word wakker, broers en wees opgewekt
word wakker, broers en wees opgewekt
word wakker, broers
word wakker, broers
en wees opgewekt`,
  },
  {
    id: 'hevenoe-sjalom-alechem', title: 'Hevenoe sjalom alechem',
    he: `הבאנו שלום עליכם
הבאנו שלום עליכם
הבאנו שלום עליכם
הבאנו שלום, שלום, שלום עליכם`,
    ph: `Hevenoe sjalom alechem
hevenoe sjalom alechem
hevenoe sjalom alechem
hevenoe sjalom, sjalom sjalom alechem.`,
    nl: `Wij brachten vrede tot u
wij brachten vrede tot u
wij brachten vrede tot u
wij brachten vrede, vrede,
vrede tot u`,
  },
  {
    id: 'hinee-lo-janoem', title: 'Hinee lo janoem',
    he: `הנה לא ינום ולא יישן
שומר ישראל`,
    ph: `Hinee lo janoem
ve’lo jishan
lo janum ve’lo jishan
Hinee lo janum
ve’lo jeshan
shomer Jisrael

Im HaSjem lo jivneh vajit shav amloe vonav bo
Im HaSjem lo jishmar ir shav shakad shomer`,
    nl: `De HEER zal u steeds gadeslaan
Opdat Hij in gevaar
Uw ziel voor ramp bewaar’
De HEER, ‘t zij God in of uit moogt gaan
En waar God u heen moogt spoeden
Zal eeuwig u behoeden`,
  },
  {
    id: 'hinee-ma-tov', title: 'Hinee ma tov',
    he: `הנה מה טוב ומה נעים
שבת אחים גם יחד

הנה מה טוב ומה נעים
שבת אחים גם יחד

הנה מה טוב, הנה מה טוב
לי לי לי לי לי לי לי לי לי לי`,
    ph: `Hinee ma tov oema najiem
sjevet achiem ĝam jachad.

Hinee ma tov oema najiem
sjevet achiem ĝam jachad.

Hinee ma tov, hine ma tov
lai lai lai lai lai lai lai lai lai lai.

Hinee ma tov, hine ma tov
lai lai lai lai lai lai lai lai lai lai.`,
  },
  {
    id: 'kol-haolam-koelo', title: 'Kol haolam koelo',
    he: `כל העולם כולו
גשר צר מאוד
גשר צר מאוד
גשר צר מאוד

והעיקר
לא לפחד כלל`,
    ph: `Kol haolam koelo
gesjer tsar me’od
gesjer tsar me’od
gesjer tsar me’od.

Kol haolam koelo
gesjer tsar me’od
gesjer tsar me’od.

Veha’ikar, veha’ikar
lo lefached
lo lefached klal.

Veha’ikar, veha’ikar
lo lefached klal.`,
    nlLabel: 'Engels',
    nl: `And the main thing to recall
is to have no fear, to have no fear at all
and the main thing to recall is to have no
fear at all.`,
  },
  {
    id: 'lecha-dodi', title: 'Lecha dodi',
    ph: `Lecha dodi liekrat kala
penee sjabbat nekabela.

Sjamor vezachor bediboer echad
hisjmi’anoe el hamejoechad
hasjem echad oesjemo echad
lesjem oeletief’eret velitehila.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Liekrat sjabbat lechoe venelcha
kie hie mekor haberacha
merosj mikedeem nesoecha
sof ma’asee bamachsjava techila.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Miekdasj melech ier meloecha
koemie tze’ie mietoch hahafecha
rav lach sjevet be’emek habacha
ve’hoe jachamol alajiech chemla.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Hietna’ari me’afar koemie
liebsjie biĝdee tief’artech amie
al jad ben jisjai beet halachmi
karva el nafsji ĝe’ala.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Hitorerie, hitorerie
kie ba’orech, koemie oerie
oeri, oeri, sjier daberie
kevod hasjem alajiech niĝla.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Lo tevosjie velo tikalmie
ma tisjtochachie oema tehemie
bach jecheesoe ani’jeej amie
venievneta ier al tiela.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Vehajoe liemsjisa sjosajiech
verachakoe kol mivlajiech
jasis alajiech elohajiech
kiemesos chatan al kala.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Jamien oesmol tiefrotzie
ve’et hasjem ta’aritzie
al jad iesj been partzie
veniesmecha venaĝiela.

Lecha dodi liekrat kala
penee sjabbat nekabela.

Bo’ie besjalom ateret ba’ala
ĝam besiemcha oevetzahala
toch emoenee am seĝoela
bo’ie kala, bo’ie kala.

Lecha dodi liekrat kala
penee sjabbat nekabela.`,
  },
  {
    id: 'osee-sjalom', title: 'Osee sjalom / Od avinoe chai',
    he: `עוד אבינו חי
עם ישראל חי

עושה שלום במרומיו
הוא יעשה שלום עלינו
ועל כל עם ישראל
ואמרו, אמרו אמן

יעשה שלום, יעשה שלום
שלום עלינו ועל כל ישראל

יעשה שלום, יעשה שלום
שלום עלינו ועל כל ישראל`,
    ph: `Od avinoe chai
am jisrael chai

Osee sjalom biemromav
hoe ja’asee sjalom alenoe
ve’al kol jisrael
ve’iemroe amen.

Ja’asee sjalom
ja’asee sjalom
sjalom alenoe
ve’al kol jisrael.

Ja’asee sjalom
ja’asee sjalom
sjalom alenoe
ve’al kol jisrael.`,
    nl: `Onze Vader leeft voort
het joodse volk leeft voort.

Moge Hij die vrede sticht in de hemelen
vrede stichten voor ons
en voor heel Israël
en zegt: ‘Amen’.

Vrede stichten
vrede stichten
vrede voor ons
en voor heel Israël.

Vrede stichten
vrede stichten
vrede voor ons
en voor heel Israël.`,
  },
  {
    id: 'sjabbat-sjalom', title: 'Sjabbat sjalom',
    he: `שבת שלום
שבת שלום ומבורך`,
    ph: `Sjabbat sjalom
sjabbat sjalom oemevorach.`,
    nl: `Een vredige sjabbat
een vredige en gezegende sjabbat.`,
  },
  {
    id: 'sjalom-alechem', title: 'Sjalom alechem',
    he: `שלום עליכם
מלאכי השרת
מלאכי עליון
ממלך מלכי המלכים
הקדוש ברוך הוא

בואכם לשלום
מלאכי השלום
מלאכי עליון
ממלך מלכי המלכים
הקדוש ברוך הוא

ברכוני לשלום
מלאכי השלום
מלאכי עליון
ממלך מלכי המלכים
הקדוש ברוך הוא

צאתכם לשלום
מלאכי השלום
מלאכי עליון
ממלך מלכי המלכים
הקדוש ברוך הוא`,
    ph: `Sjalom alechem
malachee hasjaret
malachee eljon.
Mimelech, malachee ham’lachiem
Hakadosj baroech hoe.

Bo’achem lesjalom
malachee hasjalom
malachee eljon.
mimelech, malachee ham’lachiem
Hakadosj baroech hoe.

Barchoeni lesjalom
malachee hasjalom
malachee eljon.
Mimelech, malachee ham’lachiem
Hakadosj baroech hoe.

Tzetchem lesjalom
malachee hasjalom
malachee eljon.
Mimelech, malachee ham’lachiem
Hakadosj baroech hoe.`,
    nl: `Vrede zij u
dienende engelen
boodschappers van boven
van de Koning, Koning der koningen,
de Heilige, geprezen zij Hij.

Kom in vrede
engelen van vrede
boodschappers van boven
van de Koning, Koning der koningen,
de Heilige, geprezen zij Hij.

Zegen mij met vrede
engelen van vrede
boodschappers van boven
van de Koning, Koning der koningen
de Heilige, geprezen zij Hij.

Ga in vrede
engelen van vrede
boodschappers van boven
van de Koning, Koning der koningen
de Heilige, geprezen zij Hij.`,
  },
];

/** Overige liedjes uit het zangboekje: alleen de titel. `q` is de zoekterm voor tekst en muziek. */
export const OTHER: { t: string; q: string }[] = [
  { t: 'Al kol ele', q: 'Al kol eleh' },
  { t: 'Ani ve’ata', q: 'Ani ve’ata' },
  { t: 'Ein li eretz acheret', q: 'Ein li eretz acheret' },
  { t: 'Erev sjel sjosjaniem', q: 'Erev shel shoshanim' },
  { t: 'Halicha lekesaria (Eli, Eli)', q: 'Eli Eli Halicha lekesaria' },
  { t: 'Jachad', q: 'Yachad lev el lev niftach' },
  { t: 'Lievkot lecha', q: 'Livkot lecha' },
  { t: 'Mitachat lasjamajiem', q: 'Mitachat lashamayim' },
  { t: 'Oef gozal', q: 'Of gozal' },
  { t: 'Prachiem bakane', q: 'Prachim bakaneh' },
  { t: 'Rikma enosjiet echad', q: 'Rikma enoshit achat' },
  { t: 'Salaam', q: 'Salaam od yavo shalom aleinu' },
  { t: 'Sjier lasjalom', q: 'Shir lashalom' },
  { t: 'Ze hakol biesjvilech', q: 'Ze hakol bishvilech' },
  { t: 'Zemer noege', q: 'Zemer noge' },
  { t: 'Basjana haba’a', q: 'Bashana haba’a' },
];
