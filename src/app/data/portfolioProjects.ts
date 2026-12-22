import { getLocale, tr, perLocale } from "../../i18n";
import { webPrice } from "../../lib/pricing";
export type PortfolioProject = {
  id: number;
  slug: string;
  title: string;
  category: string;
  tag: string;
  location: string;
  area: string;
  duration: string;
  price: string;
  date: string;
  desc: string;
  longDesc: string;
  tasks: string[];
  cover: string;
  gallery: string[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
};

export const portfolioProjects: PortfolioProject[] = perLocale(() => ([
  {
    id: 6,
    slug: "garsonka-praha-6-dejvice",
    title: tr("Garsonka Praha 6 – Dejvice"),
    category: tr("Byty"),
    tag: tr("Rezidenční"),
    location: tr("Praha 6 – Dejvice, Jugoslávských partyzánů"),
    area: "32 m²",
    duration: tr("1 den"),
    price: webPrice(32, {}, getLocale()),
    date: tr("Únor 2025"),
    desc: tr("Kompletní výmalba garsonky v činžovním domě v atraktivní lokalitě Praha 6 – Dejvice. Výška stropů 2,8 m, klasická omítka."),
    longDesc:
      tr("Klient požadoval rychlou a čistou výmalbu před nastěhováním nového nájemníka. Povrchy byly nejprve lokálně opraveny – drobné praskliny zatmeleny a sjednoceny podkladem. Použili jsme kvalitní interiérovou barvu v neutrálním bílém tónu s lehce teplým podtónem pro příjemnější světlo v prostoru. Celý byt byl pečlivě zakryt fóliemi včetně podlahy a kuchyňské linky. Po dokončení jsme provedli kompletní úklid, aby byl byt ihned připraven k užívání."),
    tasks: [
      tr("Zakrytí podlahy a kuchyňské linky"),
      tr("Lokální opravy prasklin a sjednocení podkladu"),
      tr("Penetrace stěn a stropu"),
      tr("Výmalba neutrálním bílým odstínem"),
      tr("Precizní dokončení detailů"),
      tr("Finální úklid a předání bytu"),
    ],
    cover: "/garsonka/WhatsApp-Image-2024-08-28-at-16.45.56-7-1024x768.jpeg",
    gallery: [
      "/garsonka/WhatsApp-Image-2024-08-28-at-16.45.57-2-1024x768.jpeg",
      "/garsonka/WhatsApp-Image-2024-08-28-at-16.45.57-3-1024x768.jpeg",
      "/garsonka/WhatsApp-Image-2024-08-28-at-16.45.57-4-1024x768.jpeg",
      "/garsonka/stazeny-soubor-24.jpeg",
    ],
    relatedServiceSlug: "malovani-bytu",
    relatedServiceLabel: tr("Malování bytů a domů"),
  },
  {
    id: 1,
    slug: "byt-3kk-vinohrady",
    title: tr("Byt 3+kk Vinohrady"),
    category: tr("Byty"),
    tag: tr("Rezidenční"),
    location: tr("Praha 2 – Vinohrady"),
    area: "92 m²",
    duration: tr("4 dny"),
    price: webPrice(92, { ceilingHeightForPrice: "350" }, getLocale()),
    date: tr("Březen 2026"),
    desc: tr("Kompletní výmalba bytu 3+kk v prvorepublikovém činžovním domě na Vinohradech. Stropy 3,2 m, štuková výzdoba."),
    longDesc:
      tr("Klient požadoval kompletní obnovu výmalby v celém bytě včetně chodby a koupelny. Štuky na stropech byly nejprve pečlivě očištěny a otmeleny, praskliny v omítkách sanovány. Použili jsme prémiovou barvu Caparol Indeko Plus ve třech teplých odstínech — obývací pokoj v jemném béžovém tónu, ložnice v uklidňující šedozelené a dětský pokoj v hravé pastelové. Celý byt byl zakryt fóliemi včetně dřevěných podlah, které jsme po dokončení kompletně vyčistili."),
    tasks: [
      tr("Zakrytí nábytku a podlah"),
      tr("Sanace prasklin v omítkách"),
      tr("Oprava štukové výzdoby na stropech"),
      tr("Penetrace všech stěn a stropů"),
      tr("Malování 2× vrstva Caparol Indeko Plus"),
      tr("Finální úklid celého bytu"),
    ],
    cover: "/byt-vinohrady/vinohrady-1.jpeg",
    gallery: [
      "/byt-vinohrady/vinohrady-2.jpeg",
      "/byt-vinohrady/vinohrady-3.jpeg",
      "/byt-vinohrady/vinohrady-4.jpeg",
      "/byt-vinohrady/vinohrady-5.jpeg",
      "/byt-vinohrady/vinohrady-6.jpeg",
      "/byt-vinohrady/screenshot-1.png",
      "/byt-vinohrady/screenshot-2.png",
    ],
    relatedServiceSlug: "malovani-bytu",
    relatedServiceLabel: tr("Malování bytů a pokojů"),
  },
  {
    id: 2,
    slug: "rodinny-dum-cernosice",
    title: tr("Rodinný dům Černošice"),
    category: tr("Domy"),
    tag: tr("Rezidenční"),
    location: tr("Černošice u Prahy"),
    area: "240 m²",
    duration: tr("6 dní"),
    price: webPrice(240, {}, getLocale()),
    date: tr("Únor 2026"),
    desc: tr("Kompletní výmalba dvoupatrového rodinného domu po rekonstrukci. 7 místností, schodiště, chodby."),
    longDesc:
      tr("Po celkové rekonstrukci rodinného domu jsme provedli kompletní výmalbu všech prostor včetně schodiště a technické místnosti. Nové sádrokartonové příčky vyžadovaly speciální přípravu — bandážování spojů, dvojité tmelení a jemné broušení. V obývacím pokoji s krbem jsme aplikovali tepelně odolný nátěr v okolí komína. Klient si přál minimalistickou paletu v odstínech bílé a světle šedé s jednou akcentní stěnou v obývacím pokoji v odstínu Deep Navy."),
    tasks: [
      tr("Příprava nových SDK povrchů (bandáž, tmel, brus)"),
      tr("Penetrace a základní nátěr všech místností"),
      tr("Malování stěn a stropů — 14 místností"),
      tr("Tepelně odolný nátěr okolí krbu"),
      tr("Akcentní stěna v obývacím pokoji"),
      tr("Nátěry dřevěných rámů oken a dveří"),
      tr("Závěrečný úklid a předání"),
    ],
    cover: "/cernosice/stazeny-soubor-11.jpeg",
    gallery: [
      "/cernosice/stazeny-soubor-8.jpeg",
      "/cernosice/stazeny-soubor-9.jpeg",
      "/cernosice/stazeny-soubor-10.jpeg",
      "/cernosice/stazeny-soubor-12.jpeg",
    ],
    relatedServiceSlug: "malovani-bytu",
    relatedServiceLabel: tr("Malování bytů a domů"),
  },
  {
    id: 4,
    slug: "svj-biskupcova-18",
    title: tr("SVJ Biskupcova"),
    category: tr("Chodby a schodiště"),
    tag: "SVJ",
    location: tr("Praha 3 – Žižkov"),
    area: "680 m²",
    duration: tr("12 dní (etapově)"),
    price: webPrice(680, {}, getLocale()),
    date: "Prosinec 2025",
    desc: tr("Malování společných prostor bytového domu — 6 pater schodiště, chodby, sklepy a vstupní vestibul."),
    longDesc:
      tr("Bytový dům z 30. let s 24 bytovými jednotkami potřeboval kompletní obnovu společných prostor. Práce probíhaly etapově — vždy dvě patra najednou, aby obyvatelé mohli normálně používat schodiště. Vstupní vestibul s původní mozaikovou dlažbou dostal speciální péči — štuky byly restaurovány a natřeny v původním odstínu. Schodišťové stěny byly opatřeny omyvatelným nátěrem Primalex Polar do výšky 1,5 m pro snadnou údržbu. Sklepní prostory byly ošetřeny protiplísňovým nátěrem."),
    tasks: [
      tr("Očištění a oprava omítek na schodišti"),
      tr("Restaurování štukové výzdoby ve vestibulu"),
      tr("Protiplísňový nátěr sklepních prostor"),
      tr("Omyvatelný nátěr schodiště do výšky 1,5 m"),
      tr("Malování stropů na schodišti — 6 pater"),
      tr("Nátěr zábradlí a dveřních rámů"),
      tr("Etapová realizace bez omezení provozu"),
    ],
    cover: "/svj/fa6feda6dfb794777f357a516a396d6f-topaz-upscale-4x.jpg",
    gallery: [
      "/svj/stazeny-soubor-4.jpeg",
      "/svj/stazeny-soubor-5.jpeg",
      "/svj/stazeny-soubor-7.jpeg",
    ],
    relatedServiceSlug: "malovani-svj",
    relatedServiceLabel: tr("Malování společných prostor domu a SVJ"),
  },
  {
    id: 3,
    slug: "kancelare-it-firmy-karlin",
    title: tr("Kanceláře IT firmy Karlín"),
    category: tr("Kanceláře"),
    tag: tr("Komerční"),
    location: tr("Praha 8 – Karlín"),
    area: "195 m²",
    duration: tr("5 dní (víkend + noční směny)"),
    price: webPrice(195, {}, getLocale()),
    date: "Leden 2026",
    desc: tr("Open-space kanceláře technologické firmy. Realizace přes víkend s minimálním narušením provozu."),
    longDesc:
      tr("Technologická firma v karlínském business parku potřebovala kompletní přemalování open-space kanceláře, 4 meetingových místností a vstupní recepce. Klíčovým požadavkem bylo dokončení přes víkend, aby v pondělí mohli zaměstnanci normálně pracovat. Nasadili jsme tým 6 malířů ve dvou směnách (pátek večer – neděle odpoledne). Barvy byly zvoleny podle korporátní identity klienta — neutrální šedá s akcentními stěnami v brandové modré. Meetingové místnosti dostaly magnetický nátěr pro psaní fixem."),
    tasks: [
      tr("Zakrytí veškeré elektroniky a nábytku"),
      tr("Oprava poškozených míst od kotvení nábytku"),
      tr("Malování open-space — 280 m² stěn"),
      tr("4× meetingová místnost s magnetickým nátěrem"),
      tr("Recepce s korporátní modrou akcentní stěnou"),
      tr("Kompletní úklid a odvětrání do pondělí"),
    ],
    cover:
      "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBpbnRlcmlvciUyMGRlc2lnbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzEyOTA0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://cdn.builder.io/api/v1/image/assets%2Fa385b5c79f834896bf2796ef45a153e9%2Fd7cb3aa809bd475aaa20ca24e9cb28e1",
      "https://images.unsplash.com/photo-1761818645915-260598d569a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVuJTIwcGxhbiUyMG9mZmljZSUyMGNvd29ya2luZyUyMHNwYWNlJTIwbW9kZXJufGVufDF8fHx8MTc3MTM0Mzg4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1771147445405-153493dca398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBjb3JyaWRvciUyMGhhbGx3YXklMjBtb2Rlcm4lMjBsaWdodGluZ3xlbnwxfHx8fDE3NzEzNDM4Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://cdn.builder.io/api/v1/image/assets%2Fa385b5c79f834896bf2796ef45a153e9%2F39d474c72fca4fa7a3343a7e50ca6add",
      "https://cdn.builder.io/api/v1/image/assets%2Fa385b5c79f834896bf2796ef45a153e9%2Ff727efcb68a54880ada0a51981664481",
      "https://cdn.builder.io/api/v1/image/assets%2Fa385b5c79f834896bf2796ef45a153e9%2Ff93519311fab4c058ca867d9cf8c094a",
    ],
    relatedServiceSlug: "malovani-kancelari",
    relatedServiceLabel: tr("Malování kanceláří"),
  },
  {
    id: 5,
    slug: "microcement-loft-holesovice",
    title: tr("Microcement loft Holešovice"),
    category: tr("Stěrky"),
    tag: tr("Speciální"),
    location: tr("Praha 7 – Holešovice"),
    area: tr("47 m² stěn"),
    duration: tr("5–6 dní"),
    price: tr("42 000 Kč"),
    date: "Listopad 2025",
    desc: tr("Microcementová stěrka na stěnách v loftovém bytě. Industriální betonový look ve 2 vrstvách."),
    longDesc:
      tr("Realizace trvala přibližně 5–6 dní. Nejprve jsme připravili podklad – vyrovnání, penetrace a v koupelně kompletní hydroizolace. Následně jsme postupně nanášeli microcement Topciment v několika tenkých vrstvách na stěny i podlahu. Každá vrstva se ručně zpracovává a brousí tak, aby vznikla přirozená, lehce zvrásněná betonová struktura, která dává prostoru charakter. Nakonec jsme podlahu uzavřeli dvěma vrstvami odolného polyuretanového laku. Výsledkem je jednolitý, bezespárový povrch s autentickým betonovým efektem, který je nejen výrazný na pohled, ale zároveň odolný a praktický na každodenní používání."),
    tasks: [
      tr("Příprava podkladu — broušení, vyrovnání"),
      tr("Hydroizolační membrána v koupelně"),
      tr("Microcement Topciment — 4 vrstvy stěny"),
      tr("Finální úklid"),
    ],
    cover: "/sterka/stazeny-soubor-13.jpeg",
    gallery: [
      "/sterka/stazeny-soubor-14.jpeg",
      "/sterka/stazeny-soubor-16.jpeg",
      "/sterka/stazeny-soubor-17.jpeg",
      "/sterka/stazeny-soubor-18.jpeg",
    ],
    relatedServiceSlug: "dekorativni-sterky",
    relatedServiceLabel: tr("Dekorativní stěrky a microcement"),
  },
  {
    id: 7,
    slug: "kavarna-misto-hradec-kralove",
    title: tr("Kavárna Místo, Hradec Králové"),
    category: tr("Kavárna"),
    tag: "Hospitality",
    location: "Hradec Králové",
    area: "85 m²",
    duration: tr("3 dny"),
    price: webPrice(85, { paintType: "Tónovaná barva na bílou" }, getLocale()),
    date: tr("Září 2023"),
    desc: tr("Kompletní přemalování kavárny s důrazem na barevný koncept a odolnost nátěrů v provozu."),
    longDesc:
      tr("Majitelé kavárny chtěli osvěžit interiér novým barevným konceptem, který podtrhne útulnou atmosféru. Hlavní stěna za barem dostala hluboký terrakotový odstín, boční stěny zůstaly v teplé krémové. Strop jsme natřeli v kontrastní tmavé antracitové, což opticky snížilo prostor a dodalo intimní charakter. Všechny povrchy byly opatřeny omyvatelným nátěrem kategorie 1 (dle ČSN EN 13300) pro snadnou údržbu v gastronomickém provozu. Práce proběhly od neděle večer do středy rána."),
    tasks: [
      tr("Barový pult a zázemí — zakrytí a ochrana"),
      tr("Akcentní stěna za barem — terrakotový odstín"),
      tr("Boční stěny — teplá krémová 2× vrstva"),
      tr("Strop — antracitový nátěr pro intimní atmosféru"),
      tr("Omyvatelné nátěry kategorie 1 na všech plochách"),
      tr("Realizace mimo provozní dobu (ne–st)"),
    ],
    cover: "/kavarna/stazeny-soubor-20.jpeg",
    gallery: [
      "/kavarna/stazeny-soubor-21.jpeg",
      "/kavarna/stazeny-soubor-22.jpeg",
      "/kavarna/stazeny-soubor-23.jpeg",
    ],
    relatedServiceSlug: "komercni-objekty",
    relatedServiceLabel: tr("Malování komerčních objektů"),
  },
  {
    id: 8,
    slug: "pension-jizerske-hory",
    title: tr("Pension Jizerské hory"),
    category: tr("Domy"),
    tag: tr("Rezidenční"),
    location: tr("Jizerské hory"),
    area: "750 m²",
    duration: tr("8 dní"),
    price: webPrice(750, {}, getLocale()),
    date: tr("Říjen 2024"),
    desc: tr("Kompletní prvomalba pensionu v Jizerských horách. Novostavba, vysoká savost podkladů."),
    longDesc:
      tr("Zadavatel požadoval kvalitní prvomalbu všech pokojů i společných prostor před spuštěním provozu. Podklady byly nejprve sjednoceny hloubkovou penetrací. Následně jsme použili prémiovou barvu Dulux Vinyl Matt ve dvou až třech vrstvách dle savosti. U sádrokartonů byly vždy aplikovány tři vrstvy pro dosažení perfektně rovnoměrného vzhledu bez map. Důraz byl kladen na čistotu detailu a dlouhodobou odolnost povrchů."),
    tasks: [
      tr("Hloubková penetrace všech podkladů"),
      tr("Prvomalba pokojů a společných prostor"),
      tr("Dulux Vinyl Matt ve 2–3 vrstvách"),
      tr("Tři vrstvy na sádrokartonových plochách"),
      tr("Kontrola rovnoměrnosti bez map"),
      tr("Finální úklid a předání objektu"),
    ],
    cover: "/pension/photo_2025-03-31_10-16-21-topaz-upscale-2x.jpg",
    gallery: [
      "/pension/photo_2025-03-29_17-45-12-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-29_17-46-27-2-topaz-upscale-3.1x.jpg",
      "/pension/photo_2025-03-29_17-46-26-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-29_17-46-27-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-29_17-46-28-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-29_17-46-28-2-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-31_10-16-00-topaz-upscale-2x_edited.jpg",
      "/pension/photo_2025-03-31_10-16-09-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-31_10-16-15-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-31_10-16-30-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-31_10-16-40-topaz-upscale-2x.jpg",
      "/pension/photo_2025-03-31_10-16-46-topaz-upscale-2x.jpg",
    ],
    relatedServiceSlug: "komercni-objekty",
    relatedServiceLabel: tr("Malování komerčních objektů"),
  },
  {
    id: 9,
    slug: "stomatologicka-klinika-dentpro",
    title: tr("Stomatologická klinika DentPro"),
    category: tr("Kanceláře"),
    tag: tr("Komerční"),
    location: tr("Praha 4 – Nusle"),
    area: "125 m²",
    duration: tr("3 dny (víkend)"),
    price: webPrice(125, {}, getLocale()),
    date: "2024",
    desc: tr("Malování zubní kliniky s 5 ordinacemi. Antibakteriální nátěry, realizace přes víkend."),
    longDesc:
      tr("Stomatologická klinika s pěti ordinacemi, čekárnou a zázemím vyžadovala speciální přístup — antibakteriální nátěry certifikované pro zdravotnická zařízení, absolutní čistota během realizace a dokončení přes víkend, aby v pondělí mohli přijímat pacienty. Použili jsme Caparol Sylitol Bio Innenfarbe s antibakteriální certifikací. Čekárna dostala uklidňující pastelové odstíny, ordinace čistou bílou pro optimální barevné vnímání při práci se zuby."),
    tasks: [
      tr("Zakrytí a ochrana zdravotnického vybavení"),
      tr("Antibakteriální nátěr Caparol Sylitol Bio"),
      tr("5× ordinace — čistá bílá pro barevnou věrnost"),
      tr("Čekárna — pastelové uklidňující tóny"),
      tr("Zázemí a sociální zařízení"),
      tr("Kompletní desinfekce a úklid do pondělí"),
    ],
    cover: "/ordinace/stazeny-soubor-25.jpeg",
    gallery: [
      "/ordinace/stazeny-soubor-26.jpeg",
      "/ordinace/stazeny-soubor-27.jpeg",
      "/ordinace/stazeny-soubor-28.jpeg",
      "/ordinace/stazeny-soubor-29.jpeg",
      "/ordinace/stazeny-soubor-30.jpeg",
      "/ordinace/stazeny-soubor-31.jpeg",
    ],
    relatedServiceSlug: "malovani-kancelari",
    relatedServiceLabel: tr("Malování kanceláří a ordinací"),
  },
]));

export const PORTFOLIO_PROJECT_SLUGS = portfolioProjects.map((project) => project.slug);

export function getPortfolioProjectBySlug(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug) ?? null;
}
