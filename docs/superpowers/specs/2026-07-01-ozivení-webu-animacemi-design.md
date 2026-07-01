# Design: Oživení jakfungujestat.cz interaktivními animacemi

Datum: 2026-07-01
Stav: schváleno k implementaci

## Cíl

Portál jakfungujestat.cz (občanská a finanční gramotnost pro středoškoláky) je vizuálně
suchý — texty s minimem pohybu. Cílem je udělat z něj zážitek:

1. **Celoplošně oživit** web sdílenou animační infrastrukturou (scroll-reveal, počítadla,
   živý hero, micro-interakce).
2. Ke čtyřem klíčovým tématům přidat **vlajkové interaktivní animace**, které daný koncept
   vysvětlí názorně (ne jen textem).

Vizuály se dělají jako **ručně kódované interaktivní React + inline SVG/CSS komponenty**
(ne generované obrázky/GIFy ani video) — ostré v každém rozlišení, ladí s dark/light
tématem i barvou kategorie, interaktivní, nulová váha assetů. Navazují na existující
vzory (`InflationSimulator`, `BudgetPieChart`).

## Rozsah této dávky

- Sdílená animační infrastruktura + celoplošné nasazení (homepage, tema stránky).
- 4 vlajkové interaktivní komponenty a jejich zapojení do `/tema/[slug]`.
- Zbylých 10 témat dostane bespoke vizuál v pozdější dávce (mimo tento spec).

## Kontext existujícího kódu

- **Design tokens** v `app/globals.css`: dark default + `[data-theme="light"]` override.
  Emerald/teal paleta, `--color-*` per kategorie, `glass-panel`, `gradient-text`,
  `.range-slider`, `--radius-*`, `--transition-*`. `--scroll-y` CSS proměnná se nastavuje
  za běhu (parallax pozadí).
- **Vzor interaktivní komponenty**: client komponenta (`"use client"`) + `*.module.css`,
  `useState`, řízený `input[type=range]` s třídou `range-slider`. Viz `InflationSimulator.tsx`.
- **Data**: `lib/educationalData.ts` — 7 kategorií × 2 témata (14 topiců). Každý topic má
  `id`, `content[]` sekce s `paragraphs`, volitelně `bullets`, a `colorVar` na kategorii.
- **Tema stránka** `app/tema/[slug]/page.tsx`: renderuje sekce topicu. Dnes ad-hoc podmínka
  `slug === "inflace"` vloží obrázek + `InflationSimulator`. Tuhle podmínku nahradíme mapou.
- **Smooth scroll**: `lenis` (`components/SmoothScroll.tsx`).
- `prefers-reduced-motion` **není** nikde ošetřeno — doplníme.
- **Zero runtime dependencies** kromě `lenis` a `next/react`. Nezavádět chart knihovny —
  grafy kreslit ručním inline SVG.

## A) Sdílená animační infrastruktura

### A1. `Reveal` (components/Reveal.tsx + Reveal.module.css)
- Client wrapper. IntersectionObserver → při vstupu do viewportu přidá třídu, která spustí
  fade + posun nahoru (transform/opacity, GPU).
- Props: `children`, volitelně `delay` (stagger) a `as` (element tag, default `div`).
- Odpojí observer po prvním odhalení (jednorázová animace).
- Reduced-motion: rovnou finální stav, žádný přechod.

### A2. `AnimatedNumber` (components/AnimatedNumber.tsx)
- Client. Počítá se od 0 (nebo `from`) k `value`, jakmile je ve viewportu.
- Props: `value`, `duration`, `format?` (fn číslo→string, např. Kč / %), `decimals?`.
- `requestAnimationFrame` s ease-out. Reduced-motion: zobrazí rovnou cílové číslo.

### A3. Hero (app/page.tsx + app/page.module.css)
- Vstupní animace nadpisu/badge/odstavce (stagger).
- Plovoucí dekorativní prvky (jemné „orby"/motiv hlas–mince–graf) přes CSS `float`
  (už existuje `animate-float`) + blur, nízká opacita, pod textem.
- Živější gradient na `gradient-text` (animovaný background-position). Vypnuto při reduced-motion.

### A4. Micro-interakce
- Animovaná šipka u `topicLink` (posun na hover) — úprava `EducationalHub.module.css`.
- Jemný lift/tilt karet (rozšíření stávajícího hoveru).
- Badge sekcí: jemný puls/gradient.

### A5. Scroll-progress bar (components/ScrollProgress.tsx)
- Tenký gradientový proužek nahoře, šířka = poměr odscrollování. `position: fixed`, nízká výška.
- Čte scroll (sladit s existujícím scroll listenerem / lenis). Skryté při reduced-motion? Ne —
  progress bar není „pohyb", zůstává; jen bez zbytečných přechodů.

### A6. Globální reduced-motion (app/globals.css)
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
```
Komponenty navíc kontrolují `matchMedia('(prefers-reduced-motion: reduce)')` tam, kde
JS animace (AnimatedNumber, kreslení křivek) — aby rovnou skočily na finální stav.

## B) Čtyři vlajkové interaktivní komponenty

Každá: `"use client"`, vlastní `*.module.css`, barvená přes `colorVar` předaný z tema stránky
(fallback `--primary`), ovladatelná klávesnicí (nativní `range`/`number` inputy),
reduced-motion fallback = finální stav bez animovaného přechodu. Pod každou drobná poznámka
o zjednodušeních.

### B1. `CompoundInterestVisual`
- **Kam**: témata `bankovnictvi` a `investovani-stari`.
- **Ovládání**: posuvníky měsíční částka (napr. 500–10 000 Kč), počet let (5–45),
  roční úrok (1–10 %).
- **Vizuál**: inline SVG plošný graf. Dvě vrstvy — „vloženo" (lineární) a „celková hodnota"
  (exponenciální). Rozdíl = výnos z úroku, zvýrazněný. Křivka se překreslí při změně a při
  prvním odhalení se „nakreslí" (stroke-dasharray animace).
- **Výstupy**: vloženo celkem, konečná hodnota, z toho úroky (přes `AnimatedNumber`).
- **Vzorec**: budoucí hodnota pravidelných měsíčních vkladů při měsíčním úročení
  `FV = PMT * ((1+i)^n - 1) / i`, kde `i = úrok/12`, `n = roky*12`.
- **Poznámka**: nezohledňuje daně/inflaci; ilustrační.

### B2. `DHondtVisual`
- **Kam**: téma `jak-funguje-parlament`.
- **Ovládání**: 4–5 stran s upravitelným počtem hlasů (posuvníky nebo number inputy),
  předvyplněné realistickým příkladem. Strany s pevnou barvou (odvozené z palety).
- **Vizuál**: půlkruhový „hemicykl" 200 teček (křesel). Po přepočtu se tečky animovaně
  obarví dle přiřazení stranám (stagger). Vedle tabulka dělitelů (hlasy/1, /2, /3…) se
  zvýrazněním, které podíly „vyhrály" křeslo.
- **Algoritmus**: D'Hondt — opakovaně přiřazuj křeslo straně s nejvyšším podílem
  `hlasy / (přidělená_křesla + 1)`, dokud není rozděleno 200 křesel. Aplikovat 5% klauzuli.
- **Poznámka**: reálně se počítá po 14 krajích; zde zjednodušeno na jeden celostátní obvod
  kvůli názornosti.

### B3. `PensionFlowVisual`
- **Kam**: téma `duchodovy-system`.
- **Ovládání**: posuvník „počet pracujících na 1 důchodce" (např. 4.0 → 1.5), reflektující
  demografický vývoj.
- **Vizuál**: tři uzly — Pracující → Státní kasa (průběžný systém) → Důchodci — s animovaným
  tokem částic/šipek mezi nimi. Při snižování poměru se tok do kasy ztenčuje a ukazatel
  „výše důchodu / udržitelnost" klesá (barevně zelená→červená).
- **Model**: jednoduchý — vybrané pojistné ∝ počet pracujících; vyplacený důchod na hlavu
  ∝ (pracující/důchodci). Ilustrační poměry, ne přesné Kč.
- **Poznámka**: zjednodušený model mezigenerační solidarity, ne fiskální predikce.

### B4. `TaxFlowVisual`
- **Kam**: téma `prime-vs-neprime-dane`.
- **Ovládání**: přepínač „přímá daň (z příjmu)" vs „nepřímá daň (DPH)"; volitelně posuvník
  ceny/mzdy.
- **Vizuál**: cesta peněz. Pro DPH: cena nákupu se rozdělí na část obchodníkovi a část
  (21 %) která animovaně „odteče" státu. Pro přímou daň: z hrubé mzdy odteče daň/odvody
  přímo státu. Animované „mince"/segmenty.
- **Čísla**: DPH základní 21 %, snížená 12 % (zmínit). Přímá daň ilustrační sazba.
- **Poznámka**: ilustrační, nezahrnuje slevy na dani ani superhrubé konstrukce.

## C) Zapojení

### C1. Mapa vizuálů v tema stránce
V `app/tema/[slug]/page.tsx` nahradit ad-hoc `slug === "inflace"` bloky mechanismem
mapujícím slug → vlajková komponenta:

- `inflace` → (stávající obrázek +) `InflationSimulator`
- `bankovnictvi`, `investovani-stari` → `CompoundInterestVisual`
- `jak-funguje-parlament` → `DHondtVisual`
- `duchodovy-system` → `PensionFlowVisual`
- `prime-vs-neprime-dane` → `TaxFlowVisual`

Vizuál se vloží za `article` (jako dnes InflationSimulator), obalený `Reveal`. Komponenta
dostane `colorVar` z kategorie topicu. Client komponenty se importují do server stránky
běžným způsobem (jako dnes InflationSimulator).

### C2. Homepage
- Sekce (`hero`, hub, simulator, kalkulačka, faq) a karty rozcestníku obalit `Reveal`.
- Statistická čísla (hero badge, případné počty) přes `AnimatedNumber`.
- Přidat `ScrollProgress` do layoutu (`app/layout.tsx`) nebo homepage.

### C3. Tema stránka — čísla
Statistiky/procenta v hlavičce tema/vysvetleni stránek (kde jsou) přes `AnimatedNumber`
a sekce článku obalit `Reveal`.

## D) Přístupnost & výkon

- Vše přes `transform`/`opacity`; žádný layout thrash.
- IntersectionObserver, jednorázové odhalení, odpojení observeru.
- `prefers-reduced-motion` respektováno globálně (CSS) i v JS animacích (skok na finální stav).
- Nativní `range`/`number`/`button` inputy → klávesnice a čtečky OK; `aria-label` na
  ovladačích, `aria-hidden` na čistě dekorativním SVG, textové ekvivalenty výstupů.
- Žádné nové runtime závislosti; inline SVG.

## Nefunkční požadavky / hranice

- Neměnit obsah `educationalData.ts` (jen číst).
- Nezasahovat do reklamních bloků, SEO metadat, struktury routingu.
- Zachovat dark/light přepínání a existující vizuální jazyk (glass-panel, emerald).
- Build musí projít (`next build`), žádné TS chyby.

## Definice hotového

- Homepage i tema stránky mají scroll-reveal a animovaná čísla; hero je živý.
- Čtyři vlajkové komponenty fungují, jsou interaktivní, dark/light + barva kategorie sedí.
- `prefers-reduced-motion` vypne pohyb a ukáže finální stavy.
- Žádná regrese v buildu, žádné nové těžké assety.
