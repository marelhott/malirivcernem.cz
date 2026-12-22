import { tr, perLocale } from "../../i18n";
export type ServiceSeoContent = {
  heading: string;
  intro: string;
  body: string;
  faq: Array<{ q: string; a: string }>;
};

export const serviceSeoContent: Record<string, ServiceSeoContent> = perLocale(() => ({
  "malovani-bytu": {
    heading: tr("Malování bytů a pokojů v Praze bez zbytečných starostí"),
    intro:
      tr("Malování bytů v Praze zajišťujeme od menších garsonek po větší rodinné byty a domy. Klienti nejčastěji řeší rychlý termín, čistý průběh prací a jistotu, že cena bude předem srozumitelná. Součástí zakázky může být zakrytí nábytku, oprava drobných prasklin, příprava podkladu i finální úklid. Pokud hledáte malíře pokojů v Praze, začněte v naší kalkulačce a následně vše společně upřesníme podle stavu zdí a rozsahu prací."),
    body:
      "",
    faq: [
      {
        q: tr("Jak dlouho trvá malování bytu?"),
        a: tr("Většinu běžných bytů zvládneme vymalovat během jednoho až dvou dnů podle rozsahu oprav a počtu místností."),
      },
      {
        q: tr("Zahrnujete i zakrytí a úklid?"),
        a: tr("Ano, zakrytí a úklid umíme zajistit jako součást zakázky podle toho, co si vyberete při poptávce."),
      },
    ],
  },
  "malovani-pred-prodejem": {
    heading: tr("Malování před prodejem nebo pronájmem pro rychlejší prezentaci nemovitosti"),
    intro:
      tr("Před prodejem nebo pronájmem hraje velkou roli první dojem. Neutrální a čistá výmalba pomáhá prostor opticky zvětšit, sjednotit a připravit na focení i prohlídky."),
    body:
      tr("V Praze tuto službu nejčastěji realizujeme u bytů po nájemnících, před homestagingem nebo před uvedením nemovitosti na trh. Opravíme drobné vady, sladíme odstíny a připravíme prostor tak, aby působil svěže a udržovaně."),
    faq: [
      {
        q: tr("Má smysl malovat před prodejem bytu?"),
        a: tr("Ano, ve většině případů pomůže čistá neutrální výmalba zvýšit atraktivitu nemovitosti na fotkách i při prohlídkách."),
      },
      {
        q: tr("Jak rychle zvládnete realizaci?"),
        a: tr("Termín umíme často přizpůsobit tak, aby na malování navazoval fotograf, homestaging nebo předání bytu."),
      },
    ],
  },
  "malovani-kancelari": {
    heading: tr("Malování kanceláří v Praze s minimálním omezením provozu"),
    intro:
      tr("Malování kanceláří řešíme tak, aby provoz firmy běžel co nejplynuleji. Často pracujeme mimo standardní pracovní dobu, o víkendech nebo po etapách podle dohody."),
    body:
      tr("Zajišťujeme malování open-space kanceláří, zasedacích místností, recepcí i menších komerčních provozů. Důraz klademe na čistou realizaci, ochranu techniky a dodržení termínu, protože právě to je u firemních zakázek nejdůležitější."),
    faq: [
      {
        q: tr("Malujete kanceláře i o víkendu?"),
        a: tr("Ano, podle rozsahu zakázky umíme malování kanceláří naplánovat i na víkend nebo na večerní hodiny."),
      },
      {
        q: tr("Umíte sladit barvy s firemní identitou?"),
        a: tr("Ano, u kanceláří a komerčních prostor běžně pracujeme s korporátními barvami a akcentními stěnami."),
      },
    ],
  },
  "malovani-svj": {
    heading: tr("Malování společných prostor domu a SVJ v Praze"),
    intro:
      tr("Společné prostory domu jsou první věc, kterou vidí obyvatelé i návštěvy. U SVJ proto řešíme nejen samotnou výmalbu, ale i etapování, komunikaci a co nejmenší omezení provozu."),
    body:
      tr("Malujeme chodby, schodiště, vestibuly, sklepy i další společné části domu. Zakázky pro SVJ v Praze plánujeme po úsecích, aby byl pohyb v domě bezpečný a práce proběhla bez zbytečných komplikací."),
    faq: [
      {
        q: tr("Děláte i větší domy a více vchodů?"),
        a: tr("Ano, rozsáhlejší zakázky řešíme etapově po patrech nebo vchodech podle provozu a domluvy s výborem SVJ."),
      },
      {
        q: tr("Připravíte nabídku pro výbor SVJ?"),
        a: tr("Ano, připravíme přehledný rozpočet i návrh postupu, aby měl výbor podklady pro rozhodnutí."),
      },
    ],
  },
  "dekorativni-sterky": {
    heading: tr("Dekorativní stěrky, microcement a designové povrchy v Praze"),
    intro:
      tr("Dekorativní stěrky jsou vhodné pro klienty, kteří chtějí výraznější a odolnější povrch než klasickou výmalbu. V Praze nejčastěji realizujeme microcement, betonový efekt a benátský štuk."),
    body:
      tr("Pomůžeme s výběrem materiálu, připravíme vzorky a navrhneme povrch podle typu prostoru. Dekorativní stěrky využíváme v obývacích pokojích, chodbách, koupelnách i reprezentativních komerčních interiérech."),
    faq: [
      {
        q: tr("Je microcement vhodný i do koupelny?"),
        a: tr("Ano, při správně zvoleném systému je microcement vhodný i do koupelen a dalších vlhčích prostor."),
      },
      {
        q: tr("Děláte i vzorkování odstínů?"),
        a: tr("Ano, před realizací připravujeme vzorky a doporučení, aby výsledný efekt odpovídal interiéru."),
      },
    ],
  },
  "komercni-objekty": {
    heading: tr("Malování komerčních objektů, restaurací a penzionů v Praze"),
    intro:
      tr("U komerčních objektů řešíme hlavně termín, odolnost nátěrů a koordinaci s provozem. Proto plánujeme práce tak, aby co nejméně zasáhly do běžného fungování prostoru."),
    body:
      tr("Zajišťujeme malování restaurací, penzionů, hotelových pokojů i dalších provozoven v Praze. Výsledkem je čistý interiér připravený pro hosty, zákazníky i zaměstnance bez zbytečného výpadku provozu."),
    faq: [
      {
        q: tr("Můžete malovat mimo otevírací dobu?"),
        a: tr("Ano, u komerčních objektů běžně plánujeme práce na večery, víkendy nebo méně vytížené dny."),
      },
      {
        q: tr("Jaké nátěry doporučujete do provozu?"),
        a: tr("Podle typu prostoru doporučíme odolné a omyvatelné nátěry vhodné pro vyšší zátěž."),
      },
    ],
  },
}));
