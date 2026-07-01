export interface BudgetCategory {
  id: string;
  name: string;
  percentage: number; // percentage of total tax & levy collected (adds up to 100%)
  colorVar: string; // CSS variable name for color
  icon: string; // Emoji or SVG path identifier
  shortDescription: string;
  longDescription: string;
  examples: string[];
}

export const budgetCategories: BudgetCategory[] = [
  {
    id: "pensions",
    name: "Důchody a sociální pomoc",
    percentage: 38.0,
    colorVar: "--color-pensions",
    icon: "👴",
    shortDescription: "Výplata starobních důchodů, invalidních důchodů a sociálních dávek potřebným.",
    longDescription: "Tato největší kapitola veřejných výdajů kryje zejména starobní důchody pro seniory, invalidní a vdovské/sirotčí důchody. Patří sem také podpora rodin (rodičovský příspěvek, mateřská), dávky v nemoci (nemocenská), podpora v nezaměstnanosti a pomoc lidem v hmotné nouzi či se zdravotním postižením.",
    examples: [
      "Starobní, invalidní a pozůstalostní důchody",
      "Rodičovské příspěvky a porodné",
      "Nemocenská (při pracovní neschopnosti)",
      "Příspěvky na bydlení a pomoc v hmotné nouzi"
    ]
  },
  {
    id: "health",
    name: "Zdravotnictví",
    percentage: 19.0,
    colorVar: "--color-health",
    icon: "🏥",
    shortDescription: "Financování lékařské péče, nemocnic, sanitek a nákupu léků.",
    longDescription: "Téměř pětina všech odvodů putuje přímo do zdravotnictví. Tyto peníze jsou spravovány zdravotními pojišťovnami a státem a financují bezplatnou lékařskou péči, provoz nemocnic, platy lékařů a zdravotních sester, nákup drahých léků a přístrojů a fungování rychlé záchranné služby.",
    examples: [
      "Provoz nemocnic a ambulancí",
      "Úhrady lékařských zákroků a vyšetření pojišťovnami",
      "Příspěvky na předepsané léky",
      "Letecká a pozemní záchranná služba"
    ]
  },
  {
    id: "education",
    name: "Školství a vzdělávání",
    percentage: 11.0,
    colorVar: "--color-education",
    icon: "🎓",
    shortDescription: "Provoz mateřských, základních, středních a vysokých škol a platy učitelů.",
    longDescription: "Tato částka financuje budoucnost země. Zajišťuje bezplatné vzdělávání od mateřských škol přes základní a střední školy až po veřejné univerzity. Kryje platy pedagogů i nepedagogických pracovníků, údržbu školních budov, učební pomůcky a státní podporu vědy, výzkumu a inovací.",
    examples: [
      "Platy učitelů na základních a středních školách",
      "Financování chodu veřejných vysokých škol",
      "Podpora vědeckých výzkumů a akademických institucí",
      "Školní pomůcky a vybavení učeben"
    ]
  },
  {
    id: "transport",
    name: "Doprava a infrastruktura",
    percentage: 8.0,
    colorVar: "--color-transport",
    icon: "🛣️",
    shortDescription: "Stavba a opravy dálnic, silnic a železnic a dotace na veřejnou dopravu.",
    longDescription: "Peníze investované do mobility a infrastruktury. Zahrnují výstavbu nových dálnic, opravy silnic I., II. a III. třídy, modernizaci železničních koridorů a dotování regionální i dálkové autobusové a vlakové dopravy, aby byla dostupná pro každého.",
    examples: [
      "Výstavba nových dálničních úseků",
      "Rekonstrukce opotřebovaných silnic a mostů",
      "Modernizace vlakových tratí a nádraží",
      "Dotace na slevy jízdného a linkovou dopravu"
    ]
  },
  {
    id: "defense",
    name: "Obrana a bezpečnost",
    percentage: 7.0,
    colorVar: "--color-defense",
    icon: "🛡️",
    shortDescription: "Armáda, Policie ČR, hasiči, vězeňství a fungování soudního systému.",
    longDescription: "Zajištění vnitřní i vnější bezpečnosti země. Zahrnuje financování Armády ČR (plnění závazků NATO, nákup techniky), Policie ČR (prevence a vyšetřování kriminality, bezpečnost na silnicích), Hasičského záchranného sboru, vězeňské služby a provoz soudů, které zajišťují spravedlnost.",
    examples: [
      "Modernizace výzbroje a výstroje Armády ČR",
      "Platy a technika policistů a hasičů",
      "Provoz soudů a státních zastupitelství",
      "Ochrana hranic a krizové řízení při katastrofách"
    ]
  },
  {
    id: "admin",
    name: "Správa státu a úřady",
    percentage: 5.0,
    colorVar: "--color-admin",
    icon: "🏛️",
    shortDescription: "Provoz ministerstev, úřadů, digitalizace státu a platy úředníků.",
    longDescription: "Náklady na chod státního aparátu. Patří sem platy státních úředníků na ministerstvech, finančních úřadech, úřadech práce či katastrech. Dále tyto prostředky financují digitalizaci státní správy (Portál občana, datové schránky), diplomatické zastoupení v zahraničí a chod parlamentu a prezidenta.",
    examples: [
      "Provoz úřadů práce, finančních a sociálních úřadů",
      "Rozvoj digitálních služeb (Portál občana, eDoklady)",
      "Provoz Senátu, Poslanecké sněmovny a Kanceláře prezidenta",
      "Zastupitelské úřady a ambasády ČR v zahraničí"
    ]
  },
  {
    id: "debt",
    name: "Úroky ze státního dluhu",
    percentage: 4.0,
    colorVar: "--color-debt",
    icon: "💸",
    shortDescription: "Poplatky a úroky z dříve nahromaděného dluhu České republiky.",
    longDescription: "Protože stát dlouhodobě hospodaří s deficity (utrácí víc, než vybere), musí si půjčovat vydáváním státních dluhopisů. Tato položka nepředstavuje splácení samotného dluhu, ale pouze úroky (náklady na obsluhu státního dluhu), které stát musí investorům a bankám každoročně platit.",
    examples: [
      "Úrokové platby držitelům českých státních dluhopisů",
      "Poplatky za správu státního dluhu a emise dluhopisů",
      "Náklady na refinancování starších závazků"
    ]
  },
  {
    id: "other",
    name: "Hospodářství, kultura a ostatní",
    percentage: 8.0,
    colorVar: "--color-other",
    icon: "🌳",
    shortDescription: "Podpora zemědělství, životního prostředí, kultury, sportu a vědy.",
    longDescription: "Položka sdružující ostatní důležité oblasti. Patří sem péče o lesy, vodní toky a ochrana ovzduší, podpora zemědělců, dotace pro sportovní asociace, divadla, muzea, opravy památek, rozvoj venkova a další regionální projekty.",
    examples: [
      "Dotace pro zemědělce a lesnictví",
      "Ochrana přírody, národních parků a čištění vod",
      "Podpora kultury, divadel, památkové péče a galerií",
      "Dotace na sportování dětí a mládeže"
    ]
  }
];
