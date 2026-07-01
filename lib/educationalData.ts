export interface TopicItem {
  id: string;
  title: string;
  shortDescription: string;
  icon: string;
  content: {
    sectionTitle: string;
    paragraphs: string[];
    bulletsHeader?: string;
    bullets?: string[];
  }[];
  seoKeywords: string[];
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  description: string;
  colorVar: string;
  topics: TopicItem[];
}

export const educationalCategories: Category[] = [
  {
    id: "volby",
    title: "Volby a zastupitelská demokracie",
    icon: "🗳️",
    description: "Jak funguje volební systém v ČR, koho a jak volíme, a jak se naše hlasy promítají do reálné politiky.",
    colorVar: "--color-education",
    topics: [
      {
        id: "jak-funguje-parlament",
        title: "Volby do Parlamentu ČR",
        shortDescription: "Rozdíl mezi Poslaneckou sněmovnou a Senátem, délka mandátů a přepočet hlasů.",
        icon: "🏛️",
        seoKeywords: ["volby parlament", "poslanecká sněmovna", "senát", "dhondtova metoda", "volební systém čr"],
        content: [
          {
            sectionTitle: "Dvoukomorový parlament České republiky",
            paragraphs: [
              "Parlament ČR se skládá ze dvou komor: Poslanecké sněmovny (200 poslanců) a Senátu (81 senátorů). Zatímco Sněmovna je hlavní zákonodárnou silou a schvaluje zákony i rozpočet, Senát funguje jako ústavní pojistka.",
              "Do Poslanecké sněmovny volíme jednou za 4 roky podle poměrného systému (země je rozdělena na 14 volebních krajů). Aby se strana dostala do Sněmovny, musí překročit hranici 5 % hlasů."
            ]
          },
          {
            sectionTitle: "Jak funguje Senát a většinový systém?",
            paragraphs: [
              "Do Senátu volíme každé 2 roky jednu třetinu senátorů (27 obvodů) na šestileté období. Používá se dvoukolový většinový systém. Pokud kandidát nezíská v 1. kole nadpoloviční většinu, dva nejúspěšnější postupují do 2. kola o týden později.",
              "Tento systém zajišťuje, že každý senátor má silný osobní mandát od voličů ze svého konkrétního regionu a reprezentuje zájmy místních lidí."
            ],
            bulletsHeader: "Klíčové rozdíly mezi komorami:",
            bullets: [
              "Poslanecká sněmovna: 200 členů, mandát 4 roky, poměrný systém, schvaluje státní rozpočet, vyslovuje důvěru vládě.",
              "Senát: 81 členů, mandát 6 let (třetina se mění každé 2 roky), většinový systém, funguje jako ústavní pojistka, nemůže být rozpuštěn."
            ]
          }
        ]
      },
      {
        id: "prezidentske-volby",
        title: "Volba prezidenta republiky",
        shortDescription: "Přímá volba hlavy státu, dvoukolový systém a pravomoci prezidenta ČR.",
        icon: "👑",
        seoKeywords: ["volba prezidenta", "přímá volba", "pravomoci prezidenta", "prezident čr"],
        content: [
          {
            sectionTitle: "Přímá volba hlavy státu",
            paragraphs: [
              "Od roku 2013 volí občané ČR prezidenta přímo (dříve ho volil Parlament). Prezidentský mandát trvá 5 let a tatáž osoba může být zvolena maximálně dvakrát za sebou. Volit může každý občan starší 18 let.",
              "Volba probíhá dvoukolovým většinovým systémem. Pokud v 1. kole žádný z kandidátů nezíská absolutní většinu (více než 50 % odevzdaných hlasů), koná se za dva týdny 2. kolo, do kterého postupují dva nejúspěšnější kandidáti."
            ]
          },
          {
            sectionTitle: "Co prezident reálně dělá a jaké má pravomoci?",
            paragraphs: [
              "Česká republika je parlamentní republikou, což znamená, že výkonná moc je soustředěna v rukou vlády. Prezident plní spíše reprezentativní a moderující roli, přesto má několik zásadních pravomocí.",
              "Jmenuje předsedu vlády (premiéra) a na jeho návrh ostatní členy vlády. Dále jmenuje soudce Ústavního soudu, členy bankovní rady ČNB a má právo vetovat zákony (vrátit je Parlamentu k novému hlasování)."
            ],
            bulletsHeader: "Hlavní pravomoci prezidenta ČR:",
            bullets: [
              "Jmenování premiéra a vlády ČR",
              "Právo veta (vrácení schválených zákonů Sněmovně)",
              "Jmenování bankovní rady České národní banky (ovlivňuje měnovou politiku)",
              "Reprezentace státu navenek a vrchní velení ozbrojených sil"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "dane",
    title: "Daně a daňový systém",
    icon: "💸",
    description: "Proč platíme daně, jaké druhy daní v ČR máme a jak se liší přímé zdanění od nepřímých poplatků.",
    colorVar: "--color-defense",
    topics: [
      {
        id: "proc-existuji-dane",
        title: "Proč platíme daně?",
        shortDescription: "Co jsou to veřejné statky, jak funguje solidarita a proč by bez daní nebyly silnice ani lékaři.",
        icon: "🤔",
        seoKeywords: ["proč platit daně", "veřejné statky", "státní finance", "finanční gramotnost"],
        content: [
          {
            sectionTitle: "Co stát kupuje za naše daně?",
            paragraphs: [
              "Daně jsou povinné platby, které odvádíme státu bez přímého protiplnění. Znamená to, že za zaplacenou daň nedostanete konkrétní zboží, ale stát tyto peníze využije na financování tzv. veřejných statků a služeb.",
              "Veřejné statky jsou věci, ze kterých mají prospěch všichni občané a které by soukromé firmy samy nedokázaly efektivně provozovat (např. armáda, policie, stavba dálnic, osvětlení ulic nebo bezplatné školství)."
            ]
          },
          {
            sectionTitle: "Princip solidarity a přerozdělování",
            paragraphs: [
              "Kromě financování služeb mají daně také přerozdělovací funkci. Lidé s vyššími příjmy platí na daních absolutně (a někdy i procentuálně) více než lidé s nízkými příjmy. Stát pak tyto prostředky využívá k pomoci lidem v nouzi, seniorům nebo hendikepovaným.",
              "Tento systém zajišťuje sociální smír a zabraňuje tomu, aby lidé v nepříznivých životních situacích skončili bez jakýchkoliv prostředků k přežití."
            ],
            bulletsHeader: "Tři hlavní funkce daní:",
            bullets: [
              "Fiskální: Získání prostředků na chod státu a veřejných služeb.",
              "Alokační: Financování věcí, které soukromý sektor nezajistí (silnice, bezpečnost).",
              "Redistribuční: Zmírnění sociálních rozdílů (podpora chudých, důchody)."
            ]
          }
        ]
      },
      {
        id: "prime-vs-neprime-dane",
        title: "Přímé vs. nepřímé daně",
        shortDescription: "Jaký je rozdíl mezi daní z příjmu a DPH, kterou platíme při každém nákupu v obchodě.",
        icon: "🛒",
        seoKeywords: ["přímé daně", "nepřímé daně", "dph", "spotřební daň", "daň z příjmu"],
        content: [
          {
            sectionTitle: "Přímé daně: Platíme je přímo ze své kapsy",
            paragraphs: [
              "Přímé daně jsou vyměřeny přímo konkrétní osobě (fyzické nebo právnické) na základě jejího příjmu nebo majetku. Poplatník je platí přímo státu a nelze je přenést na někoho jiného.",
              "Nejznámějším příkladem je daň z příjmu fyzických osob (kterou vidíte na výplatní pásce) nebo daň z nemovitých věcí (kterou majitel domu platí jednou ročně za to, že vlastní pozemek)."
            ]
          },
          {
            sectionTitle: "Nepřímé daně: Skryté v cenách zboží a služeb",
            paragraphs: [
              "Nepřímé daně jsou zahrnuty v ceně zboží a služeb, které nakupujeme. Platíme je tedy nepřímo při každém nákupu. Obchodník daň vybere od zákazníka a následně ji odvede státu.",
              "Patří sem **DPH (Daň z přidané hodnoty)** se základní sazbou 21 % a **spotřební daně** (které stát uvaluje na zboží, jehož spotřebu chce omezit nebo regulovat – např. tabák, alkohol, benzín)."
            ],
            bulletsHeader: "Příklady obou skupin:",
            bullets: [
              "Přímé daně: Daň z příjmu, daň z nemovitostí, silniční daň.",
              "Nepřímé daně: DPH (základní 21 %, snížená 12 %), spotřební daň (z minerálních olejů, piva, tabáku)."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "rozpocet",
    title: "Státní rozpočet a ekonomika",
    icon: "📊",
    description: "Jak se sestavuje státní rozpočet, co je to státní dluh a jaké úkoly plní Česká národní banka při boji s inflací.",
    colorVar: "--color-pensions",
    topics: [
      {
        id: "tvorba-statniho-rozpoctu",
        title: "Jak se tvoří státní rozpočet?",
        shortDescription: "Proces schvalování rozpočtu, role vlády a Parlamentu, a co se stane v rozpočtovém provizoriu.",
        icon: "📝",
        seoKeywords: ["schvalování rozpočtu", "státní rozpočet", "zákon o státním rozpočtu", "rozpočtové provizorium"],
        content: [
          {
            sectionTitle: "Zákon roku: Sestavení a schválení rozpočtu",
            paragraphs: [
              "Státní rozpočet je nejdůležitějším zákonem roku. Je to finanční plán, který určuje, kolik peněz stát v následujícím roce vybere a jak je rozdělí mezi jednotlivá ministerstva a státní instituce.",
              "Návrh rozpočtu připravuje Ministerstvo financí a schvaluje ho celá vláda. Následně je předložen Poslanecké sněmovně. Pouze Sněmovna má právo rozpočet schvalovat (Senát v tomto procesu nefiguruje)."
            ]
          },
          {
            sectionTitle: "Co je to rozpočtové provizorium?",
            paragraphs: [
              "Pokud se poslancům nepodaří schválit rozpočet do 31. prosince běžného roku, stát začíná hospodařit v tzv. rozpočtovém provizoriu.",
              "V tomto režimu může stát každý měsíc utratit maximálně jednu dvanáctinu výdajů z předchozího roku. Stát nemůže spouštět nové velké projekty a investice, což omezuje rozvoj země."
            ]
          }
        ]
      },
      {
        id: "statni-dluh",
        title: "Státní dluh a dluhopisy",
        shortDescription: "Proč hospodaří stát s deficitem, co jsou státní dluhopisy a jaké úroky za dluh ročně platíme.",
        icon: "💸",
        seoKeywords: ["státní dluh", "deficit rozpočtu", "státní dluhopisy", "dluhová služba"],
        content: [
          {
            sectionTitle: "Jak vzniká státní dluh?",
            paragraphs: [
              "Pokud jsou výdaje státního rozpočtu vyšší než jeho příjmy, vzniká **rozpočtový deficit (schodek)**. Aby stát mohl chybějící peníze získat, musí si je půjčit. Součet všech historických deficitů tvoří **státní dluh**.",
              "Stát si nepůjčuje od bank v běžném smyslu, ale vydává **státní dluhopisy**. To jsou cenné papíry, které si kupují investoři (banky, penzijní fondy, ale i běžní občané). Stát se zaváže, že jim peníze vrátí a bude jim platit úrok."
            ]
          },
          {
            sectionTitle: "Problém s úroky: Dluhová služba",
            paragraphs: [
              "Vysoký státní dluh sám o sobě nemusí zemi zruinovat, pokud ekonomika roste. Problémem jsou však úroky, které stát musí z dluhu každoročně platit (tzv. dluhová služba).",
              "Tyto úroky dnes v ČR činí desítky miliard korun ročně. Jsou to peníze, které stát vybere na daních, ale místo investic do škol, silnic nebo nemocnic je musí odevzdat věřitelům jako poplatek za to, že si v minulosti půjčil."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "penize",
    title: "Peníze, inflace a bankovnictví",
    icon: "🏦",
    description: "Co je to inflace a jak ovlivňuje tvou peněženku? Jak fungují komerční banky, úroky a centrální banka ČNB.",
    colorVar: "--color-health",
    topics: [
      {
        id: "inflace",
        title: "Co je to inflace?",
        shortDescription: "Proč peníze ztrácejí hodnotu, jak ji měří ČSÚ a co s ní dělá Česká národní banka.",
        icon: "📈",
        seoKeywords: ["inflace", "česká národní banka", "spotřební koš", "kupní síla", "úrokové sazby"],
        content: [
          {
            sectionTitle: "Co je to inflace a jak se měří?",
            paragraphs: [
              "Inflace vyjadřuje růst obecné cenové hladiny, tedy situaci, kdy se průměrně zvyšují ceny zboží a služeb. Jinými slovy to znamená, že za stejné množství peněz si koupíte méně věcí než dříve – klesá kupní síla peněz.",
              "Míru inflace v ČR měří Český statistický úřad (ČSÚ). Sleduje ceny tzv. spotřebního koše, což je soubor stovek typických produktů a služeb, které běžná domácnost nakupuje (potraviny, bydlení, energie, doprava, oblečení atd.)."
            ]
          },
          {
            sectionTitle: "Jak s inflací bojuje Česká národní banka?",
            paragraphs: [
              "ČNB (centrální banka) má ze zákona hlavní cíl pečovat o cenovou stabilitu. Snaží se držet inflaci blízko 2 %. Pokud je inflace příliš vysoká, ČNB zvýší své základní úrokové sazby.",
              "Tím zdraží úvěry a hypotéky pro lpidi i firmy. Lidé méně utrácejí a více spoří, firmy méně investují. Poptávka v ekonomice klesne, což donutí prodejce zpomalit zdražování a inflace začne klesat."
            ],
            bulletsHeader: "Dva hlavní dopady vysoké inflace:",
            bullets: [
              "Znehodnocování úspor: Peníze uložené na běžném účtu bez úročení ztrácejí reálnou hodnotu.",
              "Růst životních nákladů: Ceny potravin, energií a služeb rostou rychleji než platy a mzdy, což snižuje životní úroveň."
            ]
          }
        ]
      },
      {
        id: "bankovnictvi",
        title: "Jak fungují banky a úroky?",
        shortDescription: "Rozdíl mezi ČNB a běžnou bankou, jak funguje složený úrok a jak se vyhnout dluhové pasti.",
        icon: "💳",
        seoKeywords: ["komerční banka", "složený úrok", "běžný účet", "úročení", "úvěr", "dluhová past"],
        content: [
          {
            sectionTitle: "Rozdíl mezi centrální bankou a komerčními bankami",
            paragraphs: [
              "Česká národní banka (ČNB) je bankou státní a centrální. Běžný občan si v ní nemůže založit účet. ČNB určuje pravidla pro finanční trh, vydává české bankovky a mince a dohlíží na ostatní banky.",
              "Komerční banky (např. Česká spořitelna, ČSOB, KB atd.) jsou soukromé firmy. Nabízejí služby lidem a firmám – zakládají běžné a spořicí účty, poskytují úvěry a zprostředkovávají platby."
            ]
          },
          {
            sectionTitle: "Kouzlo a nebezpečí úroků: Složený úrok",
            paragraphs: [
              "Úrok je cena peněz. Pokud si peníze uložíte na spořicí účet, banka vám platí úrok (odměnu) za to, že vaše peníze může půjčit dál. Pokud si od banky peníze půjčíte (úvěr, hypotéka), platíte úrok vy jí jako poplatek za půjčení.",
              "Složený úrok znamená, že se úročí nejen původní vložená částka, ale i dříve připsané úroky (úroky z úroků). U spoření to dlouhodobě vytváří exponenciální růst úspor, u dluhů (zejména nevýhodných mikropůjček) to naopak může vést k rychlému pádu do dluhové pasti."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "duchody",
    title: "Důchody a sociální systém",
    icon: "👵",
    description: "Jak funguje průběžný důchodový systém, co je to mezigenerační solidarita a proč by se studenti měli na důchod připravovat už teď.",
    colorVar: "--color-pensions",
    topics: [
      {
        id: "duchodovy-system",
        title: "Jak fungují státní důchody?",
        shortDescription: "Princip průběžného důchodového systému, mezigenerační solidarita a dopad demografické krize.",
        icon: "🤝",
        seoKeywords: ["důchodový systém", "průběžný systém", "mezigenerační solidarita", "demografická krize"],
        content: [
          {
            sectionTitle: "Průběžný systém (Pay-as-you-go)",
            paragraphs: [
              "Státní důchodový systém v ČR funguje jako průběžný (pay-as-you-go). To znamená, že peníze, které stát vybere na sociálním pojištění od současných zaměstnanců a firem, se okamžitě vyplatí současným starobním důchodcům.",
              "Tento systém je založen na principu mezigenerační solidarity – současná pracující generace živí generaci v důchodu a předpokládá se, že budoucí pracující generace zase uživí ji."
            ]
          },
          {
            sectionTitle: "Demografická krize a stárnutí populace",
            paragraphs: [
              "Hlavním problémem průběžného systému je stárnutí populace. Rodí se méně dětí a lidé se dožívají vyššího věku. V budoucnu tak bude na jednoho důchodce připadat stále méně pracujících lidí.",
              "Aby systém zůstal finančně udržitelný, stát musí buď zvyšovat sociální pojištění, zvyšovat věk odchodu do důchodu, nebo snižovat výši budoucích státních důchodů."
            ]
          }
        ]
      },
      {
        id: "investovani-stari",
        title: "Jak se zajistit na stáří a investovat?",
        shortDescription: "Proč se nespoléhat jen na stát, jak funguje penzijní spoření a síla dlouhodobého investování.",
        icon: "📈",
        seoKeywords: ["penzijní spoření", "investování na stáří", "akcie etf", "složený úrok", "finanční rezerva"],
        content: [
          {
            sectionTitle: "Proč státní důchod studentům stačit nebude",
            paragraphs: [
              "Vzhledem k demografickému vývoji je jisté, že budoucí státní důchody budou v poměru k průměrným mzdám nižší než dnes. Spoléhat se výhradně na státní pokladnu představuje vysoké riziko chudoby ve stáří.",
              "Proto je nezbytné začít si budovat vlastní finanční majetek už od mládí. Čím dříve člověk začne, tím menší částku musí měsíčně odkládat, aby dosáhl stejného výsledku."
            ]
          },
          {
            sectionTitle: "Dlouhodobé investování a doplňkové penzijní spoření",
            paragraphs: [
              "Kromě státem podporovaného doplňkového penzijního spoření (DPS) s příspěvkem státu a zaměstnavatele je dnes populární přímé investování do široce diverzifikovaných akciových ETF fondů.",
              "Při investičním horizontu 30 až 40 let (od studentských let do důchodu) se naplno projeví síla složeného úročení – i malé pravidelné částky (např. 1 000 Kč měsíčně) se mohou díky reinvestování výnosů proměnit v miliony korun."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "eu",
    title: "Evropská unie a Euro",
    icon: "🇪🇺",
    description: "Jak fungují instituce EU, co přináší členství v Unii České republice a jaké jsou ekonomické debaty o zavedení eura.",
    colorVar: "--color-education",
    topics: [
      {
        id: "jak-funguje-eu",
        title: "Jak funguje EU a co nám přináší?",
        shortDescription: "Role hlavních institucí EU, schengenský prostor, volný trh a financování z evropských fondů.",
        icon: "🌍",
        seoKeywords: ["evropská unie", "evropský parlament", "volný trh", "schengenský prostor", "evropské fondy"],
        content: [
          {
            sectionTitle: "Základní pilíře a instituce Evropské unie",
            paragraphs: [
              "EU je unikátní hospodářské a politické partnerství 27 evropských států. Funguje na základě smluv schválených všemi členy. Hlavními institucemi jsou Evropská komise (navrhuje zákony), Evropský parlament (poslanci přímo volení občany schvalují zákony) a Rada EU (zástupci vlád členských zemí).",
              "České zákony jsou dnes z velké části ovlivněny evropskými směrnicemi a nařízeními, která se snaží sjednotit standardy napříč kontinentem."
            ]
          },
          {
            sectionTitle: "Výhody členství: Schengenský prostor a volný trh",
            paragraphs: [
              "Hlavním ekonomickým přínosem je jednotný vnitřní trh, který umožňuje volný pohyb zboží, služeb, peněz a lidí. Pro studenty je klíčový program Erasmus+ (možnost studovat na VŠ v zahraničí s finanční podporou) a schengenský prostor, díky kterému cestujeme bez hraničních kontrol.",
              "Česko navíc získává miliardy korun z evropských fondů na modernizaci silnic, železnic, škol a ochranu životního prostředí."
            ]
          }
        ]
      },
      {
        id: "cesko-a-euro",
        title: "Česko a Euro",
        shortDescription: "Co je to eurozóna, jaká jsou kritéria pro přijetí eura a jaké jsou ekonomické argumenty pro a proti.",
        icon: "🪙",
        seoKeywords: ["euro", "eurozóna", "přijetí eura", "maastrichtská kritéria", "měnová politika čnb"],
        content: [
          {
            sectionTitle: "Vstup do eurozóny a Maastrichtská kritéria",
            paragraphs: [
              "Při vstupu do EU se Česká republika zavázala, že v budoucnu přijme společnou evropskou měnu euro. Termín přijetí však nebyl stanoven a závisí na politickém rozhodnutí a splnění tzv. Maastrichtských kritérií.",
              "Tato kritéria hodnotí ekonomickou stabilitu země: nízkou míru inflace, zdravé veřejné finance (nízký deficit a státní dluh), stabilitu úrokových sazeb a kurzovou stabilitu."
            ]
          },
          {
            sectionTitle: "Ekonomické pro a proti zavedení Eura",
            paragraphs: [
              "Zastánci eura argumentují odstraněním nákladů na převod měn, stabilnějším prostředím pro exportéry (kteří tvoří základ české ekonomiky) a snížením transakčních rizik pro zahraniční investory.",
              "Odpůrci naopak poukazují na ztrátu samostatné měnové politiky ČNB (stát nemůže nastavovat vlastní úrokové sazby podle specifických potřeb české ekonomiky a ztrácí možnost oslabovat/posilovat korunu jako tlumič ekonomických šoků)."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "samosprava",
    title: "Obec, kraj a místní správa",
    icon: "🏡",
    description: "Kdo rozhoduje v místě tvého bydliště? Jak funguje rozpočet obce a kraje, a jak můžeš sám ovlivnit své okolí.",
    colorVar: "--color-transport",
    topics: [
      {
        id: "obec-a-kraj",
        title: "Kdo rozhoduje v mé obci a kraji?",
        shortDescription: "Rozdíl mezi státem a samosprávou, příjmy obcí a co konkrétně platí z tvých místních poplatků.",
        icon: "🗺️",
        seoKeywords: ["obec", "kraj", "samospráva", "rozpočet obce", "rud", "rozpočtové určení daní"],
        content: [
          {
            sectionTitle: "Samospráva vs. státní správa",
            paragraphs: [
              "Česká republika je rozdělena na 14 krajů a více než 6 200 obcí. Zatímco státní správa vykonává moc státu (úřady práce, katastry), obce a kraje mají tzv. samostatnou působnost – rozhodují o svém vlastním rozvoji sami.",
              "V čele obce stojí zastupitelstvo, rada a starosta (ve velkých městech primátor). V čele kraje pak hejtman a krajské zastupitelstvo."
            ]
          },
          {
            sectionTitle: "Jak obec získává peníze a co financuje?",
            paragraphs: [
              "Obce nezdaňují občany přímo, ale získávají peníze ze sdílených státních daní podle zákona o Rozpočtovém určení daní (RUD). Dále mají příjmy z vlastního majetku (pronájmy) a místních poplatků (za svoz odpadu, ze psů, z lázeňského pobytu).",
              "Z těchto peněz obce financují chod mateřských a základních škol, opravy místních silnic a chodníků, údržbu veřejné zeleně, městskou policii, svoz odpadu a podporu místních spolků a sportovních klubů."
            ]
          }
        ]
      },
      {
        id: "komunalni-volby",
        title: "Jak se volí na místní úrovni?",
        shortDescription: "Komunální a krajské volby, možnost křížkování kandidátů napříč stranami a participativní rozpočet.",
        icon: "🗳️",
        seoKeywords: ["komunální volby", "křížkování", "zastupitelstvo obce", "participativní rozpočet"],
        content: [
          {
            sectionTitle: "Volby do zastupitelstva a křížkování",
            paragraphs: [
              "Komunální volby se konají jednou za 4 roky. Mají specifický systém: volič může hlasovat pro celou stranu, ale také udělit hlasy konkrétním kandidátům z různých kandidátních listin (tzv. křížkování neboli panašování).",
              "Tento systém dává voliči obrovskou svobodu vybrat ty nejlepší osobnosti ze sousedství bez ohledu na to, za jakou stranu kandidují."
            ]
          },
          {
            sectionTitle: "Participativní rozpočet: Rozhoduj o penězích obce přímo",
            paragraphs: [
              "Stále více českých měst a obcí zavádí tzv. participativní rozpočet. Radnice vyčlení část peněz (např. 1 milion Kč) a vyzve občany, aby sami navrhli projekty na zlepšení okolí (dětská hřiště, lavičky, výsadba stromů).",
              "Sousedé pak o těchto návrzích hlasují. Vítězné projekty obec zrealizuje. Je to ideální ukázka přímé demokracie na místní úrovni."
            ]
          }
        ]
      }
    ]
  }
];
