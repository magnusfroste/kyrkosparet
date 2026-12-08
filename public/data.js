/* Kyrkospåret – data. Kristendomens spår i svensk vardag, religionskunskap åk 4–6
   (Lgr22 RE.4-6.2.2 och RE.4-6.1.1). 15 uppgifter i tre nivåer.
   All text som appen säger står här, så mp3.py kan spela in exakt samma meningar. */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Tecken i vardagen. Titta på bilden och välj rätt svar." },
    { intro: "Nivå två. Året och veckan. Vilken högtid eller dag handlar det om?" },
    { intro: "Nivå tre. Spår i samhället. Vad kommer från kristen tradition?" }
  ];

  /* ritning: kors | kyrka | ljus | psalmbok | krubba | kalender | agg | duva |
     gravljus | vecka | kloster | skola | hjarta | lagbok */
  var U = [
    /* Nivå 1 – tecken i vardagen */
    { niva: 1, ritning: "kors",
      fraga: "Ett kors hänger på väggen i många svenska hem. Vad påminner det om?",
      alt: ["Att Jesus dog på ett kors och uppstod", "Att huset är byggt av trä", "Att man inte får gå ut i regn"], r: 0,
      forklaring: "Korset är kristendomens viktigaste tecken. Det påminner om att Jesus enligt kristen tro dog på ett kors och uppstod på den tredje dagen." },
    { niva: 1, ritning: "kyrka",
      fraga: "Vad kallas huset med torn och klockor, där många svenskar döps, gifter sig och begravs?",
      alt: ["Rådhuset", "Kyrkan", "Lagerlokalen"], r: 1,
      forklaring: "Kyrkan är en kristen byggnad. Där hålls gudstjänster, dop, vigslar och begravningar, och klockorna har i hundratals år ringt in till helg." },
    { niva: 1, ritning: "ljus",
      fraga: "Varför tänder många ett ljus i kyrkan?",
      alt: ["För att kyrkan ska bli varm", "För att det ska lukta gott", "Som en bild av Jesus, världens ljus"], r: 2,
      forklaring: "Ljuset är en bild av Jesus, som i Bibeln kallas världens ljus. Att tända ett ljus är också ett sätt att be eller att minnas någon." },
    { niva: 1, ritning: "psalmbok",
      fraga: "En bok med numrerade sånger ligger i kyrkbänken. Vad kallas den?",
      alt: ["Psalmboken", "Kokboken", "Dagboken"], r: 0,
      forklaring: "Psalmerna är kyrkans sånger och samlas i psalmboken. Den svenska psalmboken används i Svenska kyrkan och har numrerade psalmer som församlingen sjunger tillsammans." },
    { niva: 1, ritning: "krubba",
      fraga: "Vad berättar julkrubban med barnet, mamman och djuren?",
      alt: ["Att Jesus föddes och lades i en krubba", "Att det var kallt i Sverige", "Att man ger bort djur i julklapp"], r: 0,
      forklaring: "Enligt julevangeliet föddes Jesus i Betlehem och lades i en krubba, det vill säga djurens mattråg. Krubban ställs fram i många hem och kyrkor till jul." },

    /* Nivå 2 – året och veckan */
    { niva: 2, ritning: "kalender", kalender: "jul",
      fraga: "Varför är juldagen en helgdag i Sverige?",
      alt: ["Vi firar att Jesus föddes", "Vi firar att skörden är slut", "Vi firar att skolan börjar"], r: 0,
      forklaring: "Julen är en kristen högtid till minne av Jesu födelse. Att juldagen är helgdag kommer från kyrkans kalender, även om mycket av firandet i dag också handlar om annat." },
    { niva: 2, ritning: "agg",
      fraga: "Vad firar kristna på påskdagen?",
      alt: ["Att Jesus uppstod, enligt kristen tro", "Att ägget har kläckts", "Att vintern börjar"], r: 0,
      forklaring: "Påsken är kristendomens största högtid. Då minns kristna att Jesus enligt evangelierna dog på långfredagen och uppstod på påskdagen. Ägget och påskliljan hör till firandet." },
    { niva: 2, ritning: "duva",
      fraga: "Vad firar pingst?",
      alt: ["Att lärjungarna fick den heliga anden", "Att fåglarna kommer tillbaka", "Att skolåret slutar"], r: 0,
      forklaring: "Pingst firas femtio dagar efter påsk. Enligt Apostlagärningarna kom den heliga anden över lärjungarna då, och duvan är en symbol för den heliga anden." },
    { niva: 2, ritning: "gravljus",
      fraga: "Varför tänder många ljus på gravarna i början av november?",
      alt: ["För att det är mörkt ute", "För att fira alla helgons dag", "För att skrämma bort fåglar"], r: 1,
      forklaring: "Alla helgons dag infaller i början av november. Då minns kyrkan alla helgon och de döda, och många tänder ljus på sina anhörigas gravar." },
    { niva: 2, ritning: "vecka",
      fraga: "Varför är söndagen en vilodag i Sverige?",
      alt: ["Kristna minns att Jesus uppstod", "Det var marknad då", "Bönderna hade tröskat klart"], r: 0,
      forklaring: "Kristna samlas till gudstjänst på söndagen, den dag Jesus enligt evangelierna uppstod. Därför blev söndagen vilodag, och den är fortfarande helgdag i almanackan." },

    /* Nivå 3 – spår i samhället */
    { niva: 3, ritning: "kloster",
      fraga: "Vilka drev de första skolorna och sjukstugorna i Sverige under medeltiden?",
      alt: ["Kyrkan och klostren", "Köpmännen i städerna", "Kungen och hans soldater"], r: 0,
      forklaring: "Under medeltiden drev kyrkan och klostren skolor och sjukstugor. Munkar och nunnor skrev av böcker och tog hand om sjuka, och det är ett av kristendomens spår i det svenska samhället." },
    { niva: 3, ritning: "kalender", kalender: "namnsdag",
      fraga: "Varifrån kommer namnsdagarna i almanackan?",
      alt: ["Kungarnas födelsedagar", "Helgonens dagar", "Bondepraktikans väderregler"], r: 1,
      forklaring: "Namnsdagarna kommer från helgonkalendern. Varje helgon hade en egen dag, och den som bar helgonets namn firade sin namnsdag då. Därför finns till exempel Anna och Erik kvar i almanackan." },
    { niva: 3, ritning: "skola",
      fraga: "Varför skulle svenska barn lära sig läsa på 1600-talet?",
      alt: ["För att handla med andra länder", "För att räkna sina djur", "För att kunna läsa Bibeln"], r: 2,
      forklaring: "Kyrkolagen 1686 krävde att alla skulle kunna läsa. Prästen förhörde barn och vuxna i husförhör, och läskunnigheten i Sverige blev tidigt hög jämfört med många andra länder." },
    { niva: 3, ritning: "hjarta",
      fraga: "Vad menas med diakoni?",
      alt: ["Att kyrkan hjälper människor i nöd", "Att samla in pengar till tornet", "Att välja sin präst"], r: 0,
      forklaring: "Diakoni är kyrkans omsorg om människor i nöd: att dela ut mat, besöka sjuka och stötta den som är ensam. Svenska kyrkan och frikyrkorna arbetar också genom organisationer som Sveriges Stadsmissioner." },
    { niva: 3, ritning: "lagbok",
      fraga: "Sedan 1951 får alla i Sverige tro vad de vill, eller låta bli att tro. Vad kallas det?",
      alt: ["Religionsfrihet", "Yttrandefrihet", "Rösträtt"], r: 0,
      forklaring: "Religionsfriheten kom in i svensk lag 1951. Den betyder att staten inte bestämmer vad du ska tro. År 2000 skildes Svenska kyrkan från staten, men kyrkan finns kvar som ett av Sveriges största samfund." }
  ];

  U.forEach(function (u, i) { u.nr = i + 1; });

  window.KYRKA = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Nästan. Prova igen.",
    FEL2: "Titta på bilden och försök en gång till.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan spåren av kristendomen i Sverige."
  };
})();
