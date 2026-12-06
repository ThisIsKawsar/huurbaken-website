// English copy – must match the shape of nl.ts (enforced by the Dict type).
// All company details, figures, names and testimonials are fictional test data.
import type { Dict } from './nl';

const en: Dict = {
  meta: {
    siteName: 'Huurbaken',
    locale: 'en_GB',
    defaultDescription:
      'Huurbaken buys rented homes and entire buildings directly from owners in the Netherlands and Germany. Your tenants stay, you get a fair offer fast. No agent fees.',
  },

  common: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    nav: {
      how: 'How it works',
      buy: 'What we buy',
      about: 'About us',
      faq: 'FAQ',
    },
    cta: 'Get a free offer',
    ctaLong: 'Request a no-obligation offer',
    callUs: 'Call us',
    phone: '+49 211 1234 5670',
    phoneHref: 'tel:+4921112345670',
    email: 'info@huurbaken.example',
    hours: 'Mon–Fri 8:30 am–6 pm',
    langName: 'English',
    langSwitch: 'Nederlands',
    langSwitchLabel: 'View this page in Dutch',
    readMore: 'Read more',
    backHome: 'Back to the homepage',
    trust: ['Reply within 1 business day', 'No agent fees', '100% no obligation'],
  },

  footer: {
    tagline:
      'We buy rented homes and buildings directly from their owners. Fast, discreet and with respect for your tenants.',
    company: 'Huurbaken',
    service: 'Service',
    contact: 'Contact',
    legal: 'Legal',
    privacy: 'Privacy policy',
    imprint: 'Legal notice (Impressum)',
    address: ['Huurbaken GmbH', 'Musterstraße 12', '40213 Düsseldorf, Germany'],
    demo: 'Demo website: Huurbaken is a fictional company. All names, figures, addresses and reviews are test data.',
    rights: 'All rights reserved.',
  },

  form: {
    quickTitle: 'What is your property worth to us?',
    quickIntro: 'Leave your details and we will call you back within 1 business day.',
    steps: ['The property', 'Your situation', 'Contact details'],
    stepOf: 'Step {n} of {total}',
    next: 'Next',
    back: 'Back',
    submit: 'Send request',
    quickSubmit: 'Request my offer',
    sending: 'Sending…',
    optional: 'optional',
    required: 'Required field',
    fields: {
      name: 'Your name',
      namePh: 'First and last name',
      email: 'Email address',
      emailPh: 'name@example.com',
      phone: 'Phone number',
      phonePh: '+31 6 12345678',
      postcode: 'Postcode',
      postcodePh: '1234 AB',
      city: 'Town or city',
      cityPh: 'E.g. Utrecht',
      street: 'Street and number',
      streetPh: 'E.g. Example Street 12',
      country: 'Country',
      type: 'Property type',
      units: 'Number of rented units',
      rentalStatus: 'Rental situation',
      rent: 'Total monthly rent (€)',
      rentPh: 'E.g. 2,400',
      timeline: 'When would you like to sell?',
      role: 'You are the',
      message: 'Anything else we should know?',
      messagePh: 'E.g. about the condition of the building, the tenants or your wishes.',
      contactPref: 'How should we contact you?',
      consent:
        'I agree that Huurbaken may use my details to contact me about my property, as described in the {privacy}.',
      consentLink: 'privacy policy',
    },
    options: {
      country: { nl: 'Netherlands', de: 'Germany' },
      type: {
        apartment: 'Apartment',
        house: 'Single-family house',
        multi: 'Apartment building / multi-family',
        mixed: 'Mixed-use (shop + homes)',
        portfolio: 'Portfolio (several properties)',
        other: 'Other',
      },
      rentalStatus: {
        full: 'Fully rented',
        partial: 'Partly rented',
        vacant: 'Vacant or soon vacant',
      },
      timeline: {
        asap: 'As soon as possible',
        months3: 'Within 3 months',
        months12: 'Within a year',
        exploring: 'Just exploring',
      },
      role: {
        owner: 'Owner',
        heir: 'Co-owner or heir',
        representative: 'Representative or advisor',
      },
      contactPref: { phone: 'By phone', email: 'By email', either: 'Either is fine' },
    },
    errors: {
      generic: 'Something went wrong while sending. Please try again or call us on {phone}.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a valid phone number.',
      contact: 'Please enter a phone number or email address so we can reach you.',
    },
    privacyNote: 'Your details are safe. We never share them with third parties.',
  },

  estimator: {
    eyebrow: 'Quick estimate',
    title: 'Roughly what is your rented property worth?',
    intro:
      'Rented property is often valued as a multiple of its annual rent. Enter the current monthly rent to see an indicative range straight away.',
    rent: 'Total monthly rent (€)',
    type: 'Property type',
    result: 'Indicative range',
    perYear: 'Annual rent: {amount}',
    disclaimer:
      'This is a rough indication based on typical rent multiples, not an offer. Location, condition, rent levels and leases determine the actual value.',
    cta: 'Get a personal offer',
    empty: 'Enter a monthly rent',
  },

  home: {
    title: 'Sell your rented home or building | Huurbaken',
    description:
      'Selling a rented property? Huurbaken buys rented apartments, houses and entire buildings. Your tenants stay, and you receive a no-obligation offer within 5 business days.',
    hero: {
      eyebrow: 'We buy tenanted property',
      title: 'Sell your rented property.',
      titleAccent: 'Your tenants simply stay.',
      lead:
        'Huurbaken buys rented homes and entire buildings directly from owners in the Netherlands and Germany. No estate agent, no strangers viewing your tenants’ homes, no hassle.',
      points: ['Offer within 5 business days', 'You choose the transfer date', 'Any condition, any backlog'],
    },
    stats: [
      { value: '2011', label: 'active since' },
      { value: '1,400+', label: 'rental units bought' },
      { value: '5 days', label: 'to a written offer' },
      { value: '€0', label: 'agent or valuation fees' },
    ],
    why: {
      eyebrow: 'Why Huurbaken',
      title: 'Sell without disrupting your tenants',
      intro:
        'Selling a tenanted property on the open market is hard: buyers often want vacant possession, viewings disturb residents and the price disappoints. We do things differently.',
      items: [
        {
          title: 'Tenants stay put',
          text: 'A sale does not end a lease. We take over every tenancy exactly as it is. Nobody has to move.',
        },
        {
          title: 'Fast and certain',
          text: 'We buy with our own equity, with no financing condition. What we agree, happens.',
        },
        {
          title: 'No costs',
          text: 'No agent commission, no valuation fees. We also pay the notary costs for the transfer.',
        },
        {
          title: 'Any condition',
          text: 'Maintenance backlog, a poor energy rating or low rents? We take that on.',
        },
        {
          title: 'Discreet',
          text: 'No sign in the garden, no listing online. You decide when your tenants are told.',
        },
        {
          title: 'Personal',
          text: 'One dedicated contact person, from the first call to the handover at the notary.',
        },
      ],
    },
    how: {
      eyebrow: 'How it works',
      title: 'Four steps to the notary',
      more: 'See the full process',
    },
    buy: {
      eyebrow: 'What we buy',
      title: 'From a single apartment to an entire portfolio',
      more: 'More about what we buy',
    },
    situations: {
      eyebrow: 'Sound familiar?',
      title: 'Owners choose Huurbaken when…',
      items: [
        'they are retiring and no longer want to deal with tenants and maintenance',
        'they have inherited a rented building and want to settle quickly and fairly with co-heirs',
        'new rules, such as rent regulation or mandatory energy upgrades, are squeezing returns',
        'major maintenance is coming up that they would rather not invest in',
        'they would rather not wait for the right buyer on the open market',
        'a difficult tenant situation has worn them out',
      ],
    },
    testimonials: {
      eyebrow: 'Reviews',
      title: 'What sellers say about us',
      items: [
        {
          quote:
            'My father owned four rented apartments in Utrecht. Huurbaken took over everything without a single tenant having to move. Six weeks later we were at the notary.',
          name: 'Marieke V.',
          place: 'Utrecht',
          detail: '4 apartments, inherited',
        },
        {
          quote:
            'The building had a serious maintenance backlog. Other buyers walked away. Huurbaken made a clear offer and stuck to it.',
          name: 'Klaus W.',
          place: 'Krefeld',
          detail: 'Multi-family building, 8 units',
        },
        {
          quote:
            'I did not want to bother my tenants with viewings. One visit from Huurbaken, one offer, done. Pleasant and businesslike.',
          name: 'Henk de B.',
          place: 'Arnhem',
          detail: 'Single-family house',
        },
      ],
    },
    faq: { eyebrow: 'Frequently asked questions', title: 'Good to know', more: 'All questions and answers' },
    finalCta: {
      title: 'Curious what we would offer for your property?',
      text: 'Fill in your details in two minutes. We will get back to you within one business day, free and with no obligation.',
    },
  },

  steps: [
    {
      title: 'You leave your details',
      text: 'Using the form or by phone. A few basic facts about the property are enough to get started.',
      time: '2 minutes',
    },
    {
      title: 'We get in touch',
      text: 'Within one business day your dedicated contact calls you. We discuss the property, the tenants and your wishes.',
      time: 'Within 1 business day',
    },
    {
      title: 'You receive a written offer',
      text: 'After one viewing and a look at the leases, you receive a clear, no-obligation offer with an explanation.',
      time: 'Within 5 business days',
    },
    {
      title: 'Transfer at the notary',
      text: 'Happy with the offer? We arrange the rest. You choose the date, we pay the notary costs.',
      time: 'From 3 weeks',
    },
  ],

  propertyTypes: [
    {
      kind: 'apartment',
      title: 'Rented apartments',
      text: 'Single apartments or several units in one complex, including those with an owners’ association.',
    },
    {
      kind: 'house',
      title: 'Single-family houses',
      text: 'Terraced, corner and detached houses with a running tenancy.',
    },
    {
      kind: 'multi',
      title: 'Entire buildings',
      text: 'Multi-family buildings and apartment blocks (Mehrfamilienhäuser), from 2 to 200 units.',
    },
    {
      kind: 'mixed',
      title: 'Mixed-use buildings',
      text: 'Buildings with a shop or commercial space on the ground floor and homes above.',
    },
    {
      kind: 'portfolio',
      title: 'Portfolios',
      text: 'Several buildings in different locations, in one transaction and with one point of contact.',
    },
  ],

  faqItems: [
    {
      q: 'Do my tenants have to move out if I sell to Huurbaken?',
      a: 'No. In the Netherlands "koop breekt geen huur" applies (Art. 7:226 Dutch Civil Code) and in Germany "Kauf bricht nicht Miete" (§ 566 BGB): a sale does not end a lease. We take over every tenancy on the same terms. The only thing that changes for your tenants is the account they pay their rent into.',
    },
    {
      q: 'What does it cost me to sell to Huurbaken?',
      a: 'Nothing. You pay no agent commission and no valuation fees. We cover the notary costs for the transfer. The only costs that remain yours are any charges for paying off your mortgage.',
    },
    {
      q: 'How do you determine the price?',
      a: 'We look at the rental income, the leases, the condition of the building, the location and comparable transactions. Our offer is always in writing and explained, so you can see exactly how we arrived at it.',
    },
    {
      q: 'How quickly can the sale be completed?',
      a: 'You usually receive a written offer within 5 business days after the viewing. The transfer at the notary can take place from about 3 weeks after that. Need more time? Then you simply choose a later date.',
    },
    {
      q: 'Do you also buy buildings with a maintenance backlog or a poor energy rating?',
      a: 'Yes. We buy property in any condition. The cost of maintenance and energy upgrades is factored into our offer, so you will not have to deal with it after the sale.',
    },
    {
      q: 'Is my request really without obligation?',
      a: 'Yes. You are not committed to anything until you sign at the notary. If you decide not to sell, it costs you nothing and we will delete your details on request.',
    },
    {
      q: 'When will my tenants hear about the sale?',
      a: 'That is up to you. We do not advertise or put up signs. Before the viewing we agree with you how and when the tenants will be informed. After the transfer we send them a friendly introduction letter together with you.',
    },
    {
      q: 'Which regions do you cover?',
      a: 'The whole of the Netherlands and Germany, with a focus on the Randstad, Gelderland, North Brabant, North Rhine-Westphalia and Lower Saxony. Not sure? Leave your details and we will let you know quickly.',
    },
    {
      q: 'What happens to my mortgage?',
      a: 'At the transfer the notary pays off your mortgage from the purchase price, and the balance is transferred straight to you. We help you request the redemption statement from your lender.',
    },
    {
      q: 'Do you buy if there are rent arrears or a dispute with a tenant?',
      a: 'Yes, even then. We have experience with difficult tenancies and resolve them ourselves after the purchase, carefully and within the law.',
    },
  ],

  howPage: {
    title: 'How it works: selling your rented property | Huurbaken',
    description:
      'From first contact to transfer at the notary: this is how selling your rented home or building to Huurbaken works. Transparent, fast and free of charge.',
    eyebrow: 'How it works',
    heading: 'A clear process with firm commitments',
    lead:
      'Selling a rented property does not have to be complicated. With Huurbaken you know at every step what is happening, who your contact is and when you will hear from us.',
    compareTitle: 'Huurbaken compared with selling through an agent',
    compareHead: ['', 'Huurbaken', 'Open market'],
    compareRows: [
      ['Tenants stay, no viewings', 'yes', 'no'],
      ['No agent commission', 'yes', 'no'],
      ['No financing condition', 'yes', 'no'],
      ['Offer within 5 business days', 'yes', 'no'],
      ['You choose the transfer date', 'yes', 'partly'],
      ['Maintenance backlog is fine', 'yes', 'partly'],
    ],
    compareLegend: { yes: 'Yes', no: 'No', partly: 'Sometimes' },
    docsTitle: 'What do we need from you?',
    docsIntro: 'To make a sharp offer, after the first call we will ask for:',
    docs: [
      'An overview of tenants and rents (rent roll)',
      'The leases and any rent increases',
      'Details of the owners’ association or service charges (if applicable)',
      'Known defects or maintenance plans',
    ],
    docsNote: 'Not everything to hand? No problem. We will help you gather it.',
  },

  buyPage: {
    title: 'What we buy: rented homes and buildings | Huurbaken',
    description:
      'Huurbaken buys rented apartments, single-family houses, entire buildings, mixed-use properties and portfolios in the Netherlands and Germany.',
    eyebrow: 'What we buy',
    heading: 'Tenanted property, in any shape or condition',
    lead:
      'Whether you own one rented apartment or a portfolio of dozens of homes, we make a fair offer based on the situation as it is today. No need to renovate or vacate anything.',
    criteriaTitle: 'Our acquisition criteria',
    criteria: [
      { label: 'Region', value: 'The Netherlands and Germany' },
      { label: 'Size', value: '1 to 200+ rental units' },
      { label: 'Occupancy', value: 'Fully or partly rented' },
      { label: 'Condition', value: 'Any condition, including maintenance backlog' },
      { label: 'Leases', value: 'Regulated, private sector, stepped and indexed rents' },
      { label: 'Deal structure', value: 'Asset deal or share deal (BV / GmbH)' },
    ],
    notTitle: 'What we do not buy',
    not: ['Building land and new-build projects', 'Holiday homes and holiday parks', 'Purely commercial property without homes'],
  },

  aboutPage: {
    title: 'About Huurbaken: the dependable buyer for rented property',
    description:
      'Huurbaken is a German-Dutch property investor that has been buying rented homes and buildings since 2011, and holds them for the long term.',
    eyebrow: 'About us',
    heading: 'A beacon for owners and tenants alike',
    lead:
      '"Baken" is Dutch for beacon: a fixed point that shows the way, even in a storm. That is what we want to be for owners selling a rented property: a dependable buyer, with a fair offer and clear commitments.',
    story: [
      'Huurbaken was founded in Düsseldorf in 2011 by a Dutch-German team with a background in property management. We saw how hard it is for private landlords to sell a tenanted building, and how unsettling such a sale is for the tenants.',
      'That is why we only buy rented property, directly from owners, and hold it for the long term. We are not traders looking for a quick resale: after the purchase we manage the buildings ourselves and invest in maintenance and energy upgrades.',
    ],
    valuesTitle: 'What we stand for',
    values: [
      { title: 'Fair', text: 'A well-founded offer, never a teaser price. What we offer, we pay.' },
      { title: 'Careful', text: 'Tenants are our future customers. We treat them with respect.' },
      { title: 'Long-term', text: 'We buy to hold, and we invest in the buildings we acquire.' },
    ],
    teamTitle: 'Your points of contact',
    team: [
      { name: 'Sanne Verhoeven', role: 'Acquisitions Netherlands', initials: 'SV' },
      { name: 'Jonas Becker', role: 'Acquisitions Germany', initials: 'JB' },
      { name: 'Lotte Meijer', role: 'Tenant relations', initials: 'LM' },
      { name: 'Daniel Hoffmann', role: 'Managing director', initials: 'DH' },
    ],
  },

  faqPage: {
    title: 'FAQ: selling a rented property | Huurbaken',
    description:
      'Answers to the most common questions about selling a rented home or building to Huurbaken: costs, tenants, speed and more.',
    eyebrow: 'Frequently asked questions',
    heading: 'Everything you want to know',
    lead: 'Can’t find your question? Feel free to call or email us. We are happy to help.',
    stillTitle: 'Still have a question?',
    stillText: 'Your dedicated contact will be glad to help.',
  },

  sellPage: {
    title: 'Offer your rented property: no-obligation offer | Huurbaken',
    description:
      'Offer your rented home or building to Huurbaken with no obligation. Two minutes to fill in, a reply within one business day.',
    eyebrow: 'Sell your property',
    heading: 'Request your no-obligation offer',
    lead: 'In three short steps. The more we know, the faster and sharper our offer.',
    asideTitle: 'What happens next',
    aside: [
      'Your dedicated contact calls you within 1 business day.',
      'We schedule a single viewing, at a time that suits you.',
      'Within 5 business days you receive a written offer.',
    ],
    contactTitle: 'Prefer to talk directly?',
  },

  thanksPage: {
    title: 'Thank you for your request | Huurbaken',
    description: 'We have received your request and will contact you within one business day.',
    heading: 'Thank you{name}!',
    lead: 'We have received your request. Your dedicated contact will get in touch within one business day.',
    nextTitle: 'What you can do now',
    next: [
      'Dig out the rent roll and leases. It speeds up our offer.',
      'Think about when a viewing would suit you.',
      'Read the FAQ for answers to most questions.',
    ],
    demo: 'Please note: this is a demo website. Your request is stored as test data only.',
  },

  privacyPage: {
    title: 'Privacy policy | Huurbaken',
    description: 'How Huurbaken handles your personal data.',
    heading: 'Privacy policy',
    updated: 'Last updated: 1 December 2026',
    sections: [
      {
        h: 'Who we are',
        p: 'Huurbaken GmbH, Musterstraße 12, 40213 Düsseldorf, Germany, is responsible for processing your personal data through this website. Please note: this is a fictional company on a demo website.',
      },
      {
        h: 'What data do we process?',
        p: 'When you fill in a form we process your name, phone number, email address, the details of your property and any message. We do not use tracking or advertising cookies. Fonts are served from our own server, not by third parties.',
      },
      {
        h: 'Why do we process this data?',
        p: 'Solely to contact you about the possible purchase of your property and to make you an offer. The legal basis is your consent and taking pre-contractual steps at your request (Art. 6(1)(a) and (b) GDPR).',
      },
      {
        h: 'How long do we keep your data?',
        p: 'If no purchase takes place, we delete your data no later than 12 months after our last contact, or sooner if you ask us to.',
      },
      {
        h: 'Your rights',
        p: 'You have the right to access, correct, delete and port your data, and you can withdraw your consent at any time. Email privacy@huurbaken.example to do so. You may also lodge a complaint with the Dutch Data Protection Authority or the supervisory authority in North Rhine-Westphalia.',
      },
    ],
  },

  imprintPage: {
    title: 'Legal notice (Impressum) | Huurbaken',
    description: 'Statutory company information for Huurbaken GmbH.',
    heading: 'Legal notice (Impressum)',
    intro: 'Information pursuant to § 5 DDG (German Digital Services Act). All details are fictional (test data).',
    rows: [
      { label: 'Company', value: 'Huurbaken GmbH' },
      { label: 'Address', value: 'Musterstraße 12, 40213 Düsseldorf, Germany' },
      { label: 'Managing director', value: 'Daniel Hoffmann' },
      { label: 'Commercial register', value: 'Amtsgericht Düsseldorf, HRB 000000' },
      { label: 'VAT ID', value: 'DE000000000' },
      { label: 'Phone', value: '+49 211 1234 5670' },
      { label: 'Email', value: 'info@huurbaken.example' },
    ],
    credits: 'Design, logo and illustrations: Huurbaken. Typefaces: Fraunces and Inter (SIL Open Font License).',
  },

  notFound: {
    title: 'Page not found | Huurbaken',
    heading: 'This page does not exist (any more)',
    lead: 'The page may have moved. Don’t worry, your tenants are staying right where they are.',
  },
};

export default en;
