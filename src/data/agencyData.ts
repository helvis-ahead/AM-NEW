import { ServiceItem, CaseStudy, PricingPlan, Testimonial } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'google-search',
    iconName: 'Search',
    badge: 'High-Intent Capture',
    title: {
      en: 'Google Search Ads & Intent Dominance',
      lv: 'Google Meklēšanas (Search) Reklāmas'
    },
    shortDesc: {
      en: 'Capture ready-to-buy customers at the precise moment they search for your exact solutions.',
      lv: 'Piesaistiet pircējus brīdī, kad viņi meklē tieši jūsu piedāvātos produktus vai pakalpojumus.'
    },
    fullDesc: {
      en: 'We build battle-tested Single-Theme Ad Groups (STAG), deep negative keyword sculpting, and dynamic Responsive Search Ads that maximize Quality Scores and lower cost-per-click while outranking aggressive competitors.',
      lv: 'Mēs veidojam precīzi strukturētas kampaņas, veicam rūpīgu negatīvo atslēgvārdu atlasi un pielāgotus reklāmu tekstus, kas samazina viena klikšķa cenu un nodrošina augstāko pozīciju meklēšanā.'
    },
    deliverables: {
      en: [
        'Single-Theme Ad Group (STAG) architecture',
        'Aggressive weekly negative keyword sculpting',
        'Quality Score (1-10) optimization pipeline',
        'Dynamic keyword insertion & ad customizers',
        'Competitor brand defense & conquesting'
      ],
      lv: [
        'Precīza atslēgvārdu un tematisko grupu struktūra',
        'Iknedēļas negatīvo atslēgvārdu tīrīšana un filtrēšana',
        'Quality Score uzlabošana lētākiem klikšķiem',
        'Dinamiski un pārliecinoši reklāmu teksti',
        'Konkurentu analīze un zīmola aizsardzība'
      ]
    },
    metrics: [
      { label: { en: 'Avg. Click-Through Rate', lv: 'Vidējais CTR' }, value: '8.6%' },
      { label: { en: 'CPA Reduction', lv: 'CPA Samazinājums' }, value: '-42%' }
    ],
    techStack: ['Google Ads Search', 'Keyword Planner', 'Looker Studio', 'Scripts Automation'],
    gradient: 'from-purple-600 to-indigo-600'
  },
  {
    id: 'google-shopping-feeds',
    iconName: 'ShoppingBag',
    badge: 'E-Commerce Engine',
    title: {
      en: 'Google Shopping & Margin-Based Feeds',
      lv: 'Google Shopping & Preču Plūsmu Optimizācija'
    },
    shortDesc: {
      en: 'Turn your product catalog into a high-converting automated sales machine with custom label segmentation.',
      lv: 'Pārvērtiet savu e-veikala katalogu par peļņu nesošu pārdošanas kanālu ar optimizētām preču plūsmām.'
    },
    fullDesc: {
      en: 'We optimize raw product feeds with high-performing titles, enriched attributes, custom labels (High Margin, Best Seller, Seasonal, Clearance), and resolve Merchant Center suspension risks to ensure maximum product impressions and profitable sales.',
      lv: 'Mēs uzlabojam preču nosaukumus, aprakstus un atribūtus, ieviešam Custom Labels (lielākā peļņa, top preces, izpārdošana) un novēršam Merchant Center kļūdas.'
    },
    deliverables: {
      en: [
        'Google Merchant Center feed health & disapproval fix',
        'Custom labels for margin, velocity, and seasonal tiers',
        'Supplemental feed optimization & title keyword enrichment',
        'Promotions & sale price sync automations',
        'Multi-currency & multi-country feed expansion'
      ],
      lv: [
        'Merchant Center kļūdu un brīdinājumu pilnīga novēršana',
        'Custom Labels segmentācija pēc peļņas un pieprasījuma',
        'Preču nosaukumu papildināšana ar meklētākajiem vārdiem',
        'Akciju un atlaižu automātiska sinhronizācija',
        'Starptautisko tirgu un valūtu plūsmu pielāgošana'
      ]
    },
    metrics: [
      { label: { en: 'Catalog Visibility', lv: 'Kataloga Redzamība' }, value: '+240%' },
      { label: { en: 'Cost Per Purchase', lv: 'Pirkuma Izmaksa' }, value: '-35%' }
    ],
    techStack: ['Google Merchant Center', 'Supplemental Feeds', 'Shopify / WooCommerce / Magento', 'Channable'],
    gradient: 'from-violet-600 to-purple-600'
  },
  {
    id: 'ga4-tracking',
    iconName: 'BarChart3',
    badge: 'Data Infrastructure',
    title: {
      en: 'GA4, Server-Side GTM & Offline Tracking',
      lv: 'GA4, Server-Side GTM un Datu Uzskaite'
    },
    shortDesc: {
      en: 'Clean, bulletproof conversion tracking that feeds Google’s AI with accurate revenue signals without data loss.',
      lv: 'Precīza konversiju uzskaite un servera puses analītika, kas nodrošina Google algoritmus ar pareiziem datiem.'
    },
    fullDesc: {
      en: 'iOS updates and ad blockers blind standard pixels. We engineer Server-Side Google Tag Manager, Enhanced Conversions, Consent Mode v2, and Offline Conversion Imports (OCI) directly linked to your CRM (HubSpot, Pipedrive, Shopify).',
      lv: 'Mēs ieviešam Server-Side GTM, Enhanced Conversions, Consent Mode v2 un bezsaistes konversiju importu no jūsu CRM (Shopify, WooCommerce, HubSpot, Pipedrive).'
    },
    deliverables: {
      en: [
        'Server-Side GTM hosted on Google Cloud',
        'Google Ads Enhanced Conversions for web & leads',
        'Google Consent Mode v2 compliance verification',
        'Offline Conversion Tracking (CRM integration)',
        'Looker Studio executive KPI revenue dashboard'
      ],
      lv: [
        'Server-Side GTM ieviešana uz Google Cloud serveriem',
        'Enhanced Conversions precīzai pirkumu un pieteikumu fiksēšanai',
        'Google Consent Mode v2 atbilstības pārbaude',
        'Bezsaistes konversiju imports no CRM',
        'Pielāgots Looker Studio vadības atskaišu panelis'
      ]
    },
    metrics: [
      { label: { en: 'Data Accuracy Recovery', lv: 'Atgūtie Dati' }, value: '+28%' },
      { label: { en: 'Bidding Precision Lift', lv: 'Algoritmu Precizitāte' }, value: '+34%' }
    ],
    techStack: ['Google Tag Manager', 'GA4', 'Google Cloud Server-Side', 'Consent Mode v2', 'Looker Studio'],
    gradient: 'from-purple-600 to-fuchsia-600'
  },
  {
    id: 'youtube-demandgen',
    iconName: 'Video',
    badge: 'Brand & Scale',
    title: {
      en: 'YouTube Ads & Demand Gen Campaigns',
      lv: 'YouTube un Demand Gen Video Reklāmas'
    },
    shortDesc: {
      en: 'Scale past search limits by creating visual demand across YouTube, YouTube Shorts, and Google Discover.',
      lv: 'Piesaistiet jaunus klientus YouTube, YouTube Shorts un Google Discover plūsmās ar saistošu video reklāmu.'
    },
    fullDesc: {
      en: 'When search volume hits a ceiling, YouTube & Demand Gen generate massive qualified intent. We deploy direct-response Video Action Campaigns (VAC), vertical Shorts ad formats, and custom affinity audiences tailored for conversion.',
      lv: 'Kad meklēšanas apjoms ir sasniedzis robežu, YouTube un Demand Gen piesaista jaunus pircējus ar augstu interesi. Mēs testējam konversijām veidotus video un vertikālos formātus.'
    },
    deliverables: {
      en: [
        'Direct-response YouTube Video Action Campaigns',
        'High-converting YouTube Shorts vertical format testing',
        'Custom intent & lookalike audience targeting',
        'Looker Studio view-through attribution reporting',
        'Creative script & hook optimization consulting'
      ],
      lv: [
        'Uz darbību vērstas YouTube Video Action kampaņas',
        'Vertikālie YouTube Shorts reklāmas formāti',
        'Precīza mērķauditoriju un interešu atlase',
        'Skatījumu un konversiju atribūcijas analīze',
        'Video scenāriju un āķu (hooks) uzlabošanas ieteikumi'
      ]
    },
    metrics: [
      { label: { en: 'View-To-Conversion Lift', lv: 'Konversiju Pieaugums' }, value: '+48%' },
      { label: { en: 'Brand Search Surge', lv: 'Zīmola Meklējumi' }, value: '+115%' }
    ],
    techStack: ['YouTube Ads', 'Demand Gen', 'Google Ads Video', 'Audience Studio'],
    gradient: 'from-purple-700 to-violet-500'
  },
  {
    id: 'local-google-growth',
    iconName: 'MapPin',
    badge: 'Regional Domination',
    title: {
      en: 'Local Google Ads & Maps Domination',
      lv: 'Vietējās Google Ads un Maps Reklāmas'
    },
    shortDesc: {
      en: 'Dominate regional searches, phone calls, and foot traffic across Baltic and European metropolitan areas.',
      lv: 'Kļūstiet par vadošo izvēli savā pilsētā un reģionā, piesaistot zvanus, vizītes un vietējos pasūtījumus.'
    },
    fullDesc: {
      en: 'Hyper-localized radius targeting, Google Maps Promoted Pins, call-only campaigns, and automated Google Business Profile synchronization to capture every nearby client ready to book or visit.',
      lv: 'Radiusa mērķauditorijas, Google Maps izceltās atzīmes, zvanu reklāmas un sinhronizācija ar Google Business Profile vietējo klientu piesaistei.'
    },
    deliverables: {
      en: [
        'Geo-fenced radius targeting & location bidding modifiers',
        'Google Maps Promoted Pins & local extensions',
        'Call-only & WhatsApp direct-click ad formats',
        'Google Business Profile (GBP) optimization sync',
        'Localized landing page conversion consulting'
      ],
      lv: [
        'Precīza ģeogrāfiskā mērķēšana pēc pilsētām un rajoniem',
        'Google Maps izceltās atzīmes un paplašinājumi',
        'Zvanu un tiešo pieteikumu reklāmu formāti',
        'Google Business Profile profila sinhronizācija',
        'Vietējo nosēšanās lapu konversijas optimizācija'
      ]
    },
    metrics: [
      { label: { en: 'Inbound Inquiries', lv: 'Pieteikumu Pieaugums' }, value: '+185%' },
      { label: { en: 'Cost Per Booking', lv: 'Rezervācijas Izmaksa' }, value: '-39%' }
    ],
    techStack: ['Google Local Ads', 'Maps Pins', 'Google Business Profile', 'Call Tracking'],
    gradient: 'from-violet-700 to-indigo-600'
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'nordic-ecom',
    clientName: 'Baltic & Nordic Apparel Co.',
    industry: { en: 'E-Commerce Fashion', lv: 'Modes E-Komercija' },
    market: 'Baltics, Finland & Germany',
    tag: 'E-Commerce',
    challenge: {
      en: 'Stuck at 2.1x ROAS with messy campaign structure, disorganized ad groups, and high Merchant Center product disapproval rates.',
      lv: 'Ieņēmumi stagnēja pie 2.1x ROAS, kampaņas bija haotiskas, un daudzas preces bija noraidītas Merchant Center.'
    },
    solution: {
      en: 'Overhauled Merchant Center supplemental feed with enriched titles, restructured Shopping and Search by product margin tiers, and deployed Server-Side GTM with Enhanced Conversions.',
      lv: 'Sakārtojām Merchant Center preču plūsmu, sadalījām Shopping un Search kampaņas pēc peļņas maržām un ieviesām Server-Side GTM ar Enhanced Conversions.'
    },
    results: {
      roas: '5.4x',
      cpaReduction: '-44%',
      revenueLift: '+230%',
      timeframe: '90 Days'
    },
    metricsBreakdown: {
      beforeRoas: 2.1,
      afterRoas: 5.4,
      beforeCpa: '€28.40',
      afterCpa: '€15.90',
      monthlyAdSpend: '€42,000 / mo'
    },
    quote: {
      en: 'Ahead Media transformed our Google Ads from a break-even marketing channel into our #1 predictable profit driver across 4 European countries.',
      lv: 'Ahead Media pārvērta mūsu Google Ads par galveno peļņas avotu 4 Eiropas valstīs. Rezultāti pārsniedza visas cerības.'
    },
    author: 'Kristaps E.',
    authorRole: 'Head of Growth'
  },
  {
    id: 'b2b-saas',
    clientName: 'European Logistics & SaaS Platform',
    industry: { en: 'B2B Software & Logistics', lv: 'B2B Programmatūra & Loģistika' },
    market: 'Pan-European (DE, UK, NL, LV)',
    tag: 'B2B & Tech',
    challenge: {
      en: 'High cost per demo lead (€190+) filled with unqualified student/freelance clicks and zero CRM attribution.',
      lv: 'Pārāk augsta pieteikuma cena (€190+) ar nekvalitatīviem klikšķiem un bez atgriezeniskās saites no CRM sistēmas.'
    },
    solution: {
      en: 'Implemented deep negative keyword exclusions, single-theme high-intent search ads, and HubSpot CRM Offline Conversion Import to train Google on closed deals.',
      lv: 'Ieviesām stingru negatīvo atslēgvārdu filtrāciju, precīzas Search kampaņas un HubSpot CRM bezsaistes konversiju importu.'
    },
    results: {
      roas: '4.8x',
      cpaReduction: '-58%',
      revenueLift: '+310%',
      timeframe: '120 Days'
    },
    metricsBreakdown: {
      beforeRoas: 1.8,
      afterRoas: 4.8,
      beforeCpa: '€192.00',
      afterCpa: '€80.50',
      monthlyAdSpend: '€18,500 / mo'
    },
    quote: {
      en: 'The Offline Conversion Import setup alone saved us tens of thousands in wasted clicks. Our sales team now only speaks with verified decision-makers.',
      lv: 'CRM konversiju integrācija vien ietaupīja mums desmitiem tūkstošu eiro. Pārdošanas komanda tagad saņem tikai reālus lēmumu pieņēmēju pieteikumus.'
    },
    author: 'Markus V.',
    authorRole: 'Chief Revenue Officer'
  },
  {
    id: 'home-retail',
    clientName: 'Nordic Home Design & Furniture',
    industry: { en: 'Home & Interior Retail', lv: 'Mēbeļu un Interjera E-Veikals' },
    market: 'Baltics & Scandinavia',
    tag: 'Home & Retail',
    challenge: {
      en: 'High-ticket furniture items had long 45-day buying cycles that standard last-click Google tracking completely missed.',
      lv: 'Dārgām mēbelēm ir 45 dienu pirkuma cikls, ko parastā Google analītika nespēja pareizi sasaistīt ar reklāmām.'
    },
    solution: {
      en: 'Custom data-driven multi-touch attribution, YouTube remarketing funnel, and automated Google Shopping feeds prioritized by stock availability and margin.',
      lv: 'Ieviesām datu virzītu atribūciju, YouTube atkārtotās mārketinga piltuves un Shopping preču plūsmu filtrēšanu pēc noliktavas atlikumiem un peļņas maržām.'
    },
    results: {
      roas: '6.2x',
      cpaReduction: '-36%',
      revenueLift: '+185%',
      timeframe: '60 Days'
    },
    metricsBreakdown: {
      beforeRoas: 3.2,
      afterRoas: 6.2,
      beforeCpa: '€64.00',
      afterCpa: '€41.00',
      monthlyAdSpend: '€35,000 / mo'
    },
    quote: {
      en: 'Their deep technical understanding of Google Merchant Center and smart bidding is simply on another level compared to standard agencies.',
      lv: 'Viņu zināšanas par Merchant Center un algoritmu pielāgošanu ir pavisam citā līmenī, salīdzinot ar citām aģentūrām.'
    },
    author: 'Laura K.',
    authorRole: 'Managing Director'
  },
  {
    id: 'healthcare-network',
    clientName: 'Premium Dental & Medical Clinics',
    industry: { en: 'Healthcare & Specialists', lv: 'Medicīnas un Zobārstniecības Klīnikas' },
    market: 'Riga, Jurmala & Vilnius',
    tag: 'Healthcare & Local',
    challenge: {
      en: 'Local clinic locations were competing against each other in Google Ads, cannibalizing budgets with high CPCs.',
      lv: 'Klīnikas filiāles konkurēja viena ar otru Google Ads izsolēs, paaugstinot klikšķu cenas un tērējot lieku budžetu.'
    },
    solution: {
      en: 'Consolidated account architecture with geo-fenced radius bidding, Google Maps Promoted Pins, and dedicated call-tracking for front-desk appointments.',
      lv: 'Apvienojām kampaņu struktūru ar precīzu ģeomērķēšanu, Google Maps izceltajām atzīmēm un zvanu uzskaites sistēmu.'
    },
    results: {
      roas: '7.1x',
      cpaReduction: '-51%',
      revenueLift: '+290%',
      timeframe: '90 Days'
    },
    metricsBreakdown: {
      beforeRoas: 3.4,
      afterRoas: 7.1,
      beforeCpa: '€45.00',
      afterCpa: '€22.00',
      monthlyAdSpend: '€9,500 / mo'
    },
    quote: {
      en: 'Our appointment books are full 4 weeks in advance. Ahead Media is the most transparent and capable growth partner we have ever worked with.',
      lv: 'Mūsu pieraksti ir aizpildīti 4 nedēļas uz priekšu. Ahead Media ir visuzticamākais mārketinga partneris, ar ko esam strādājuši.'
    },
    author: 'Dr. Jānis B.',
    authorRole: 'Clinic Founder'
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'scale-launch',
    name: { en: 'Google Growth Engine', lv: 'Google Izaugsmes Pakete' },
    tierBadge: 'Ideal for €2k - €8k Spend',
    adSpendRange: '€1,500 – €8,000 / mo ad spend',
    price: '€850',
    period: { en: '/month', lv: '/mēn' },
    description: {
      en: 'Complete overhaul and hands-on management of Google Search, Shopping, and GA4 tracking.',
      lv: 'Pilnīga Google Search, Shopping un GA4 analītikas pārvaldība un iknedēļas optimizācija.'
    },
    features: {
      en: [
        'Dedicated senior Google Ads specialist (no juniors)',
        'Google Search + Shopping campaign management',
        'Google Merchant Center feed optimization',
        'Server-Side GTM & Enhanced Conversions audit',
        'Weekly search term sculpting & negative keywords',
        'Live Looker Studio 24/7 revenue dashboard',
        'Bi-weekly performance review calls',
        'No long-term contracts (30-day notice)'
      ],
      lv: [
        'Pieredzējis Google Ads eksperts (bez starpniekiem)',
        'Google Search + Shopping kampaņu vadība',
        'Merchant Center preču plūsmas uzlabošana',
        'Server-Side GTM un Enhanced Conversions sakārtošana',
        'Iknedēļas meklēšanas frāžu un atslēgvārdu tīrīšana',
        'Interaktīvs Looker Studio atskaišu panelis 24/7',
        'Regulāri rezultātu pārrunu zvani 2x mēnesī',
        'Bez ilgtermiņa saistībām (30 dienu termiņš)'
      ]
    },
    isPopular: false
  },
  {
    id: 'scale-dominate',
    name: { en: 'Dominance & Scale', lv: 'Mērogošanas & Līdera Pakete' },
    tierBadge: 'Most Popular',
    adSpendRange: '€8,000 – €35,000 / mo ad spend',
    price: '€1,450',
    period: { en: '/month', lv: '/mēn' },
    description: {
      en: 'Multi-country scaling with advanced custom feeds, YouTube/Demand Gen, and CRM offline conversion synchronization.',
      lv: 'Starptautiska mērogošana, YouTube / Demand Gen kampaņas un CRM bezsaistes konversiju sinhronizācija.'
    },
    features: {
      en: [
        'All Growth Engine features included',
        'Multi-country expansion (Baltics, Nordics, Europe)',
        'YouTube Ads & Demand Gen creative campaign testing',
        'CRM Offline Conversion Import (HubSpot, Pipedrive, Shopify)',
        'Supplemental feed scripting & margin label automation',
        'Landing page CRO & ad copy A/B split testing',
        'Dedicated Slack / WhatsApp communication channel',
        'Weekly video syncs & deep strategy sprints'
      ],
      lv: [
        'Iekļauti visi Izaugsmes paketes pakalpojumi',
        'Paplašināšanās vairākās valstīs (Baltija, Skandināvija, Eiropa)',
        'YouTube Ads un Demand Gen kampaņu testēšana',
        'CRM bezsaistes datu imports (HubSpot, Pipedrive, Shopify)',
        'Preču plūsmu automatizācija pēc peļņas maržām',
        'Nosēšanās lapu un tekstu A/B testi',
        'Tiešais Slack / WhatsApp saziņas kanāls',
        'Iknedēļas stratēģijas zvani un prioritārais atbalsts'
      ]
    },
    isPopular: true
  },
  {
    id: 'scale-enterprise',
    name: { en: 'Enterprise Custom Growth', lv: 'Enterprise & Pielāgots Risinājums' },
    tierBadge: 'For Large Scale Brands',
    adSpendRange: '€35,000+ / mo ad spend',
    price: 'Custom',
    period: { en: 'Growth Retainer', lv: 'Individuāla Vienošanās' },
    description: {
      en: 'Bespoke Google marketing engineering for enterprise retailers, marketplaces, and high-volume B2B giants.',
      lv: 'Pielāgota Google reklāmu un datu inženierija lieliem e-veikaliem, portāliem un vadošajiem uzņēmumiem.'
    },
    features: {
      en: [
        'Omnichannel Google ecosystem architecture',
        'Custom automated bidding scripts & API integrations',
        'Custom Cloud data pipelines & multi-touch attribution modeling',
        'High-velocity video creative production advisory',
        'Unlimited international geo-target expansion',
        'Dedicated team with senior growth lead & tracking engineer',
        'Quarterly in-person strategy workshops',
        'Guaranteed 1-hour SLA response time'
      ],
      lv: [
        'Visaptveroša Google ekosistēmas arhitektūra',
        'Pielāgoti automatizācijas skripti un API integrācijas',
        'Mākoņa datu cauruļvadi un vairāku pieskārienu atribūcija',
        'Video materiālu izstrādes un āķu vadlīnijas',
        'Neierobežota starptautisko tirgu paplašināšana',
        'Dedikēta ekspertu komanda un analītikas inženieris',
        'Ceturkšņa klātienes vai video stratēģijas sesijas',
        'Garantēts prioritārais atbildes laiks'
      ]
    },
    isPopular: false
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Artūrs Bērziņš',
    role: 'Co-Founder & CEO',
    company: 'NordicGoods Online',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    resultsHighlight: '+230% Revenue Lift • 5.4x ROAS',
    content: {
      en: 'Working with Ahead Media was the turning point for our e-commerce brand. Rihards personally fixed our Merchant Center feed issues that two previous agencies couldn’t solve in six months. Our revenue doubled in 90 days.',
      lv: 'Sadarbība ar Ahead Media bija pagrieziena punkts mūsu e-veikalam. Rihards personīgi atrisināja preču plūsmas problēmas, ko divas iepriekšējās aģentūras nevarēja salabot sešus mēnešus. Mūsu apgrozījums dubultojās 90 dienās.'
    }
  },
  {
    id: 't2',
    name: 'Henrik Lindqvist',
    role: 'Marketing Director',
    company: 'SaaSFlow Solutions (Stockholm)',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    resultsHighlight: '-58% Cost Per SQL • €1.4M Pipeline',
    content: {
      en: 'The level of technical precision Ahead Media brings to Google Search and GA4 Server-Side tracking is unmatched. No fluff, no vanity metrics — just qualified B2B opportunities delivered predictably to our sales reps.',
      lv: 'Tehniskā precizitāte, ko Ahead Media nodrošina Google Search un GA4 datu uzskaitē, ir izcila. Nekādu lieku atskaišu — tikai reāli kvalificēti B2B pieteikumi mūsu pārdošanas komandai.'
    }
  },
  {
    id: 't3',
    name: 'Elīna Kalniņa',
    role: 'Head of E-Commerce',
    company: 'Baltic Living & Interiors',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    resultsHighlight: '6.2x Google Shopping ROAS',
    content: {
      en: 'Ahead Media gives us absolute confidence in our ad spend. Their weekly reporting and proactive recommendations allow us to stay ahead of all Baltic competitors in Google search and shopping rankings.',
      lv: 'Ahead Media sniedz mums pilnīgu pārliecību par katru ieguldīto eiro. Viņu iknedēļas ziņojumi un proaktīvie uzlabojumi ļauj mums būt soli priekšā visiem konkurentiem Google meklēšanā.'
    }
  }
];

export const industryPresets = [
  {
    id: 'ecom-fashion',
    name: { en: 'E-Commerce Retail / Fashion', lv: 'E-Komercija / Mode' },
    defaultSpend: 5000,
    defaultAov: 75,
    defaultConvRate: 2.2,
    defaultCurrentRoas: 2.4,
    defaultTargetRoas: 4.8
  },
  {
    id: 'b2b-leadgen',
    name: { en: 'B2B Services & High-Ticket Lead Gen', lv: 'B2B Pakalpojumi & Pieteikumi' },
    defaultSpend: 4000,
    defaultAov: 1200,
    defaultConvRate: 3.5,
    defaultCurrentRoas: 2.1,
    defaultTargetRoas: 5.2
  },
  {
    id: 'saas-tech',
    name: { en: 'SaaS & Digital Subscriptions', lv: 'SaaS & Digitālie Produkti' },
    defaultSpend: 8000,
    defaultAov: 450,
    defaultConvRate: 4.0,
    defaultCurrentRoas: 2.0,
    defaultTargetRoas: 4.5
  },
  {
    id: 'local-services',
    name: { en: 'Local Clinic / Premium Service Network', lv: 'Klīnikas & Vietējie Pakalpojumi' },
    defaultSpend: 2500,
    defaultAov: 180,
    defaultConvRate: 5.0,
    defaultCurrentRoas: 3.0,
    defaultTargetRoas: 6.5
  }
];
