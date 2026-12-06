// Dutch copy – the source of truth for the dictionary shape (see en.ts).
// All company details, figures, names and testimonials are fictional test data.

const nl = {
  meta: {
    siteName: 'Huurbaken',
    locale: 'nl_NL',
    defaultDescription:
      'Huurbaken koopt verhuurde woningen en complete panden rechtstreeks van eigenaren in Nederland en Duitsland. De huurders blijven, u ontvangt snel een eerlijk bod. Zonder makelaarskosten.',
  },

  common: {
    skip: 'Direct naar de inhoud',
    menu: 'Menu',
    close: 'Sluiten',
    nav: {
      how: 'Hoe het werkt',
      buy: 'Wat wij kopen',
      about: 'Over ons',
      faq: 'Vragen',
    },
    cta: 'Gratis bod aanvragen',
    ctaLong: 'Vraag een vrijblijvend bod aan',
    callUs: 'Bel ons',
    phone: '+49 211 1234 5670',
    phoneHref: 'tel:+4921112345670',
    email: 'info@huurbaken.example',
    hours: 'Ma–vr 8.30–18.00 uur',
    langName: 'Nederlands',
    langSwitch: 'English',
    langSwitchLabel: 'Bekijk deze pagina in het Engels',
    readMore: 'Lees meer',
    backHome: 'Terug naar de homepage',
    trust: ['Reactie binnen 1 werkdag', 'Geen makelaarskosten', '100% vrijblijvend'],
  },

  footer: {
    tagline:
      'Wij kopen verhuurde woningen en panden rechtstreeks van eigenaren. Snel, discreet en met respect voor uw huurders.',
    company: 'Huurbaken',
    service: 'Service',
    contact: 'Contact',
    legal: 'Juridisch',
    privacy: 'Privacyverklaring',
    imprint: 'Colofon (Impressum)',
    address: ['Huurbaken GmbH', 'Musterstraße 12', '40213 Düsseldorf, Duitsland'],
    demo: 'Demowebsite: Huurbaken is een fictief bedrijf. Alle namen, cijfers, adressen en ervaringen zijn testdata.',
    rights: 'Alle rechten voorbehouden.',
  },

  form: {
    quickTitle: 'Wat is uw pand waard voor ons?',
    quickIntro: 'Laat uw gegevens achter. Wij bellen u binnen 1 werkdag terug.',
    steps: ['Het pand', 'Uw situatie', 'Contactgegevens'],
    stepOf: 'Stap {n} van {total}',
    next: 'Volgende',
    back: 'Vorige',
    submit: 'Verstuur aanvraag',
    quickSubmit: 'Vraag mijn bod aan',
    sending: 'Bezig met versturen…',
    optional: 'optioneel',
    required: 'Verplicht veld',
    fields: {
      name: 'Uw naam',
      namePh: 'Voor- en achternaam',
      email: 'E-mailadres',
      emailPh: 'naam@voorbeeld.nl',
      phone: 'Telefoonnummer',
      phonePh: '06 12345678',
      postcode: 'Postcode',
      postcodePh: '1234 AB',
      city: 'Plaats',
      cityPh: 'Bijv. Utrecht',
      street: 'Straat en huisnummer',
      streetPh: 'Bijv. Voorbeeldstraat 12',
      country: 'Land',
      type: 'Soort pand',
      units: 'Aantal verhuurde eenheden',
      rentalStatus: 'Verhuursituatie',
      rent: 'Totale huur per maand (€)',
      rentPh: 'Bijv. 2.400',
      timeline: 'Wanneer wilt u verkopen?',
      role: 'U bent',
      message: 'Wilt u nog iets kwijt?',
      messagePh: 'Bijv. over de staat van het pand, de huurders of uw wensen.',
      contactPref: 'Hoe mogen wij contact opnemen?',
      consent:
        'Ik ga akkoord dat Huurbaken mijn gegevens gebruikt om contact met mij op te nemen over mijn pand, zoals beschreven in de {privacy}.',
      consentLink: 'privacyverklaring',
    },
    options: {
      country: { nl: 'Nederland', de: 'Duitsland' },
      type: {
        apartment: 'Appartement',
        house: 'Eengezinswoning',
        multi: 'Appartementencomplex / meergezinspand',
        mixed: 'Winkel-woonpand (gemengd)',
        portfolio: 'Portefeuille (meerdere panden)',
        other: 'Anders',
      },
      rentalStatus: {
        full: 'Volledig verhuurd',
        partial: 'Gedeeltelijk verhuurd',
        vacant: 'Leeg of binnenkort leeg',
      },
      timeline: {
        asap: 'Zo snel mogelijk',
        months3: 'Binnen 3 maanden',
        months12: 'Binnen een jaar',
        exploring: 'Ik oriënteer me nog',
      },
      role: {
        owner: 'Eigenaar',
        heir: 'Mede-eigenaar of erfgenaam',
        representative: 'Vertegenwoordiger of adviseur',
      },
      contactPref: { phone: 'Telefonisch', email: 'Per e-mail', either: 'Maakt niet uit' },
    },
    errors: {
      generic:
        'Er ging iets mis bij het versturen. Probeer het opnieuw of bel ons op {phone}.',
      email: 'Vul een geldig e-mailadres in.',
      phone: 'Vul een geldig telefoonnummer in.',
      contact: 'Vul een telefoonnummer of e-mailadres in, zodat we u kunnen bereiken.',
    },
    privacyNote: 'Uw gegevens zijn veilig. Wij delen ze nooit met derden.',
  },

  estimator: {
    eyebrow: 'Snelle indicatie',
    title: 'Wat brengt uw verhuurde pand ongeveer op?',
    intro:
      'Verhuurde panden worden vaak gewaardeerd als een veelvoud van de jaarhuur. Vul de huidige maandhuur in en zie direct een indicatieve bandbreedte.',
    rent: 'Totale maandhuur (€)',
    type: 'Soort pand',
    result: 'Indicatieve bandbreedte',
    perYear: 'Jaarhuur: {amount}',
    disclaimer:
      'Dit is een grove indicatie op basis van gangbare huurfactoren, geen bod. Locatie, staat, huurniveau en contracten bepalen de werkelijke waarde.',
    cta: 'Ontvang een persoonlijk bod',
    empty: 'Vul een maandhuur in',
  },

  home: {
    title: 'Verkoop uw verhuurde woning of pand | Huurbaken',
    description:
      'Verhuurde woning verkopen? Huurbaken koopt verhuurde appartementen, woningen en complete panden. De huurders blijven, u ontvangt binnen 5 werkdagen een vrijblijvend bod.',
    hero: {
      eyebrow: 'Wij kopen verhuurd vastgoed',
      title: 'Verkoop uw verhuurde pand.',
      titleAccent: 'Uw huurders blijven gewoon wonen.',
      lead:
        'Huurbaken koopt verhuurde woningen en complete panden rechtstreeks van eigenaren in Nederland en Duitsland. Zonder makelaar, zonder bezichtigingen met vreemden en zonder gedoe voor uw huurders.',
      points: ['Bod binnen 5 werkdagen', 'U kiest de overdrachtsdatum', 'Ook bij achterstallig onderhoud'],
    },
    stats: [
      { value: '2011', label: 'actief sinds' },
      { value: '1.400+', label: 'huureenheden gekocht' },
      { value: '5 dagen', label: 'tot een schriftelijk bod' },
      { value: '€ 0', label: 'makelaars- en taxatiekosten' },
    ],
    why: {
      eyebrow: 'Waarom Huurbaken',
      title: 'Verkopen zonder dat uw huurders er last van hebben',
      intro:
        'Een verhuurd pand verkopen op de open markt is lastig: kopers willen vaak leeg opgeleverd, bezichtigingen storen de bewoners en de opbrengst valt tegen. Wij doen het anders.',
      items: [
        {
          title: 'De huurders blijven',
          text: 'Koop breekt geen huur. Wij nemen alle huurcontracten over zoals ze zijn. Niemand hoeft te verhuizen.',
        },
        {
          title: 'Snel en zeker',
          text: 'Wij kopen met eigen vermogen, zonder financieringsvoorbehoud. Wat we afspreken, gaat door.',
        },
        {
          title: 'Geen kosten',
          text: 'Geen makelaarscourtage, geen taxatiekosten. Wij betalen ook de notariskosten voor de levering.',
        },
        {
          title: 'In elke staat',
          text: 'Achterstallig onderhoud, een slecht energielabel of lage huren? Dat nemen wij voor onze rekening.',
        },
        {
          title: 'Discreet',
          text: 'Geen bord in de tuin en geen advertentie online. U bepaalt zelf wanneer de huurders het horen.',
        },
        {
          title: 'Persoonlijk',
          text: 'U heeft één vast aanspreekpunt, van het eerste gesprek tot de sleuteloverdracht bij de notaris.',
        },
      ],
    },
    how: {
      eyebrow: 'Zo werkt het',
      title: 'In vier stappen naar de notaris',
      more: 'Bekijk het hele proces',
    },
    buy: {
      eyebrow: 'Wat wij kopen',
      title: 'Van één appartement tot een complete portefeuille',
      more: 'Alles over wat wij kopen',
    },
    situations: {
      eyebrow: 'Herkenbaar?',
      title: 'Eigenaren kiezen voor Huurbaken als…',
      items: [
        'u met pensioen gaat en geen omkijken meer wilt naar huurders en onderhoud',
        'u een verhuurd pand heeft geërfd en met meerdere erfgenamen snel en eerlijk wilt verdelen',
        'nieuwe regels, zoals huurprijsregulering of verplichte verduurzaming, het rendement onder druk zetten',
        'er groot onderhoud aankomt waarin u niet meer wilt investeren',
        'u liever niet wacht op de juiste koper op de vrije markt',
        'u gedoe heeft met een huurder en er klaar mee bent',
      ],
    },
    testimonials: {
      eyebrow: 'Ervaringen',
      title: 'Wat verkopers over ons zeggen',
      items: [
        {
          quote:
            'Mijn vader had vier verhuurde appartementen in Utrecht. Huurbaken heeft alles overgenomen zonder dat één huurder hoefde te verhuizen. Binnen zes weken waren we bij de notaris.',
          name: 'Marieke V.',
          place: 'Utrecht',
          detail: '4 appartementen, geërfd',
        },
        {
          quote:
            'Het pand had flink achterstallig onderhoud. Andere partijen haakten af, Huurbaken deed gewoon een helder bod en hield zich er ook aan.',
          name: 'Klaus W.',
          place: 'Krefeld',
          detail: 'Meergezinspand, 8 eenheden',
        },
        {
          quote:
            'Ik wilde mijn huurders niet lastigvallen met bezichtigingen. Eén bezoek van Huurbaken, één bod, en klaar. Prettig en zakelijk.',
          name: 'Henk de B.',
          place: 'Arnhem',
          detail: 'Eengezinswoning',
        },
      ],
    },
    faq: { eyebrow: 'Veelgestelde vragen', title: 'Goed om te weten', more: 'Alle vragen en antwoorden' },
    finalCta: {
      title: 'Benieuwd wat wij voor uw pand bieden?',
      text: 'Vul in twee minuten uw gegevens in. Wij nemen binnen één werkdag contact met u op, vrijblijvend en zonder kosten.',
    },
  },

  steps: [
    {
      title: 'U laat uw gegevens achter',
      text: 'Via het formulier of telefonisch. Een paar basisgegevens over het pand zijn genoeg om te beginnen.',
      time: '2 minuten',
    },
    {
      title: 'Wij nemen contact op',
      text: 'Binnen één werkdag belt uw vaste contactpersoon. We bespreken het pand, de huurders en uw wensen.',
      time: 'Binnen 1 werkdag',
    },
    {
      title: 'U ontvangt een schriftelijk bod',
      text: 'Na één bezichtiging en een blik op de huurcontracten ontvangt u een helder, vrijblijvend bod met toelichting.',
      time: 'Binnen 5 werkdagen',
    },
    {
      title: 'Overdracht bij de notaris',
      text: 'Gaat u akkoord? Dan regelen wij de rest. U kiest de datum, wij betalen de notariskosten.',
      time: 'Vanaf 3 weken',
    },
  ],

  propertyTypes: [
    {
      kind: 'apartment',
      title: 'Verhuurde appartementen',
      text: 'Losse appartementen of meerdere appartementen in één complex, ook met VvE.',
    },
    {
      kind: 'house',
      title: 'Eengezinswoningen',
      text: 'Tussenwoningen, hoekwoningen en vrijstaande huizen met een lopend huurcontract.',
    },
    {
      kind: 'multi',
      title: 'Complete panden',
      text: 'Meergezinspanden, appartementencomplexen en (Duitse) Mehrfamilienhäuser, van 2 tot 200 eenheden.',
    },
    {
      kind: 'mixed',
      title: 'Winkel-woonpanden',
      text: 'Panden met bedrijfsruimte of winkel op de begane grond en woningen erboven.',
    },
    {
      kind: 'portfolio',
      title: 'Portefeuilles',
      text: 'Meerdere panden op verschillende locaties, in één transactie en met één aanspreekpunt.',
    },
  ],

  faqItems: [
    {
      q: 'Moeten mijn huurders verhuizen als ik aan Huurbaken verkoop?',
      a: 'Nee. In Nederland geldt "koop breekt geen huur" (art. 7:226 BW), in Duitsland "Kauf bricht nicht Miete" (§ 566 BGB). Wij nemen alle huurcontracten over met dezelfde voorwaarden. Voor uw huurders verandert alleen het rekeningnummer waarop ze de huur betalen.',
    },
    {
      q: 'Wat kost het mij om aan Huurbaken te verkopen?',
      a: 'Niets. U betaalt geen makelaarscourtage en geen taxatiekosten. De notariskosten voor de levering nemen wij voor onze rekening. Alleen eventuele kosten voor het aflossen van uw hypotheek blijven voor u.',
    },
    {
      q: 'Hoe bepalen jullie de prijs?',
      a: 'Wij kijken naar de huurinkomsten, de huurcontracten, de staat van het pand, de locatie en vergelijkbare transacties. Ons bod is altijd schriftelijk en met toelichting, zodat u precies ziet hoe het tot stand komt.',
    },
    {
      q: 'Hoe snel kan de verkoop rond zijn?',
      a: 'Een schriftelijk bod ontvangt u doorgaans binnen 5 werkdagen na de bezichtiging. De overdracht bij de notaris kan vanaf ongeveer 3 weken daarna. Heeft u meer tijd nodig? Dan kiest u zelf een latere datum.',
    },
    {
      q: 'Kopen jullie ook panden met achterstallig onderhoud of een slecht energielabel?',
      a: 'Ja. Wij kopen panden in elke staat. De kosten van onderhoud en verduurzaming nemen wij mee in ons bod, zodat u daar na de verkoop niets meer mee te maken heeft.',
    },
    {
      q: 'Is mijn aanvraag echt vrijblijvend?',
      a: 'Ja. U zit nergens aan vast totdat u bij de notaris tekent. Besluit u om niet te verkopen, dan kost dat u niets en verwijderen wij op verzoek uw gegevens.',
    },
    {
      q: 'Wanneer horen mijn huurders van de verkoop?',
      a: 'Dat bepaalt u. Wij adverteren niet en plaatsen geen bord. Voor de bezichtiging stemmen wij met u af hoe en wanneer de huurders geïnformeerd worden. Na de overdracht sturen wij hen samen met u een nette kennismakingsbrief.',
    },
    {
      q: 'In welke regio’s zijn jullie actief?',
      a: 'In heel Nederland en Duitsland, met de nadruk op de Randstad, Gelderland, Noord-Brabant, Nordrhein-Westfalen en Niedersachsen. Twijfelt u? Laat uw gegevens achter, dan laten we het u snel weten.',
    },
    {
      q: 'Wat gebeurt er met mijn hypotheek?',
      a: 'Bij de overdracht lost de notaris uw hypotheek af uit de koopsom. Het restant wordt direct naar u overgemaakt. Wij helpen u bij het opvragen van de aflosnota.',
    },
    {
      q: 'Kopen jullie ook als er een huurachterstand of conflict met een huurder is?',
      a: 'Ja, ook dan. Wij hebben ervaring met lastige huursituaties en lossen die na de aankoop zelf op, zorgvuldig en volgens de wet.',
    },
  ],

  howPage: {
    title: 'Hoe het werkt: uw verhuurde pand verkopen | Huurbaken',
    description:
      'Van eerste contact tot overdracht bij de notaris: zo verloopt de verkoop van uw verhuurde woning of pand aan Huurbaken. Transparant, snel en zonder kosten.',
    eyebrow: 'Hoe het werkt',
    heading: 'Helder proces, vaste afspraken',
    lead:
      'Een verhuurd pand verkopen hoeft niet ingewikkeld te zijn. Bij Huurbaken weet u bij elke stap wat er gebeurt, wie uw aanspreekpunt is en wanneer u iets van ons hoort.',
    compareTitle: 'Huurbaken vergeleken met verkopen via een makelaar',
    compareHead: ['', 'Huurbaken', 'Vrije markt'],
    compareRows: [
      ['Huurders blijven zonder bezichtigingen', 'yes', 'no'],
      ['Geen makelaarscourtage', 'yes', 'no'],
      ['Geen financieringsvoorbehoud', 'yes', 'no'],
      ['Bod binnen 5 werkdagen', 'yes', 'no'],
      ['U kiest de overdrachtsdatum', 'yes', 'partly'],
      ['Ook bij achterstallig onderhoud', 'yes', 'partly'],
    ],
    compareLegend: { yes: 'Ja', no: 'Nee', partly: 'Soms' },
    docsTitle: 'Wat hebben wij van u nodig?',
    docsIntro: 'Om een scherp bod te kunnen doen, vragen wij na het eerste gesprek om:',
    docs: [
      'Een overzicht van de huurders en huurprijzen (huurlijst)',
      'De huurcontracten en eventuele huurverhogingen',
      'Gegevens over de VvE of servicekosten (indien van toepassing)',
      'Bekende gebreken of onderhoudsplannen',
    ],
    docsNote: 'Niet alles bij de hand? Geen probleem. Wij helpen u met het verzamelen.',
  },

  buyPage: {
    title: 'Wat wij kopen: verhuurde woningen en panden | Huurbaken',
    description:
      'Huurbaken koopt verhuurde appartementen, eengezinswoningen, complete panden, winkel-woonpanden en portefeuilles in Nederland en Duitsland.',
    eyebrow: 'Wat wij kopen',
    heading: 'Verhuurd vastgoed, in elke vorm en staat',
    lead:
      'Of u nu één verhuurd appartement heeft of een portefeuille van tientallen woningen: wij doen een eerlijk bod op basis van de huidige situatie. U hoeft niets op te knappen of leeg te maken.',
    criteriaTitle: 'Onze aankoopcriteria',
    criteria: [
      { label: 'Regio', value: 'Nederland en Duitsland' },
      { label: 'Omvang', value: '1 tot 200+ huureenheden' },
      { label: 'Huursituatie', value: 'Volledig of gedeeltelijk verhuurd' },
      { label: 'Staat', value: 'Elke staat, ook met achterstallig onderhoud' },
      { label: 'Huurcontracten', value: 'Gereguleerd, vrije sector, Staffel- en Indexmiete' },
      { label: 'Transactievorm', value: 'Levering van het pand of overname van de BV / GmbH' },
    ],
    notTitle: 'Wat wij niet kopen',
    not: ['Bouwgrond en nieuwbouwprojecten', 'Recreatiewoningen en vakantieparken', 'Puur commercieel vastgoed zonder woningen'],
  },

  aboutPage: {
    title: 'Over Huurbaken: de vaste koper voor verhuurd vastgoed',
    description:
      'Huurbaken is een Duits-Nederlandse vastgoedbelegger die sinds 2011 verhuurde woningen en panden koopt en voor de lange termijn aanhoudt.',
    eyebrow: 'Over ons',
    heading: 'Een baken voor eigenaren én huurders',
    lead:
      'Een baken wijst de weg, ook als het stormt. Dat is precies wat wij willen zijn voor eigenaren die hun verhuurde pand willen verkopen: een betrouwbaar vast punt, met een eerlijk bod en duidelijke afspraken.',
    story: [
      'Huurbaken is in 2011 in Düsseldorf opgericht door een Nederlands-Duits team met een achtergrond in vastgoedbeheer. Wij zagen hoe lastig het voor particuliere verhuurders is om een verhuurd pand te verkopen, en hoe onrustig zo’n verkoop is voor de huurders.',
      'Daarom kopen wij uitsluitend verhuurd vastgoed, rechtstreeks van eigenaren, en houden we het voor de lange termijn aan. Wij zijn geen handelaar die snel doorverkoopt: na de aankoop beheren we de panden zelf en investeren we in onderhoud en verduurzaming.',
    ],
    valuesTitle: 'Waar wij voor staan',
    values: [
      { title: 'Eerlijk', text: 'Een onderbouwd bod, geen lokprijzen. Wat we bieden, betalen we.' },
      { title: 'Zorgvuldig', text: 'Huurders zijn onze toekomstige klanten. Wij gaan met respect met hen om.' },
      { title: 'Langetermijn', text: 'Wij kopen om te houden en investeren in de panden die we kopen.' },
    ],
    teamTitle: 'Uw aanspreekpunten',
    team: [
      { name: 'Sanne Verhoeven', role: 'Acquisitie Nederland', initials: 'SV' },
      { name: 'Jonas Becker', role: 'Acquisitie Duitsland', initials: 'JB' },
      { name: 'Lotte Meijer', role: 'Huurdersrelaties', initials: 'LM' },
      { name: 'Daniel Hoffmann', role: 'Directie', initials: 'DH' },
    ],
  },

  faqPage: {
    title: 'Veelgestelde vragen over verhuurd vastgoed verkopen | Huurbaken',
    description:
      'Antwoorden op de meest gestelde vragen over het verkopen van een verhuurde woning of pand aan Huurbaken: kosten, huurders, snelheid en meer.',
    eyebrow: 'Veelgestelde vragen',
    heading: 'Alles wat u wilt weten',
    lead: 'Staat uw vraag er niet tussen? Bel of mail ons gerust. Wij denken graag met u mee.',
    stillTitle: 'Nog een vraag?',
    stillText: 'Uw vaste contactpersoon helpt u graag verder.',
  },

  sellPage: {
    title: 'Verhuurd pand aanbieden: vrijblijvend bod | Huurbaken',
    description:
      'Bied uw verhuurde woning of pand vrijblijvend aan bij Huurbaken. In twee minuten ingevuld, binnen één werkdag reactie.',
    eyebrow: 'Pand aanbieden',
    heading: 'Vraag uw vrijblijvende bod aan',
    lead: 'In drie korte stappen. Hoe meer wij weten, hoe sneller en scherper ons bod.',
    asideTitle: 'Wat er daarna gebeurt',
    aside: [
      'Uw vaste contactpersoon belt u binnen 1 werkdag.',
      'We plannen één bezichtiging, in overleg met u.',
      'Binnen 5 werkdagen ontvangt u een schriftelijk bod.',
    ],
    contactTitle: 'Liever direct contact?',
  },

  thanksPage: {
    title: 'Bedankt voor uw aanvraag | Huurbaken',
    description: 'Wij hebben uw aanvraag ontvangen en nemen binnen één werkdag contact met u op.',
    heading: 'Bedankt{name}!',
    lead: 'Wij hebben uw aanvraag goed ontvangen. Uw vaste contactpersoon neemt binnen één werkdag contact met u op.',
    nextTitle: 'Wat kunt u alvast doen?',
    next: [
      'Zoek de huurlijst en huurcontracten op. Dat versnelt ons bod.',
      'Bedenk wanneer een bezichtiging u goed uitkomt.',
      'Lees de veelgestelde vragen voor antwoorden op de meeste vragen.',
    ],
    demo: 'Let op: dit is een demowebsite. Uw aanvraag wordt alleen als testdata opgeslagen.',
  },

  privacyPage: {
    title: 'Privacyverklaring | Huurbaken',
    description: 'Hoe Huurbaken omgaat met uw persoonsgegevens.',
    heading: 'Privacyverklaring',
    updated: 'Laatst bijgewerkt: 1 december 2026',
    sections: [
      {
        h: 'Wie zijn wij?',
        p: 'Huurbaken GmbH, Musterstraße 12, 40213 Düsseldorf, Duitsland, is verantwoordelijk voor de verwerking van uw persoonsgegevens via deze website. Let op: dit is een fictief bedrijf op een demowebsite.',
      },
      {
        h: 'Welke gegevens verwerken wij?',
        p: 'Als u een formulier invult, verwerken wij uw naam, telefoonnummer, e-mailadres, de gegevens over uw pand en uw eventuele bericht. Wij plaatsen geen tracking- of advertentiecookies. Lettertypen worden vanaf onze eigen server geladen, niet via derden.',
      },
      {
        h: 'Waarom verwerken wij deze gegevens?',
        p: 'Uitsluitend om contact met u op te nemen over de mogelijke aankoop van uw pand en om u een bod te doen. De grondslag is uw toestemming en het nemen van precontractuele maatregelen op uw verzoek (art. 6 lid 1 sub a en b AVG/DSGVO).',
      },
      {
        h: 'Hoe lang bewaren wij uw gegevens?',
        p: 'Komt het niet tot een aankoop, dan verwijderen wij uw gegevens uiterlijk 12 maanden na het laatste contact, of eerder als u daarom vraagt.',
      },
      {
        h: 'Uw rechten',
        p: 'U heeft het recht op inzage, correctie, verwijdering en overdracht van uw gegevens, en u kunt uw toestemming altijd intrekken. Stuur hiervoor een e-mail naar privacy@huurbaken.example. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens of de toezichthouder in Nordrhein-Westfalen.',
      },
    ],
  },

  imprintPage: {
    title: 'Colofon (Impressum) | Huurbaken',
    description: 'Wettelijke bedrijfsgegevens van Huurbaken GmbH.',
    heading: 'Colofon (Impressum)',
    intro: 'Gegevens volgens § 5 DDG. Alle gegevens zijn fictief (testdata).',
    rows: [
      { label: 'Bedrijf', value: 'Huurbaken GmbH' },
      { label: 'Adres', value: 'Musterstraße 12, 40213 Düsseldorf, Duitsland' },
      { label: 'Directie', value: 'Daniel Hoffmann' },
      { label: 'Handelsregister', value: 'Amtsgericht Düsseldorf, HRB 000000' },
      { label: 'Btw-nummer', value: 'DE000000000' },
      { label: 'Telefoon', value: '+49 211 1234 5670' },
      { label: 'E-mail', value: 'info@huurbaken.example' },
    ],
    credits:
      'Ontwerp, logo en illustraties: Huurbaken. Lettertypen: Fraunces en Inter (SIL Open Font License).',
  },

  notFound: {
    title: 'Pagina niet gevonden | Huurbaken',
    heading: 'Deze pagina bestaat niet (meer)',
    lead: 'Misschien is de pagina verhuisd. Geen zorgen, uw huurders blijven gewoon waar ze zijn.',
  },
};

export default nl;
export type Dict = typeof nl;
